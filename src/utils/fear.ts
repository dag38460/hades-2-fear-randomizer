import type { FearSetting } from "../data/fearSettings";

type FearLevels = Record<string, number>;

export function calculateTotalFear(
  settings: FearSetting[],
  levels: FearLevels
): number {
  return settings.reduce((total, setting) => {
    const level = levels[setting.id] ?? 0;
    const fearValue = setting.levels[level] ?? 0;
    return total + fearValue;
  }, 0);
}
