import { labs, shell } from "./i18n";
import { applyAction, createSim, liveView, stepSim } from "./sims";
import type { AnySim } from "./sims";
import type { LabId, Lang, LessonState, ProgressMap } from "./types";
import { isLabId, isLang, loadLang, loadProgress, minutesSince, report, saveLang, saveProgress, t } from "./util";
import { renderHeader, renderHub, renderPanel, scoreOf, todoState } from "./ui";
import { Viewport } from "./viewport";

function freshLesson(labId: LabId): LessonState {
  return {
    labId,
    phase: "predict",
    prediction: null,
    quizIndex: 0,
    answers: labs[labId].questions.map(() => null),
  };
}

export function startApp(root: HTMLElement): void {
  let lang: Lang = loadLang(window.location.search);
  let progress: ProgressMap = loadProgress();
  let lesson: LessonState | null = null;
  let sim: AnySim | null = null;
  let pending: string | null = null;
  let startedAt = Date.now();
  const params = new URLSearchParams(window.location.search);
  const initialLab = params.get("lab");
  if (isLabId(initialLab)) {
    lesson = freshLesson(initialLab);
    sim = createSim(initialLab);
  }

  root.innerHTML = `
    <div class="app" id="shell">
      <header id="header"></header>
      <div id="main"></div>
    </div>
  `;
  const header = root.querySelector("#header") as HTMLElement;
  const main = root.querySelector("#main") as HTMLElement;

  let viewport: Viewport | null = null;
  let lookHint: HTMLParagraphElement | null = null;
  let activeLab: LabId | null = null;
  let lastPanelLab: LabId | null = null;
  let lastPanelPhase: LessonState["phase"] | null = null;

  const setLang = (next: Lang) => {
    if (next === lang) return;
    lang = next;
    saveLang(lang);
    document.documentElement.lang = lang;
    paint(true);
  };

  const openLab = (id: LabId) => {
    lesson = freshLesson(id);
    sim = createSim(id);
    pending = null;
    startedAt = Date.now();
    const url = new URL(window.location.href);
    url.searchParams.set("lab", id);
    window.history.pushState({ lab: id }, "", url);
    report("started", { lab: id, grade: 8 });
    paint(true);
  };

  const goHub = () => {
    lesson = null;
    sim = null;
    pending = null;
    const url = new URL(window.location.href);
    url.searchParams.delete("lab");
    window.history.pushState({}, "", url);
    paint(true);
  };

  function paint(rebuildPanel: boolean): void {
    document.documentElement.lang = lang;
    const copy = lesson ? labs[lesson.labId] : null;
    document.title = copy ? `${tBrand()} — ${tTitle(copy)}` : `${tBrand()} — ${shell.classBand[lang]}`;
    header.innerHTML = renderHeader(lang, lesson);
    if (!lesson || !sim) {
      viewport?.dispose();
      viewport = null;
      activeLab = null;
      lastPanelLab = null;
      lastPanelPhase = null;
      main.className = "";
      main.innerHTML = renderHub(lang, progress);
      return;
    }
    if (!main.querySelector(".stage")) {
      main.className = "";
      main.innerHTML = `
        <main class="stage">
          <div class="viewport" id="viewport">
            <p class="look-hint" id="look-hint"></p>
          </div>
          <section class="panel" id="panel"></section>
        </main>`;
      const host = main.querySelector("#viewport") as HTMLElement;
      lookHint = main.querySelector("#look-hint") as HTMLParagraphElement;
      viewport?.dispose();
      viewport = new Viewport(host);
      viewport.onLook = () => {
        if (lookHint) lookHint.hidden = true;
      };
      viewport.onPick = (action, value) => {
        if (!lesson || !sim) return;
        if (lesson.phase !== "test" && lesson.phase !== "prove") return;
        sim = applyAction(lesson.labId, sim, action, value);
        viewport?.setSim(sim);
        paint(true);
      };
      activeLab = null;
    }
    if (activeLab !== lesson.labId) {
      viewport?.setLab(lesson.labId);
      activeLab = lesson.labId;
    }
    viewport?.setSim(sim);
    if (lookHint) {
      lookHint.textContent = tLook();
      lookHint.hidden = viewport?.mode !== "3d";
    }
    if (viewport) {
      viewport.canvas.setAttribute("aria-label", t(shell.a11y.canvas, lang));
    }
    const panel = main.querySelector("#panel") as HTMLElement;
    if (rebuildPanel) {
      const live = liveView(lesson.labId, sim, lang);
      const keepScroll = lastPanelLab === lesson.labId && lastPanelPhase === lesson.phase;
      const prev = panel.scrollTop;
      panel.innerHTML = renderPanel(lang, lesson, sim, live, pending, viewport?.mode === "2d");
      panel.scrollTop = keepScroll ? prev : 0;
      lastPanelLab = lesson.labId;
      lastPanelPhase = lesson.phase;
    }
  }

  function tBrand(): string {
    return lang === "te" ? "రసాయన ప్రయోగశాల" : lang === "hi" ? "रसायन प्रयोगशाला" : "Chemistry Lab";
  }
  function tTitle(copy: (typeof labs)[LabId]): string {
    return copy.title[lang];
  }
  function tLook(): string {
    return lang === "te"
      ? "చుట్టూ చూడడానికి చిత్రాన్ని లాగండి."
      : lang === "hi"
        ? "चारों ओर देखने के लिए चित्र को खींचें।"
        : "Drag the picture to look around.";
  }

  function updateLive(): void {
    if (!lesson || !sim) return;
    if (lesson.phase !== "test" && lesson.phase !== "prove") return;
    const panel = main.querySelector("#panel");
    if (!panel) return;
    const live = liveView(lesson.labId, sim, lang);
    const setText = (id: string, value: string) => {
      const el = panel.querySelector(`#${id}`);
      if (el && el.textContent !== value) el.textContent = value;
    };
    setText("status", live.status);
    setText("explain", live.explain);
    setText("formula-live", live.formulaLive);
    live.stats.forEach((stat) => setText(`stat-${stat.id}`, stat.value));
    live.meters.forEach((meter) => {
      const seg = panel.querySelector(`#seg-${meter.id}`) as HTMLElement | null;
      if (seg) seg.style.width = `${Math.max(0, Math.min(100, meter.ratio * 100))}%`;
      setText(`val-${meter.id}`, `${Math.round(meter.ratio * 100)}%`);
    });
    const proveBtn = panel.querySelector('[data-action="prove"]') as HTMLButtonElement | null;
    if (proveBtn) proveBtn.disabled = !live.proofReady;
    const need = panel.querySelector("#need-swing") as HTMLElement | null;
    if (need) need.hidden = live.proofReady;
    const ready = panel.querySelector("#ready-note") as HTMLElement | null;
    if (ready) ready.hidden = !live.proofReady;
    todoState(lesson.labId, sim).forEach((item) => {
      const row = panel.querySelector(`#todo-${item.id}`);
      if (!row) return;
      row.classList.toggle("is-done", item.done);
      const tick = row.querySelector(".tick");
      if (tick) tick.textContent = item.done ? "✓" : "";
    });
  }

  root.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const node = target.closest("[data-action], [data-choice], [data-option], [data-lang]");
    if (!node) return;
    const langBtn = (node as HTMLElement).dataset.lang;
    if (isLang(langBtn ?? null)) {
      setLang(langBtn as Lang);
      return;
    }
    const action = (node as HTMLElement).dataset.action;
    const choice = (node as HTMLElement).dataset.choice;
    const option = (node as HTMLElement).dataset.option;
    const value = (node as HTMLElement).dataset.value;

    if (action === "hub") {
      goHub();
      return;
    }
    if (action === "open" && isLabId(value ?? (node as HTMLElement).dataset.lab ?? null)) {
      openLab(((node as HTMLElement).dataset.lab as LabId) || (value as LabId));
      return;
    }
    if (!lesson || !sim) return;
    if (choice && lesson.phase === "predict") {
      pending = choice;
      paint(true);
      return;
    }
    if (option !== undefined && lesson.phase === "quiz") {
      const answers = [...lesson.answers];
      answers[lesson.quizIndex] = Number(option);
      lesson = { ...lesson, answers };
      paint(true);
      return;
    }
    if (action === "lock" && pending && lesson.phase === "predict") {
      lesson = { ...lesson, prediction: pending, phase: "test" };
      report("predicted", { lab: lesson.labId, prediction: pending, progress: 0.25 });
      paint(true);
      return;
    }
    if (action === "prove" && lesson.phase === "test" && liveView(lesson.labId, sim, lang).proofReady) {
      lesson = { ...lesson, phase: "prove" };
      paint(true);
      return;
    }
    if (action === "quiz" && lesson.phase === "prove") {
      lesson = { ...lesson, phase: "quiz", quizIndex: 0 };
      paint(true);
      return;
    }
    if (action === "next" && lesson.phase === "quiz") {
      const last = lesson.quizIndex >= labs[lesson.labId].questions.length - 1;
      if (last) {
        lesson = { ...lesson, phase: "done" };
        const scored = scoreOf(lesson);
        progress = { ...progress, [lesson.labId]: { completed: true, ...scored } };
        saveProgress(progress);
        report("quiz_score", { lab: lesson.labId, score: scored.score, max_score: scored.maxScore });
        report("completed", {
          lab: lesson.labId,
          score: scored.score,
          max_score: scored.maxScore,
          time_spent_minutes: minutesSince(startedAt, Date.now()),
        });
      } else {
        lesson = { ...lesson, quizIndex: lesson.quizIndex + 1 };
      }
      paint(true);
      return;
    }
    if (action === "retry") {
      openLab(lesson.labId);
      return;
    }
    const simActions = ["soak", "stretch", "heat", "salt", "dip", "light", "cover", "uncover", "inner", "middle", "outer", "power", "plate", "reset", "fibre", "metal", "solution", "liquid"];
    if (action && simActions.includes(action)) {
      sim = applyAction(lesson.labId, sim, action, value);
      viewport?.setSim(sim);
      paint(true);
    }
  });

  root.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !lesson || !sim) return;
    const action = target.dataset.action;
    if (action === "days" || action === "years" || action === "temp") {
      sim = applyAction(lesson.labId, sim, action, Number(target.value));
      viewport?.setSim(sim);
      const label =
        action === "days" ? main.querySelector("#air-label") : action === "years" ? main.querySelector("#years-label") : main.querySelector("#temp-label");
      if (label) {
        label.textContent =
          action === "temp" ? `${Math.round(Number(target.value))} °C` : action === "years" ? `${Math.round(Number(target.value))}` : Number(target.value).toFixed(1);
      }
      updateLive();
    }
  });

  window.addEventListener("popstate", () => {
    const lab = new URLSearchParams(window.location.search).get("lab");
    if (isLabId(lab)) openLab(lab);
    else goHub();
  });

  let last = performance.now();
  let clock = 0;
  const tick = (now: number) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    if (lesson && sim && (lesson.phase === "test" || lesson.phase === "prove")) {
      sim = stepSim(lesson.labId, sim, dt);
      viewport?.setSim(sim);
      updateLive();
    }
    viewport?.render(clock);
  };

  document.documentElement.lang = lang;
  paint(true);
  requestAnimationFrame(tick);
}
