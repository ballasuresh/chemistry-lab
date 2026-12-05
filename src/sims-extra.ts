import { labs } from "./i18n";
import {
  biologyApply,
  biologyLiveView,
  biologyProof,
  biologyTodos,
  createBiologySim,
  type BiologySim,
} from "./biology-sims";
import type { ExtraLabId, LiveView, Meter, Stat } from "./types";
import type { Lang } from "./types";
import { isBiologyLab } from "./types";
import { t } from "./util";

export interface PercentSim {
  cp: number;
  sp: number;
  sawProfit: boolean;
  sawLoss: boolean;
}
export interface InterestSim {
  principal: number;
  rate: number;
  time: number;
  sawYears: boolean;
  sawRate: boolean;
}
export interface ProportionSim {
  mode: "direct" | "inverse";
  count: number;
  sawDirect: boolean;
  sawInverse: boolean;
}
export interface MensurationSim {
  length: number;
  breadth: number;
  height: number;
  sawCube: boolean;
  sawCuboid: boolean;
}
export interface GraphSim {
  slope: number;
  intercept: number;
  sawUp: boolean;
  sawDown: boolean;
}
export interface ExponentSim {
  base: number;
  power: number;
  sawSquare: boolean;
  sawCube: boolean;
}
export interface PressureSim {
  force: number;
  area: number;
  sawWide: boolean;
  sawSharp: boolean;
}
export interface FrictionSim {
  surface: "ice" | "wood" | "sand";
  push: number;
  sawSmooth: boolean;
  sawRough: boolean;
}
export interface SoundSim {
  amp: number;
  freq: number;
  sawLoud: boolean;
  sawHigh: boolean;
}
export interface LightSim {
  angle: number;
  sawSmall: boolean;
  sawLarge: boolean;
}
export interface ChargeSim {
  left: "+" | "-";
  right: "+" | "-";
  sawRepel: boolean;
  sawAttract: boolean;
}
export interface StarsSim {
  body: "moon" | "sun" | "ursa" | "jupiter";
  phase: number;
  sawMoon: boolean;
  sawStar: boolean;
  sawPlanet: boolean;
}

export type ExtraSim =
  | BiologySim
  | PercentSim
  | InterestSim
  | ProportionSim
  | MensurationSim
  | GraphSim
  | ExponentSim
  | PressureSim
  | FrictionSim
  | SoundSim
  | LightSim
  | ChargeSim
  | StarsSim;

const FRICTION = { ice: 0.08, wood: 0.42, sand: 0.86 };

export function createExtraSim(lab: ExtraLabId): ExtraSim {
  if (isBiologyLab(lab)) return createBiologySim(lab);
  switch (lab) {
    case "percent":
      return { cp: 80, sp: 80, sawProfit: false, sawLoss: false };
    case "interest":
      return { principal: 1000, rate: 5, time: 1, sawYears: false, sawRate: false };
    case "proportion":
      return { mode: "direct", count: 4, sawDirect: false, sawInverse: false };
    case "mensuration":
      return { length: 4, breadth: 2, height: 2, sawCube: false, sawCuboid: false };
    case "graph":
      return { slope: 0, intercept: 0, sawUp: false, sawDown: false };
    case "exponents":
      return { base: 2, power: 1, sawSquare: false, sawCube: false };
    case "pressure":
      return { force: 40, area: 8, sawWide: false, sawSharp: false };
    case "friction":
      return { surface: "wood", push: 60, sawSmooth: false, sawRough: false };
    case "sound":
      return { amp: 30, freq: 220, sawLoud: false, sawHigh: false };
    case "light":
      return { angle: 40, sawSmall: false, sawLarge: false };
    case "charge":
      return { left: "+", right: "+", sawRepel: false, sawAttract: false };
    case "stars":
      return { body: "moon", phase: 4, sawMoon: false, sawStar: false, sawPlanet: false };
  }
}

export function profitOf(sim: PercentSim): number {
  return sim.sp - sim.cp;
}

