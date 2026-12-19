import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { AgentSummary } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import { AgentMarketplaceService } from "../src/main/agent-marketplace-service";
import { LocalMarketplaceCatalog } from "../src/main/local-marketplace-catalog";
import { SkillMarketplaceService } from "../src/main/skill-marketplace-service";

const artifact = resolve(".openbot-build/local-marketplace-catalog-e2e/report.json");
const workspace = await mkdtemp(join(tmpdir(), "boco-local-catalog-"));
const agents = new Map<string, AgentSummary>();
const routines = new Map<string, { agentId: string; name: string }>();
const report = { status: "running", agents: 0, skills: 0, installedAgent: "", installedSkills: 0, routines: 0 };

try {
  globalThis.fetch = Object.assign(
    async () => {
      throw new Error("The BO&CO local catalog tried to use the network.");
    },
    { preconnect: globalThis.fetch.preconnect },
  );
  const catalog = await Effect.runPromise(LocalMarketplaceCatalog.load(resolve("resources/boco-catalog")));
  const skillService = new SkillMarketplaceService(
    catalog,
    () => [...agents.values()],
    () => Effect.void,
  );
  const agentStore: ConstructorParameters<typeof AgentMarketplaceService>[1] = {
    listAgents: () => [...agents.values()],
    listRoutines: () => [],
    resolveAvatar: () => null,
    createAgentProfile: (profile) =>
      Effect.sync(() => {
        const agent: AgentSummary = {
          id: randomUUID(),
          name: profile.name,
          title: profile.title ?? "",
          description: profile.description,
          notifications: false,
          provider: "codex",
          model: "gpt-5",
          reasoningEffort: "medium",
          threadId: null,
          workspacePath: workspace,
          preview: "",
          updatedAt: null,
          avatarSeed: profile.avatarSeed,
          avatarHue: profile.avatarHue,
          avatarUrl: null,
        };
        agents.set(agent.id, agent);
        return agent;
      }),
    updateAgent: ({ agentId, ...profile }) =>
      Effect.sync(() => {
        const agent = agents.get(agentId);
        assert.ok(agent);
        const updated = { ...agent, ...profile };
        agents.set(agentId, updated);
        return updated;
      }),
    setAvatar: (id) =>
      Effect.sync(() => {
        const agent = agents.get(id);
        assert.ok(agent);
        return agent;
      }),
    createRoutine: (routine) => {
      const id = randomUUID();
      routines.set(id, { agentId: routine.agentId, name: routine.name });
      return { id };
    },
    deleteRoutine: ({ routineId }) => Effect.sync(() => void routines.delete(routineId)),
    setMarketplaceSource: (id, source) => {
      const agent = agents.get(id);
      assert.ok(agent);
      const updated = { ...agent, marketplaceSource: source };
      agents.set(id, updated);
      return updated;
    },
    deleteAgent: (id) => Effect.sync(() => void agents.delete(id)),
  };
  const agentService = new AgentMarketplaceService(catalog, agentStore, skillService);
  const allAgents = await Effect.runPromise(agentService.list({ limit: 100 }));
  const allSkills = await Effect.runPromise(skillService.list({ limit: 100 }));
  assert.equal(allAgents.agents.length, 29);
  assert.equal(allSkills.skills.length, 41);
  assert.ok(allAgents.agents.every((agent) => agent.creatorName === "BO&CO"));
  assert.ok(allSkills.skills.every((skill) => skill.creatorName === "BO&CO"));
  report.agents = allAgents.agents.length;
  report.skills = allSkills.skills.length;
  const chief = allAgents.agents.find((agent) => agent.name === "Chief of Staff");
  assert.ok(chief);
  const detail = await Effect.runPromise(agentService.get(chief.id));
  assert.equal(detail.skills.length, 2);
  assert.equal(detail.routines.length, 1);
  const result = await Effect.runPromise(
    agentService.install({ listingId: chief.id, timezone: "UTC", receiptId: randomUUID() }),
  );
  assert.equal(result.agent.marketplaceSource?.listingId, chief.id);
  assert.equal(routines.size, detail.routines.length);
  const installed = await Effect.runPromise(skillService.listInstalled(result.agent.id));
  assert.equal(installed.length, detail.skills.length);
  for (const skill of installed) {
    const markdown = await readFile(join(workspace, ".agents/skills", skill.slug, "SKILL.md"), "utf8");
    assert.ok(markdown.length > 0);
  }
  await Effect.runPromise(
    agentService.install({ listingId: chief.id, agentId: result.agent.id, timezone: "UTC", receiptId: randomUUID() }),
  );
  assert.equal(agents.size, 1);
  assert.equal(routines.size, detail.routines.length);
  report.installedAgent = chief.name;
  report.installedSkills = installed.length;
  report.routines = routines.size;
  report.status = "pass";
} finally {
  await mkdir(resolve(".openbot-build/local-marketplace-catalog-e2e"), { recursive: true });
  await writeFile(artifact, `${JSON.stringify(report, null, 2)}\n`);
  await rm(workspace, { recursive: true, force: true });
}
