import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("public/images");
fs.mkdirSync(dir, { recursive: true });

const cards = {
  percent: ["#e7f6ea", "#2f6b45", "M180 250 h80 v-90 h40 v90 h80 v40 h-200 z M300 160 h70 v30 h-70 z"],
  interest: ["#fff7e8", "#c45a1a", "M150 300 h40 v-80 h40 v80 h40 v-140 h40 v140 h40 v-200 h40 v200 h40 v40 h-280 z"],
  proportion: ["#e8f4ff", "#2a7ca8", "M140 250 h360 v30 h-360 z M170 180 l40-70 h30 l40 70 h-30 l-8-16 h-34 l-8 16 z M360 170 h90 v80 h-90 z"],
  mensuration: ["#e5f7fb", "#2a8090", "M180 250 l140-70 v120 l-140 70 z M180 250 v120 M320 180 v120"],
  graph: ["#fff1ea", "#b54824", "M160 320 h320 M250 120 v240 M220 260 l180-120"],
  exponents: ["#e5f7fb", "#1a6574", "M170 180 h70 v70 h-70 z M250 180 h70 v70 h-70 z M170 260 h70 v70 h-70 z M250 260 h70 v70 h-70 z"],
  pressure: ["#fff1ea", "#c45a1a", "M160 280 h320 v50 h-320 z M300 120 l30 140 h-60 z"],
  friction: ["#f8efe4", "#8a5a2a", "M140 300 h360 v16 h-360 z M180 240 h80 v60 h-80 z M150 316 h20 v-20 M190 316 h20 v-28 M230 316 h16 v-16 M270 316 h24 v-30"],
  sound: ["#e8f4ff", "#2a7ca8", "M120 240 q40-80 80 0 t80 0 t80 0 t80 0 t80 0"],
  light: ["#f3fbff", "#2a8090", "M430 120 v240 M160 280 l250-80 M160 160 l250 80"],
  charge: ["#fff4f0", "#b54824", "M180 240 m-50 0 a50 50 0 1 0 100 0 a50 50 0 1 0 -100 0 M400 240 m-50 0 a50 50 0 1 0 100 0 a50 50 0 1 0 -100 0 M165 240 h30 M180 225 v30 M385 240 h30"],
  speed: ["#e7f6ea", "#2f6b45", "M140 280 h280 M420 280 l-40-24 v48 z M200 250 a30 30 0 1 0 0.1 0"],
  cell: ["#e8f6ea", "#2f8f45", "M320 240 m-90 0 a90 90 0 1 0 180 0 a90 90 0 1 0 -180 0 M320 240 m-35 0 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0 M250 200 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M390 260 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0"],
  microbes: ["#e5f7fb", "#1a6574", "M220 240 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 M360 200 m-28 0 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0 M400 290 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0"],
  crops: ["#fff7e8", "#c45a1a", "M160 320 h320 v20 h-320 z M300 300 v-120 M270 200 h60 M250 160 h100 M300 140 l40-50 h-80 z"],
  reproduce: ["#e8f4ff", "#2a7ca8", "M200 260 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 M280 250 m-28 0 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0 M360 240 m-36 0 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 M420 230 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0"],
  conserve: ["#e7f6ea", "#2f6b45", "M180 320 v-80 M180 240 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 M300 320 v-110 M300 210 m-50 0 a50 50 0 1 0 100 0 a50 50 0 1 0 -100 0 M420 320 v-70 M420 250 m-35 0 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0"],
  pollution: ["#fff1ea", "#b54824", "M180 300 h80 v-120 h-80 z M220 160 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 M340 310 h180 v40 h-180 z M360 280 h40 v-40 h40 v-40 h40"],
};

for (const [name, [bg, stroke, d]] of Object.entries(cards)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
  <rect width="640" height="480" fill="${bg}"/>
  <path d="${d}" fill="none" stroke="${stroke}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`;
  fs.writeFileSync(path.join(dir, `poster-${name}.svg`), svg);
}
console.log("posters", Object.keys(cards).length);
