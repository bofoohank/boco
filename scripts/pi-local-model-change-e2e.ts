import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { PiAgentClient } from "../src/backend/pi-client";
import type { SpawnTarget } from "../src/backend/process-confinement";
import { getArray, getString } from "../src/backend/protocol";
import { runTurn, startThread, stopClients } from "./provider-fakes/host";

const root = await mkdtemp(join(tmpdir(), "boco-pi-local-models-"));
const out = resolve(import.meta.dirname, "../.boco-build/pi-local-model-change-e2e");
const modelsFile = join(root, "models.json");
const executable = join(root, "pi");
const log = join(root, "starts.jsonl");
const fake = `#!/usr/bin/env node
const fs = require("node:fs");
const models = JSON.parse(fs.readFileSync(process.env.FAKE_MODELS, "utf8")).map(id => ({provider:"fixture", id, name:id}));
const index = process.argv.indexOf("--session");
let sessionFile = index < 0 ? process.env.FAKE_SESSION : process.argv[index + 1];
let model = models[0];
fs.appendFileSync(process.env.FAKE_STARTS, JSON.stringify({pid:process.pid,sessionFile}) + "\\n");
if (!fs.existsSync(sessionFile)) fs.writeFileSync(sessionFile, JSON.stringify({type:"session",cwd:process.cwd()}) + "\\n");
const send = value => process.stdout.write(JSON.stringify(value) + "\\n");
require("node:readline").createInterface({input:process.stdin}).on("line", line => {
 const command = JSON.parse(line);
 const answer = data => send({type:"response",id:command.id,command:command.type,success:true,data});
 if (command.type === "get_state") return answer({sessionFile,model,isStreaming:false,isCompacting:false,thinkingLevel:"off"});
 if (command.type === "get_available_models") return answer({models});
 if (command.type === "switch_session") {sessionFile=command.sessionPath;return answer({cancelled:false});}
 if (command.type === "set_model") {
  const selected=models.find(entry=>entry.id===command.modelId);
  if (!selected) return send({type:"response",id:command.id,command:command.type,success:false,error:"Model is absent in this process"});
  model=selected; return answer({model});
 }
 if (command.type === "prompt") {
  answer({disposition:"started"});
  send({type:"message_end",message:{role:"assistant",content:[{type:"text",text:model.id}],stopReason:"stop"}});
  return send({type:"agent_settled"});
 }
 answer({});
});
`;
const clients: PiAgentClient[] = [];
const cases: object[] = [];
try {
  await writeFile(executable, fake, { mode: 0o700 });
  for (const confined of [false, true]) {
    await writeFile(modelsFile, JSON.stringify(["original"]));
    const session = join(root, `session-${confined}.jsonl`);
    const client = new PiAgentClient(
      { executable, version: "fixture" },
      {
        requestTimeoutMs: 5_000,
        extraEnv: () => ({ FAKE_MODELS: modelsFile, FAKE_SESSION: session, FAKE_STARTS: log }),
        ...(confined ? { confine: (target: SpawnTarget) => target } : {}),
      },
    );
    clients.push(client);
    client.start();
    const list = async () =>
      getArray(await runCauseEffect(client.request("model/list", { localPiModels: true }, (value) => value)), "data");
    const first = getString((await list())[0], "model");
    assert.ok(first);
    const thread = await startThread(client, { cwd: root, model: first });
    assert.equal((await runTurn(client, thread, { text: "First", model: first, timeoutMs: 10_000 })).reply, "original");
    await writeFile(modelsFile, JSON.stringify(["original", "second"]));
    const second = getString((await list())[1], "model");
    assert.ok(second);
    assert.equal((await runTurn(client, thread, { text: "Second", model: second, timeoutMs: 10_000 })).reply, "second");
    await runCauseEffect(client.releaseIdleThreads());
    await writeFile(modelsFile, JSON.stringify(["original", "second", "after-idle"]));
    const third = getString((await list())[2], "model");
    assert.ok(third);
    assert.equal(
      (await runTurn(client, thread, { text: "After idle", model: third, timeoutMs: 10_000 })).reply,
      "after-idle",
    );
    cases.push({ confined, thread, models: [first, second, third] });
    await runCauseEffect(client.stop());
  }
  await mkdir(out, { recursive: true });
  await writeFile(
    join(out, "report.json"),
    JSON.stringify({ passed: true, cases, starts: await readFile(log, "utf8") }, null, 2),
  );
  process.stdout.write(`PASS: ${cases.length} access modes, same thread before and after idle\n`);
} finally {
  await stopClients(clients);
  await rm(root, { recursive: true, force: true });
}
