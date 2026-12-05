import * as THREE from "three";
import type { AnySim } from "./sims";
import {
  riskOf,
  wildlifeOf,
  type BiologySim,
  type CellSim,
  type ConserveSim,
  type CropsSim,
  type MicrobesSim,
  type PollutionSim,
  type ReproduceSim,
} from "./biology-sims";
import type { BiologyLabId } from "./types";

const TEAL = 0x0f6f6a;
const GREEN = 0x2f6b45;

export interface BiologyScene {
  group: THREE.Group;
  update: (sim: AnySim, time: number) => void;
}

export const BIOLOGY_FRAMING: Record<BiologyLabId, { radius: number; phi: number; theta: number; lookY: number }> = {
  cell: { radius: 2.55, phi: 1.02, theta: 0.28, lookY: 0.54 },
  microbes: { radius: 2.55, phi: 1.03, theta: 0.24, lookY: 0.52 },
  crops: { radius: 2.7, phi: 1.05, theta: 0.2, lookY: 0.46 },
  reproduce: { radius: 2.6, phi: 1.02, theta: 0.32, lookY: 0.49 },
  conserve: { radius: 2.75, phi: 1.06, theta: 0.16, lookY: 0.54 },
  pollution: { radius: 2.6, phi: 1.02, theta: 0.28, lookY: 0.52 },
};

function matte(color: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.74, metalness: 0.05 });
}

function solid(color: number, emissive = 0x000000): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: emissive ? 0.4 : 0, roughness: 0.45 });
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
      ctx.font = "700 34px Tomorrow, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 256, 48);
      texture.needsUpdate = true;
    },
  };
}

function cellScene(): BiologyScene {
  const group = stage();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), solid(0xf2c9b0));
  body.position.y = 0.75;
  const wall = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), solid(0x7cbc5a));
  wall.position.y = 0.75;
  wall.scale.set(1.05, 1.05, 1.05);
  const nucleus = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), solid(0x8b3a5c));
  nucleus.position.set(0.05, 0.8, 0.15);
  const chloro: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i += 1) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), solid(0x2f8f3a, 0x145022));
    leaf.position.set(Math.cos((i / 5) * Math.PI * 2) * 0.32, 0.7 + (i % 2) * 0.12, Math.sin((i / 5) * Math.PI * 2) * 0.28);
    chloro.push(leaf);
    group.add(leaf);
  }
  const label = tag();
  label.sprite.position.set(0, 1.55, 0);
  group.add(body, wall, nucleus, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as CellSim;
      wall.visible = s.kind === "plant";
      chloro.forEach((mesh) => {
        mesh.visible = s.kind === "plant";
      });
      body.material = solid(s.kind === "plant" ? 0xe8f6d8 : 0xf2c9b0);
      label.set(s.kind === "plant" ? "Plant cell" : "Animal cell");
    },
  };
}

function microbesScene(): BiologyScene {
  const group = stage();
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 20), solid(0x64c4d4, TEAL));
  orb.position.y = 0.7;
  const dots: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i += 1) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), solid(0xffffff));
    d.position.set(Math.cos(i) * 0.28, 0.7 + Math.sin(i * 1.3) * 0.18, Math.sin(i) * 0.28);
    dots.push(d);
    group.add(d);
  }
  const label = tag();
  label.sprite.position.set(0, 1.45, 0);
  group.add(orb, label.sprite);
  return {
    group,
    update(sim, time) {
      const s = sim as MicrobesSim;
      const friend = s.pick !== "flu";
      orb.material = solid(friend ? 0x3cb371 : 0xd4552a, friend ? 0x1f6b45 : 0x8a2a10);
      orb.rotation.y = time * 0.6;
      label.set(friend ? "Friend microbe" : "Foe microbe");
    },
  };
}

function cropsScene(): BiologyScene {
  const group = stage();
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 0.9), matte(0x8a5a2a));
  soil.position.y = 0.22;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 10), solid(GREEN));
  stem.position.y = 0.65;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), solid(0xe8c547));
  head.position.y = 1.05;
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.2, 10), solid(0x2a86c4, 0x123a66));
  water.position.set(0.55, 0.45, 0.2);
  const label = tag();
  label.sprite.position.set(0, 1.5, 0);
  group.add(soil, stem, head, water, label.sprite);
  const names = ["Prepare", "Sow", "Irrigate", "Protect", "Harvest", "Store"];
  return {
    group,
    update(sim) {
      const s = sim as CropsSim;
      stem.scale.y = 0.35 + s.step * 0.14;
      stem.position.y = 0.3 + stem.scale.y * 0.35;
      head.visible = s.step >= 2;
      head.position.y = stem.position.y + stem.scale.y * 0.35 + 0.12;
      water.visible = s.step === 2;
      label.set(names[s.step] ?? "Crop");
    },
  };
}

