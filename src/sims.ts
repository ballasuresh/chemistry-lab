import type { LabId, Lang, LiveView, Meter, Stat } from "./types";
import { isExtraLab } from "./types";
import { labs } from "./i18n";
import { createExtraSim, extraApply, extraLiveView, extraProof, type ExtraSim } from "./sims-extra";
import { t } from "./util";

export type FibreId = "cotton" | "wool" | "nylon" | "polyester" | "plastic";
export type MetalId = "zn" | "fe" | "cu" | "ag";
export type SolutionId = "cuso4" | "feso4" | "znso4";
export type LiquidId = "distilled" | "tap" | "salt" | "sugar" | "lemon" | "oil" | "acid";

export interface FibresSim {
  fibre: FibreId;
  wet: number;
  stretch: number;
  heat: number;
  soaked: Partial<Record<FibreId, boolean>>;
  heated: Partial<Record<FibreId, boolean>>;
}

export interface RustingSim {
  days: number;
  salt: boolean;
}

export interface DisplacementSim {
  metal: MetalId;
  solution: SolutionId;
  dipped: boolean;
  progress: number;
  sawYes: boolean;
  sawNo: boolean;
}

export interface FuelsSim {
  years: number;
  temp: number;
  sawYears: boolean;
  fractionsSeen: number[];
}

export interface CombustionSim {
  lit: boolean;
  everLit: boolean;
  glass: boolean;
  oxygen: number;
  fuel: number;
  probed: { inner: boolean; middle: boolean; outer: boolean };
  smothered: boolean;
  measuring: "inner" | "middle" | "outer" | null;
}

export interface ElectrolyteSim {
  liquid: LiquidId;
  power: boolean;
  plating: boolean;
  plate: number;
  tested: Partial<Record<LiquidId, boolean>>;
}

export type AnySim =
  | FibresSim
  | RustingSim
  | DisplacementSim
  | FuelsSim
  | CombustionSim
  | ElectrolyteSim
  | ExtraSim;

const REACTIVITY: Record<MetalId, number> = { zn: 4, fe: 3, cu: 2, ag: 1 };
const ION: Record<SolutionId, MetalId> = { cuso4: "cu", feso4: "fe", znso4: "zn" };

const CONDUCT: Record<LiquidId, number> = {
  distilled: 0.02,
  tap: 0.28,
  salt: 0.96,
  sugar: 0.04,
  lemon: 0.72,
  oil: 0,
  acid: 1,
};

const ABSORB: Record<FibreId, number> = {
  cotton: 1,
  wool: 0.72,
  nylon: 0.12,
  polyester: 0.08,
  plastic: 0.02,
};

const FRACTIONS = [
  { t: 40, name: "Petroleum gas / LPG" },
  { t: 80, name: "Petrol" },
  { t: 180, name: "Kerosene" },
  { t: 280, name: "Diesel" },
  { t: 370, name: "Lubricating oil" },
  { t: 450, name: "Paraffin wax" },
  { t: 520, name: "Bitumen" },
];

export function createSim(lab: LabId): AnySim {
  if (isExtraLab(lab)) return createExtraSim(lab);
  switch (lab) {
    case "fibres":
      return { fibre: "cotton", wet: 0, stretch: 0, heat: 0, soaked: {}, heated: {} };
    case "rusting":
      return { days: 0, salt: false };
    case "displacement":
      return { metal: "zn", solution: "cuso4", dipped: false, progress: 0, sawYes: false, sawNo: false };
    case "fuels":
      return { years: 0, temp: 80, sawYears: false, fractionsSeen: [] };
    case "combustion":
      return {
        lit: true,
        everLit: true,
        glass: false,
        oxygen: 1,
        fuel: 1,
        probed: { inner: false, middle: false, outer: false },
        smothered: false,
        measuring: null,
      };
    case "electrolyte":
      return { liquid: "distilled", power: false, plating: false, plate: 0, tested: {} };
  }
}

function reacts(metal: MetalId, solution: SolutionId): boolean {
  return REACTIVITY[metal] > REACTIVITY[ION[solution]];
}

export function rustAmount(sim: RustingSim, tube: "a" | "b" | "c"): number {
  const air = tube === "b" ? 0.02 : 1;
  const water = tube === "c" ? 0.02 : 1;
  const salt = tube === "a" && sim.salt ? 2.4 : 1;
  const k = 0.22 * air * water * salt;
  return 1 - Math.exp(-k * sim.days);
}

