import type { BocoIcon } from "@/shared/ui/icons";

interface GlassTiming {
  appearDelay?: number;
}

export interface OnboardingPrimaryButtonProps extends GlassTiming {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
}

export interface OnboardingIconButtonProps extends GlassTiming {
  icon: BocoIcon;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  size: number;
}

export interface OnboardingPillButtonProps extends GlassTiming {
  label: string;
  onPress: () => void;
  icon?: BocoIcon;
  disabled?: boolean;
  selected?: boolean;
  color?: string;
  size?: "regular" | "large";
}
