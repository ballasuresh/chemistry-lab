import type { LabId } from "./types";

export interface AdjustSpec {
  action: string;
  min: number;
  max: number;
  step: number;
}

/** Main control students can drag on the apparatus image (coworker-style). */
export function primaryAdjust(lab: LabId): AdjustSpec | null {
  switch (lab) {
    case "rusting":
      return { action: "days", min: 0, max: 14, step: 0.1 };
    case "fuels":
      return { action: "years", min: 0, max: 40, step: 1 };
    case "pressure":
      return { action: "area", min: 1, max: 20, step: 1 };
    case "friction":
      return { action: "push", min: 10, max: 100, step: 5 };
    case "sound":
      return { action: "amp", min: 5, max: 100, step: 5 };
    case "light":
      return { action: "angle", min: 5, max: 85, step: 1 };
    case "stars":
      return { action: "phase", min: 0, max: 7, step: 1 };
    case "percent":
      return { action: "sp", min: 40, max: 160, step: 5 };
    case "interest":
      return { action: "time", min: 1, max: 10, step: 1 };
    case "proportion":
      return { action: "count", min: 1, max: 12, step: 1 };
    case "mensuration":
      return { action: "length", min: 1, max: 8, step: 1 };
    case "graph":
      return { action: "slope", min: -3, max: 3, step: 0.5 };
    case "exponents":
      return { action: "power", min: 1, max: 4, step: 1 };
    case "crops":
      return { action: "step", min: 0, max: 5, step: 1 };
    case "pollution":
      return { action: "smoke", min: 0, max: 100, step: 5 };
    case "conserve":
      return { action: "trees", min: 5, max: 95, step: 5 };
    default:
      return null;
  }
}

export function readAdjustValue(lab: LabId, sim: Record<string, unknown>): number | null {
  const spec = primaryAdjust(lab);
  if (!spec) return null;
  const value = sim[spec.action];
  return typeof value === "number" ? value : null;
}

export function nudgeAdjust(lab: LabId, current: number, dx: number): number {
  const spec = primaryAdjust(lab);
  if (!spec) return current;
  const units = Math.round(dx / 18);
  if (units === 0) return current;
  const next = current + units * spec.step;
  return Math.min(spec.max, Math.max(spec.min, Number(next.toFixed(2))));
}