export function combustionTemps(sim: CombustionSim): { inner: number; middle: number; outer: number } {
  if (!sim.lit) return { inner: 28, middle: 28, outer: 28 };
  const k = sim.oxygen * (0.5 + 0.5 * sim.fuel);
  return {
    inner: Math.round(28 + 370 * k),
    middle: Math.round(28 + 780 * k),
    outer: Math.round(28 + 1370 * k),
  };
}

export function currentFraction(temp: number): (typeof FRACTIONS)[number] {
  let pick = FRACTIONS[0];
  for (const f of FRACTIONS) {
    if (temp >= f.t - 20) pick = f;
  }
  return pick;
}

export function fuelReserves(years: number): { coal: number; oil: number; gas: number } {
  return {
    coal: Math.max(0, 1 - years / 220),
    oil: Math.max(0, 1 - years / 55),
    gas: Math.max(0, 1 - years / 70),
  };
}

export function proofReady(lab: LabId, sim: AnySim): boolean {
  if (isExtraLab(lab)) return extraProof(lab, sim as ExtraSim);
  switch (lab) {
    case "fibres": {
      const s = sim as FibresSim;
      const soaked = Object.values(s.soaked).filter(Boolean).length;
      const heated = Object.values(s.heated).filter(Boolean).length;
      return soaked >= 2 && heated >= 1;
    }
    case "rusting":
      return (sim as RustingSim).days >= 7;
    case "displacement": {
      const s = sim as DisplacementSim;
      return s.sawYes && s.sawNo;
    }
    case "fuels": {
      const s = sim as FuelsSim;
      return s.sawYears && s.fractionsSeen.length >= 2;
    }
    case "combustion": {
      const s = sim as CombustionSim;
      const all = s.probed.inner && s.probed.middle && s.probed.outer;
      return all && s.smothered;
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      const values = Object.entries(s.tested).filter(([, v]) => v).map(([k]) => k as LiquidId);
      const yes = values.some((id) => CONDUCT[id] >= 0.5);
      const no = values.some((id) => CONDUCT[id] < 0.15);
      return yes && no;
    }
  }
}

export function applyAction(lab: LabId, sim: AnySim, action: string, value?: number | string): AnySim {
  if (isExtraLab(lab)) return extraApply(lab, sim as ExtraSim, action, value);
  switch (lab) {
    case "fibres": {
      const s = { ...(sim as FibresSim), soaked: { ...(sim as FibresSim).soaked }, heated: { ...(sim as FibresSim).heated } };
      if (action === "fibre" && typeof value === "string") {
        s.fibre = value as FibreId;
        s.wet = 0;
        s.stretch = 0;
        s.heat = 0;
      }
      if (action === "soak") {
        s.wet = 1;
        s.soaked[s.fibre] = true;
      }
      if (action === "stretch") s.stretch = 1;
      if (action === "heat") {
        s.heat = 1;
        s.heated[s.fibre] = true;
      }
      if (action === "reset") return createSim("fibres");
      return s;
    }
    case "rusting": {
      const s = { ...(sim as RustingSim) };
      if (action === "days" && typeof value === "number") s.days = value;
      if (action === "salt") s.salt = !s.salt;
      if (action === "reset") return createSim("rusting");
      return s;
    }
    case "displacement": {
      const s = { ...(sim as DisplacementSim) };
      if (action === "metal" && typeof value === "string") {
        s.metal = value as MetalId;
        s.dipped = false;
        s.progress = 0;
      }
      if (action === "solution" && typeof value === "string") {
        s.solution = value as SolutionId;
        s.dipped = false;
        s.progress = 0;
      }
      if (action === "dip") {
        s.dipped = true;
        s.progress = 0.02;
        if (reacts(s.metal, s.solution)) s.sawYes = true;
        else s.sawNo = true;
      }
      if (action === "reset") return createSim("displacement");
      return s;
    }
    case "fuels": {
      const s = { ...(sim as FuelsSim), fractionsSeen: [...(sim as FuelsSim).fractionsSeen] };
      if (action === "years" && typeof value === "number") {
        s.years = value;
        if (value >= 20) s.sawYears = true;
      }
      if (action === "temp" && typeof value === "number") {
        s.temp = value;
        const idx = FRACTIONS.indexOf(currentFraction(value));
        if (!s.fractionsSeen.includes(idx)) s.fractionsSeen.push(idx);
      }
      if (action === "reset") return createSim("fuels");
      return s;
    }
    case "combustion": {
      const s = {
        ...(sim as CombustionSim),
        probed: { ...(sim as CombustionSim).probed },
      };
      if (action === "light" && s.fuel > 0.05 && s.oxygen > 0.2) {
        s.lit = true;
        s.everLit = true;
      }
      if (action === "cover") s.glass = true;
      if (action === "uncover") s.glass = false;
      if (action === "inner" || action === "middle" || action === "outer") {
        s.measuring = action;
        if (s.lit || s.everLit) s.probed[action] = true;
      }
      if (action === "reset") return createSim("combustion");
      return s;
    }
    case "electrolyte": {
      const s = { ...(sim as ElectrolyteSim), tested: { ...(sim as ElectrolyteSim).tested } };
      if (action === "liquid" && typeof value === "string") {
        s.liquid = value as LiquidId;
        s.plating = false;
        if (s.power) s.tested[s.liquid] = true;
      }
      if (action === "power") {
        s.power = !s.power;
        if (s.power) s.tested[s.liquid] = true;
      }
      if (action === "plate") {
        s.plating = true;
        s.liquid = "salt";
        s.power = true;
        s.tested.salt = true;
      }
      if (action === "reset") return createSim("electrolyte");
      return s;
    }
  }
}

