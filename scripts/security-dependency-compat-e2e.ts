import assert from "node:assert/strict";
import { generateKeyPairSync, X509Certificate } from "node:crypto";
import { once } from "node:events";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { runInNewContext } from "node:vm";

const root = createRequire(resolve("package.json"));
const mobile = createRequire(resolve("apps/mobile/package.json"));
const checks: Record<string, boolean> = {};
const versions: Record<string, string> = {};

async function expectVersion(consumer: NodeJS.Require, name: string, expected: string): Promise<void> {
  let directory = dirname(consumer.resolve(name));
  for (;;) {
    try {
      const entry = JSON.parse(await readFile(join(directory, "package.json"), "utf8"));
      if (entry.name === name) {
        assert.equal(entry.version, expected, `${name} resolves to the patched version.`);
        versions[name] = entry.version;
        return;
      }
    } catch (error) {
      if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) throw error;
    }
    const parent = dirname(directory);
    assert.notEqual(parent, directory);
    directory = parent;
  }
}

const apple = createRequire(mobile.resolve("@bacons/apple-targets/package.json"));
const xcode = createRequire(apple.resolve("@bacons/xcode"));
const plistModule = xcode("@expo/plist");
const plist = plistModule.default ?? plistModule;
await expectVersion(createRequire(xcode.resolve("@expo/plist")), "@xmldom/xmldom", "0.8.15");
const plistValue = { CFBundleName: "BO&CO kiểm thử", flags: [true, false], count: 17, text: "<item>&value" };
assert.deepEqual(plist.parse(plist.build(plistValue)), plistValue);
checks.legacyApplePlistRoundTrip = true;

const metroConfig = createRequire(mobile.resolve("@react-native/metro-config/package.json"));
const config = createRequire(metroConfig.resolve("metro-config/package.json"));
const metroPath = dirname(config.resolve("metro/package.json"));
await expectVersion(createRequire(config.resolve("metro/package.json")), "image-size", "2.0.3");
const assets = root(join(metroPath, "src/Assets.js"));
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jD5sAAAAASUVORK5CYII=",
  "base64",
);
assert.deepEqual(assets.getAssetSize("png", png, "fixture.png"), { width: 1, height: 1 });
assert.equal(assets.getAssetSize("txt", Buffer.from("plain"), "fixture.txt"), null);
checks.legacyMetroReadsImage = true;

const svg = createRequire(mobile.resolve("react-native-svg/package.json"));
await expectVersion(svg, "css-select", "7.0.0");
await expectVersion(createRequire(svg.resolve("css-select")), "domutils", "4.1.2");
const svgCss = svg.resolve("./lib/commonjs/css/css.js");
const cssModule: {
  exports: { testOptions?: { xmlMode: boolean; adapter: { getName(node: SvgNode): string } } };
} = { exports: {} };
runInNewContext(`${await readFile(svgCss, "utf8")}\nmodule.exports.testOptions = cssSelectOpts;`, {
  module: cssModule,
  exports: cssModule.exports,
  require: (name: string) => (name === "react-native-svg" ? {} : svg(name)),
  console,
});
const select = svg("css-select").default;
const options = cssModule.exports.testOptions;
assert.ok(options);
type SvgNode = { tag: string; props: Record<string, string>; children: SvgNode[]; parent: SvgNode | null };
const document: SvgNode = { tag: "svg", props: {}, children: [], parent: null };
const group: SvgNode = { tag: "g", props: { id: "group" }, children: [], parent: document };
const rectangle: SvgNode = { tag: "rect", props: { id: "target", class: "active" }, children: [], parent: group };
group.children.push(rectangle);
document.children.push(group);
assert.deepEqual(Array.from(select("g > rect.active", [document], options)), [rectangle]);
assert.deepEqual(Array.from(select("circle", [document], options)), []);
checks.svgSelectorsUseActualAdapter = true;

