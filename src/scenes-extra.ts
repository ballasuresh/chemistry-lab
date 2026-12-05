import * as THREE from "three";
import type { AnySim } from "./sims";
import { BIOLOGY_FRAMING, biologyScene, drawBiology2d } from "./biology-scenes";
import {
  boxArea,
  boxVolume,
  powerValue,
  pressureValue,
  profitPercent,
  simpleInterest,
  moonLitRatio,
  moonPhaseName,
  slideOf,
  type ChargeSim,
  type ExponentSim,
  type FrictionSim,
  type GraphSim,
  type InterestSim,
  type LightSim,
  type MensurationSim,
  type PercentSim,
  type PressureSim,
  type ProportionSim,
  type SoundSim,
  type StarsSim,
} from "./sims-extra";
import type { ExtraLabId } from "./types";
import { isBiologyLab } from "./types";

const TEAL = 0x0f6f6a;

export interface ExtraScene {
  group: THREE.Group;
  update: (sim: AnySim, time: number) => void;
}

export const EXTRA_FRAMING: Record<ExtraLabId, { radius: number; phi: number; theta: number; lookY: number }> = {
  ...BIOLOGY_FRAMING,
  percent: { radius: 2.35, phi: 1.0, theta: 0.34, lookY: 0.48 },
  interest: { radius: 2.35, phi: 1.0, theta: 0.3, lookY: 0.52 },
  proportion: { radius: 2.5, phi: 1.01, theta: 0.28, lookY: 0.5 },
  mensuration: { radius: 2.4, phi: 0.98, theta: 0.42, lookY: 0.52 },
  graph: { radius: 2.4, phi: 1.03, theta: 0.26, lookY: 0.56 },
  exponents: { radius: 2.4, phi: 1.0, theta: 0.28, lookY: 0.5 },
  pressure: { radius: 2.35, phi: 0.98, theta: 0.36, lookY: 0.44 },
  friction: { radius: 2.5, phi: 1.03, theta: 0.14, lookY: 0.42 },
  sound: { radius: 2.5, phi: 1.0, theta: 0.22, lookY: 0.52 },
  light: { radius: 2.4, phi: 0.98, theta: 0.46, lookY: 0.52 },
  charge: { radius: 2.35, phi: 1.0, theta: 0.14, lookY: 0.52 },
  stars: { radius: 2.7, phi: 1.05, theta: 0.12, lookY: 0.62 },
};

function matte(color: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.74, metalness: 0.05 });
}

function metal(color = TEAL): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.7 });
}

function solid(color: number, emissive = 0x000000): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: emissive ? 0.45 : 0, roughness: 0.45 });
}

function stage(): THREE.Group {
  const group = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CircleGeometry(2.5, 48), matte(0xffffff));
  disc.rotation.x = -Math.PI / 2;
  disc.receiveShadow = true;
  const lip = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.04, 1.28), matte(0x14b8a6));
  lip.position.y = 0.06;
  lip.castShadow = true;
  const table = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 1.2), matte(0xf4f7fa));
  table.position.y = 0.1;
  table.castShadow = true;
  table.receiveShadow = true;
  group.add(disc, lip, table);
  return group;
}

function bar(color: number, w = 0.28): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 1, w), solid(color));
  mesh.castShadow = true;
  return mesh;
}

function stand(mesh: THREE.Mesh, scaleY: number, base = 0.12): void {
  mesh.scale.y = scaleY;
  mesh.position.y = base + scaleY / 2;
}

function tag(): { sprite: THREE.Sprite; set: (text: string) => void } {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(1.35, 0.26, 1);
  let last = "";
  return {
    sprite,
    set(text: string) {
      if (!ctx || text === last) return;
      last = text;
      ctx.clearRect(0, 0, 512, 96);
      ctx.fillStyle = "#1a6574";
      ctx.fillRect(12, 14, 488, 68);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 36px Tomorrow, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 256, 48);
      texture.needsUpdate = true;
    },
  };
}

