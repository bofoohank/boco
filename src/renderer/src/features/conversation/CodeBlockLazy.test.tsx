import { CodeBlock } from "@openbot/ui/features/conversation/CodeBlock";
import { fireEvent, render, waitFor } from "@solidjs/testing-library";
import { afterAll, beforeAll, expect, it, vi } from "vitest";

class VisibilityObserver implements IntersectionObserver {
  readonly root = null;
  readonly thresholds = [0];
  get rootMargin() {
    return this.options.rootMargin ?? "0px";
  }
  get scrollMargin() {
    return this.options.scrollMargin ?? "0px";
  }
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  static readonly all: VisibilityObserver[] = [];
  readonly elements = new Set<Element>();
  constructor(
    readonly callback: IntersectionObserverCallback,
    readonly options: IntersectionObserverInit = {},
  ) {
    VisibilityObserver.all.push(this);
  }
  observe(element: Element) {
    this.elements.add(element);
  }
  unobserve(element: Element) {
    this.elements.delete(element);
  }
  disconnect() {
    this.elements.clear();
  }
  static show(element: Element, visible: boolean) {
    for (const observer of VisibilityObserver.all) {
      if (!observer.elements.has(element)) continue;
      observer.callback(
        [
          {
            target: element,
            isIntersecting: visible,
            boundingClientRect: element.getBoundingClientRect(),
            intersectionRect: element.getBoundingClientRect(),
            intersectionRatio: visible ? 1 : 0,
            rootBounds: null,
            time: performance.now(),
          },
        ],
        observer,
      );
    }
  }
}
beforeAll(() => vi.stubGlobal("IntersectionObserver", VisibilityObserver));
afterAll(() => vi.unstubAllGlobals());
const code = "const first = 1;\nconst next = 2;\n";

it("keeps distant chat code as plain text, highlights nearby code and releases it again", async () => {
  const view = render(() => <CodeBlock block={{ type: "code", language: "ts", code }} />);
  const section = view.getByRole("region", { name: "TypeScript code block" });
  await waitFor(() =>
    expect(
      VisibilityObserver.all.some(
        (observer) => observer.options.rootMargin === "1000px" && observer.elements.has(section),
      ),
    ).toBe(true),
  );
  expect(view.container.querySelectorAll("[data-code-token]")).toHaveLength(0);
  expect(view.container.querySelector("code")?.textContent).toBe(code);
  VisibilityObserver.show(section, true);
  await waitFor(() => expect(view.container.querySelectorAll("[data-code-token]").length).toBeGreaterThan(0));
  VisibilityObserver.show(section, false);
  await waitFor(() => expect(view.container.querySelectorAll("[data-code-token]")).toHaveLength(0));
  expect(view.container.querySelector("code")?.textContent).toBe(code);
  view.unmount();
  expect(VisibilityObserver.all.some((observer) => observer.elements.has(section))).toBe(false);
});

it("keeps selected code highlighted while it leaves the nearby area and copies the source", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  const view = render(() => <CodeBlock block={{ type: "code", language: "ts", code }} />);
  const section = view.getByRole("region", { name: "TypeScript code block" });
  await waitFor(() => expect(VisibilityObserver.all.some((observer) => observer.elements.has(section))).toBe(true));
  VisibilityObserver.show(section, true);
  await waitFor(() => expect(view.container.querySelectorAll("[data-code-token]").length).toBeGreaterThan(0));
  const range = document.createRange();
  const content = view.container.querySelector("code");
  const selection = document.getSelection();
  if (!content || !selection) throw new Error("The test code and selection are available.");
  range.selectNodeContents(content);
  selection.removeAllRanges();
  selection.addRange(range);
  VisibilityObserver.show(section, false);
  expect(view.container.querySelectorAll("[data-code-token]").length).toBeGreaterThan(0);
  fireEvent.click(view.getByRole("button", { name: "Copy code" }));
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(code));
  selection.removeAllRanges();
  VisibilityObserver.show(section, false);
  await waitFor(() => expect(view.container.querySelectorAll("[data-code-token]")).toHaveLength(0));
});

it("highlights a streaming reply without waiting for visibility", async () => {
  const view = render(() => <CodeBlock block={{ type: "code", language: "ts", code }} streaming />);
  await waitFor(() => expect(view.container.querySelectorAll("[data-code-token]").length).toBeGreaterThan(0));
  expect(view.container.querySelector("code")?.textContent).toContain("const next = 2;");
});