export function profitPercent(sim: PercentSim): number {
  if (sim.cp <= 0) return 0;
  return (profitOf(sim) / sim.cp) * 100;
}

export function simpleInterest(sim: InterestSim): number {
  return (sim.principal * sim.rate * sim.time) / 100;
}

export function proportionValue(sim: ProportionSim): number {
  return sim.mode === "direct" ? 20 * sim.count : 24 / sim.count;
}

export function boxVolume(sim: MensurationSim): number {
  return sim.length * sim.breadth * sim.height;
}

export function boxArea(sim: MensurationSim): number {
  const { length: l, breadth: b, height: h } = sim;
  return 2 * (l * b + b * h + h * l);
}

export function powerValue(sim: ExponentSim): number {
  return sim.base ** sim.power;
}

export function pressureValue(sim: PressureSim): number {
  return sim.area <= 0 ? 0 : sim.force / sim.area;
}

export function slideOf(sim: FrictionSim): number {
  return (sim.push / 100) * (1 - FRICTION[sim.surface]);
}

export function moonLitRatio(phase: number): number {
  const p = ((Math.round(phase) % 8) + 8) % 8;
  return [0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25][p] ?? 0;
}

export function moonPhaseName(phase: number): string {
  const p = ((Math.round(phase) % 8) + 8) % 8;
  return ["new", "crescent", "quarter", "gibbous", "full", "gibbous", "quarter", "crescent"][p] ?? "new";
}

function num(value: number): number {
  return Math.round(value);
}

export function extraApply(lab: ExtraLabId, sim: ExtraSim, action: string, value?: number | string): ExtraSim {
  if (isBiologyLab(lab)) return biologyApply(lab, sim as BiologySim, action, value);
  if (action === "reset") return createExtraSim(lab);
  switch (lab) {
    case "percent": {
      const s = { ...(sim as PercentSim) };
      if (action === "cp" && typeof value === "number") s.cp = value;
      if (action === "sp" && typeof value === "number") s.sp = value;
      if (s.sp > s.cp) s.sawProfit = true;
      if (s.sp < s.cp) s.sawLoss = true;
      return s;
    }
    case "interest": {
      const s = { ...(sim as InterestSim) };
      if (action === "principal" && typeof value === "number") s.principal = value;
      if (action === "rate" && typeof value === "number") s.rate = value;
      if (action === "time" && typeof value === "number") s.time = value;
      if (s.time >= 3) s.sawYears = true;
      if (s.rate >= 8) s.sawRate = true;
      return s;
    }
    case "proportion": {
      const s = { ...(sim as ProportionSim) };
      if ((value === "direct" || value === "inverse") && action === "mode") {
        s.mode = value;
        if (value === "direct") s.sawDirect = true;
        if (value === "inverse") s.sawInverse = true;
      }
      if (action === "count" && typeof value === "number") s.count = value;
      return s;
    }
    case "mensuration": {
      const s = { ...(sim as MensurationSim) };
      if (action === "length" && typeof value === "number") s.length = value;
      if (action === "breadth" && typeof value === "number") s.breadth = value;
      if (action === "height" && typeof value === "number") s.height = value;
      const cube = s.length === s.breadth && s.breadth === s.height;
      if (cube) s.sawCube = true;
      if (!cube) s.sawCuboid = true;
      return s;
    }
    case "graph": {
      const s = { ...(sim as GraphSim) };
      if (action === "slope" && typeof value === "number") s.slope = value;
      if (action === "intercept" && typeof value === "number") s.intercept = value;
      if (s.slope >= 1) s.sawUp = true;
      if (s.slope <= -1) s.sawDown = true;
      return s;
    }
    case "exponents": {
      const s = { ...(sim as ExponentSim) };
      if (action === "base" && typeof value === "number") s.base = value;
      if (action === "power" && typeof value === "number") s.power = value;
      if (s.power === 2) s.sawSquare = true;
      if (s.power === 3) s.sawCube = true;
      return s;
    }
    case "pressure": {
      const s = { ...(sim as PressureSim) };
      if (action === "force" && typeof value === "number") s.force = value;
      if (action === "area" && typeof value === "number") s.area = value;
      if (s.area >= 14) s.sawWide = true;
      if (s.area <= 3) s.sawSharp = true;
      return s;
    }
    case "friction": {
      const s = { ...(sim as FrictionSim) };
      if ((value === "ice" || value === "wood" || value === "sand") && action === "surface") {
        s.surface = value;
        if (value === "ice") s.sawSmooth = true;
        if (value === "sand") s.sawRough = true;
      }
      if (action === "push" && typeof value === "number") s.push = value;
      return s;
    }
    case "sound": {
      const s = { ...(sim as SoundSim) };
      if (action === "amp" && typeof value === "number") s.amp = value;
      if (action === "freq" && typeof value === "number") s.freq = value;
      if (s.amp >= 70) s.sawLoud = true;
      if (s.freq >= 650) s.sawHigh = true;
      return s;
    }
    case "light": {
      const s = { ...(sim as LightSim) };
      if (action === "angle" && typeof value === "number") s.angle = value;
      if (s.angle <= 25) s.sawSmall = true;
      if (s.angle >= 65) s.sawLarge = true;
      return s;
    }
    case "charge": {
      const s = { ...(sim as ChargeSim) };
      if ((value === "+" || value === "-") && (action === "left" || action === "right")) {
        if (action === "left") s.left = value;
        if (action === "right") s.right = value;
        if (s.left === s.right) s.sawRepel = true;
        else s.sawAttract = true;
      }
      return s;
    }
    case "stars": {
      const s = { ...(sim as StarsSim) };
      if (
        (value === "moon" || value === "sun" || value === "ursa" || value === "jupiter") &&
        action === "body"
      ) {
        s.body = value;
        if (value === "moon") s.sawMoon = true;
        if (value === "sun" || value === "ursa") s.sawStar = true;
        if (value === "jupiter") s.sawPlanet = true;
      }
      if (action === "phase" && typeof value === "number") {
        s.phase = value;
        s.body = "moon";
        s.sawMoon = true;
      }
      return s;
    }
  }
}