export function stepSim(lab: LabId, sim: AnySim, dt: number): AnySim {
  if (isExtraLab(lab)) return sim;
  switch (lab) {
    case "fibres": {
      const s = { ...(sim as FibresSim) };
      if (s.wet > 0) s.wet = Math.max(0, s.wet - dt * 0.04 * (1.2 - ABSORB[s.fibre]));
      if (s.stretch > 0) s.stretch = Math.max(0, s.stretch - dt * 0.35);
      if (s.heat > 0) s.heat = Math.max(0, s.heat - dt * 0.2);
      return s;
    }
    case "displacement": {
      const s = { ...(sim as DisplacementSim) };
      if (s.dipped && reacts(s.metal, s.solution)) s.progress = Math.min(1, s.progress + dt * 0.35);
      else if (s.dipped) s.progress = Math.min(0.12, s.progress + dt * 0.1);
      return s;
    }
    case "combustion": {
      const s = { ...(sim as CombustionSim), probed: { ...(sim as CombustionSim).probed } };
      if (s.glass) s.oxygen = Math.max(0, s.oxygen - dt * 0.22);
      else s.oxygen = Math.min(1, s.oxygen + dt * 0.45);
      if (s.lit) s.fuel = Math.max(0, s.fuel - dt * 0.003 * Math.max(0.15, s.oxygen));
      if (s.lit && (s.oxygen < 0.12 || s.fuel < 0.04)) {
        s.lit = false;
        if (s.glass && s.everLit) s.smothered = true;
      }
      return s;
    }
    case "electrolyte": {
      const s = { ...(sim as ElectrolyteSim) };
      if (s.plating && s.power) s.plate = Math.min(1, s.plate + dt * 0.12);
      return s;
    }
    default:
      return sim;
  }
}

function metersFor(lab: LabId, sim: AnySim, lang: Lang): Meter[] {
  const copy = labs[lab];
  switch (lab) {
    case "fibres": {
      const s = sim as FibresSim;
      return [
        { id: "wet", label: t(copy.controls.wet, lang), ratio: s.wet * ABSORB[s.fibre], tone: "oxygen" },
        { id: "stretch", label: t(copy.controls.stretch, lang), ratio: s.stretch, tone: "fuel" },
        { id: "heat", label: t(copy.controls.heat, lang), ratio: s.heat, tone: "heat" },
      ];
    }
    case "rusting": {
      const s = sim as RustingSim;
      return [
        { id: "a", label: t(copy.controls.tubeA, lang), ratio: rustAmount(s, "a"), tone: "rust" },
        { id: "b", label: t(copy.controls.tubeB, lang), ratio: rustAmount(s, "b"), tone: "rust" },
        { id: "c", label: t(copy.controls.tubeC, lang), ratio: rustAmount(s, "c"), tone: "rust" },
      ];
    }
    case "displacement": {
      const s = sim as DisplacementSim;
      const yes = reacts(s.metal, s.solution);
      return [
        { id: "rxn", label: t(copy.controls.rxn, lang), ratio: yes ? s.progress : 0, tone: "heat" },
        { id: "blue", label: "Cu²⁺", ratio: s.solution === "cuso4" ? 1 - (yes ? s.progress * 0.85 : 0) : 0.2, tone: "ions" },
      ];
    }
    case "fuels": {
      const s = sim as FuelsSim;
      const r = fuelReserves(s.years);
      return [
        { id: "coal", label: t(copy.controls.coal, lang), ratio: r.coal, tone: "heat" },
        { id: "oil", label: t(copy.controls.oil, lang), ratio: r.oil, tone: "fuel" },
        { id: "gas", label: t(copy.controls.gas, lang), ratio: r.gas, tone: "oxygen" },
      ];
    }
    case "combustion": {
      const s = sim as CombustionSim;
      const temps = combustionTemps(s);
      return [
        { id: "inner", label: t(copy.controls.innerT, lang), ratio: temps.inner / 1400, tone: "fuel" },
        { id: "middle", label: t(copy.controls.middleT, lang), ratio: temps.middle / 1400, tone: "heat" },
        { id: "outer", label: t(copy.controls.outerT, lang), ratio: temps.outer / 1400, tone: "oxygen" },
      ];
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      const c = s.power ? CONDUCT[s.liquid] : 0;
      return [
        { id: "ions", label: t(copy.proveKicker, lang), ratio: c, tone: "ions" },
        { id: "plate", label: t(copy.controls.plating, lang), ratio: s.plate, tone: "heat" },
      ];
    }
    default:
      return [];
  }
}

