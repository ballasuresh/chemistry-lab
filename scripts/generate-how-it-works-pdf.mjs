import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "docs");
const OUT_FILE = path.join(OUT_DIR, "Chemistry-Lab-How-It-Works.pdf");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function h1(doc, text) {
  doc.moveDown(0.2);
  doc.fontSize(20).font("Helvetica-Bold").fillColor("#062026").text(text, { align: "left" });
  doc.moveDown(0.2);
  doc.moveTo(doc.page.margins.left, doc.y).lineTo(doc.page.width - doc.page.margins.right, doc.y).strokeColor("#2a8090").lineWidth(1).stroke();
  doc.moveDown(0.6);
}

function h2(doc, text) {
  doc.moveDown(0.4);
  doc.fontSize(14).font("Helvetica-Bold").fillColor("#1a5562").text(text);
  doc.moveDown(0.2);
}

function p(doc, text) {
  doc.fontSize(10.5).font("Helvetica").fillColor("#062026").text(text, { lineGap: 2 });
  doc.moveDown(0.35);
}

function bullets(doc, items) {
  doc.fontSize(10.5).font("Helvetica").fillColor("#062026");
  items.forEach((item) => {
    doc.text(`• ${item}`, { indent: 14, continued: false, lineGap: 2 });
  });
  doc.moveDown(0.4);
}

function code(doc, text) {
  const x = doc.page.margins.left;
  const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const pad = 8;
  const startY = doc.y;
  doc.fontSize(9.5).font("Courier").fillColor("#062026");
  const height = doc.heightOfString(text, { width: width - pad * 2, lineGap: 2 });
  doc.roundedRect(x, startY, width, height + pad * 2, 6).fillAndStroke("#f0fafb", "#64c4d4");
  doc.fillColor("#062026").text(text, x + pad, startY + pad, { width: width - pad * 2, lineGap: 2 });
  doc.moveDown(0.6);
}

ensureDir(OUT_DIR);

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 54, bottom: 54, left: 54, right: 54 },
  info: {
    Title: "Chemistry Lab — How It Works",
    Author: "Chemistry Lab App",
  },
});

doc.pipe(fs.createWriteStream(OUT_FILE));

h1(doc, "Class 8 Labs — How It Works (Step by Step)");
p(doc, "This document explains the complete application flow, from the subject home to the last quiz question. It covers Chemistry, Mathematics, and Physics for Class 8.");
bullets(doc, [
  "App type: Web app (Vite + TypeScript) with 3D scenes using Three.js.",
  "Home screen: choose Chemistry, Mathematics, or Physics. Each subject has 6 labs.",
  "User flow in every lab: 1) Guess → 2) Try it → 3) Why → 4) Quiz (4 questions) → Done.",
  "Languages: English (EN), Telugu (te), Hindi (hi).",
]);

h2(doc, "How to run the application (for demo / teacher)");
code(
  doc,
  [
    "1) Install",
    "   npm install",
    "",
    "2) Start (development)",
    "   npm run dev",
    "",
    "3) Open in browser",
    "   http://localhost:5173",
    "",
    "Optional:",
    "   npm run build    (production build)",
    "   npm run preview  (preview production build)",
  ].join("\n"),
);
p(doc, "Note: The 3D view needs WebGL. If WebGL is not available, the app automatically switches to a 2D drawing mode and the lesson still works.");

h2(doc, "Main screens (what the student sees)");
bullets(doc, [
  "Home / Hub screen: shows 6 lab cards, progress badges (Not started / Keep going / Complete + score).",
  "Lab screen: left side is the 3D/2D lab viewport; right side is the lesson panel with steps and controls.",
  "Header bar: app title, lab title, chapter, and a step indicator (Guess / Try it / Why / Quiz).",
]);

h2(doc, "Navigation (URLs)");
bullets(doc, [
  "Open the hub: open the app normally (no query parameters).",
  "Open a specific lab directly: add ?lab=<labId> to the URL.",
  "Change language by URL: add ?lang=en or ?lang=te or ?lang=hi (saved for next time).",
]);
code(doc, ["Examples:", "  /?lab=combustion", "  /?lab=rusting&lang=hi"].join("\n"));