export function extraProof(lab: ExtraLabId, sim: ExtraSim): boolean {
  if (isBiologyLab(lab)) return biologyProof(lab, sim as BiologySim);
  switch (lab) {
    case "percent": {
      const s = sim as PercentSim;
      return s.sawProfit && s.sawLoss;
    }
    case "interest": {
      const s = sim as InterestSim;
      return s.sawYears && s.sawRate;
    }
    case "proportion": {
      const s = sim as ProportionSim;
      return s.sawDirect && s.sawInverse;
    }
    case "mensuration": {
      const s = sim as MensurationSim;
      return s.sawCube && s.sawCuboid;
    }
    case "graph": {
      const s = sim as GraphSim;
      return s.sawUp && s.sawDown;
    }
    case "exponents": {
      const s = sim as ExponentSim;
      return s.sawSquare && s.sawCube;
    }
    case "pressure": {
      const s = sim as PressureSim;
      return s.sawWide && s.sawSharp;
    }
    case "friction": {
      const s = sim as FrictionSim;
      return s.sawSmooth && s.sawRough;
    }
    case "sound": {
      const s = sim as SoundSim;
      return s.sawLoud && s.sawHigh;
    }
    case "light": {
      const s = sim as LightSim;
      return s.sawSmall && s.sawLarge;
    }
    case "charge": {
      const s = sim as ChargeSim;
      return s.sawRepel && s.sawAttract;
    }
    case "stars": {
      const s = sim as StarsSim;
      return s.sawMoon && s.sawStar && s.sawPlanet;
    }
  }
}

