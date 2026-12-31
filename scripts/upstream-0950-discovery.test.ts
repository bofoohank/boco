import { describe, expect, it } from "vitest";
import { searchPhonePlaces, searchServerPlaces, serverPlaceNames } from "../src/backend/agent/setting-links";

describe("phone and computer setting discovery", () => {
  it.each(["CarPlay", "Android Auto", "driving in my car"])("finds the CarPlay path for %s", (query) => {
    const place = searchPhonePlaces(query).find((entry) => entry.title === "CarPlay");
    expect(place?.place).toContain("Settings > Voice > Conversation > CarPlay");
    expect(place?.place).toContain("Android");
  });
  it.each(["only my voice", "recognize speaker", "voice noise filter"])("finds voice isolation for %s", (query) => {
    expect(searchPhonePlaces(query).find((entry) => entry.title === "Only my voice")?.place).toContain(
      "Record my voice",
    );
  });
  it("does not suggest phone voice isolation for a general voice question", () => {
    expect(searchPhonePlaces("voice").map((entry) => entry.title)).not.toContain("Only my voice");
  });
  it.each(["remote desktop", "Sunshine", "remote screen control"])("finds the Remote desktop page for %s", (query) => {
    const places = searchServerPlaces(query);
    expect(places.find((entry) => entry.title === "Remote desktop")?.place).toContain("Remote desktop");
    expect(serverPlaceNames(places)?.computer["Remote desktop"]).toBeDefined();
  });
  it("distinguishes sharing a computer from sharing agents with other people", () => {
    expect(searchServerPlaces("share my computer with agents").map((entry) => entry.title)).toContain(
      "Share this computer with agents",
    );
    expect(searchServerPlaces("share agents with friends").map((entry) => entry.title)).not.toContain(
      "Share this computer with agents",
    );
  });
});
