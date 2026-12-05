import { CHOICE_IDS, CORRECT, QUIZ_ANSWERS, labs, shell } from "./i18n";
import type { LabCopy } from "./i18n";
import type { LabId, Lang, LessonState, LiveView, Phase, ProgressMap, SubjectId } from "./types";
import { isExtraLab, LAB_IDS, labsFor, subjectOf } from "./types";
import { esc, fill, t } from "./util";
import type { AnySim, CombustionSim, DisplacementSim, ElectrolyteSim, FibresSim, FuelsSim, LiquidId, MetalId, RustingSim, SolutionId } from "./sims";
import { conducts } from "./sims";
import { BIOLOGY_POSTERS } from "./biology-i18n";
import { EXTRA_POSTERS } from "./i18n-extra";
import { extraTodos, type ExtraSim } from "./sims-extra";
import { extraTestControls } from "./ui-extra";
import { primaryAdjust } from "./lab-adjust";

export const DEMO_LAB: LabId = "stars";

const PHASES = ["discover", "predict", "prepare", "test", "observe", "prove", "quiz"] as const;

const POSTERS: Record<LabId, string> = {
  fibres: "/images/poster-fibres.jpg",
  rusting: "/images/poster-rust.jpg",
  displacement: "/images/poster-displace.jpg",
  fuels: "/images/poster-fuels.jpg",
  combustion: "/images/poster-flame.jpg",
  electrolyte: "/images/poster-electro.jpg",
  ...BIOLOGY_POSTERS,
  ...EXTRA_POSTERS,
};

type TodoId = keyof typeof shell.todos;

export function todoState(labId: LabId, sim: AnySim): { id: TodoId; done: boolean }[] {
  if (isExtraLab(labId)) return extraTodos(labId, sim as ExtraSim);
  switch (labId) {
    case "fibres": {
      const s = sim as FibresSim;
      const soaked = Object.values(s.soaked).filter(Boolean).length;
      const heated = Object.values(s.heated).filter(Boolean).length;
      return [
        { id: "soak2", done: soaked >= 2 },
        { id: "heat1", done: heated >= 1 },
      ];
    }
    case "rusting":
      return [{ id: "week", done: (sim as RustingSim).days >= 7 }];
    case "displacement": {
      const s = sim as DisplacementSim;
      return [
        { id: "yes", done: s.sawYes },
        { id: "no", done: s.sawNo },
      ];
    }
    case "fuels": {
      const s = sim as FuelsSim;
      return [
        { id: "years", done: s.years >= 20 },
        { id: "frac", done: s.fractionsSeen.length >= 2 },
      ];
    }
    case "combustion": {
      const s = sim as CombustionSim;
      const zones = s.probed.inner && s.probed.middle && s.probed.outer;
      return [
        { id: "zones", done: zones },
        { id: "smother", done: s.smothered },
      ];
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      const yes = Object.entries(s.tested).some(([k, v]) => v && conducts(k as LiquidId) >= 0.5);
      const no = Object.entries(s.tested).some(([k, v]) => v && conducts(k as LiquidId) < 0.15);
      return [
        { id: "conduct", done: yes },
        { id: "insulate", done: no },
      ];
    }
    default:
      return [];
  }
}

function stepClass(phase: Phase, current: Phase): string {
  const order = ["discover", "predict", "prepare", "test", "observe", "prove", "quiz", "done"];
  const a = order.indexOf(phase);
  const b = order.indexOf(current === "done" ? "quiz" : current);
  if (phase === current) return "current";
  if (a < b || current === "done") return "done";
  return "";
}

function helpFor(phase: Phase, lang: Lang): string {
  if (phase === "discover") return t(shell.discoverTitle, lang);
  if (phase === "predict") return t(shell.coachPredict, lang);
  if (phase === "prepare") return t(shell.prepareBody, lang);
  if (phase === "test") return t(shell.coachTest, lang);
  if (phase === "observe") return t(shell.observeBody, lang);
  if (phase === "prove") return t(shell.coachProve, lang);
  if (phase === "quiz") return t(shell.coachQuiz, lang);
  return t(shell.coachDone, lang);
}

function missionBanner(labId: LabId, lang: Lang): string {
  const copy = labs[labId];
  return `
    <section class="mission-banner">
      <p class="mission-kicker">${esc(t(shell.missionKicker, lang))} · ${esc(t(shell.classBand, lang))}</p>
      <p class="mission-label">${esc(t(shell.yourMission, lang))}</p>
      <h2 class="mission-title">${esc(t(copy.job, lang))}</h2>
      <p class="mission-lead">${esc(t(copy.hook, lang))}</p>
    </section>`;
}