export function extraTodos(lab: ExtraLabId, sim: ExtraSim): { id: keyof typeof import("./i18n").shell.todos; done: boolean }[] {
  if (isBiologyLab(lab)) return biologyTodos(lab, sim as BiologySim);
  switch (lab) {
    case "percent": {
      const s = sim as PercentSim;
      return [
        { id: "profit", done: s.sawProfit },
        { id: "loss", done: s.sawLoss },
      ];
    }
    case "interest": {
      const s = sim as InterestSim;
      return [
        { id: "years3", done: s.sawYears },
        { id: "rate8", done: s.sawRate },
      ];
    }
    case "proportion": {
      const s = sim as ProportionSim;
      return [
        { id: "direct", done: s.sawDirect },
        { id: "inverse", done: s.sawInverse },
      ];
    }
    case "mensuration": {
      const s = sim as MensurationSim;
      return [
        { id: "cube", done: s.sawCube },
        { id: "cuboid", done: s.sawCuboid },
      ];
    }
    case "graph": {
      const s = sim as GraphSim;
      return [
        { id: "slopeUp", done: s.sawUp },
        { id: "slopeDown", done: s.sawDown },
      ];
    }
    case "exponents": {
      const s = sim as ExponentSim;
      return [
        { id: "square", done: s.sawSquare },
        { id: "cubePow", done: s.sawCube },
      ];
    }
    case "pressure": {
      const s = sim as PressureSim;
      return [
        { id: "wide", done: s.sawWide },
        { id: "sharp", done: s.sawSharp },
      ];
    }
    case "friction": {
      const s = sim as FrictionSim;
      return [
        { id: "ice", done: s.sawSmooth },
        { id: "sand", done: s.sawRough },
      ];
    }
    case "sound": {
      const s = sim as SoundSim;
      return [
        { id: "loud", done: s.sawLoud },
        { id: "high", done: s.sawHigh },
      ];
    }
    case "light": {
      const s = sim as LightSim;
      return [
        { id: "smallAng", done: s.sawSmall },
        { id: "largeAng", done: s.sawLarge },
      ];
    }
    case "charge": {
      const s = sim as ChargeSim;
      return [
        { id: "repel", done: s.sawRepel },
        { id: "attract", done: s.sawAttract },
      ];
    }
    case "stars": {
      const s = sim as StarsSim;
      return [
        { id: "moonPhase", done: s.sawMoon },
        { id: "solarBody", done: s.sawStar && s.sawPlanet },
      ];
    }
  }
}

function clamp(n: number): number {
  return Math.max(0, Math.min(1, n));
}

function money(n: number): string {
  return `₹${num(n)}`;
}

