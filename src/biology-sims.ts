import { BIOLOGY_LABS_COPY } from "./biology-i18n";
import type { BiologyLabId, Lang, LiveView, Meter, Stat } from "./types";
import { t } from "./util";

export interface CellSim {
  kind: "plant" | "animal";
  sawPlant: boolean;
  sawAnimal: boolean;
}
export interface MicrobesSim {
  pick: "yogurt" | "yeast" | "flu";
  sawFriend: boolean;
  sawFoe: boolean;
}
export interface CropsSim {
  step: number;
  sawEarly: boolean;
  sawHarvest: boolean;
}
export interface ReproduceSim {
  stage: number;
  sawEgg: boolean;
  sawAdult: boolean;
}
export interface ConserveSim {
  trees: number;
  protect: number;
  sawWeak: boolean;
  sawStrong: boolean;
}
export interface PollutionSim {
  smoke: number;
  dirty: number;
  sawDirty: boolean;
  sawClean: boolean;
}

export type BiologySim = CellSim | MicrobesSim | CropsSim | ReproduceSim | ConserveSim | PollutionSim;

const CROP_STEPS = ["prepare", "sow", "water", "protect", "harvest", "store"] as const;
const FROG_STAGES = ["eggs", "tadpole", "young", "adult"] as const;

export function createBiologySim(lab: BiologyLabId): BiologySim {
  switch (lab) {
    case "cell":
      return { kind: "plant", sawPlant: false, sawAnimal: false };
    case "microbes":
      return { pick: "yogurt", sawFriend: false, sawFoe: false };
    case "crops":
      return { step: 0, sawEarly: false, sawHarvest: false };
    case "reproduce":
      return { stage: 0, sawEgg: false, sawAdult: false };
    case "conserve":
      return { trees: 30, protect: 20, sawWeak: false, sawStrong: false };
    case "pollution":
      return { smoke: 40, dirty: 40, sawDirty: false, sawClean: false };
  }
}

export function wildlifeOf(sim: ConserveSim): number {
  return Math.round((sim.trees * 0.55 + sim.protect * 0.45));
}

export function riskOf(sim: PollutionSim): number {
  return Math.round((sim.smoke + sim.dirty) / 2);
}

export function biologyApply(lab: BiologyLabId, sim: BiologySim, action: string, value?: number | string): BiologySim {
  if (action === "reset") return createBiologySim(lab);
  switch (lab) {
    case "cell": {
      const s = { ...(sim as CellSim) };
      if (value === "plant" || value === "animal") {
        s.kind = value;
        if (value === "plant") s.sawPlant = true;
        if (value === "animal") s.sawAnimal = true;
      }
      return s;
    }
    case "microbes": {
      const s = { ...(sim as MicrobesSim) };
      if (value === "yogurt" || value === "yeast" || value === "flu") {
        s.pick = value;
        if (value === "yogurt" || value === "yeast") s.sawFriend = true;
        if (value === "flu") s.sawFoe = true;
      }
      return s;
    }
    case "crops": {
      const s = { ...(sim as CropsSim) };
      if (action === "step" && typeof value === "number") {
        s.step = Math.max(0, Math.min(5, value));
        if (s.step <= 2) s.sawEarly = true;
        if (s.step >= 4) s.sawHarvest = true;
      }
      return s;
    }
    case "reproduce": {
      const s = { ...(sim as ReproduceSim) };
      if (action === "stage" && typeof value === "number") {
        s.stage = Math.max(0, Math.min(3, value));
        if (s.stage === 0) s.sawEgg = true;
        if (s.stage === 3) s.sawAdult = true;
      }
      return s;
    }
    case "conserve": {
      const s = { ...(sim as ConserveSim) };
      if (action === "trees" && typeof value === "number") s.trees = value;
      if (action === "protect" && typeof value === "number") s.protect = value;
      const wildlife = wildlifeOf(s);
      if (wildlife <= 35) s.sawWeak = true;
      if (wildlife >= 75) s.sawStrong = true;
      return s;
    }
    case "pollution": {
      const s = { ...(sim as PollutionSim) };
      if (action === "smoke" && typeof value === "number") s.smoke = value;
      if (action === "dirty" && typeof value === "number") s.dirty = value;
      const risk = riskOf(s);
      if (risk >= 70) s.sawDirty = true;
      if (risk <= 30) s.sawClean = true;
      return s;
    }
  }
}