const babel = root("@babel/core");
const plugin = root("babel-plugin-jsx-dom-expressions");
await expectVersion(createRequire(root.resolve("babel-plugin-jsx-dom-expressions")), "parse5", "8.1.1");
for (const source of [
  'const view = <div title="BO&amp;CO"><span>{name}</span></div>;',
  'const view = <svg><use href="#icon" /></svg>;',
]) {
  const transformed = babel.transformSync(source, {
    configFile: false,
    babelrc: false,
    plugins: [[plugin, { generate: "dom", moduleName: "solid-js/web" }]],
  });
  assert.ok(transformed?.code?.includes("template"));
}
checks.legacyJsxCompilerUsesPatchedParser = true;

const signing = mobile("@expo/code-signing-certificates");
await expectVersion(createRequire(mobile.resolve("@expo/code-signing-certificates")), "node-forge", "1.5.0");
const pem = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: { type: "spki", format: "pem" },
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
});
const pair = signing.convertKeyPairPEMToKeyPair({ publicKeyPEM: pem.publicKey, privateKeyPEM: pem.privateKey });
const certificate = signing.generateSelfSignedCodeSigningCertificate({
  keyPair: pair,
  validityNotBefore: new Date(Date.now() - 60_000),
  validityNotAfter: new Date(Date.now() + 3_600_000),
  commonName: "boco-security-compat",
});
signing.validateSelfSignedCertificate(certificate, pair);
const encoded = signing.convertCertificateToCertificatePEM(certificate);
assert.match(new X509Certificate(encoded).subject, /boco-security-compat/);
assert.equal(signing.convertCertificatePEMToCertificate(encoded).verify(certificate), true);
checks.expoCertificateInteroperability = true;

const updater = createRequire(root.resolve("electron-updater"));
const yaml = updater("js-yaml");
await expectVersion(updater, "js-yaml", "4.3.3");
assert.deepEqual(yaml.load('version: "0.3.2"\nfiles:\n  - url: BOCO.dmg\n'), {
  version: "0.3.2",
  files: [{ url: "BOCO.dmg" }],
});
checks.updaterYamlCompatibility = true;

const Ws = root("ws");
const legacy = createRequire(mobile.resolve("react-native/package.json"))("ws");
const whatsapp = createRequire(resolve("packages/whatsapp/package.json"));
assert.equal(whatsapp("ws/package.json").version, "8.23.4");
await expectVersion(whatsapp, "ws", "8.23.4");
assert.equal(createRequire(mobile.resolve("react-native/package.json"))("ws/package.json").version, "7.5.16");
const server = new Ws.WebSocketServer({ host: "127.0.0.1", port: 0, perMessageDeflate: true, maxPayload: 262_144 });
const sockets = new Set<InstanceType<typeof Ws>>();
server.on("connection", (socket: InstanceType<typeof Ws>) => {
  sockets.add(socket);
  socket.on("message", (data: Buffer, binary: boolean) => socket.send(data, { binary }));
  socket.on("close", () => sockets.delete(socket));
});
try {
  await once(server, "listening", { signal: AbortSignal.timeout(5_000) });
  const port = server.address().port;
  for (const Client of [Ws, legacy]) {
    const client = new Client(`ws://127.0.0.1:${port}`, { perMessageDeflate: true });
    try {
      await once(client, "open", { signal: AbortSignal.timeout(5_000) });
      const payload = Buffer.alloc(65_536, 65);
      const reply = once(client, "message", { signal: AbortSignal.timeout(5_000) });
      client.send(payload, { binary: true, compress: true });
      assert.deepEqual((await reply)[0], payload);
      const pong = once(client, "pong", { signal: AbortSignal.timeout(5_000) });
      client.ping("fixture");
      assert.equal((await pong)[0].toString(), "fixture");
      const closed = once(client, "close", { signal: AbortSignal.timeout(5_000) });
      client.close(1000, "complete");
      assert.equal((await closed)[0], 1000);
    } finally {
      client.terminate();
    }
  }
  checks.webSocketSevenAndEightCompatibility = true;
} finally {
  for (const socket of sockets) socket.terminate();
  await new Promise<void>((done) => server.close(done));
}

await mkdir(".boco-build/security-040", { recursive: true });
await writeFile(".boco-build/security-040/compat.json", JSON.stringify({ checks, versions }, null, 2));
process.stdout.write(`${JSON.stringify({ passed: Object.keys(checks).length, checks })}\n`);