function percentScene(): ExtraScene {
  const group = stage();
  const cp = bar(0xc45a1a);
  const sp = bar(0x2f6b45);
  cp.position.set(-0.38, 0.12, 0);
  sp.position.set(0.38, 0.12, 0);
  const label = tag();
  label.sprite.position.set(0, 1.45, 0);
  group.add(cp, sp, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as PercentSim;
      stand(cp, Math.max(0.08, s.cp / 180));
      stand(sp, Math.max(0.08, s.sp / 180));
      const gain = profitPercent(s);
      (sp.material as THREE.MeshStandardMaterial).color.setHex(gain >= 0 ? 0x2f6b45 : 0xb54824);
      label.set(`${gain > 0 ? "Profit" : gain < 0 ? "Loss" : "Even"} ${Math.abs(gain).toFixed(0)}%`);
    },
  };
}

function interestScene(): ExtraScene {
  const group = stage();
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 1, 24), metal(0xe0b04a));
  stack.position.set(0, 0.12, 0);
  stack.castShadow = true;
  const label = tag();
  label.sprite.position.set(0, 1.55, 0);
  group.add(stack, label.sprite);
  return {
    group,
    update(sim, time) {
      const s = sim as InterestSim;
      const si = simpleInterest(s);
      stand(stack, 0.35 + si / s.principal);
      stack.rotation.y = time * 0.25;
      label.set(`₹${Math.round(s.principal + si)}`);
    },
  };
}

function proportionScene(): ExtraScene {
  const group = stage();
  const people: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i += 1) {
    const person = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.16, 4, 8), matte(TEAL));
    person.position.set(-1.05 + i * 0.16, 0.28, 0.15);
    person.castShadow = true;
    group.add(person);
    people.push(person);
  }
  const result = bar(0xc45a1a, 0.22);
  result.position.set(0, 0.12, -0.28);
  const label = tag();
  label.sprite.position.set(0, 1.5, 0);
  group.add(result, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as ProportionSim;
      people.forEach((person, i) => {
        person.visible = i < s.count;
      });
      const value = s.mode === "direct" ? s.count / 12 : Math.min(1, 2 / s.count);
      stand(result, 0.2 + value * 1.1);
      (result.material as THREE.MeshStandardMaterial).color.setHex(s.mode === "direct" ? 0x2a7ca8 : 0xc45a1a);
      label.set(s.mode === "direct" ? `₹${20 * s.count}` : `${(24 / s.count).toFixed(1)} days`);
    },
  };
}

function mensurationScene(): ExtraScene {
  const group = stage();
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), solid(0x34acc4));
  box.position.set(0, 0.55, 0);
  box.castShadow = true;
  const label = tag();
  label.sprite.position.set(0, 1.55, 0);
  group.add(box, label.sprite);
  return {
    group,
    update(sim, time) {
      const s = sim as MensurationSim;
      box.scale.set(0.28 * s.length, 0.28 * s.height, 0.28 * s.breadth);
      box.position.y = 0.12 + box.scale.y / 2;
      box.rotation.y = time * 0.2;
      label.set(`V ${boxVolume(s)}  ·  A ${boxArea(s)}`);
    },
  };
}

function graphScene(): ExtraScene {
  const group = stage();
  const axisX = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.03, 0.03), matte(0x1a5562));
  const axisY = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.4, 0.03), matte(0x1a5562));
  axisX.position.set(0, 0.7, 0);
  axisY.position.set(0, 0.7, 0);
  const dots: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i += 1) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), solid(0xc45a1a, 0xc45a1a));
    group.add(dot);
    dots.push(dot);
  }
  const label = tag();
  label.sprite.position.set(0, 1.6, 0);
  group.add(axisX, axisY, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as GraphSim;
      dots.forEach((dot, i) => {
        const x = i - 2;
        const y = s.slope * x + s.intercept;
        dot.position.set(x * 0.32, 0.7 + y * 0.16, 0.04);
      });
      label.set(`y = ${s.slope}x + ${s.intercept}`);
    },
  };
}

function exponentScene(): ExtraScene {
  const group = stage();
  const cubes: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i += 1) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), solid(0x34acc4));
    const col = i % 4;
    const row = Math.floor(i / 4);
    cube.position.set(-0.36 + col * 0.22, 0.22 + row * 0.2, 0);
    cube.castShadow = true;
    group.add(cube);
    cubes.push(cube);
  }
  const label = tag();
  label.sprite.position.set(0, 1.45, 0);
  group.add(label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as ExponentSim;
      const value = powerValue(s);
      cubes.forEach((cube, i) => {
        cube.visible = i < Math.min(16, value);
      });
      label.set(`${s.base}^${s.power} = ${value}`);
    },
  };
}

