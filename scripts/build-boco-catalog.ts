import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { buildProductionCatalog } from "./build-production-catalog";

const destination = resolve("resources/boco-catalog");
const staging = await mkdtemp(join(tmpdir(), "boco-catalog-"));
try {
  const output = await buildProductionCatalog(join(staging, "catalog"));
  await rm(destination, { recursive: true, force: true });
  await cp(output, destination, { recursive: true });
} finally {
  await rm(staging, { recursive: true, force: true });
}
process.stdout.write(`Built the BO&CO local catalog at ${destination}.\n`);
