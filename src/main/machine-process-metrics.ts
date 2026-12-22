import { execFile } from "node:child_process";
import { Deferred, Effect, Option } from "effect";
import { app } from "electron";
import { type OsProcess, parsePsOutput } from "./resource-summary";

const PS_TIMEOUT_MS = 5_000;
const PS_MAX_BUFFER = 8 * 1024 * 1024;
const SHARED_READ_MS = 2_000;
const CPU_FIRST_SAMPLE_MS = 1_000;

interface ProcessReading {
  memoryBytes: number | null;
  cpuMillicores: number | null;
}

export class MachineProcessMetricsSampler {
  #previousAt: number | null = null;
  #previousAppCpu = new Map<string, number>();
  #previousChildCpu: Map<number, number> | null = null;
  #last: { at: number; reading: ProcessReading } | null = null;
  #pending: Deferred.Deferred<ProcessReading> | null = null;

  read(): Effect.Effect<ProcessReading> {
    return Effect.suspend(() => {
      const last = this.#last;
      if (last && Date.now() - last.at < SHARED_READ_MS) return Effect.succeed(last.reading);
      if (this.#pending) return Deferred.await(this.#pending);
      const pending = Deferred.makeUnsafe<ProcessReading>();
      this.#pending = pending;
      return this.#read().pipe(
        Effect.tap((reading) =>
          Effect.sync(() => {
            this.#last = { at: Date.now(), reading };
          }),
        ),
        Effect.onExit((exit) =>
          Effect.gen({ self: this }, function* () {
            this.#pending = null;
            yield* Deferred.done(pending, exit);
          }),
        ),
        Effect.forkDetach,
        Effect.andThen(Deferred.await(pending)),
      );
    });
  }

  #read(): Effect.Effect<ProcessReading> {
    return Effect.gen({ self: this }, function* () {
      if (this.#previousAt === null) {
        yield* this.#measure();
        yield* Effect.sleep(CPU_FIRST_SAMPLE_MS);
      }
      return yield* this.#measure();
    });
  }

  #measure(): Effect.Effect<ProcessReading> {
    return Effect.gen({ self: this }, function* () {
      if (process.platform === "win32") return { memoryBytes: null, cpuMillicores: null };
      const listed = yield* listProcesses.pipe(Effect.option);
      if (Option.isNone(listed)) return { memoryBytes: null, cpuMillicores: null };
      const now = Date.now();
      const elapsedSeconds = this.#previousAt === null ? 0 : (now - this.#previousAt) / 1_000;
      this.#previousAt = now;
      const appMetrics = app.getAppMetrics();
      const appCpu = new Map<string, number>();
      let memoryKb = 0;
      let cpuSeconds = 0;
      for (const metric of appMetrics) {
        memoryKb += metric.memory.workingSetSize;
        const seconds = metric.cpu.cumulativeCPUUsage;
        if (seconds === undefined) continue;
        const key = `${metric.pid}:${metric.creationTime}`;
        appCpu.set(key, seconds);
        const previous = this.#previousAppCpu.get(key);
        if (previous !== undefined) cpuSeconds += Math.max(0, seconds - previous);
      }
      this.#previousAppCpu = appCpu;
      const excludedPids = new Set(appMetrics.map((metric) => metric.pid));
      if (listed.value.pid !== undefined) excludedPids.add(listed.value.pid);
      const children = processChildren(parsePsOutput(listed.value.text), excludedPids, this.#previousChildCpu);
      this.#previousChildCpu = children.cpuSeconds;
      const cpuMillicores =
        elapsedSeconds > 0 ? Math.round(((cpuSeconds + children.cpuSecondsUsed) / elapsedSeconds) * 1_000) : null;
      return { memoryBytes: Math.round(memoryKb * 1024 + children.memoryKb * 1024), cpuMillicores };
    });
  }
}

function processChildren(
  processes: readonly OsProcess[],
  excludedPids: ReadonlySet<number>,
  previousCpu: ReadonlyMap<number, number> | null,
): { memoryKb: number; cpuSecondsUsed: number; cpuSeconds: Map<number, number> } {
  const byParent = new Map<number, OsProcess[]>();
  for (const child of processes) {
    const siblings = byParent.get(child.ppid) ?? [];
    siblings.push(child);
    byParent.set(child.ppid, siblings);
  }
  const stack = [...(byParent.get(process.pid) ?? [])];
  const seen = new Set<number>();
  const cpuSeconds = new Map<number, number>();
  let memoryKb = 0;
  let cpuSecondsUsed = 0;
  while (stack.length > 0) {
    const child = stack.pop();
    if (!child || seen.has(child.pid)) continue;
    seen.add(child.pid);
    stack.push(...(byParent.get(child.pid) ?? []));
    if (excludedPids.has(child.pid)) continue;
    memoryKb += child.rssKb;
    cpuSeconds.set(child.pid, child.cpuSeconds);
    const previous = previousCpu?.get(child.pid);
    if (previous !== undefined) cpuSecondsUsed += Math.max(0, child.cpuSeconds - previous);
  }
  return { memoryKb, cpuSecondsUsed, cpuSeconds };
}

const listProcesses = Effect.callback<{ text: string; pid: number | undefined }, Error>((resume) => {
  const child = execFile(
    "ps",
    ["-A", "-o", "pid=,ppid=,rss=,time=,comm="],
    { encoding: "utf8", timeout: PS_TIMEOUT_MS, maxBuffer: PS_MAX_BUFFER },
    (error, stdout) => {
      resume(error ? Effect.fail(error) : Effect.succeed({ text: stdout, pid: child.pid }));
    },
  );
  return Effect.sync(() => child.kill());
});