function pressureScene(): ExtraScene {
  const group = stage();
  const foam = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.28, 0.7), matte(0xf4efe4));
  foam.position.set(0, 0.26, 0);
  foam.castShadow = true;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 24), metal(0x8d949c));
  foot.position.set(0, 0.5, 0);
  foot.castShadow = true;
  const label = tag();
  label.sprite.position.set(0, 1.25, 0);
  group.add(foam, foot, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as PressureSim;
      const p = pressureValue(s);
      const width = 0.35 + s.area / 28;
      foot.scale.set(width, 1, width);
      foam.scale.y = Math.max(0.25, 1.15 - p / 35);
      foam.position.y = 0.16 + 0.12 * foam.scale.y;
      foot.position.y = foam.position.y + 0.16 * foam.scale.y;
      label.set(`${p.toFixed(1)} N/cm²`);
    },
  };
}

function frictionScene(): ExtraScene {
  const group = stage();
  const road = new THREE.Mesh(new THREE.BoxGeometry(2, 0.06, 0.55), matte(0xc8d4d8));
  road.position.set(0, 0.16, 0);
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.22), solid(0xc45a1a));
  block.position.set(-0.7, 0.32, 0);
  block.castShadow = true;
  const label = tag();
  label.sprite.position.set(0, 1.15, 0);
  group.add(road, block, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as FrictionSim;
      const colors = { ice: 0xd7eef8, wood: 0xc4a06a, sand: 0xb54824 };
      (road.material as THREE.MeshStandardMaterial).color.setHex(colors[s.surface]);
      block.position.x = -0.75 + slideOf(s) * 1.5;
      label.set(`${s.surface} · ${Math.round(slideOf(s) * 100)}%`);
    },
  };
}

function soundScene(): ExtraScene {
  const group = stage();
  const speaker = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 24), metal());
  speaker.rotation.x = Math.PI / 2;
  speaker.position.set(-0.85, 0.4, 0);
  const dots: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i += 1) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), solid(0x2a7ca8, 0x2a7ca8));
    group.add(dot);
    dots.push(dot);
  }
  const label = tag();
  label.sprite.position.set(0.2, 1.25, 0);
  group.add(speaker, label.sprite);
  return {
    group,
    update(sim, time) {
      const s = sim as SoundSim;
      speaker.scale.setScalar(0.7 + s.amp / 140);
      dots.forEach((dot, i) => {
        const x = -0.35 + i * 0.1;
        const y = Math.sin(time * (1.2 + s.freq / 280) + i * (0.35 + s.freq / 700)) * (0.08 + s.amp / 280);
        dot.position.set(x, 0.55 + y, 0);
      });
      label.set(`${s.amp} · ${s.freq} Hz`);
    },
  };
}

function lightScene(): ExtraScene {
  const group = stage();
  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 0.7), metal(0xd5eef2));
  mirror.position.set(0.55, 0.7, 0);
  const normal = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.02), matte(0x1a5562));
  normal.position.set(0.15, 0.7, 0);
  const incoming = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.035, 0.035), solid(0x2a7ca8, 0x2a7ca8));
  const outgoing = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.035, 0.035), solid(0xc45a1a, 0xc45a1a));
  const label = tag();
  label.sprite.position.set(-0.15, 1.5, 0);
  group.add(mirror, normal, incoming, outgoing, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as LightSim;
      const rad = (s.angle * Math.PI) / 180;
      const reach = 0.42;
      incoming.rotation.z = rad;
      outgoing.rotation.z = -rad;
      incoming.position.set(0.5 - Math.cos(rad) * reach, 0.7 - Math.sin(rad) * reach, 0);
      outgoing.position.set(0.5 - Math.cos(-rad) * reach, 0.7 - Math.sin(-rad) * reach, 0);
      label.set(`i = r = ${s.angle}°`);
    },
  };
}