function statsFor(lab: LabId, sim: AnySim, lang: Lang): Stat[] {
  const copy = labs[lab];
  switch (lab) {
    case "fibres": {
      const s = sim as FibresSim;
      return [
        { id: "fibre", label: t(copy.controls.soak, lang), value: t(copy.choices[s.fibre] ?? copy.controls.soak, lang) },
        { id: "water", label: t(copy.controls.wet, lang), value: `${Math.round(s.wet * ABSORB[s.fibre] * 100)}%` },
        { id: "heat", label: t(copy.controls.heat, lang), value: s.heat > 0.2 ? (s.fibre === "cotton" || s.fibre === "wool" ? t(copy.controls.char, lang) : t(copy.controls.melt, lang)) : "—" },
      ];
    }
    case "rusting": {
      const s = sim as RustingSim;
      return [
        { id: "days", label: t(copy.controls.days, lang), value: s.days.toFixed(1) },
        { id: "a", label: "A", value: `${Math.round(rustAmount(s, "a") * 100)}%` },
        { id: "salt", label: t(copy.controls.salt, lang), value: s.salt ? t(copy.controls.saltOn, lang) : t(copy.controls.saltOff, lang) },
      ];
    }
    case "displacement": {
      const s = sim as DisplacementSim;
      return [
        { id: "metal", label: t(copy.controls.metal, lang), value: t(copy.controls[s.metal], lang) },
        { id: "sol", label: t(copy.controls.solution, lang), value: t(copy.controls[s.solution], lang) },
        { id: "rxn", label: "Δ", value: s.dipped ? (reacts(s.metal, s.solution) ? `${Math.round(s.progress * 100)}%` : "0%") : "—" },
      ];
    }
    case "fuels": {
      const s = sim as FuelsSim;
      const r = fuelReserves(s.years);
      const f = currentFraction(s.temp);
      return [
        { id: "years", label: t(copy.controls.years, lang), value: `${Math.round(s.years)}` },
        { id: "oil", label: t(copy.controls.oil, lang), value: `${Math.round(r.oil * 100)}%` },
        { id: "frac", label: t(copy.controls.tower, lang), value: f.name },
      ];
    }
    case "combustion": {
      const s = sim as CombustionSim;
      const temps = combustionTemps(s);
      const zone = s.measuring ?? "outer";
      return [
        { id: "o2", label: "O₂", value: `${Math.round(s.oxygen * 100)}%` },
        { id: "fuel", label: "Fuel", value: `${Math.round(s.fuel * 100)}%` },
        { id: "t", label: t(copy.controls[zone === "inner" ? "innerT" : zone === "middle" ? "middleT" : "outerT"], lang), value: `${temps[zone]} °C` },
      ];
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      const c = s.power ? CONDUCT[s.liquid] : 0;
      return [
        { id: "liq", label: t(copy.controls.liquid, lang), value: t(copy.controls[s.liquid], lang) },
        { id: "glow", label: "LED", value: `${Math.round(c * 100)}%` },
        { id: "plate", label: t(copy.controls.plating, lang), value: `${Math.round(s.plate * 100)}%` },
      ];
    }
    default:
      return [];
  }
}