function imageGuide(labId: LabId, lang: Lang): string {
  const canDrag = Boolean(primaryAdjust(labId));
  return `
    <aside class="image-guide" aria-label="${esc(t(shell.imageGuide, lang))}">
      <p class="exp-label">${esc(t(shell.liveBench, lang))} · ${esc(t(shell.imageGuide, lang))}</p>
      <ul>
        <li>${esc(canDrag ? t(shell.imageDrag, lang) : t(shell.imageTap, lang))}</li>
        <li>${esc(t(shell.imageLook, lang))}</li>
        <li>${esc(t(shell.labTip, lang))}: ${esc(t(labs[labId].need, lang))}</li>
      </ul>
    </aside>`;
}

function observationsTable(lang: Lang, lesson: LessonState): string {
  const rows = lesson.trials.length
    ? lesson.trials
        .map(
          (row, i) =>
            `<tr><td>${i + 1}</td><td>${esc(row.settings)}</td><td>${esc(row.result)}</td></tr>`,
        )
        .join("")
    : `<tr><td colspan="3">${esc(t(shell.needTrial, lang))}</td></tr>`;
  return `
    <div class="record-table-wrap notebook observations">
      <p class="exp-label">${esc(t(shell.observations, lang))} · ${esc(fill(t(shell.trialsCount, lang), { n: lesson.trials.length }))}</p>
      <table class="record-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${esc(t(shell.obsSettings, lang))}</th>
            <th>${esc(t(shell.obsResult, lang))}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

export function renderHeader(lang: Lang, lesson: LessonState | null, subject: SubjectId | null): string {
  const copy = lesson ? labs[lesson.labId] : null;
  const steps = lesson
    ? `<ol class="steps" aria-label="${esc(t(shell.howTitle, lang))}">
        ${PHASES.map((phase, i) => {
          const on = stepClass(phase, lesson.phase);
          const current = phase === lesson.phase || (lesson.phase === "done" && phase === "quiz");
          return `<li${on ? ` class="${on}"` : ""}${current ? ' aria-current="step"' : ""}><span class="num">${i + 1}</span>${esc(t(shell.steps[phase], lang))}</li>`;
        }).join("")}
      </ol>`
    : "";
  const title = copy ? t(copy.title, lang) : subject ? t(shell.subjectName[subject], lang) : t(shell.homeTitle, lang);
  const grade = copy
    ? `${t(copy.chapter, lang)} · ${t(shell.classBand, lang)}`
    : subject
      ? `${t(shell.classBand, lang)} · ${t(shell.hubKicker, lang)}`
      : t(shell.classBand, lang);
  const demo = lesson?.labId === DEMO_LAB ? `<span class="demo-chip">${esc(t(shell.demoChip, lang))}</span>` : "";
  const back = lesson
    ? `<button type="button" class="back-link" data-action="hub">${esc(t(shell.back, lang))}</button>`
    : subject
      ? `<button type="button" class="back-link" data-action="home">${esc(t(shell.allSubjects, lang))}</button>`
      : "";
  return `
    <div class="brand-row">
      <div>
        <p class="series">${esc(t(shell.series, lang))}</p>
        <p class="brand"><button type="button" class="brand-link" data-action="home">${esc(t(shell.brand, lang))}</button></p>
      </div>
      <div class="langs" role="group" aria-label="${esc(t(shell.a11y.language, lang))}">
        <button type="button" data-lang="en" aria-pressed="${lang === "en"}" aria-label="${esc(t(shell.langFull.en, lang))}">${esc(t(shell.langNames.en, lang))}</button>
        <button type="button" data-lang="te" aria-pressed="${lang === "te"}" aria-label="${esc(t(shell.langFull.te, lang))}">${esc(t(shell.langNames.te, lang))}</button>
        <button type="button" data-lang="hi" aria-pressed="${lang === "hi"}" aria-label="${esc(t(shell.langFull.hi, lang))}">${esc(t(shell.langNames.hi, lang))}</button>
      </div>
    </div>
    <div class="title-row">
      <div>
        ${back}
        <h1>${esc(title)}${demo}</h1>
        <p class="grade">${esc(grade)}</p>
      </div>
      ${steps}
    </div>
  `;
}

function badge(progress: ProgressMap, id: LabId, lang: Lang): string {
  const item = progress[id];
  if (item?.completed) return `<span class="badge done">${esc(t(shell.doneBadge, lang))} · ${item.score}/${item.maxScore}</span>`;
  if (item) return `<span class="badge">${esc(t(shell.inProgress, lang))}</span>`;
  return `<span class="badge">${esc(t(shell.notStarted, lang))}</span>`;
}

export function renderHome(lang: Lang, progress: ProgressMap): string {
  const total = LAB_IDS.length;
  const doneAll = LAB_IDS.filter((lab) => progress[lab]?.completed).length;
  const pctAll = Math.round((doneAll / Math.max(1, total)) * 100);
  const cards = (["chemistry", "biology", "maths", "physics"] as const)
    .map((id) => {
      const ids = labsFor(id);
      const done = ids.filter((lab) => progress[lab]?.completed).length;
      const pct = Math.round((done / Math.max(1, ids.length)) * 100);
      return `
        <button type="button" class="subject-card ${id}" data-action="subject" data-subject="${id}">
          <span class="subject-mark" aria-hidden="true"></span>
          <p class="chapter">${esc(t(shell.classBand, lang))}</p>
          <h2>${esc(t(shell.subjectName[id], lang))}</h2>
          <p class="job-line">${esc(t(shell.subjectLead[id], lang))}</p>
          <div class="subject-meter" aria-hidden="true"><span style="width:${pct}%"></span></div>
          <div class="card-foot">
            <span class="badge">${esc(fill(t(shell.labsDone, lang), { done, total: ids.length }))}</span>
            <span class="card-cta">${esc(t(shell.open, lang))}</span>
          </div>
        </button>`;
    })
    .join("");
  return `
    <div class="hub home-hub">
      <section class="hub-progress home-hero">
        <p class="kicker">${esc(t(shell.series, lang))} · ${esc(t(shell.classBand, lang))}</p>
        <p class="lead home-hero-lead">${esc(t(shell.homeHero, lang))}</p>
        <p class="hub-hint">${esc(t(shell.homeLead, lang))}</p>
        <div class="overall-progress" role="meter" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${doneAll}" aria-label="${esc(fill(t(shell.overallProgress, lang), { done: doneAll, total }))}">
          <p class="labs-done">${esc(fill(t(shell.overallProgress, lang), { done: doneAll, total }))}</p>
          <div class="hub-meter"><span style="width:${pctAll}%"></span></div>
        </div>
        <button type="button" class="primary demo-cta" data-action="demo">${esc(t(shell.demoCta, lang))}</button>
      </section>
      <section class="how-strip" aria-label="${esc(t(shell.howTitle, lang))}">
        <p class="how-title">${esc(t(shell.howTitle, lang))}</p>
        <ol class="how-steps">
          <li>${esc(t(shell.how1, lang))}</li>
          <li>${esc(t(shell.how2, lang))}</li>
          <li>${esc(t(shell.how3, lang))}</li>
          <li>${esc(t(shell.how4, lang))}</li>
        </ol>
      </section>
      <div class="subject-grid">${cards}</div>
    </div>`;
}

export function renderHub(lang: Lang, progress: ProgressMap, subject: SubjectId): string {
  const ids = labsFor(subject);
  const doneCount = ids.filter((id) => progress[id]?.completed).length;
  const firstOpen = ids.find((id) => !progress[id]?.completed) ?? ids[0];
  const cards = ids.map((id, i) => {
    const lab = labs[id];
    const start = id === firstOpen && !progress[id]?.completed;
    const done = Boolean(progress[id]?.completed);
    const cta = done ? t(shell.openAgain, lang) : t(shell.open, lang);
    const sub = subjectOf(id);
    return `
      <button type="button" class="lab-card ${sub}${start ? " start-here" : ""}${done ? " is-done" : ""}" data-action="open" data-lab="${id}">
        ${start ? `<span class="ribbon">${esc(t(shell.startHere, lang))}</span>` : ""}
        <div class="card-photo-wrap">
          <img class="card-photo" src="${POSTERS[id]}" alt="${esc(t(lab.title, lang))}" width="640" height="480" loading="lazy" />
        </div>
        <div class="card-body">
          <p class="chapter">${esc(fill(t(shell.labNum, lang), { n: i + 1 }))} · ${esc(t(lab.chapter, lang))}</p>
          <h2>${esc(t(lab.title, lang))}</h2>
          <p class="job-line">${esc(t(lab.job, lang))}</p>
          <div class="card-foot">
            ${badge(progress, id, lang)}
            <span class="card-cta">${esc(cta)}</span>
          </div>
        </div>
      </button>`;
  }).join("");
  return `
    <div class="hub subject-hub ${subject}">
      <section class="hub-progress">
        <p class="kicker">${esc(t(shell.subjectName[subject], lang))}</p>
        <p class="lead">${esc(t(shell.hubLead, lang))}</p>
        <p class="labs-done">${esc(fill(t(shell.labsDone, lang), { done: doneCount, total: ids.length }))}</p>
        <div class="hub-meter" role="meter" aria-valuemin="0" aria-valuemax="${ids.length}" aria-valuenow="${doneCount}" aria-label="${esc(fill(t(shell.labsDone, lang), { done: doneCount, total: ids.length }))}"><span style="width:${(doneCount / ids.length) * 100}%"></span></div>
      </section>
      <div class="lab-grid">${cards}</div>
    </div>
  `;
}

function choicesHtml(lab: LabCopy, lang: Lang, labId: LabId, selected: string | null): string {
  return CHOICE_IDS[labId]
    .map((id) => {
      const label = lab.choices[id];
      const on = selected === id;
      return `<button type="button" class="choice${on ? " selected" : ""}" role="radio" data-choice="${id}" aria-checked="${on}">${esc(t(label, lang))}</button>`;
    })
    .join("");
}

function metersHtml(live: LiveView): string {
  if (!live.meters.length) return "";
  const rows = live.meters
    .map(
      (m) => `
      <div class="meter-line">
        <span class="swatch ${m.tone}"></span>
        <span>${esc(m.label)}</span>
        <div class="meter-track" aria-hidden="true"><span class="seg ${m.tone}" id="seg-${m.id}" style="width:${Math.round(m.ratio * 100)}%"></span></div>
        <span class="val" id="val-${m.id}">${Math.round(m.ratio * 100)}%</span>
      </div>`,
    )
    .join("");
  return `<div class="ledger">${rows}</div>`;
}

function statsHtml(live: LiveView): string {
  return `<dl class="stats">${live.stats
    .map(
      (s) => `<div><dt>${esc(s.label)}</dt><dd id="stat-${s.id}">${esc(s.value)}</dd></div>`,
    )
    .join("")}</dl>`;
}

function chip(id: string, label: string, selected: boolean, action: string, extraClass = ""): string {
  const klass = ["liquid-chip", extraClass || id, selected ? "selected" : ""].filter(Boolean).join(" ");
  return `<button type="button" class="${klass}" data-action="${action}" data-value="${id}">${esc(label)}</button>`;
}

function labMoment(labId: LabId, lang: Lang, doNow: string, lookFor: string, think: string): string {
  const title = t(labs[labId].title, lang);
  const canDrag = Boolean(primaryAdjust(labId));
  return `
    <figure class="lab-moment">
      <div class="lab-moment-frame">
        <canvas id="bench-figure" class="bench-figure" width="640" height="480" role="img" aria-label="${esc(title)}"></canvas>
        <p class="lab-moment-tag">${esc(t(shell.momentTitle, lang))} · live</p>
        <p class="lab-moment-drag">${esc(canDrag ? t(shell.imageDrag, lang) : t(shell.imageTap, lang))}</p>
      </div>
      <figcaption class="lab-moment-notes">
        <p><span>${esc(t(shell.momentDo, lang))}</span> ${esc(doNow)}</p>
        <p><span>${esc(t(shell.momentLook, lang))}</span> <span id="moment-look">${esc(lookFor)}</span></p>
        <p><span>${esc(t(shell.momentThink, lang))}</span> ${esc(think)}</p>
      </figcaption>
    </figure>`;
}

function recordTable(lang: Lang, live: LiveView, note: string): string {
  const rows = live.stats.length
    ? live.stats
        .map((s, i) => {
          const tone = live.meters[i]?.tone ?? "oxygen";
          return `<tr>
            <td class="tone"><span class="dot swatch ${tone}" aria-hidden="true"></span>${esc(s.label)}</td>
            <td id="stat-${s.id}">${esc(s.value)}</td>
            <td>${esc(i === 0 ? note : "—")}</td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="3">${esc(live.status)}</td></tr>`;
  return `
    <div class="record-table-wrap notebook">
      <p class="exp-label">${esc(t(shell.notebookTitle, lang))} · ${esc(t(shell.recordTitle, lang))}</p>
      <table class="record-table">
        <thead>
          <tr>
            <th>${esc(t(shell.recordWhat, lang))}</th>
            <th>${esc(t(shell.recordNow, lang))}</th>
            <th>${esc(t(shell.recordNote, lang))}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function testControls(labId: LabId, sim: AnySim, lang: Lang): string {
  if (isExtraLab(labId)) return extraTestControls(labId, sim as ExtraSim, lang);
  const copy = labs[labId];
  const c = copy.controls;
  switch (labId) {
    case "fibres": {
      const s = sim as FibresSim;
      const fibres = ["cotton", "wool", "nylon", "plastic"] as const;
      const picks = fibres
        .map((id) => {
          const on = s.fibre === id;
          return `<button type="button" class="fibre-pick${on ? " selected" : ""}" data-action="fibre" data-value="${id}" aria-pressed="${on}">
            <img src="/images/card-${id}.jpg" alt="" width="96" height="96" />
            <span>${esc(t(copy.choices[id], lang))}</span>
          </button>`;
        })
        .join("");
      return `
        <p class="now">${esc(t(c.pickCloth, lang))}</p>
        <div class="fibre-picks" role="group" aria-label="${esc(t(c.pickCloth, lang))}">${picks}</div>
        <p class="using">${esc(fill(t(c.nowUsing, lang), { name: t(copy.choices[s.fibre], lang) }))}</p>
        <p class="safety">${esc(t(c.safety, lang))}</p>
        <div class="actions">
          <button type="button" class="primary" data-action="soak">2. ${esc(t(c.soak, lang))}</button>
          <button type="button" data-action="stretch">${esc(t(c.stretch, lang))}</button>
          <button type="button" data-action="heat">3. ${esc(t(c.heat, lang))}</button>
        </div>`;
    }
    case "rusting": {
      const s = sim as RustingSim;
      return `
        <div class="slider-block">
          <div class="slider-ends"><label for="days">${esc(t(c.days, lang))}</label><span class="slider-value" id="air-label">${s.days.toFixed(1)}</span></div>
          <input id="days" type="range" min="0" max="14" step="0.1" value="${s.days}" data-action="days" aria-label="${esc(t(c.days, lang))}" />
          <div class="slider-scale"><span>0</span><span>14</span></div>
        </div>
        <div class="actions">
          <button type="button" class="${s.salt ? "primary" : ""}" data-action="salt">${esc(t(s.salt ? c.saltOn : c.salt, lang))}</button>
        </div>`;
    }
    case "displacement": {
      const s = sim as DisplacementSim;
      const metals: MetalId[] = ["zn", "fe", "cu", "ag"];
      const sols: SolutionId[] = ["cuso4", "feso4", "znso4"];
      return `
        <p class="now">${esc(t(c.pickMetal, lang))}</p>
        <div class="chip-row">${metals.map((id) => chip(id, t(c[id], lang), s.metal === id, "metal", "")).join("")}</div>
        <p class="now">${esc(t(c.pickSolution, lang))}</p>
        <div class="chip-row">${sols.map((id) => chip(id, t(c[id], lang), s.solution === id, "solution")).join("")}</div>
        <div class="actions"><button type="button" class="primary" data-action="dip">3. ${esc(t(c.dip, lang))}</button></div>`;
    }
    case "fuels": {
      const s = sim as FuelsSim;
      return `
        <div class="slider-block">
          <div class="slider-ends"><label for="years">${esc(t(c.years, lang))}</label><span class="slider-value" id="years-label">${Math.round(s.years)}</span></div>
          <input id="years" type="range" min="0" max="160" step="1" value="${s.years}" data-action="years" aria-label="${esc(t(c.years, lang))}" />
        </div>
        <div class="slider-block">
          <div class="slider-ends"><label for="temp">${esc(t(c.tower, lang))}</label><span class="slider-value" id="temp-label">${s.temp} °C</span></div>
          <input id="temp" type="range" min="30" max="530" step="5" value="${s.temp}" data-action="temp" aria-label="${esc(t(c.tower, lang))}" />
        </div>`;
    }
    case "combustion": {
      return `
        <div class="actions">
          <button type="button" class="primary" data-action="light">${esc(t(c.light, lang))}</button>
          <button type="button" data-action="cover">${esc(t(c.cover, lang))}</button>
          <button type="button" data-action="uncover">${esc(t(c.uncover, lang))}</button>
        </div>
        <div class="actions">
          <button type="button" data-action="inner">${esc(t(c.inner, lang))}</button>
          <button type="button" data-action="middle">${esc(t(c.middle, lang))}</button>
          <button type="button" data-action="outer">${esc(t(c.outer, lang))}</button>
        </div>`;
    }
    case "electrolyte": {
      const s = sim as ElectrolyteSim;
      const liquids: LiquidId[] = ["distilled", "tap", "salt", "sugar", "lemon", "oil", "acid"];
      return `
        <p class="now">${esc(t(c.pickLiquid, lang))}</p>
        <div class="chip-row">${liquids.map((id) => chip(id, t(c[id], lang), s.liquid === id, "liquid")).join("")}</div>
        <div class="actions">
          <button type="button" class="primary" data-action="power">2. ${esc(t(s.power ? c.powerOff : c.power, lang))}</button>
          <button type="button" data-action="plate">${esc(t(c.plate, lang))}</button>
        </div>`;
    }
    default:
      return "";
  }
}

function discoverPanel(labId: LabId, lang: Lang): string {
  const copy = labs[labId];
  return `
    ${missionBanner(labId, lang)}
    <p class="kicker">${esc(t(shell.steps.discover, lang))}</p>
    <p class="help">${esc(helpFor("discover", lang))}</p>
    ${labMoment(labId, lang, t(copy.job, lang), t(copy.hook, lang), t(copy.predictNow, lang))}
    <p class="lead">${esc(t(copy.hook, lang))}</p>
    <p class="now">${esc(t(shell.discoverTitle, lang))}: ${esc(t(copy.predictBody, lang))}</p>
    <button type="button" class="primary" data-action="mission-next">${esc(t(shell.nextMission, lang))}</button>
  `;
}

function preparePanel(labId: LabId, lang: Lang): string {
  const copy = labs[labId];
  return `
    ${missionBanner(labId, lang)}
    <p class="kicker">${esc(t(shell.steps.prepare, lang))}</p>
    <p class="help">${esc(helpFor("prepare", lang))}</p>
    ${imageGuide(labId, lang)}
    ${labMoment(labId, lang, t(shell.prepareTitle, lang), t(copy.testBody, lang), t(copy.need, lang))}
    <p class="lead">${esc(t(shell.prepareBody, lang))}</p>
    <button type="button" class="primary" data-action="mission-next">${esc(t(shell.nextMission, lang))}</button>
  `;
}

function predictPanel(labId: LabId, lang: Lang, pending: string | null): string {
  const copy = labs[labId];
  return `
    ${missionBanner(labId, lang)}
    <p class="kicker">${esc(t(copy.predictKicker, lang))}</p>
    <p class="help">${esc(helpFor("predict", lang))}</p>
    ${labMoment(labId, lang, t(copy.job, lang), t(copy.hook, lang), t(copy.predictNow, lang))}
    <p class="lead">${esc(t(copy.predictBody, lang))}</p>
    <div class="choices" role="radiogroup" aria-label="${esc(t(copy.predictGroup, lang))}">${choicesHtml(copy, lang, labId, pending)}</div>
    <p class="now">${esc(t(copy.predictNow, lang))}</p>
    <button type="button" class="primary" data-action="lock"${pending ? "" : " disabled"}>${esc(t(shell.lock, lang))}</button>
  `;
}

function todosHtml(labId: LabId, sim: AnySim, lang: Lang): string {
  const items = todoState(labId, sim)
    .map(
      (item) =>
        `<li class="todo${item.done ? " is-done" : ""}" id="todo-${item.id}">
          <span class="tick" aria-hidden="true">${item.done ? "✓" : ""}</span>
          ${esc(t(shell.todos[item.id], lang))}
        </li>`,
    )
    .join("");
  return `<p class="kicker">${esc(t(shell.tryList, lang))}</p><ul class="todo-list">${items}</ul>`;
}

function testPanel(labId: LabId, lang: Lang, sim: AnySim, live: LiveView, webglFailed: boolean): string {
  const copy = labs[labId];
  const look = live.explain || t(copy.need, lang);
  return `
    ${missionBanner(labId, lang)}
    ${webglFailed ? `<p class="webgl-note">${esc(t(shell.webgl, lang))}</p>` : ""}
    <p class="kicker">${esc(t(shell.steps.test, lang))} · ${esc(t(copy.testKicker, lang))}</p>
    <p class="help">${esc(helpFor("test", lang))}</p>
    ${imageGuide(labId, lang)}
    ${labMoment(labId, lang, t(copy.testBody, lang), look, t(copy.job, lang))}
    <div class="experiment-board">
      <section class="exp-question">
        <p class="exp-label">${esc(t(shell.questionBox, lang))}</p>
        <p class="lead">${esc(t(copy.testBody, lang))}</p>
        ${todosHtml(labId, sim, lang)}
        <p class="status" id="status">${esc(live.status)}</p>
        <p class="formula" id="formula-live">${esc(live.formulaLive)}</p>
        <div class="explain-card" id="live-explain-wrap">
          <p class="exp-label">${esc(t(shell.explainBox, lang))}</p>
          <p class="explain" id="explain">${esc(look)}</p>
        </div>
      </section>
      <section class="exp-controls">
        <p class="exp-label">${esc(t(shell.doButtons, lang))}</p>
        ${testControls(labId, sim, lang)}
        <div class="actions">
          <button type="button" data-action="reset">${esc(t(shell.reset, lang))}</button>
        </div>
      </section>
    </div>
    ${recordTable(lang, live, look)}
    ${metersHtml(live)}
    <p class="hint" id="need-swing"${live.proofReady ? " hidden" : ""}>${esc(t(shell.proofWait, lang))}</p>
    <p class="ready-note" id="ready-note"${live.proofReady ? "" : " hidden"}>${esc(t(shell.proofGo, lang))}</p>
    <button type="button" class="primary" data-action="to-observe"${live.proofReady ? "" : " disabled"}>${esc(t(shell.nextMission, lang))} · ${esc(t(shell.steps.observe, lang))}</button>
  `;
}

function observePanel(labId: LabId, lang: Lang, lesson: LessonState, sim: AnySim, live: LiveView): string {
  const copy = labs[labId];
  const look = live.explain || t(copy.need, lang);
  const ready = lesson.trials.length >= 1;
  return `
    ${missionBanner(labId, lang)}
    <p class="kicker">${esc(t(shell.steps.observe, lang))}</p>
    <p class="help">${esc(helpFor("observe", lang))}</p>
    ${imageGuide(labId, lang)}
    ${labMoment(labId, lang, t(shell.observeTitle, lang), look, t(copy.need, lang))}
    <p class="status" id="status">${esc(live.status)}</p>
    <p class="formula" id="formula-live">${esc(live.formulaLive)}</p>
    <div class="explain-card" id="live-explain-wrap">
      <p class="exp-label">${esc(t(shell.explainBox, lang))}</p>
      <p class="explain" id="explain">${esc(look)}</p>
    </div>
    <section class="exp-controls">
      <p class="exp-label">${esc(t(shell.doButtons, lang))}</p>
      ${testControls(labId, sim, lang)}
      <div class="actions">
        <button type="button" class="primary" data-action="record-trial">${esc(t(shell.recordTrial, lang))}</button>
        <button type="button" data-action="reset">${esc(t(shell.reset, lang))}</button>
      </div>
    </section>
    ${observationsTable(lang, lesson)}
    ${recordTable(lang, live, look)}
    <p class="hint"${ready ? " hidden" : ""}>${esc(t(shell.needTrial, lang))}</p>
    <button type="button" class="primary" data-action="prove"${ready ? "" : " disabled"}>${esc(t(shell.showProof, lang))}</button>
  `;
}

function provePanel(labId: LabId, lang: Lang, lesson: LessonState, sim: AnySim, live: LiveView): string {
  const copy = labs[labId];
  const choice = lesson.prediction ? t(copy.choices[lesson.prediction], lang) : "";
  const ok = lesson.prediction === CORRECT[labId];
  return `
    ${missionBanner(labId, lang)}
    <p class="kicker">${esc(t(shell.steps.prove, lang))} · ${esc(t(copy.proveKicker, lang))}</p>
    <p class="help">${esc(helpFor("prove", lang))}</p>
    ${labMoment(labId, lang, t(copy.proveKicker, lang), live.explain || t(copy.doneBody, lang), t(copy.formula, lang))}
    ${observationsTable(lang, lesson)}
    <p class="lead">${esc(t(copy.proveBody, lang))}</p>
    ${
      lesson.prediction
        ? `<p class="prediction">${esc(fill(t(shell.youPredicted, lang), { choice }))} ${esc(t(ok ? shell.right : shell.wrong, lang))}</p>`
        : ""
    }
    <p class="explain" id="explain">${esc(live.explain)}</p>
    ${statsHtml(live)}
    ${metersHtml(live)}
    <p class="formula">${esc(t(copy.formula, lang))}</p>
    <p class="mass" id="formula-live">${esc(live.formulaLive)}</p>
    ${testControls(labId, sim, lang)}
    <button type="button" class="primary" data-action="quiz">${esc(t(shell.toQuiz, lang))}</button>
  `;
}

function quizPanel(labId: LabId, lang: Lang, lesson: LessonState): string {
  const copy = labs[labId];
  const q = copy.questions[lesson.quizIndex];
  const selected = lesson.answers[lesson.quizIndex];
  const last = lesson.quizIndex === copy.questions.length - 1;
  const key = QUIZ_ANSWERS[labId][lesson.quizIndex];
  const options = q.options
    .map(
      (opt, i) =>
        `<button type="button" class="choice${selected === i ? " selected" : ""}${selected !== null && i === key ? " is-correct" : ""}${selected !== null && selected === i && i !== key ? " is-wrong" : ""}" role="radio" data-option="${i}" aria-checked="${selected === i}">${esc(t(opt, lang))}</button>`,
    )
    .join("");
  const explainHtml =
    selected === null
      ? ""
      : `<div class="explain-card quiz-explain ${selected === key ? "is-ok" : "is-bad"}">
          <p class="exp-label">${esc(t(shell.explainBox, lang))}</p>
          <p class="explain-result"><strong>${esc(t(selected === key ? shell.correct : shell.incorrect, lang))}</strong></p>
          <p class="explain">${esc(t(q.why, lang))}</p>
        </div>`;
  return `
    <p class="kicker">${esc(t(shell.quizKicker, lang))}</p>
    <p class="help">${esc(helpFor("quiz", lang))}</p>
    <p class="progress">${esc(fill(t(shell.quizProgress, lang), { n: lesson.quizIndex + 1, total: copy.questions.length }))}</p>
    <div class="choices" role="radiogroup">
      <p class="lead" id="q-prompt">${esc(t(q.prompt, lang))}</p>
      ${options}
    </div>
    ${explainHtml}
    <button type="button" class="primary" data-action="next"${selected === null ? " disabled" : ""}>${esc(t(last ? shell.submit : shell.next, lang))}</button>
  `;
}

function donePanel(labId: LabId, lang: Lang, lesson: LessonState): string {
  const copy = labs[labId];
  const key = QUIZ_ANSWERS[labId];
  const score = lesson.answers.reduce<number>((sum, ans, i) => sum + (ans === key[i] ? 1 : 0), 0);
  const max = copy.questions.length;
  const items = copy.questions
    .map((q, i) => {
      const ok = lesson.answers[i] === key[i];
      const picked = lesson.answers[i];
      const label = picked === null ? "—" : t(q.options[picked], lang);
      return `<li class="${ok ? "good" : "bad"}">
        <p>${esc(t(q.prompt, lang))}</p>
        <p><strong>${esc(t(ok ? shell.correct : shell.incorrect, lang))}</strong> · ${esc(t(shell.yourAnswer, lang))}: ${esc(label)}</p>
        <p class="why"><strong>${esc(t(shell.explainBox, lang))}:</strong> ${esc(t(q.why, lang))}</p>
      </li>`;
    })
    .join("");
  return `
    ${missionBanner(labId, lang)}
    <div class="done-celebrate" aria-hidden="true">
      <span></span><span></span><span></span><span></span><span></span><span></span>
    </div>
    <p class="kicker">${esc(t(shell.steps.done, lang))} · ${esc(t(shell.doneTitle, lang))}</p>
    <p class="help">${esc(helpFor("done", lang))}</p>
    ${observationsTable(lang, lesson)}
    <article class="certificate" aria-label="${esc(t(shell.certificateTitle, lang))}">
      <p class="certificate-kicker">${esc(t(shell.certificateTitle, lang))}</p>
      <h2 class="certificate-title">${esc(t(copy.title, lang))}</h2>
      <p class="certificate-sub">${esc(t(shell.certificateSub, lang))}</p>
      <p class="score certificate-score"><span>${score}</span><small> / ${max}</small></p>
      <p class="certificate-score-label">${esc(fill(t(shell.certificateScore, lang), { score, max }))}</p>
      <p class="certificate-lang">${esc(t(shell.langFull[lang], lang))}</p>
    </article>
    <p class="lead">${esc(t(copy.doneBody, lang))}</p>
    <button type="button" class="primary share-btn" data-action="share">${esc(t(shell.shareLab, lang))}</button>
    <p class="share-note" id="share-note" hidden>${esc(t(shell.shareCopied, lang))}</p>
    <ol class="review">${items}</ol>
    <button type="button" class="primary" data-action="retry">${esc(t(shell.retry, lang))}</button>
    <button type="button" data-action="hub">${esc(t(shell.againHub, lang))}</button>
  `;
}

export function renderPanel(
  lang: Lang,
  lesson: LessonState,
  sim: AnySim,
  live: LiveView,
  pending: string | null,
  webglFailed: boolean,
): string {
  if (lesson.phase === "discover") return discoverPanel(lesson.labId, lang);
  if (lesson.phase === "predict") return predictPanel(lesson.labId, lang, pending);
  if (lesson.phase === "prepare") return preparePanel(lesson.labId, lang);
  if (lesson.phase === "test") return testPanel(lesson.labId, lang, sim, live, webglFailed);
  if (lesson.phase === "observe") return observePanel(lesson.labId, lang, lesson, sim, live);
  if (lesson.phase === "prove") return provePanel(lesson.labId, lang, lesson, sim, live);
  if (lesson.phase === "quiz") return quizPanel(lesson.labId, lang, lesson);
  return donePanel(lesson.labId, lang, lesson);
}

export function scoreOf(lesson: LessonState): { score: number; maxScore: number } {
  const key = QUIZ_ANSWERS[lesson.labId];
  const score = lesson.answers.reduce<number>((sum, ans, i) => sum + (ans === key[i] ? 1 : 0), 0);
  return { score, maxScore: key.length };
}