function chargeScene(): ExtraScene {
  const group = stage();
  const leftMat = solid(0xc45a1a, 0xc45a1a);
  const rightMat = solid(0x2a7ca8, 0x2a7ca8);
  const left = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 18), leftMat);
  const right = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 18), rightMat);
  left.castShadow = true;
  right.castShadow = true;
  left.position.y = 0.48;
  right.position.y = 0.48;
  const label = tag();
  label.sprite.position.set(0, 1.25, 0);
  group.add(left, right, label.sprite);
  return {
    group,
    update(sim, time) {
      const s = sim as ChargeSim;
      const same = s.left === s.right;
      const gap = same ? 0.62 : 0.32;
      const bob = Math.sin(time * 2) * 0.02;
      left.position.x = -gap + bob;
      right.position.x = gap - bob;
      leftMat.color.setHex(s.left === "+" ? 0xc45a1a : 0x2a7ca8);
      rightMat.color.setHex(s.right === "+" ? 0xc45a1a : 0x2a7ca8);
      label.set(`${s.left}   ${s.right}   ${same ? "repel" : "attract"}`);
    },
  };
}

function starsScene(): ExtraScene {
  const group = stage();
  const sky = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.05, 0.08), matte(0x0b1d33));
  sky.position.set(0, 0.78, -0.28);
  const moonLit = new THREE.Mesh(new THREE.SphereGeometry(0.28, 28, 20), solid(0xf2f0e4, 0xf2f0e4));
  const moonDark = new THREE.Mesh(new THREE.SphereGeometry(0.281, 28, 20), matte(0x1a2433));
  moonLit.position.set(0, 0.82, -0.12);
  moonDark.position.copy(moonLit.position);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.34, 28, 20), solid(0xf0a020, 0xf0a020));
  sun.position.set(0, 0.84, -0.1);
  const planet = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 20), solid(0xc48a4a, 0x7a4a22));
  planet.position.set(0, 0.82, -0.1);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.02, 8, 40), matte(0xe8d4b0));
  band.rotation.x = Math.PI / 2.4;
  band.position.copy(planet.position);
  const ursaGroup = new THREE.Group();
  const dips: [number, number][] = [
    [-0.55, 0.55],
    [-0.28, 0.62],
    [0.0, 0.58],
    [0.28, 0.64],
    [0.52, 0.72],
    [0.38, 0.92],
    [0.08, 0.88],
  ];
  for (const [x, y] of dips) {
    const star = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), solid(0xfff4c2, 0xfff4c2));
    star.position.set(x, y, -0.08);
    ursaGroup.add(star);
  }
  const label = tag();
  label.sprite.position.set(0, 1.42, 0);
  group.add(sky, moonLit, moonDark, sun, planet, band, ursaGroup, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as StarsSim;
      const showMoon = s.body === "moon";
      const showSun = s.body === "sun";
      const showUrsa = s.body === "ursa";
      const showPlanet = s.body === "jupiter";
      moonLit.visible = showMoon;
      moonDark.visible = showMoon;
      sun.visible = showSun;
      ursaGroup.visible = showUrsa;
      planet.visible = showPlanet;
      band.visible = showPlanet;
      if (showMoon) {
        const lit = moonLitRatio(s.phase);
        moonDark.scale.set(1, 1, 1);
        moonDark.rotation.y = 0;
        // Cover more of the lit sphere as phase goes toward new moon.
        moonDark.position.x = (0.5 - lit) * 0.42;
        moonDark.scale.x = 0.55 + (1 - lit) * 0.55;
        label.set(`Moon · ${moonPhaseName(s.phase)}`);
      } else if (showSun) {
        label.set("Sun · own light");
      } else if (showUrsa) {
        label.set("Great Bear · constellation");
      } else {
        label.set("Jupiter · planet");
      }
    },
  };
}

const BUILD: Record<Exclude<ExtraLabId, import("./types").BiologyLabId>, () => ExtraScene> = {
  percent: percentScene,
  interest: interestScene,
  proportion: proportionScene,
  mensuration: mensurationScene,
  graph: graphScene,
  exponents: exponentScene,
  pressure: pressureScene,
  friction: frictionScene,
  sound: soundScene,
  light: lightScene,
  charge: chargeScene,
  stars: starsScene,
};

export function extraScene(lab: ExtraLabId): ExtraScene {
  if (isBiologyLab(lab)) return biologyScene(lab);
  return BUILD[lab as Exclude<ExtraLabId, import("./types").BiologyLabId>]();
}