export function extraLiveView(lab: ExtraLabId, sim: ExtraSim, lang: Lang): LiveView {
  if (isBiologyLab(lab)) return biologyLiveView(lab, sim as BiologySim, lang);
  const copy = labs[lab];
  const c = copy.controls;
  let status = t(copy.job, lang);
  let explain = "";
  let formulaLive = "";
  let stats: Stat[] = [];
  let meters: Meter[] = [];

  switch (lab) {
    case "percent": {
      const s = sim as PercentSim;
      const pct = profitPercent(s);
      const word = pct > 0 ? "Profit" : pct < 0 ? "Loss" : "Even";
      status = `${word} ${Math.abs(pct).toFixed(1)}%`;
      explain = pct > 0 ? t(copy.explains.gain, lang) : pct < 0 ? t(copy.explains.drop, lang) : t(copy.explains.even, lang);
      formulaLive = `${word} = ${money(Math.abs(profitOf(s)))} · ${Math.abs(pct).toFixed(1)}%`;
      stats = [
        { id: "cp", label: t(c.cp, lang), value: money(s.cp) },
        { id: "sp", label: t(c.sp, lang), value: money(s.sp) },
        { id: "result", label: t(c.result, lang), value: `${Math.abs(pct).toFixed(1)}%` },
      ];
      meters = [
        { id: "cp", label: t(c.cp, lang), ratio: clamp(s.cp / 200), tone: "fuel" },
        { id: "sp", label: t(c.sp, lang), ratio: clamp(s.sp / 200), tone: pct >= 0 ? "oxygen" : "heat" },
      ];
      break;
    }
    case "interest": {
      const s = sim as InterestSim;
      const si = simpleInterest(s);
      status = `${t(c.si, lang)} ${money(si)}`;
      explain = t(copy.explains.line, lang);
      formulaLive = `SI = (${num(s.principal)} × ${num(s.rate)} × ${num(s.time)}) / 100 = ${money(si)}`;
      stats = [
        { id: "p", label: t(c.principal, lang), value: money(s.principal) },
        { id: "si", label: t(c.si, lang), value: money(si) },
        { id: "amt", label: t(c.amount, lang), value: money(s.principal + si) },
      ];
      meters = [
        { id: "si", label: t(c.si, lang), ratio: clamp(si / s.principal), tone: "heat" },
        { id: "amt", label: t(c.amount, lang), ratio: clamp((s.principal + si) / (s.principal * 3)), tone: "oxygen" },
      ];
      break;
    }
    case "proportion": {
      const s = sim as ProportionSim;
      const value = proportionValue(s);
      const unit = s.mode === "direct" ? "₹" : "";
      const suffix = s.mode === "direct" ? "" : " days";
      status = s.mode === "direct" ? t(c.direct, lang) : t(c.inverse, lang);
      explain = s.mode === "direct" ? t(copy.explains.direct, lang) : t(copy.explains.inverse, lang);
      formulaLive = s.mode === "direct" ? `cost = 20 × ${num(s.count)} = ₹${num(value)}` : `days = 24 / ${num(s.count)} = ${value.toFixed(1)}`;
      stats = [
        { id: "mode", label: t(c.result, lang), value: s.mode === "direct" ? "y/x = k" : "x×y = k" },
        { id: "n", label: t(c.count, lang), value: `${num(s.count)}` },
        { id: "out", label: t(c.result, lang), value: `${unit}${s.mode === "direct" ? num(value) : value.toFixed(1)}${suffix}` },
      ];
      meters = [
        {
          id: "out",
          label: t(c.result, lang),
          ratio: clamp(s.mode === "direct" ? s.count / 12 : 1 / s.count),
          tone: s.mode === "direct" ? "oxygen" : "heat",
        },
      ];
      break;
    }
    case "mensuration": {
      const s = sim as MensurationSim;
      const cube = s.length === s.breadth && s.breadth === s.height;
      status = cube ? "a³" : "l×b×h";
      explain = cube ? t(copy.explains.cube, lang) : t(copy.explains.cuboid, lang);
      formulaLive = `V = ${num(boxVolume(s))}    TSA = ${num(boxArea(s))}`;
      stats = [
        { id: "v", label: t(c.volume, lang), value: `${num(boxVolume(s))}` },
        { id: "a", label: t(c.tsa, lang), value: `${num(boxArea(s))}` },
        { id: "e", label: "l, b, h", value: `${num(s.length)}, ${num(s.breadth)}, ${num(s.height)}` },
      ];
      meters = [
        { id: "v", label: t(c.volume, lang), ratio: clamp(boxVolume(s) / 216), tone: "oxygen" },
        { id: "a", label: t(c.tsa, lang), ratio: clamp(boxArea(s) / 216), tone: "heat" },
      ];
      break;
    }
    case "graph": {
      const s = sim as GraphSim;
      const y = s.slope * 1 + s.intercept;
      status = `y = ${num(s.slope)}x + ${num(s.intercept)}`;
      explain = s.slope > 0 ? t(copy.explains.up, lang) : s.slope < 0 ? t(copy.explains.down, lang) : t(copy.explains.flat, lang);
      formulaLive = `x = 1 → y = ${y}`;
      stats = [
        { id: "m", label: t(c.slope, lang), value: `${num(s.slope)}` },
        { id: "c", label: t(c.intercept, lang), value: `${num(s.intercept)}` },
        { id: "y", label: t(c.line, lang), value: `${y}` },
      ];
      meters = [{ id: "m", label: t(c.slope, lang), ratio: clamp((s.slope + 3) / 6), tone: s.slope >= 0 ? "oxygen" : "heat" }];
      break;
    }
    case "exponents": {
      const s = sim as ExponentSim;
      const value = powerValue(s);
      status = `${num(s.base)}^${num(s.power)} = ${value}`;
      explain = s.power === 2 ? t(copy.explains.square, lang) : s.power === 3 ? t(copy.explains.cube, lang) : t(copy.explains.other, lang);
      formulaLive = `${num(s.base)}^${num(s.power)} = ${value}`;
      stats = [
        { id: "a", label: t(c.base, lang), value: `${num(s.base)}` },
        { id: "n", label: t(c.power, lang), value: `${num(s.power)}` },
        { id: "v", label: t(c.value, lang), value: `${value}` },
      ];
      meters = [{ id: "v", label: t(c.value, lang), ratio: clamp(value / 1024), tone: "heat" }];
      break;
    }
    case "pressure": {
      const s = sim as PressureSim;
      const p = pressureValue(s);
      status = `${p.toFixed(1)} N/cm²`;
      explain = s.area <= 4 ? t(copy.explains.sharp, lang) : s.area >= 14 ? t(copy.explains.wide, lang) : t(copy.explains.mid, lang);
      formulaLive = `P = ${num(s.force)} / ${num(s.area)} = ${p.toFixed(2)} N/cm²`;
      stats = [
        { id: "f", label: t(c.force, lang), value: `${num(s.force)} N` },
        { id: "a", label: t(c.area, lang), value: `${num(s.area)} cm²` },
        { id: "p", label: t(c.pressure, lang), value: `${p.toFixed(1)}` },
      ];
      meters = [{ id: "p", label: t(c.pressure, lang), ratio: clamp(p / 40), tone: "heat" }];
      break;
    }
    case "friction": {
      const s = sim as FrictionSim;
      const slide = slideOf(s);
      status = t(c[s.surface], lang);
      explain = s.surface === "sand" ? t(copy.explains.rough, lang) : s.surface === "ice" ? t(copy.explains.smooth, lang) : t(copy.explains.mid, lang);
      formulaLive = `${t(c[s.surface], lang)} · slide ${Math.round(slide * 100)}%`;
      stats = [
        { id: "s", label: t(c.travel, lang), value: `${Math.round(slide * 100)}%` },
        { id: "p", label: t(c.push, lang), value: `${num(s.push)}` },
        { id: "f", label: "μ", value: FRICTION[s.surface].toFixed(2) },
      ];
      meters = [{ id: "slide", label: t(c.travel, lang), ratio: clamp(slide), tone: "oxygen" }];
      break;
    }
    case "sound": {
      const s = sim as SoundSim;
      status = `${num(s.amp)} · ${num(s.freq)} Hz`;
      explain =
        s.amp >= 70 && s.freq >= 650
          ? t(copy.explains.both, lang)
          : s.amp >= 70
            ? t(copy.explains.loud, lang)
            : s.freq >= 650
              ? t(copy.explains.high, lang)
              : t(copy.explains.quiet, lang);
      formulaLive = `amplitude ${num(s.amp)} · frequency ${num(s.freq)} Hz`;
      stats = [
        { id: "a", label: t(c.amp, lang), value: `${num(s.amp)}` },
        { id: "f", label: t(c.freq, lang), value: `${num(s.freq)} Hz` },
        { id: "w", label: t(c.wave, lang), value: s.amp >= 70 ? "loud" : "soft" },
      ];
      meters = [
        { id: "a", label: t(c.amp, lang), ratio: clamp(s.amp / 100), tone: "heat" },
        { id: "f", label: t(c.freq, lang), ratio: clamp(s.freq / 1000), tone: "oxygen" },
      ];
      break;
    }
    case "light": {
      const s = sim as LightSim;
      status = `i = r = ${num(s.angle)}°`;
      explain = t(copy.explains.law, lang);
      formulaLive = `∠i = ${num(s.angle)}° · ∠r = ${num(s.angle)}°`;
      stats = [
        { id: "i", label: t(c.incidence, lang), value: `${num(s.angle)}°` },
        { id: "r", label: t(c.reflection, lang), value: `${num(s.angle)}°` },
        { id: "n", label: t(c.angle, lang), value: "normal" },
      ];
      meters = [{ id: "a", label: t(c.angle, lang), ratio: clamp(s.angle / 90), tone: "heat" }];
      break;
    }
    case "charge": {
      const s = sim as ChargeSim;
      const same = s.left === s.right;
      status = same ? `${s.left}  ${s.right}` : `${s.left}  ${s.right}`;
      explain = !s.sawAttract && !s.sawRepel ? t(copy.explains.wait, lang) : same ? t(copy.explains.repel, lang) : t(copy.explains.attract, lang);
      formulaLive = same ? `${s.left} and ${s.right} repel` : `${s.left} and ${s.right} attract`;
      stats = [
        { id: "l", label: t(c.left, lang), value: s.left },
        { id: "r", label: t(c.right, lang), value: s.right },
        { id: "p", label: t(c.pair, lang), value: same ? "repel" : "attract" },
      ];
      meters = [{ id: "gap", label: t(c.pair, lang), ratio: same ? 0.85 : 0.25, tone: same ? "heat" : "oxygen" }];
      break;
    }
    case "stars": {
      const s = sim as StarsSim;
      const lit = moonLitRatio(s.phase);
      if (s.body === "moon") {
        status = `${t(c.moon, lang)} · ${moonPhaseName(s.phase)}`;
        explain = lit <= 0.01 ? t(copy.explains.newMoon, lang) : lit >= 0.99 ? t(copy.explains.fullMoon, lang) : t(copy.explains.phase, lang);
        formulaLive = `lit ≈ ${(lit * 100).toFixed(0)}%`;
        stats = [
          { id: "body", label: t(c.focus, lang), value: t(c.moon, lang) },
          { id: "phase", label: t(c.phase, lang), value: String(Math.round(s.phase)) },
          { id: "lit", label: t(c.lit, lang), value: `${(lit * 100).toFixed(0)}%` },
        ];
        meters = [{ id: "lit", label: t(c.lit, lang), ratio: lit, tone: "oxygen" }];
      } else if (s.body === "sun") {
        status = t(c.sun, lang);
        explain = t(copy.explains.sun, lang);
        formulaLive = "own light";
        stats = [
          { id: "body", label: t(c.focus, lang), value: t(c.sun, lang) },
          { id: "light", label: t(c.lightKind, lang), value: t(c.ownLight, lang) },
        ];
        meters = [{ id: "glow", label: t(c.sun, lang), ratio: 1, tone: "heat" }];
      } else if (s.body === "ursa") {
        status = t(c.ursa, lang);
        explain = t(copy.explains.ursa, lang);
        formulaLive = "constellation";
        stats = [
          { id: "body", label: t(c.focus, lang), value: t(c.ursa, lang) },
          { id: "light", label: t(c.lightKind, lang), value: t(c.ownLight, lang) },
        ];
        meters = [{ id: "glow", label: t(c.ursa, lang), ratio: 0.7, tone: "oxygen" }];
      } else {
        status = t(c.jupiter, lang);
        explain = t(copy.explains.planet, lang);
        formulaLive = "reflected light · no twinkle";
        stats = [
          { id: "body", label: t(c.focus, lang), value: t(c.jupiter, lang) },
          { id: "light", label: t(c.lightKind, lang), value: t(c.reflectLight, lang) },
        ];
        meters = [{ id: "glow", label: t(c.jupiter, lang), ratio: 0.45, tone: "heat" }];
      }
      break;
    }
  }

  return { status, stats, meters, explain, proofReady: extraProof(lab, sim), formulaLive };
}
