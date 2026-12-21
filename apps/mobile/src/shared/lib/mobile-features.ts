import { type MobileFeatureFlags, mobileFeaturesOff } from "@openbot/contracts/mobile-features";
import Constants, { ExecutionEnvironment } from "expo-constants";
import { nativeApplicationVersion } from "@/shared/lib/native-application";

export async function refreshMobileFeatures(_apiUrl: string, _force = false): Promise<MobileFeatureFlags> {
  return mobileFeaturesOff();
}

export function currentAppVersion(): string | null {
  if (Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return Constants.expoConfig?.version ?? null;
  return nativeApplicationVersion();
}

export function useMobileFeature(_apiUrl: string, _feature: keyof MobileFeatureFlags): boolean {
  return false;
}

export function useCheckedMobileFeature(_apiUrl: string, _feature: keyof MobileFeatureFlags): boolean | null {
  return null;
}

export function useMobileFeaturesRefresh(_apiUrl: string | null, _options: { onAppActive?: boolean } = {}): void {}

export function useRefreshedMobileFeature(apiUrl: string, feature: keyof MobileFeatureFlags): boolean {
  return useMobileFeature(apiUrl, feature);
}

export function useLatestAppVersion(_apiUrl: string): string | null {
  return null;
}

export function useMinimumAppVersion(_apiUrl: string): string | null {
  return null;
}