h2(doc, "The 4-step lesson flow (same structure for every lab)");
bullets(doc, [
  "Step 1 — Guess: student selects one option and presses “Lock my guess”.",
  "Step 2 — Try it: student uses buttons/sliders to perform the experiment; a To-Do list guides what must be completed.",
  "Step 3 — Why: the app explains what happened and shows key values/meters and a science statement/formula.",
  "Step 4 — Quiz: 4 multiple-choice questions; at the end, marks are shown and progress is saved.",
]);

h1(doc, "Lab-by-lab: what to do (one by one)");

h2(doc, "Lab 1: Thread and plastic (fibres)");
bullets(doc, [
  "Goal: Decide which fabric is best in rain (cotton vs nylon).",
  "Guess: pick Cotton / Wool / Nylon / Plastic.",
  "Try it (must do): soak at least 2 fibres and heat-test at least 1 fibre (To-Do list turns green when complete).",
  "Controls: choose fibre card → Soak → Stretch → Heat test; observe Wet/Stretch/Heat meters.",
  "Why: nylon absorbs little water and stays strong; cotton absorbs more and dries slower.",
  "Quiz: 4 questions about synthetic fibres, thermoplastics, plastic pollution, and water absorption.",
]);

h2(doc, "Lab 2: Air, water, rust (rusting)");
bullets(doc, [
  "Goal: Understand what rusting needs (air + water).",
  "Guess: Only air / Only water / Both / Neither.",
  "Try it (must do): slide Days to 7 (one week). Optional: toggle “Add salt” to see rusting faster.",
  "What to observe: tube A/B/C nails and rust percentage bars/meters.",
  "Why: rusting needs oxygen and water; oil layer blocks air; drying agent keeps air dry; salt speeds up rusting.",
  "Quiz: which tube rusts, why oil is used, galvanisation, salt effect.",
]);

h2(doc, "Lab 3: The blue solution (displacement)");
bullets(doc, [
  "Goal: See displacement reactions using metal strips and salt solutions.",
  "Guess: what happens when zinc is dipped in copper sulphate (blue solution).",
  "Try it (must do): make one “Yes reaction” and one “No reaction” (To-Do list: sawYes and sawNo).",
  "Controls: pick Metal (Zn/Fe/Cu/Ag), pick Solution (CuSO4/FeSO4/ZnSO4), press Dip.",
  "What to observe: blue color fading and a copper-colored coat when reaction happens.",
  "Why: more reactive metal displaces less reactive metal from its salt (reactivity series).",
  "Quiz: displacement definition, copper in zinc sulphate, most reactive metal, why CuSO4 is blue.",
]);

h2(doc, "Lab 4: Buried sunlight (fuels)");
bullets(doc, [
  "Goal: Understand fossil fuels are exhaustible; see fractional distillation idea.",
  "Guess: whether fossil fuels last forever or run out.",
  "Try it (must do): slide Years of use to 20 and change Tower temperature to see at least 2 fractions appear.",
  "What to observe: coal/oil/gas reserve meters dropping; marker moving on distillation tower; different fractions.",
  "Why: fossil fuels take millions of years to form; fractional distillation separates by boiling point.",
  "Quiz: exhaustible vs inexhaustible, refinery separation method, bitumen usage, coal formation source.",
]);

h2(doc, "Lab 5: The three zones (combustion)");
bullets(doc, [
  "Goal: Find the hottest zone of a candle flame and understand the fire triangle.",
  "Guess: inner vs middle vs outer flame zone hottest.",
  "Try it (must do): measure inner, middle, outer (3 actions) and then cover the flame until it goes out.",
  "Controls: Light candle, Measure inner/middle/outer, Lower glass, Lift glass.",
  "What to observe: temperatures for each zone; oxygen decreases under glass; flame goes out when oxygen is low.",
  "Why: outer blue zone has complete combustion and is hottest; yellow zone glows due to soot; glass removes oxygen.",
  "Quiz: hottest zone, why glass puts out flame, 3 things needed for fire, why yellow is luminous.",
]);

