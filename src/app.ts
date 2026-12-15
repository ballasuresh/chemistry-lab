import { labs, shell } from "./i18n";
import { applyAction, createSim, liveView, stepSim } from "./sims";
import type { AnySim } from "./sims";
import type { LabId, Lang, LessonState, ProgressMap, SubjectId } from "./types";
import { subjectOf } from "./types";
import { fill, isLabId, isLang, isSubject, loadLang, loadProgress, minutesSince, report, saveLang, saveProgress, t } from "./util";
import { parseRoute, pushRoute } from "./routes";
import { DEMO_LAB, renderHeader, renderHome, renderHub, renderPanel, scoreOf, todoState } from "./ui";
import { nudgeAdjust, primaryAdjust, readAdjustValue } from "./lab-adjust";
import { Viewport, drawLabFigure } from "./viewport";

function freshLesson(labId: LabId): LessonState {
  return {
    labId,
    phase: "predict",
    prediction: null,
    quizIndex: 0,
    answers: labs[labId].questions.map(() => null),
    trials: [],
  };
}

export function startApp(root: HTMLElement): void {
  let lang: Lang = loadLang(window.location.search);
  let progress: ProgressMap = loadProgress();
  let subject: SubjectId | null = null;
  let lesson: LessonState | null = null;
  let sim: AnySim | null = null;
  let pending: string | null = null;
  let startedAt = Date.now();
  const boot = parseRoute();
  if (boot.kind === "lab") {
    subject = boot.subject;
    lesson = freshLesson(boot.lab);
    sim = createSim(boot.lab);
  } else if (boot.kind === "subject") {
    subject = boot.subject;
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

  const openLab = (id: LabId, push = true) => {
    subject = subjectOf(id);
    lesson = freshLesson(id);
    sim = createSim(id);
    pending = null;
    startedAt = Date.now();
    if (push) pushRoute({ kind: "lab", subject, lab: id });
    report("started", { lab: id, subject, grade: 8 });
    paint(true);
  };

  const openSubject = (id: SubjectId, push = true) => {
    subject = id;
    lesson = null;
    sim = null;
    pending = null;
    if (push) pushRoute({ kind: "subject", subject: id });
    paint(true);
  };

  const goHome = (push = true) => {
    subject = null;
    lesson = null;
    sim = null;
    pending = null;
    if (push) pushRoute({ kind: "home" });
    paint(true);
  };

  const goHub = (push = true) => {
    if (!subject) {
      goHome(push);
      return;
    }
    lesson = null;
    sim = null;
    pending = null;
    if (push) pushRoute({ kind: "subject", subject });
    paint(true);
  };

  function paint(rebuildPanel: boolean): void {
    document.documentElement.lang = lang;
    const shellEl = root.querySelector("#shell") as HTMLElement;
    shellEl.classList.toggle("lab-mode", Boolean(lesson));
    const copy = lesson ? labs[lesson.labId] : null;
    const series = t(shell.series, lang);
    document.title = copy
      ? `${tTitle(copy)} · ${tBrand()} · ${series}`
      : subject
        ? `${t(shell.subjectName[subject], lang)} · ${tBrand()} · ${series}`
        : `${series} — ${tBrand()}`;
    header.innerHTML = renderHeader(lang, lesson, subject);
    if (!lesson || !sim) {
      viewport?.dispose();
      viewport = null;
      activeLab = null;
      lastPanelLab = null;
      lastPanelPhase = null;
      main.className = "";
      main.innerHTML = subject ? renderHub(lang, progress, subject) : renderHome(lang, progress);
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
        if (lesson.phase !== "test" && lesson.phase !== "observe" && lesson.phase !== "prove") return;
        sim = applyAction(lesson.labId, sim, action, value);
        viewport?.setSim(sim);
        paint(true);
      };
      viewport.onAdjust = (dx) => applyBenchAdjust(dx);
      activeLab = null;
    }
    if (viewport) {
      viewport.adjustEnabled = lesson.phase === "test" || lesson.phase === "observe";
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
      const prev = window.scrollY;
      panel.innerHTML = renderPanel(lang, lesson, sim, live, pending, viewport?.mode === "2d");
      window.scrollTo(0, keepScroll ? prev : 0);
      lastPanelLab = lesson.labId;
      lastPanelPhase = lesson.phase;
    }
    paintBenchFigure();
  }

  function paintBenchFigure(): void {
    if (!lesson || !sim) return;
    const canvas = main.querySelector("#bench-figure") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let cssW = canvas.clientWidth;
    let cssH = canvas.clientHeight;
    if (cssW < 2) {
      requestAnimationFrame(() => paintBenchFigure());
      return;
    }
    if (cssH < 2) cssH = Math.round(cssW * 0.75);
    const w = Math.max(1, Math.round(cssW * dpr));
    const h = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    drawLabFigure(ctx, w, h, lesson.labId, sim);
    canvas.classList.toggle("can-drag", Boolean(primaryAdjust(lesson.labId)));
  }

  function tBrand(): string {
    return t(shell.brand, lang);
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
    if (lesson.phase !== "test" && lesson.phase !== "observe" && lesson.phase !== "prove") return;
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
    if (live.explain) setText("moment-look", live.explain);
    const proveBtn = panel.querySelector('[data-action="prove"]') as HTMLButtonElement | null;
    if (proveBtn && lesson.phase === "test") proveBtn.disabled = !live.proofReady;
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
    paintBenchFigure();
  }

  function applyBenchAdjust(dx: number): void {
    if (!lesson || !sim) return;
    if (lesson.phase !== "test" && lesson.phase !== "observe") return;
    const current = readAdjustValue(lesson.labId, sim as unknown as Record<string, unknown>);
    const spec = primaryAdjust(lesson.labId);
    if (current === null || !spec) return;
    const next = nudgeAdjust(lesson.labId, current, dx);
    if (next === current) return;
    sim = applyAction(lesson.labId, sim, spec.action, next);
    viewport?.setSim(sim);
    const range = main.querySelector(`input[type="range"][data-action="${spec.action}"]`) as HTMLInputElement | null;
    if (range) range.value = String(next);
    if (range?.dataset.readout) {
      const readout = main.querySelector(`#${range.dataset.readout}`);
      if (readout) {
        const step = Number(range.step);
        readout.textContent = Number.isInteger(step) ? String(Math.round(next)) : next.toFixed(1);
      }
    }
    updateLive();
  }

  let benchDragX: number | null = null;
  root.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLCanvasElement) || target.id !== "bench-figure") return;
    if (!lesson || !primaryAdjust(lesson.labId)) return;
    if (lesson.phase !== "test" && lesson.phase !== "observe") return;
    benchDragX = event.clientX;
    target.setPointerCapture(event.pointerId);
  });
  root.addEventListener("pointermove", (event) => {
    if (benchDragX === null) return;
    const target = event.target;
    if (!(target instanceof HTMLCanvasElement) || target.id !== "bench-figure") return;
    const dx = event.clientX - benchDragX;
    if (Math.abs(dx) < 8) return;
    benchDragX = event.clientX;
    applyBenchAdjust(dx);
  });
  const endBenchDrag = () => {
    benchDragX = null;
  };
  root.addEventListener("pointerup", endBenchDrag);
  root.addEventListener("pointercancel", endBenchDrag);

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

    if (action === "home") {
      goHome();
      return;
    }
    if (action === "hub") {
      goHub();
      return;
    }
    if (action === "demo") {
      openLab(DEMO_LAB);
      return;
    }
    const subjectPick = (node as HTMLElement).dataset.subject ?? null;
    if (action === "subject" && isSubject(subjectPick)) {
      openSubject(subjectPick);
      return;
    }
    if (action === "open" && isLabId(value ?? (node as HTMLElement).dataset.lab ?? null)) {
      openLab(((node as HTMLElement).dataset.lab as LabId) || (value as LabId));
      return;
    }
    if (!lesson || !sim) return;
    if (action === "share" && lesson.phase === "done") {
      const scored = scoreOf(lesson);
      const sub = subjectOf(lesson.labId);
      const url = `${window.location.origin}/${sub}/${lesson.labId}`;
      const text = fill(t(shell.shareTemplate, lang), {
        lab: t(labs[lesson.labId].title, lang),
        score: scored.score,
        max: scored.maxScore,
        url,
      });
      const note = main.querySelector("#share-note") as HTMLElement | null;
      const showCopied = () => {
        if (!note) return;
        note.hidden = false;
        window.setTimeout(() => {
          note.hidden = true;
        }, 1800);
      };
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(text).then(showCopied).catch(() => {
          window.prompt(t(shell.shareLab, lang), text);
        });
      } else {
        window.prompt(t(shell.shareLab, lang), text);
      }
      return;
    }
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
    if (action === "mission-next") {
      if (lesson.phase === "discover") {
        lesson = { ...lesson, phase: "predict" };
        paint(true);
        return;
      }
      if (lesson.phase === "prepare") {
        lesson = { ...lesson, phase: "test" };
        paint(true);
        return;
      }
    }
    if (action === "lock" && pending && lesson.phase === "predict") {
      lesson = { ...lesson, prediction: pending, phase: "test" };
      report("predicted", { lab: lesson.labId, prediction: pending, progress: 0.2 });
      paint(true);
      return;
    }
    if (action === "to-observe" && lesson.phase === "test" && liveView(lesson.labId, sim, lang).proofReady) {
      lesson = { ...lesson, phase: "observe" };
      paint(true);
      return;
    }
    if (action === "record-trial" && (lesson.phase === "test" || lesson.phase === "observe")) {
      const live = liveView(lesson.labId, sim, lang);
      const settings = live.stats.map((s) => `${s.label}: ${s.value}`).join(" · ") || live.status;
      const result = live.formulaLive || live.status;
      lesson = {
        ...lesson,
        trials: [...lesson.trials, { settings, result }],
      };
      paint(true);
      return;
    }
    if (action === "prove" && (lesson.phase === "observe" || lesson.phase === "test")) {
      if (lesson.phase === "observe" && lesson.trials.length < 1) return;
      if (lesson.phase === "test" && !liveView(lesson.labId, sim, lang).proofReady) return;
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
    if (action && (lesson.phase === "test" || lesson.phase === "observe" || lesson.phase === "prove")) {
      sim = applyAction(lesson.labId, sim, action, value);
      viewport?.setSim(sim);
      paint(true);
    }
  });

  root.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !lesson || !sim) return;
    if (lesson.phase !== "test" && lesson.phase !== "observe" && lesson.phase !== "prove") return;
    const action = target.dataset.action;
    if (!action || target.type !== "range") return;
    sim = applyAction(lesson.labId, sim, action, Number(target.value));
    viewport?.setSim(sim);
    if (action === "days" || action === "years" || action === "temp") {
      const label =
        action === "days" ? main.querySelector("#air-label") : action === "years" ? main.querySelector("#years-label") : main.querySelector("#temp-label");
      if (label) {
        label.textContent =
          action === "temp" ? `${Math.round(Number(target.value))} °C` : action === "years" ? `${Math.round(Number(target.value))}` : Number(target.value).toFixed(1);
      }
    } else if (target.dataset.readout) {
      const readout = main.querySelector(`#${target.dataset.readout}`);
      if (readout) {
        const step = Number(target.step);
        const amount = Number(target.value);
        readout.textContent = Number.isInteger(step) ? String(Math.round(amount)) : amount.toFixed(1);
      }
    }
    updateLive();
  });

  window.addEventListener("popstate", () => {
    const next = parseRoute();
    if (next.kind === "lab") openLab(next.lab, false);
    else if (next.kind === "subject") openSubject(next.subject, false);
    else goHome(false);
  });

  let last = performance.now();
  let clock = 0;
  const tick = (now: number) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    if (lesson && sim && (lesson.phase === "test" || lesson.phase === "observe" || lesson.phase === "prove")) {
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
