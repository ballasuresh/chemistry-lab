import { labs } from "./i18n";
import { biologyTestControls } from "./biology-ui";
import type { BiologySim } from "./biology-sims";
import type {
  ChargeSim,
  ExponentSim,
  FrictionSim,
  GraphSim,
  InterestSim,
  LightSim,
  MensurationSim,
  PercentSim,
  PressureSim,
  ProportionSim,
  SoundSim,
  StarsSim,
} from "./sims-extra";
import type { ExtraSim } from "./sims-extra";
import type { ExtraLabId, Lang } from "./types";
import { isBiologyLab } from "./types";
import { esc, t } from "./util";

function slider(action: string, label: string, value: number, min: number, max: number, step: number): string {
  const shown = Number.isInteger(step) ? String(Math.round(value)) : value.toFixed(1);
  return `
    <div class="slider-block">
      <div class="slider-ends"><label for="x-${action}">${esc(label)}</label><span class="slider-value" id="readout-${action}">${shown}</span></div>
      <input id="x-${action}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-action="${action}" data-readout="readout-${action}" aria-label="${esc(label)}" />
    </div>`;
}

function chips(action: string, items: { id: string; label: string; on: boolean }[]): string {
  return `<div class="chip-row">${items
    .map(
      (item) =>
        `<button type="button" class="${item.on ? "selected" : ""}" data-action="${action}" data-value="${item.id}">${esc(item.label)}</button>`,
    )
    .join("")}</div>`;
}

export function extraTestControls(labId: ExtraLabId, sim: ExtraSim, lang: Lang): string {
  if (isBiologyLab(labId)) return biologyTestControls(labId, sim as BiologySim, lang);
  const c = labs[labId].controls;
  switch (labId) {
    case "percent": {
      const s = sim as PercentSim;
      return `${slider("cp", t(c.cp, lang), s.cp, 40, 200, 10)}${slider("sp", t(c.sp, lang), s.sp, 40, 200, 10)}`;
    }
    case "interest": {
      const s = sim as InterestSim;
      return `${slider("principal", t(c.principal, lang), s.principal, 500, 5000, 100)}${slider("rate", t(c.rate, lang), s.rate, 1, 20, 1)}${slider("time", t(c.time, lang), s.time, 1, 10, 1)}`;
    }
    case "proportion": {
      const s = sim as ProportionSim;
      return `
        ${chips("mode", [
          { id: "direct", label: t(c.direct, lang), on: s.mode === "direct" },
          { id: "inverse", label: t(c.inverse, lang), on: s.mode === "inverse" },
        ])}
        ${slider("count", t(c.count, lang), s.count, 1, 12, 1)}`;
    }
    case "mensuration": {
      const s = sim as MensurationSim;
      return `${slider("length", t(c.length, lang), s.length, 1, 6, 1)}${slider("breadth", t(c.breadth, lang), s.breadth, 1, 6, 1)}${slider("height", t(c.height, lang), s.height, 1, 6, 1)}`;
    }
    case "graph": {
      const s = sim as GraphSim;
      return `${slider("slope", t(c.slope, lang), s.slope, -3, 3, 1)}${slider("intercept", t(c.intercept, lang), s.intercept, -3, 3, 1)}`;
    }
    case "exponents": {
      const s = sim as ExponentSim;
      return `${slider("base", t(c.base, lang), s.base, 2, 6, 1)}${slider("power", t(c.power, lang), s.power, 1, 5, 1)}`;
    }
    case "pressure": {
      const s = sim as PressureSim;
      return `${slider("force", t(c.force, lang), s.force, 10, 100, 5)}${slider("area", t(c.area, lang), s.area, 1, 20, 1)}`;
    }
    case "friction": {
      const s = sim as FrictionSim;
      return `
        ${chips("surface", [
          { id: "ice", label: t(c.ice, lang), on: s.surface === "ice" },
          { id: "wood", label: t(c.wood, lang), on: s.surface === "wood" },
          { id: "sand", label: t(c.sand, lang), on: s.surface === "sand" },
        ])}
        ${slider("push", t(c.push, lang), s.push, 10, 100, 5)}`;
    }
    case "sound": {
      const s = sim as SoundSim;
      return `${slider("amp", t(c.amp, lang), s.amp, 10, 100, 5)}${slider("freq", t(c.freq, lang), s.freq, 100, 1000, 50)}`;
    }
    case "light": {
      const s = sim as LightSim;
      return slider("angle", t(c.angle, lang), s.angle, 10, 80, 1);
    }
    case "charge": {
      const s = sim as ChargeSim;
      const signs = [
        { id: "+", label: t(c.positive, lang) },
        { id: "-", label: t(c.negative, lang) },
      ];
      return `
        <p class="now">${esc(t(c.left, lang))}</p>
        ${chips(
          "left",
          signs.map((item) => ({ ...item, on: s.left === item.id })),
        )}
        <p class="now">${esc(t(c.right, lang))}</p>
        ${chips(
          "right",
          signs.map((item) => ({ ...item, on: s.right === item.id })),
        )}`;
    }
    case "stars": {
      const s = sim as StarsSim;
      const bodies = [
        { id: "moon", label: t(c.moon, lang) },
        { id: "sun", label: t(c.sun, lang) },
        { id: "ursa", label: t(c.ursa, lang) },
        { id: "jupiter", label: t(c.jupiter, lang) },
      ];
      return `
        <p class="now">${esc(t(c.focus, lang))}</p>
        ${chips(
          "body",
          bodies.map((item) => ({ ...item, on: s.body === item.id })),
        )}
        ${s.body === "moon" ? slider("phase", t(c.phase, lang), s.phase, 0, 7, 1) : ""}`;
    }
  }
}