h2(doc, "Lab 6: Will the bulb glow? (electrolyte)");
bullets(doc, [
  "Goal: Identify electrolytes (ionic solutions) vs poor conductors; see electroplating.",
  "Guess: which liquid makes bulb glow (distilled/sugar/salt/oil).",
  "Try it (must do): test one conducting liquid and one non-conducting liquid (To-Do list checks both).",
  "Controls: pick liquid (distilled/tap/salt/sugar/lemon/oil/acid), toggle Tester on/off, optionally start copper plating.",
  "What to observe: LED brightness tracks conductivity; bubbles appear for good conductors; key becomes copper-colored during plating.",
  "Why: ions carry charge in liquids; sugar does not form ions; electroplating deposits copper on the key.",
  "Quiz: distilled water reason, electrolyte definition, cathode in plating, sugar solution reason.",
]);

doc.addPage();
h1(doc, "Mathematics labs (Class 8)");
bullets(doc, [
  "Profit and loss: move cost and selling price. Profit % = ((SP − CP) / CP) × 100. Do one profit and one loss.",
  "Simple interest: SI = (P × R × T) / 100. Set time to 3 years or more and rate to 8% or more.",
  "Direct and inverse: notebooks cost more as the count rises (direct). More workers finish in fewer days (inverse).",
  "Cube and cuboid: volume = l × b × h. Make all edges equal, then make them different.",
  "The straight line: y = mx + c. Make the slope positive, then negative.",
  "Powers: 2³ = 8, not 6. Set the power to 2 (a square) and to 3 (a cube).",
]);

h1(doc, "Physics labs (Class 8)");
bullets(doc, [
  "Force and pressure: Pressure = Force / Area. Try a wide area and a tiny area.",
  "Friction: ice lets the block slide far. Sandpaper stops it. Friction opposes motion and makes heat.",
  "Sound: loudness follows amplitude. Pitch follows frequency, in hertz. Sound cannot travel in a vacuum.",
  "Light: angle of incidence = angle of reflection, both measured from the normal.",
  "Charges: like charges repel, unlike charges attract. In a thunderstorm, stay inside a closed building.",
  "Speed: speed = distance / time, in m/s. Make a speed of at least 10 m/s and a speed of 2 m/s or less.",
]);

h1(doc, "Technical working (for developer / teacher verification)");

h2(doc, "Key source files (what controls what)");
bullets(doc, [
  "Entry point: src/main.ts → calls startApp(root).",
  "App controller + state machine: src/app.ts (routing, phases, events, animation loop).",
  "UI rendering (HTML strings): src/ui.ts (hub cards, steps header, panels, controls, quiz, done screen).",
  "Simulation logic: src/sims.ts (state models, applyAction, stepSim, proofReady, liveView values).",
  "3D/2D rendering: src/viewport.ts (Three.js scenes per lab + fallback 2D drawing).",
  "Text & questions (EN/TE/HI): src/i18n.ts.",
  "Local storage + helpers: src/util.ts (language, progress save/load, analytics postMessage).",
]);

h2(doc, "State machine (Lesson phases)");
code(
  doc,
  [
    "LessonState.phase:",
    "  predict → test → prove → quiz → done",
    "",
    "Events:",
    "  - select prediction (data-choice) -> pending set",
    "  - Lock my guess (data-action=lock) -> phase=test",
    "  - Show me why (data-action=prove) -> phase=prove (only when proofReady)",
    "  - Start 4 questions (data-action=quiz) -> phase=quiz",
    "  - Next question (data-action=next) -> advances quizIndex; on last -> phase=done + saveProgress",
  ].join("\n"),
);

h2(doc, "Data saved on the student device");
bullets(doc, [
  "Language: localStorage key chemistry-lab-lang.",
  "Progress per lab (completed + score): localStorage key chemistry-lab-progress.",
  "If localStorage is blocked, the app uses an in-memory fallback store (progress resets when the tab closes).",
]);

h2(doc, "How the 3D lab stays live");
bullets(doc, [
  "An animation loop (requestAnimationFrame) runs continuously.",
  "During test/prove phases: stepSim() updates the simulation over time (dt) and viewport renders it.",
  "UI live values (meters/stats/text) are refreshed in updateLive() without rebuilding the full panel.",
]);

p(doc, "Generated from the current codebase of the Chemistry Lab project. You can regenerate this PDF anytime by running: npm run generate:pdf");

doc.end();

console.log(`Generated PDF: ${OUT_FILE}`);