export function drawExtra2d(ctx: CanvasRenderingContext2D, w: number, h: number, lab: ExtraLabId, sim: AnySim): void {
  if (isBiologyLab(lab)) {
    drawBiology2d(ctx, w, h, lab, sim);
    return;
  }
  ctx.clearRect(0, 0, w, h);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#ffffff");
  sky.addColorStop(1, "#d7f3f7");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#1a6574";
  ctx.font = "700 28px Tomorrow, sans-serif";
  ctx.textAlign = "center";

  if (lab === "percent") {
    const s = sim as PercentSim;
    const gain = profitPercent(s);
    ctx.fillStyle = "#c45a1a";
    ctx.fillRect(w * 0.3, h * 0.7 - s.cp, 40, s.cp);
    ctx.fillStyle = gain >= 0 ? "#2f6b45" : "#b54824";
    ctx.fillRect(w * 0.55, h * 0.7 - s.sp, 40, s.sp);
    ctx.fillStyle = "#1a6574";
    ctx.fillText(`${gain.toFixed(0)}%`, w / 2, h * 0.25);
  } else if (lab === "interest") {
    const s = sim as InterestSim;
    ctx.fillText(`₹${Math.round(s.principal + simpleInterest(s))}`, w / 2, h / 2);
  } else if (lab === "proportion") {
    const s = sim as ProportionSim;
    ctx.fillText(s.mode === "direct" ? `₹${20 * s.count}` : `${(24 / s.count).toFixed(1)} days`, w / 2, h / 2);
  } else if (lab === "mensuration") {
    const s = sim as MensurationSim;
    ctx.strokeStyle = "#2a8090";
    ctx.lineWidth = 3;
    ctx.strokeRect(w / 2 - s.length * 18, h / 2 - s.height * 16, s.length * 36, s.height * 32);
    ctx.fillText(`V ${boxVolume(s)}`, w / 2, h * 0.25);
  } else if (lab === "graph") {
    const s = sim as GraphSim;
    ctx.strokeStyle = "#1a5562";
    ctx.beginPath();
    ctx.moveTo(w * 0.2, h * 0.75);
    ctx.lineTo(w * 0.8, h * 0.75);
    ctx.moveTo(w * 0.5, h * 0.2);
    ctx.lineTo(w * 0.5, h * 0.85);
    ctx.stroke();
    ctx.strokeStyle = "#c45a1a";
    ctx.beginPath();
    for (let i = 0; i < 5; i += 1) {
      const x = i - 2;
      const px = w * 0.5 + x * 40;
      const py = h * 0.75 - (s.slope * x + s.intercept) * 28;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else if (lab === "exponents") {
    const s = sim as ExponentSim;
    ctx.fillText(`${s.base}^${s.power} = ${powerValue(s)}`, w / 2, h / 2);
  } else if (lab === "pressure") {
    const s = sim as PressureSim;
    const p = pressureValue(s);
    const tipW = Math.max(8, s.area * 4);
    const dent = Math.min(h * 0.28, (s.force / Math.max(1, s.area)) * 3);
    ctx.fillStyle = "#c4a06a";
    ctx.fillRect(w * 0.2, h * 0.62, w * 0.6, h * 0.12);
    ctx.fillStyle = "#8b5a2b";
    ctx.beginPath();
    ctx.moveTo(w * 0.2, h * 0.62);
    ctx.lineTo(w * 0.5 - tipW / 2, h * 0.62);
    ctx.quadraticCurveTo(w * 0.5, h * 0.62 + dent, w * 0.5 + tipW / 2, h * 0.62);
    ctx.lineTo(w * 0.8, h * 0.62);
    ctx.lineTo(w * 0.8, h * 0.74);
    ctx.lineTo(w * 0.2, h * 0.74);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#c45a1a";
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - tipW / 2, h * 0.62 - 20);
    ctx.lineTo(w * 0.5 + tipW / 2, h * 0.62 - 20);
    ctx.lineTo(w * 0.5 + 6, h * 0.62);
    ctx.lineTo(w * 0.5 - 6, h * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#1a6574";
    ctx.fillText(`${p.toFixed(1)} N/cm²`, w / 2, h * 0.22);
    ctx.font = "600 16px Tomorrow, sans-serif";
    ctx.fillText(`F ${s.force} N · A ${s.area} cm²`, w / 2, h * 0.32);
  } else if (lab === "friction") {
    const s = sim as FrictionSim;
    ctx.fillStyle = s.surface === "ice" ? "#d7eef8" : s.surface === "sand" ? "#b54824" : "#c4a06a";
    ctx.fillRect(w * 0.15, h * 0.62, w * 0.7, 18);
    const travel = slideOf(s);
    ctx.fillStyle = "#c45a1a";
    ctx.fillRect(w * (0.2 + travel * 0.5), h * 0.5, 36, 28);
    ctx.fillStyle = "#1a6574";
    ctx.fillText(s.surface, w / 2, h * 0.28);
    ctx.font = "600 16px Tomorrow, sans-serif";
    ctx.fillText(`push ${s.push} · slide ${(travel * 100).toFixed(0)}%`, w / 2, h * 0.38);
  } else if (lab === "sound") {
    const s = sim as SoundSim;
    ctx.beginPath();
    ctx.strokeStyle = "#2a7ca8";
    ctx.lineWidth = 3;
    for (let x = 0; x < w; x += 4) {
      const y = h * 0.5 + Math.sin(x / Math.max(8, 40 - s.freq / 40)) * (s.amp / 4);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = "#1a6574";
    ctx.fillText(`${s.amp} amp · ${s.freq} Hz`, w / 2, h * 0.22);
  } else if (lab === "light") {
    const s = sim as LightSim;
    const rad = (s.angle * Math.PI) / 180;
    const mx = w * 0.5;
    const my = h * 0.55;
    ctx.strokeStyle = "#5a4630";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(mx, my - 120);
    ctx.lineTo(mx, my + 80);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#1a5562";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(mx, my - 100);
    ctx.lineTo(mx, my + 100);
    ctx.stroke();
    ctx.strokeStyle = "#2a7ca8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mx - Math.sin(rad) * 140, my + Math.cos(rad) * 140);
    ctx.lineTo(mx, my);
    ctx.stroke();
    ctx.strokeStyle = "#c45a1a";
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(mx + Math.sin(rad) * 140, my + Math.cos(rad) * 140);
    ctx.stroke();
    ctx.fillStyle = "#1a6574";
    ctx.fillText(`i = r = ${s.angle}°`, w / 2, h * 0.18);
  } else if (lab === "charge") {
    const s = sim as ChargeSim;
    const same = s.left === s.right;
    const gap = same ? 0.22 : 0.12;
    const drawBall = (x: number, sign: "+" | "-", color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, h * 0.5, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "700 32px Tomorrow, sans-serif";
      ctx.fillText(sign, x, h * 0.52);
    };
    drawBall(w * (0.5 - gap), s.left, s.left === "+" ? "#c45a1a" : "#2a7ca8");
    drawBall(w * (0.5 + gap), s.right, s.right === "+" ? "#c45a1a" : "#2a7ca8");
    ctx.fillStyle = "#1a6574";
    ctx.font = "700 22px Tomorrow, sans-serif";
    ctx.fillText(same ? "repel" : "attract", w / 2, h * 0.22);
  } else if (lab === "stars") {
    const s = sim as StarsSim;
    ctx.fillStyle = "#0b1d33";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f2f0e4";
    if (s.body === "moon") {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0b1d33";
      ctx.beginPath();
      ctx.arc(w / 2 + (0.5 - moonLitRatio(s.phase)) * 60, h / 2, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f2f0e4";
      ctx.fillText(moonPhaseName(s.phase), w / 2, h * 0.82);
    } else if (s.body === "sun") {
      ctx.fillStyle = "#f0a020";
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff4c2";
      ctx.fillText("Sun", w / 2, h * 0.82);
    } else if (s.body === "ursa") {
      const pts: [number, number][] = [
        [0.28, 0.58],
        [0.38, 0.52],
        [0.48, 0.55],
        [0.58, 0.5],
        [0.68, 0.44],
        [0.62, 0.32],
        [0.5, 0.34],
      ];
      ctx.fillStyle = "#fff4c2";
      for (const [nx, ny] of pts) {
        ctx.beginPath();
        ctx.arc(w * nx, h * ny, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillText("Great Bear", w / 2, h * 0.82);
    } else {
      ctx.fillStyle = "#c48a4a";
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#e8d4b0";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, 62, 18, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#fff4c2";
      ctx.fillText("Jupiter", w / 2, h * 0.82);
    }
  }
}