function explainFor(lab: LabId, sim: AnySim, lang: Lang): string {
  const copy = labs[lab];
  switch (lab) {
    case "fibres": {
      const s = sim as FibresSim;
      if (s.fibre === "nylon" || s.fibre === "polyester") return t(copy.explains.nylon, lang);
      if (s.fibre === "plastic") return t(copy.explains.plastic, lang);
      return t(copy.explains.cotton, lang);
    }
    case "rusting": {
      const s = sim as RustingSim;
      return s.salt ? t(copy.explains.salt, lang) : t(copy.explains.week, lang);
    }
    case "displacement": {
      const s = sim as DisplacementSim;
      if (!s.dipped) return "";
      return reacts(s.metal, s.solution) ? t(copy.explains.yes, lang) : t(copy.explains.no, lang);
    }
    case "fuels":
      return t(copy.explains.fraction, lang);
    case "combustion": {
      const s = sim as CombustionSim;
      if (s.smothered || (!s.lit && s.glass && s.everLit)) return t(copy.explains.smother, lang);
      return t(copy.explains.zones, lang);
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      if (s.plating) return t(copy.explains.plate, lang);
      const c = s.power ? CONDUCT[s.liquid] : 0;
      return c >= 0.2 ? t(copy.explains.glow, lang) : t(copy.explains.dark, lang);
    }
    default:
      return "";
  }
}

function statusFor(lab: LabId, sim: AnySim, lang: Lang): string {
  const copy = labs[lab];
  switch (lab) {
    case "combustion": {
      const s = sim as CombustionSim;
      if (s.lit) return t(copy.controls.light, lang);
      if (s.glass) return t(copy.controls.cover, lang);
      return t(copy.controls.uncover, lang);
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      return s.power ? t(copy.controls.power, lang) : t(copy.controls.powerOff, lang);
    }
    case "displacement": {
      const s = sim as DisplacementSim;
      return s.dipped ? t(copy.controls.dip, lang) : t(copy.testKicker, lang);
    }
    default:
      return t(copy.job, lang);
  }
}

function formulaLive(lab: LabId, sim: AnySim): string {
  switch (lab) {
    case "combustion": {
      const s = sim as CombustionSim;
      const temps = combustionTemps(s);
      return `inner ${temps.inner} °C · middle ${temps.middle} °C · outer ${temps.outer} °C`;
    }
    case "displacement": {
      const s = sim as DisplacementSim;
      if (s.metal === "zn" && s.solution === "cuso4") return "Zn + CuSO₄ → ZnSO₄ + Cu";
      if (s.metal === "fe" && s.solution === "cuso4") return "Fe + CuSO₄ → FeSO₄ + Cu";
      if (s.metal === "zn" && s.solution === "feso4") return "Zn + FeSO₄ → ZnSO₄ + Fe";
      return "No displacement";
    }
    case "fuels": {
      const s = sim as FuelsSim;
      return `${currentFraction(s.temp).name} · ${s.temp} °C`;
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      return s.plating ? "Cu²⁺ + 2e⁻ → Cu (on the key)" : `conductivity ${Math.round(CONDUCT[s.liquid] * 100)}%`;
    }
    case "rusting": {
      const s = sim as RustingSim;
      return `A ${Math.round(rustAmount(s, "a") * 100)}% · B ${Math.round(rustAmount(s, "b") * 100)}% · C ${Math.round(rustAmount(s, "c") * 100)}%`;
    }
    case "fibres": {
      const s = sim as FibresSim;
      return `${s.fibre} · water ${Math.round(ABSORB[s.fibre] * 100)}%`;
    }
    default:
      return "";
  }
}

export function liveView(lab: LabId, sim: AnySim, lang: Lang): LiveView {
  if (isExtraLab(lab)) return extraLiveView(lab, sim as ExtraSim, lang);
  return {
    status: statusFor(lab, sim, lang),
    stats: statsFor(lab, sim, lang),
    meters: metersFor(lab, sim, lang),
    explain: explainFor(lab, sim, lang),
    proofReady: proofReady(lab, sim),
    formulaLive: formulaLive(lab, sim),
  };
}

export function conducts(liquid: LiquidId): number {
  return CONDUCT[liquid];
}

export function doesReact(metal: MetalId, solution: SolutionId): boolean {
  return reacts(metal, solution);
}

export function absorbOf(fibre: FibreId): number {
  return ABSORB[fibre];
}

