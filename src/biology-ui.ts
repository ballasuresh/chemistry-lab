import { BIOLOGY_LABS_COPY } from "./biology-i18n";
import type {
  CellSim,
  ConserveSim,
  CropsSim,
  MicrobesSim,
  PollutionSim,
  ReproduceSim,
  BiologySim,
} from "./biology-sims";
import type { BiologyLabId, Lang } from "./types";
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

export function biologyTestControls(labId: BiologyLabId, sim: BiologySim, lang: Lang): string {
  const c = BIOLOGY_LABS_COPY[labId].controls;
  switch (labId) {
    case "cell": {
      const s = sim as CellSim;
      return chips("kind", [
        { id: "plant", label: t(c.plant, lang), on: s.kind === "plant" },
        { id: "animal", label: t(c.animal, lang), on: s.kind === "animal" },
      ]);
    }
    case "microbes": {
      const s = sim as MicrobesSim;
      return chips("pick", [
        { id: "yogurt", label: t(c.yogurt, lang), on: s.pick === "yogurt" },
        { id: "yeast", label: t(c.yeast, lang), on: s.pick === "yeast" },
        { id: "flu", label: t(c.flu, lang), on: s.pick === "flu" },
      ]);
    }
    case "crops": {
      const s = sim as CropsSim;
      return slider("step", t(c.step, lang), s.step, 0, 5, 1);
    }
    case "reproduce": {
      const s = sim as ReproduceSim;
      return slider("stage", t(c.stage, lang), s.stage, 0, 3, 1);
    }
    case "conserve": {
      const s = sim as ConserveSim;
      return `${slider("trees", t(c.trees, lang), s.trees, 5, 100, 5)}${slider("protect", t(c.protect, lang), s.protect, 5, 100, 5)}`;
    }
    case "pollution": {
      const s = sim as PollutionSim;
      return `${slider("smoke", t(c.smoke, lang), s.smoke, 0, 100, 5)}${slider("dirty", t(c.dirty, lang), s.dirty, 0, 100, 5)}`;
    }
  }
}