function reproduceScene(): BiologyScene {
  const group = stage();
  const pond = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 32), solid(0x2a86c4, 0x123a66));
  pond.position.y = 0.2;
  const egg = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), solid(0xf7f2d8));
  egg.position.set(-0.25, 0.35, 0.1);
  const tadpole = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), solid(0x3a7a4a));
  tadpole.position.set(0.1, 0.38, 0);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 10), solid(0x3a7a4a));
  tail.rotation.z = Math.PI / 2;
  tail.position.set(-0.12, 0.38, 0);
  const frog = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), solid(0x2f6b45));
  frog.position.set(0.35, 0.45, 0.15);
  const label = tag();
  label.sprite.position.set(0, 1.4, 0);
  group.add(pond, egg, tadpole, tail, frog, label.sprite);
  const names = ["Eggs", "Tadpole", "Young frog", "Adult frog"];
  return {
    group,
    update(sim) {
      const s = sim as ReproduceSim;
      egg.visible = s.stage === 0;
      tadpole.visible = s.stage === 1;
      tail.visible = s.stage === 1;
      frog.visible = s.stage >= 2;
      frog.scale.setScalar(s.stage === 2 ? 0.8 : 1);
      label.set(names[s.stage] ?? "Frog");
    },
  };
}

function conserveScene(): BiologyScene {
  const group = stage();
  const trees: THREE.Group[] = [];
  for (let i = 0; i < 5; i += 1) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.45, 8), matte(0x8a5a2a));
    trunk.position.y = 0.4;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), solid(GREEN, 0x1a4a28));
    crown.position.y = 0.72;
    g.add(trunk, crown);
    g.position.set(-0.7 + i * 0.35, 0, (i % 2) * 0.15);
    trees.push(g);
    group.add(g);
  }
  const deer = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), solid(0xc4a06a));
  deer.position.set(0.55, 0.35, 0.25);
  const label = tag();
  label.sprite.position.set(0, 1.45, 0);
  group.add(deer, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as ConserveSim;
      const wildlife = wildlifeOf(s);
      trees.forEach((tree, i) => {
        tree.visible = s.trees > i * 18;
        tree.scale.setScalar(0.7 + s.trees / 200);
      });
      deer.visible = wildlife > 40;
      deer.position.x = 0.2 + wildlife / 200;
      label.set(`Wildlife ${wildlife}%`);
    },
  };
}

function pollutionScene(): BiologyScene {
  const group = stage();
  const city = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.4), matte(0x6a7a88));
  city.position.set(-0.45, 0.5, 0);
  const smoke = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), solid(0x888888, 0x333333));
  smoke.position.set(-0.45, 1.1, 0);
  const water = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.5), solid(0x2a86c4, 0x123a66));
  water.position.set(0.45, 0.25, 0.1);
  const label = tag();
  label.sprite.position.set(0, 1.5, 0);
  group.add(city, smoke, water, label.sprite);
  return {
    group,
    update(sim) {
      const s = sim as PollutionSim;
      const risk = riskOf(s);
      smoke.scale.setScalar(0.4 + s.smoke / 80);
      smoke.material = solid(s.smoke > 55 ? 0x555555 : 0xb0c4d4, s.smoke > 55 ? 0x222222 : 0x6688aa);
      water.material = solid(s.dirty > 55 ? 0x6b5a2a : 0x2a86c4, s.dirty > 55 ? 0x3a2a10 : 0x123a66);
      label.set(`Risk ${risk}%`);
    },
  };
}

const BUILDERS: Record<BiologyLabId, () => BiologyScene> = {
  cell: cellScene,
  microbes: microbesScene,
  crops: cropsScene,
  reproduce: reproduceScene,
  conserve: conserveScene,
  pollution: pollutionScene,
};

export function biologyScene(lab: BiologyLabId): BiologyScene {
  return BUILDERS[lab]();
}

export function drawBiology2d(ctx: CanvasRenderingContext2D, w: number, h: number, lab: BiologyLabId, sim: AnySim): void {
  ctx.fillStyle = "#eaf6f4";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#1a6574";
  ctx.font = "700 28px Tomorrow, sans-serif";
  ctx.textAlign = "center";
  const s = sim as BiologySim;
  if (lab === "cell") {
    const cell = s as CellSim;
    ctx.beginPath();
    ctx.fillStyle = cell.kind === "plant" ? "#7cbc5a" : "#f2c9b0";
    ctx.arc(w / 2, h / 2, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1a6574";
    ctx.fillText(cell.kind === "plant" ? "Plant cell" : "Animal cell", w / 2, h * 0.22);
  } else if (lab === "microbes") {
    const m = s as MicrobesSim;
    ctx.fillText(m.pick === "flu" ? "Foe" : "Friend", w / 2, h / 2);
  } else if (lab === "crops") {
    ctx.fillText(`Step ${(s as CropsSim).step + 1}/6`, w / 2, h / 2);
  } else if (lab === "reproduce") {
    ctx.fillText(`Stage ${(s as ReproduceSim).stage + 1}/4`, w / 2, h / 2);
  } else if (lab === "conserve") {
    ctx.fillText(`Wildlife ${wildlifeOf(s as ConserveSim)}%`, w / 2, h / 2);
  } else {
    ctx.fillText(`Risk ${riskOf(s as PollutionSim)}%`, w / 2, h / 2);
  }
}
