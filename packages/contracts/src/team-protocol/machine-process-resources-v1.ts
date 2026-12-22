import { adminRoute, count, empty, fields, nullable, type OptionalRouteCodec, string } from "./admin-wire";

export const MACHINE_PROCESS_RESOURCES_CAPABILITY = "machine-process-resources-v1";

export const MACHINE_PROCESS_RESOURCES_ROUTES = {
  breakdown: "/v1/admin/host/machine/process-breakdown",
} as const;

const machine = fields({
  diskUsedBytes: nullable(count),
  diskFreeBytes: nullable(count),
  diskTotalBytes: nullable(count),
  memoryAvailableBytes: nullable(count),
  memoryTotalBytes: nullable(count),
  cpuPercent: nullable(count),
  cpuMillicores: count,
  checkedAt: string(64),
});

export const MACHINE_PROCESS_RESOURCES_CODECS: ReadonlyMap<string, OptionalRouteCodec> = new Map([
  [
    MACHINE_PROCESS_RESOURCES_ROUTES.breakdown,
    adminRoute(empty, fields({ machine, appMemoryBytes: nullable(count), appCpuPercent: nullable(count) })),
  ],
]);