export function biologyProof(lab: BiologyLabId, sim: BiologySim): boolean {
  switch (lab) {
    case "cell": {
      const s = sim as CellSim;
      return s.sawPlant && s.sawAnimal;
    }
    case "microbes": {
      const s = sim as MicrobesSim;
      return s.sawFriend && s.sawFoe;
    }
    case "crops": {
      const s = sim as CropsSim;
      return s.sawEarly && s.sawHarvest;
    }
    case "reproduce": {
      const s = sim as ReproduceSim;
      return s.sawEgg && s.sawAdult;
    }
    case "conserve": {
      const s = sim as ConserveSim;
      return s.sawWeak && s.sawStrong;
    }
    case "pollution": {
      const s = sim as PollutionSim;
      return s.sawDirty && s.sawClean;
    }
  }
}

export function biologyTodos(lab: BiologyLabId, sim: BiologySim): { id: keyof typeof import("./i18n").shell.todos; done: boolean }[] {
  switch (lab) {
    case "cell": {
      const s = sim as CellSim;
      return [
        { id: "plantCell", done: s.sawPlant },
        { id: "animalCell", done: s.sawAnimal },
      ];
    }
    case "microbes": {
      const s = sim as MicrobesSim;
      return [
        { id: "friendMicro", done: s.sawFriend },
        { id: "foeMicro", done: s.sawFoe },
      ];
    }
    case "crops": {
      const s = sim as CropsSim;
      return [
        { id: "cropEarly", done: s.sawEarly },
        { id: "cropHarvest", done: s.sawHarvest },
      ];
    }
    case "reproduce": {
      const s = sim as ReproduceSim;
      return [
        { id: "frogEgg", done: s.sawEgg },
        { id: "frogAdult", done: s.sawAdult },
      ];
    }
    case "conserve": {
      const s = sim as ConserveSim;
      return [
        { id: "forestWeak", done: s.sawWeak },
        { id: "forestStrong", done: s.sawStrong },
      ];
    }
    case "pollution": {
      const s = sim as PollutionSim;
      return [
        { id: "polluteHigh", done: s.sawDirty },
        { id: "polluteClean", done: s.sawClean },
      ];
    }
  }
}

function clamp(n: number): number {
  return Math.max(0, Math.min(1, n));
}

export function biologyLiveView(lab: BiologyLabId, sim: BiologySim, lang: Lang): LiveView {
  const copy = BIOLOGY_LABS_COPY[lab];
  const c = copy.controls;
  let status = t(copy.job, lang);
  let explain = "";
  let formulaLive = "";
  let stats: Stat[] = [];
  let meters: Meter[] = [];

  switch (lab) {
    case "cell": {
      const s = sim as CellSim;
      status = t(c[s.kind], lang);
      explain = s.kind === "plant" ? t(copy.explains.plant, lang) : t(copy.explains.animal, lang);
      formulaLive = s.kind === "plant" ? "wall + chloroplast + nucleus" : "membrane + nucleus";
      stats = [
        { id: "kind", label: t(c.kind, lang), value: t(c[s.kind], lang) },
        { id: "wall", label: t(c.wall, lang), value: s.kind === "plant" ? "yes" : "no" },
        { id: "chloro", label: t(c.chloro, lang), value: s.kind === "plant" ? "yes" : "no" },
      ];
      meters = [
        { id: "wall", label: t(c.wall, lang), ratio: s.kind === "plant" ? 1 : 0.05, tone: "oxygen" },
        { id: "chloro", label: t(c.chloro, lang), ratio: s.kind === "plant" ? 0.9 : 0.05, tone: "fuel" },
      ];
      break;
    }
    case "microbes": {
      const s = sim as MicrobesSim;
      const friend = s.pick !== "flu";
      status = friend ? t(c.friend, lang) : t(c.foe, lang);
      explain = friend ? t(copy.explains.friend, lang) : t(copy.explains.foe, lang);
      formulaLive = t(c[s.pick], lang);
      stats = [
        { id: "pick", label: t(c.role, lang), value: t(c[s.pick], lang) },
        { id: "side", label: t(c.role, lang), value: status },
      ];
      meters = [{ id: "side", label: status, ratio: friend ? 0.85 : 0.3, tone: friend ? "oxygen" : "heat" }];
      break;
    }
    case "crops": {
      const s = sim as CropsSim;
      const key = CROP_STEPS[s.step];
      status = t(c[key], lang);
      explain = s.step <= 2 ? t(copy.explains.early, lang) : t(copy.explains.late, lang);
      formulaLive = `step ${s.step + 1}/6 · ${status}`;
      stats = [
        { id: "step", label: t(c.step, lang), value: `${s.step + 1}/6` },
        { id: "name", label: t(c.step, lang), value: status },
      ];
      meters = [{ id: "step", label: t(c.step, lang), ratio: clamp((s.step + 1) / 6), tone: "oxygen" }];
      break;
    }
    case "reproduce": {
      const s = sim as ReproduceSim;
      const key = FROG_STAGES[s.stage];
      status = t(c[key], lang);
      explain = s.stage <= 1 ? t(copy.explains.water, lang) : t(copy.explains.land, lang);
      formulaLive = `stage ${s.stage + 1}/4 · ${status}`;
      stats = [
        { id: "stage", label: t(c.stage, lang), value: `${s.stage + 1}/4` },
        { id: "name", label: t(c.stage, lang), value: status },
      ];
      meters = [{ id: "stage", label: t(c.stage, lang), ratio: clamp((s.stage + 1) / 4), tone: "ions" }];
      break;
    }
    case "conserve": {
      const s = sim as ConserveSim;
      const wildlife = wildlifeOf(s);
      status = `${wildlife}%`;
      explain = wildlife >= 75 ? t(copy.explains.strong, lang) : wildlife <= 35 ? t(copy.explains.weak, lang) : t(copy.explains.strong, lang);
      formulaLive = `trees ${s.trees}% · protect ${s.protect}% · wildlife ${wildlife}%`;
      stats = [
        { id: "trees", label: t(c.trees, lang), value: `${s.trees}%` },
        { id: "protect", label: t(c.protect, lang), value: `${s.protect}%` },
        { id: "wild", label: t(c.wildlife, lang), value: `${wildlife}%` },
      ];
      meters = [
        { id: "cover", label: t(c.cover, lang), ratio: clamp(s.trees / 100), tone: "fuel" },
        { id: "wild", label: t(c.wildlife, lang), ratio: clamp(wildlife / 100), tone: "oxygen" },
      ];
      break;
    }
    case "pollution": {
      const s = sim as PollutionSim;
      const risk = riskOf(s);
      status = `${risk}%`;
      explain = risk >= 70 ? t(copy.explains.dirty, lang) : risk <= 30 ? t(copy.explains.clean, lang) : t(copy.explains.dirty, lang);
      formulaLive = `smoke ${s.smoke}% · dirty water ${s.dirty}% · risk ${risk}%`;
      stats = [
        { id: "smoke", label: t(c.smoke, lang), value: `${s.smoke}%` },
        { id: "dirty", label: t(c.dirty, lang), value: `${s.dirty}%` },
        { id: "risk", label: t(c.risk, lang), value: `${risk}%` },
      ];
      meters = [
        { id: "air", label: t(c.air, lang), ratio: clamp(s.smoke / 100), tone: "heat" },
        { id: "water", label: t(c.water, lang), ratio: clamp(s.dirty / 100), tone: "rust" },
      ];
      break;
    }
  }

  return { status, stats, meters, explain, proofReady: biologyProof(lab, sim), formulaLive };
}

export { CROP_STEPS, FROG_STAGES };
