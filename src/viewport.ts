import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { LabId } from "./types";
import { isExtraLab } from "./types";
import type { AnySim, CombustionSim, DisplacementSim, ElectrolyteSim, FibresSim, FuelsSim, RustingSim } from "./sims";
import { drawExtra2d, EXTRA_FRAMING, extraScene } from "./scenes-extra";
import { absorbOf, conducts, doesReact, fuelReserves, rustAmount } from "./sims";
import { prefersReducedMotion } from "./util";

const STEEL = 0x5f6f78;

type SceneApi = {
  group: THREE.Group;
  update: (sim: AnySim, time: number) => void;
  pickables?: THREE.Object3D[];
};

type Frame = { radius: number; phi: number; theta: number; lookY: number };

const FRAMING: Record<LabId, Frame> = {
  combustion: { radius: 2.35, phi: 1.02, theta: 0.38, lookY: 0.5 },
  rusting: { radius: 2.45, phi: 0.98, theta: 0.42, lookY: 0.54 },
  displacement: { radius: 2.15, phi: 1.0, theta: 0.38, lookY: 0.52 },
  fuels: { radius: 2.65, phi: 1.04, theta: 0.34, lookY: 0.56 },
  electrolyte: { radius: 2.2, phi: 1.0, theta: 0.36, lookY: 0.52 },
  fibres: { radius: 2.35, phi: 1.01, theta: 0.34, lookY: 0.46 },
  ...EXTRA_FRAMING,
};

function disposeObject(object: THREE.Object3D): void {
  object.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const material = mesh.material;
    if (Array.isArray(material)) material.forEach((m) => m.dispose());
    else if (material) material.dispose();
  });
}

function clearGroup(group: THREE.Group): void {
  while (group.children.length) {
    const child = group.children[0];
    group.remove(child);
    disposeObject(child);
  }
}

function prep(mesh: THREE.Mesh, cast = true): THREE.Mesh {
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  return mesh;
}

function matte(color: number, extra: Record<string, unknown> = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.04, ...extra });
}

function metal(color = STEEL, extra: Record<string, unknown> = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.68, ...extra });
}

function glass(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: 0xdff6ff,
    roughness: 0.03,
    metalness: 0,
    transmission: 0.96,
    thickness: 0.55,
    ior: 1.48,
    transparent: true,
    opacity: 0.22,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.5,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}

function liquid(color: number, opacity = 0.72): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.06,
    metalness: 0,
    transparent: true,
    opacity,
    transmission: Math.max(0.08, 0.55 - opacity * 0.4),
    thickness: 0.35,
    clearcoat: 0.7,
    clearcoatRoughness: 0.08,
    attenuationColor: new THREE.Color(color),
    attenuationDistance: 0.6,
    depthWrite: false,
  });
}

const texLoader = new THREE.TextureLoader();
const texCache = new Map<string, THREE.Texture>();

function loadMap(url: string, apply: (tex: THREE.Texture) => void): void {
  const hit = texCache.get(url);
  if (hit) {
    apply(hit);
    return;
  }
  texLoader.load(url, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    texCache.set(url, tex);
    apply(tex);
  });
}

function makePicture(url: string, w: number, h: number): THREE.Group {
  const g = new THREE.Group();
  const frame = prep(new THREE.Mesh(new RoundedBoxGeometry(w + 0.05, h + 0.05, 0.035, 2, 0.012), metal()));
  const mat = new THREE.MeshStandardMaterial({ color: 0xf4fbfc, roughness: 0.55 });
  const pic = prep(new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat), false);
  pic.position.z = 0.02;
  loadMap(url, (tex) => {
    mat.map = tex;
    mat.needsUpdate = true;
  });
  g.add(frame, pic);
  return g;
}

function addEasel(group: THREE.Group, url: string, x: number, z: number, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const pic = makePicture(url, 0.78 * scale, 0.58 * scale);
  pic.position.y = 0.38 * scale;
  pic.rotation.x = -0.28;
  const foot = prep(new THREE.Mesh(new RoundedBoxGeometry(0.42 * scale, 0.03, 0.16, 2, 0.012), metal()));
  foot.position.y = 0.02;
  const strut = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.34 * scale, 4, 8), metal()));
  strut.position.set(0, 0.16 * scale, -0.1 * scale);
  strut.rotation.x = 0.45;
  g.add(pic, foot, strut);
  g.position.set(x, 0.145, z);
  group.add(g);
  return g;
}

function makePictureCard(url: string, size = 0.28): THREE.Group {
  const card = makePicture(url, size, size);
  card.rotation.x = -Math.PI / 2 + 0.08;
  return card;
}

function makeLabel(text: string, color = "#ffffff"): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 88;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 320, 88);
    ctx.shadowColor = "rgba(13, 148, 136, 0.4)";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#0d9488";
    roundRect(ctx, 18, 16, 284, 56, 28);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.font = "800 32px Tomorrow, sans-serif";
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 160, 44);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(0.72, 0.2, 1);
  return sprite;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function addLights(scene: THREE.Scene): THREE.DirectionalLight {
  scene.add(new THREE.AmbientLight(0xeef8fa, 0.42));
  scene.add(new THREE.HemisphereLight(0xf7fdff, 0x6aa8b4, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.55);
  key.position.set(3.6, 6.4, 2.8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.4;
  key.shadow.camera.far = 16;
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -4;
  key.shadow.bias = -0.0008;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x9ed7e4, 0.38);
  fill.position.set(-3.4, 2.2, -2.2);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.22);
  rim.position.set(-1.4, 3.2, 4.2);
  scene.add(rim);
  return key;
}

function addGround(group: THREE.Group): void {
  const disc = prep(
    new THREE.Mesh(new THREE.CircleGeometry(3.15, 96), matte(0xffffff, { roughness: 1 })),
    false,
  );
  disc.rotation.x = -Math.PI / 2;
  group.add(disc);

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(2.45, 3.15, 96),
    new THREE.MeshBasicMaterial({ color: 0xd7e3ea, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.003;
  group.add(halo);

  const lip = prep(new THREE.Mesh(new RoundedBoxGeometry(2.42, 0.05, 1.3, 5, 0.05), metal(0x14b8a6, { roughness: 0.36 })));
  lip.position.y = 0.055;
  group.add(lip);

  const table = prep(
    new THREE.Mesh(new RoundedBoxGeometry(2.34, 0.08, 1.22, 5, 0.055), matte(0xf7fafc, { roughness: 0.35, metalness: 0.04 })),
  );
  table.position.y = 0.1;
  group.add(table);
}

function blob(group: THREE.Group, x: number, z: number, sx = 0.55, sz = 0.38): void {
  const s = new THREE.Mesh(
    new THREE.CircleGeometry(1, 32),
    new THREE.MeshBasicMaterial({ color: 0x1a5562, transparent: true, opacity: 0.12 }),
  );
  s.rotation.x = -Math.PI / 2;
  s.position.set(x, 0.145, z);
  s.scale.set(sx, sz, 1);
  group.add(s);
}

function addStand(group: THREE.Group, x: number, height = 1.08): { clampY: number; clampX: number } {
  const base = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.045, 28), metal()));
  base.position.set(x, 0.165, 0);
  const pole = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.028, height, 6, 18), metal()));
  pole.position.set(x - 0.14, 0.2 + height / 2, 0);
  const foot = prep(new THREE.Mesh(new THREE.SphereGeometry(0.04, 20, 16), metal()));
  foot.position.set(x - 0.14, 0.2, 0);
  const cap = prep(new THREE.Mesh(new THREE.SphereGeometry(0.042, 20, 16), metal()));
  cap.position.set(x - 0.14, 0.22 + height, 0);
  const arm = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.3, 4, 14), metal()));
  arm.rotation.z = Math.PI / 2;
  const clampY = 0.18 + height * 0.78;
  arm.position.set(x + 0.02, clampY, 0);
  const ring = prep(new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 10, 24), metal()));
  ring.position.set(x + 0.2, clampY, 0);
  group.add(base, pole, foot, cap, arm, ring);
  return { clampY, clampX: x + 0.2 };
}

function makeBeaker(r: number, h: number): THREE.Group {
  const g = new THREE.Group();
  const wall = prep(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.06, r, h, 48, 1, true), glass()));
  wall.position.y = h / 2;
  const floor = prep(new THREE.Mesh(new THREE.CircleGeometry(r * 0.98, 48), glass()), false);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.01;
  const rim = prep(new THREE.Mesh(new THREE.TorusGeometry(r * 1.06, 0.014, 10, 48), metal(0xd5eef2, { metalness: 0.2, roughness: 0.22 })));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = h;
  const lip = prep(new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 16, Math.PI), metal(0xd5eef2, { metalness: 0.2, roughness: 0.22 })));
  lip.position.set(r * 1.08, h - 0.01, 0);
  lip.rotation.set(Math.PI / 2, 0, -0.4);
  g.add(wall, floor, rim, lip);
  return g;
}

function makeTube(r: number, h: number): THREE.Group {
  const g = new THREE.Group();
  const wall = prep(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 36, 1, true), glass()));
  wall.position.y = h / 2;
  const bottom = prep(new THREE.Mesh(new THREE.SphereGeometry(r, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass()));
  const rim = prep(new THREE.Mesh(new THREE.TorusGeometry(r, 0.01, 8, 28), metal(0xd5eef2, { metalness: 0.15, roughness: 0.25 })));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = h;
  g.add(wall, bottom, rim);
  return g;
}

function makeNail(): THREE.Group {
  const g = new THREE.Group();
  const iron = metal(0x8d949c, { roughness: 0.38, metalness: 0.78 });
  const shaft = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.36, 14), iron));
  const head = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.03, 0.02, 14), iron));
  head.position.y = 0.19;
  const tip = prep(new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.05, 12), iron));
  tip.position.y = -0.2;
  g.add(shaft, head, tip);
  return g;
}

function makeWire(a: THREE.Vector3, b: THREE.Vector3, sag: number, color = 0x1c2c32): THREE.Mesh {
  const mid = new THREE.Vector3((a.x + b.x) / 2, (a.y + b.y) / 2 - sag, (a.z + b.z) / 2);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  return prep(new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.01, 8, false), matte(color, { roughness: 0.5 })));
}

function makeFlame(): { group: THREE.Group; inner: THREE.Mesh; middle: THREE.Mesh; outer: THREE.Mesh; glow: THREE.PointLight } {
  const group = new THREE.Group();
  const inner = prep(
    new THREE.Mesh(
      new THREE.ConeGeometry(0.05, 0.2, 18),
      new THREE.MeshStandardMaterial({ color: 0x1a2430, transparent: true, opacity: 0.72, roughness: 0.9 }),
    ),
    false,
  );
  inner.position.y = 0.08;
  const middle = prep(
    new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.4, 22),
      new THREE.MeshStandardMaterial({
        color: 0xffb02e,
        emissive: 0xff7a12,
        emissiveIntensity: 1.35,
        transparent: true,
        opacity: 0.92,
        roughness: 0.45,
      }),
    ),
    false,
  );
  middle.position.y = 0.17;
  const outer = prep(
    new THREE.Mesh(
      new THREE.ConeGeometry(0.145, 0.52, 22),
      new THREE.MeshStandardMaterial({
        color: 0x4aa7ff,
        emissive: 0x3a8cff,
        emissiveIntensity: 1.15,
        transparent: true,
        opacity: 0.42,
        roughness: 0.35,
      }),
    ),
    false,
  );
  outer.position.y = 0.22;
  const glow = new THREE.PointLight(0xffaa55, 1.1, 3.8);
  glow.position.y = 0.22;
  group.add(outer, middle, inner, glow);
  return { group, inner, middle, outer, glow };
}

function combustionScene(): SceneApi {
  const group = new THREE.Group();
  addGround(group);
  blob(group, 0, 0, 0.7, 0.42);
  const stand = addStand(group, 0.42, 1.05);

  const dish = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 28), metal(0xcfd8dc, { metalness: 0.55, roughness: 0.3 })));
  dish.position.set(0, 0.155, 0);
  group.add(dish);

  const wax = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.4, 28), matte(0xf4efe2, { roughness: 0.48 })));
  wax.position.set(0, 0.36, 0);
  const drip = prep(new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), matte(0xf4efe2, { roughness: 0.48 })));
  drip.scale.set(1, 0.55, 1);
  drip.position.set(0.07, 0.22, 0.02);
  const wick = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.09, 8), matte(0x3a2a22)));
  wick.position.set(0, 0.6, 0);
  group.add(wax, drip, wick);

  const flame = makeFlame();
  flame.group.position.set(0, 0.64, 0);
  group.add(flame.group);

  const jar = new THREE.Group();
  const jarWall = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.52, 40, 1, true), glass()));
  const dome = prep(new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), glass()));
  dome.position.y = 0.26;
  const knob = prep(new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 12), metal(0xd5eef2, { metalness: 0.25 })));
  knob.position.y = 0.54;
  const jarRim = prep(new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.013, 10, 36), metal(0xd5eef2, { metalness: 0.2 })));
  jarRim.rotation.x = Math.PI / 2;
  jarRim.position.y = -0.26;
  jar.add(jarWall, dome, knob, jarRim);
  jar.position.set(0.62, 0.42, -0.22);
  group.add(jar);

  const thermo = new THREE.Group();
  const tube = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.58, 14), glass()));
  const bulb = prep(new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc45a1a, roughness: 0.35 })));
  bulb.position.y = -0.31;
  const mercury = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 10), matte(0xc45a1a)));
  mercury.position.y = -0.05;
  thermo.add(tube, bulb, mercury);
  thermo.position.set(stand.clampX, stand.clampY - 0.08, 0.02);
  thermo.rotation.z = -0.55;
  group.add(thermo);

  addEasel(group, "/images/poster-flame.jpg", -0.82, -0.28, 0.92);
  const zoneCard = makePicture("/images/poster-flame.jpg", 0.32, 0.24);
  zoneCard.position.set(0.78, 0.28, 0.28);
  zoneCard.rotation.set(-1.15, 0.35, 0.12);
  group.add(zoneCard);

  return {
    group,
    update(sim, time) {
      const s = sim as CombustionSim;
      const k = s.lit ? s.oxygen * (0.45 + 0.55 * s.fuel) : 0;
      const flicker = prefersReducedMotion() ? 1 : 1 + Math.sin(time * 18) * 0.045;
      flame.inner.visible = k > 0.05;
      flame.middle.visible = k > 0.05;
      flame.outer.visible = k > 0.08;
      flame.inner.scale.setScalar(Math.max(0.12, k * 0.95));
      flame.middle.scale.setScalar(Math.max(0.14, k * flicker));
      flame.outer.scale.setScalar(Math.max(0.12, k * 1.08 * flicker));
      flame.glow.intensity = k * 1.85;
      if (s.glass) jar.position.set(0, 0.56, 0);
      else jar.position.set(0.62, 0.42, -0.22);
      const zone = s.measuring === "inner" ? 0.7 : s.measuring === "middle" ? 0.82 : 0.94;
      thermo.position.y = (s.measuring ? zone : stand.clampY) - 0.08;
      thermo.rotation.z = s.measuring ? -0.42 : -0.55;
    },
  };
}

function rustingScene(): SceneApi {
  const group = new THREE.Group();
  addGround(group);
  blob(group, 0, 0, 0.95, 0.4);

  const rackMat = metal(0x14b8a6, { roughness: 0.28, metalness: 0.55 });
  const rack = prep(new THREE.Mesh(new RoundedBoxGeometry(1.78, 0.1, 0.48, 5, 0.04), rackMat));
  rack.position.set(0, 0.42, 0);
  const shelf = prep(new THREE.Mesh(new RoundedBoxGeometry(1.78, 0.045, 0.48, 5, 0.04), rackMat));
  shelf.position.set(0, 0.72, 0);
  const legL = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.28, 4, 12), rackMat));
  const legR = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.28, 4, 12), rackMat));
  legL.position.set(-0.74, 0.28, 0);
  legR.position.set(0.74, 0.28, 0);
  group.add(rack, shelf, legL, legR);

  const rusts: THREE.MeshStandardMaterial[] = [];
  const nails: THREE.Group[] = [];
  // A: open + air/water (bright blue) · B: closed + oil layer (amber) · C: closed + dry/clear (almost clear)
  const waterColors = [0x4fc3ff, 0x7ad7ff, 0xf2fbff];
  const waterOpacity = [0.78, 0.7, 0.16];
  const waterHeights = [0.28, 0.34, 0.3];

  ["A", "B", "C"].forEach((label, i) => {
    const x = -0.52 + i * 0.52;
    const hole = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.1, 24), matte(0x0d7377, { roughness: 0.55 })));
    hole.position.set(x, 0.46, 0);
    group.add(hole);

    const tube = makeTube(0.115, 0.74);
    tube.position.set(x, 0.2, 0);
    group.add(tube);

    const h = waterHeights[i];
    const water = prep(
      new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, h, 28), liquid(waterColors[i], waterOpacity[i])),
      false,
    );
    water.position.set(x, 0.22 + h / 2, 0);
    group.add(water);

    const oil = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.055, 28), liquid(0xffb000, 0.9)), false);
    oil.position.set(x, 0.22 + h + 0.03, 0);
    oil.visible = i === 1;
    group.add(oil);

    const cork = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.112, 0.09, 18), matte(0xd4a574, { roughness: 0.82 })));
    cork.position.set(x, 0.98, 0);
    cork.visible = i !== 0;
    group.add(cork);

    const nail = makeNail();
    nail.position.set(x, 0.44, 0);
    group.add(nail);
    nails.push(nail);

    const rustMat = new THREE.MeshStandardMaterial({
      color: 0xc45a1a,
      roughness: 0.95,
      metalness: 0.08,
      transparent: true,
      opacity: 0,
      emissive: 0x6a2208,
      emissiveIntensity: 0.15,
    });
    const rust = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.38, 12), rustMat), false);
    rust.position.set(x, 0.44, 0);
    group.add(rust);
    rusts.push(rustMat);

    const tag = makeLabel(label, "#ffffff");
    tag.scale.set(0.38, 0.15, 1);
    tag.position.set(x, 1.18, 0.04);
    group.add(tag);

    if (i === 2) {
      for (let p = 0; p < 5; p += 1) {
        const pellet = prep(new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), matte(0xffffff, { roughness: 0.55 })));
        pellet.position.set(x + (p - 2) * 0.032, 0.22, (p % 2) * 0.028);
        group.add(pellet);
      }
    }
  });

  addEasel(group, "/images/poster-rust.jpg", 1.05, -0.28, 0.88);

  return {
    group,
    update(sim) {
      const s = sim as RustingSim;
      (["a", "b", "c"] as const).forEach((key, i) => {
        const amt = rustAmount(s, key);
        rusts[i].opacity = Math.min(1, amt * 1.15);
        nails[i].scale.setScalar(1 - amt * 0.04);
      });
    },
  };
}

function displacementScene(): SceneApi {
  const group = new THREE.Group();
  addGround(group);
  blob(group, 0.05, 0, 0.55, 0.36);
  const stand = addStand(group, -0.02, 1.12);

  const beaker = makeBeaker(0.28, 0.5);
  beaker.position.set(0.22, 0.145, 0);
  group.add(beaker);

  const fluid = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.255, 0.3, 40), liquid(0x1e6fff, 0.78)), false);
  fluid.position.set(0.22, 0.3, 0);
  const meniscus = prep(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 8, 32), liquid(0x1e6fff, 0.55)), false);
  meniscus.rotation.x = Math.PI / 2;
  meniscus.position.set(0.22, 0.45, 0);
  group.add(fluid, meniscus);

  const stripMat = metal(0xb8c0c8, { roughness: 0.3, metalness: 0.8 });
  const strip = prep(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.012), stripMat));
  strip.position.set(stand.clampX, 0.92, 0);
  const coatMat = metal(0xb87333, { roughness: 0.4, metalness: 0.7, transparent: true, opacity: 0 });
  const coat = prep(new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.26, 0.018), coatMat), false);
  coat.position.set(stand.clampX, 0.3, 0);
  group.add(strip, coat);

  addEasel(group, "/images/poster-displace.jpg", -0.86, -0.3, 0.9);

  const bubbles: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i += 1) {
    const b = prep(
      new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 })),
      false,
    );
    group.add(b);
    bubbles.push(b);
  }

  return {
    group,
    update(sim, time) {
      const s = sim as DisplacementSim;
      const colors: Record<string, number> = { cuso4: 0x1e6fff, feso4: 0x22b86a, znso4: 0x9fd0e8 };
      const afterColors: Record<string, number> = { cuso4: 0xa8d4ea, feso4: 0x7ec8e8, znso4: 0xd5e8f0 };
      const metalCol: Record<string, number> = { zn: 0xb8c0c8, fe: 0x8a9098, cu: 0xb87333, ag: 0xe4e8ec };
      (fluid.material as THREE.MeshPhysicalMaterial).color.setHex(colors[s.solution]);
      (meniscus.material as THREE.MeshPhysicalMaterial).color.setHex(colors[s.solution]);
      stripMat.color.setHex(metalCol[s.metal]);
      strip.position.y = s.dipped ? 0.5 : 0.95;
      coat.position.y = s.dipped ? 0.3 : 0.72;
      const yes = doesReact(s.metal, s.solution);
      coatMat.opacity = yes ? s.progress : 0;
      if (yes) {
        (fluid.material as THREE.MeshPhysicalMaterial).color.lerp(new THREE.Color(afterColors[s.solution]), s.progress * 0.9);
        (meniscus.material as THREE.MeshPhysicalMaterial).color.lerp(new THREE.Color(afterColors[s.solution]), s.progress * 0.9);
      }
      bubbles.forEach((b, i) => {
        b.visible = s.dipped && yes && s.progress > 0.08;
        b.position.set(0.18 + (i % 3) * 0.04, 0.22 + ((time * 0.35 + i * 0.12) % 0.28), (i - 4) * 0.012);
      });
    },
  };
}

function fuelsScene(): SceneApi {
  const group = new THREE.Group();
  addGround(group);
  blob(group, -0.7, 0, 0.7, 0.5);
  blob(group, 0.7, 0, 0.45, 0.4);

  const earth = new THREE.Group();
  const layers: Array<[number, number, number]> = [
    [0x5a8a4a, 0.1, 0.72],
    [0x7a5a3a, 0.14, 0.6],
    [0x1f2228, 0.16, 0.48],
    [0x8a6a48, 0.18, 0.34],
  ];
  let y = 0.2;
  layers.forEach(([color, h, r]) => {
    const layer = prep(
      new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.04, h, 40, 1, false, 0, Math.PI * 1.15), matte(color, { roughness: 0.92 })),
    );
    layer.position.set(-0.72, y + h / 2, 0);
    earth.add(layer);
    y += h;
  });
  const oil = prep(new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), metal(0x1a1a14, { roughness: 0.35, metalness: 0.4 })));
  oil.scale.set(1.3, 0.55, 0.9);
  oil.position.set(-0.62, 0.42, 0.08);
  earth.add(oil);
  group.add(earth);

  const furnace = prep(new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.28, 0.34, 3, 0.04), metal(0x1a5562)));
  furnace.position.set(0.62, 0.28, 0);
  const window = prep(
    new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.1, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xff9a3a, emissive: 0xc45a1a, emissiveIntensity: 0.9 }),
    ),
    false,
  );
  window.position.set(0.62, 0.28, 0.18);
  group.add(furnace, window);

  const tower = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.28, 24), metal(0x4a5963, { roughness: 0.4, metalness: 0.75 })));
  tower.position.set(0.62, 0.98, 0);
  const cap = prep(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.16, 16), metal(0x4a5963, { roughness: 0.4, metalness: 0.75 })));
  cap.position.set(0.62, 1.7, 0);
  group.add(tower, cap);

  const flasks: THREE.Mesh[] = [];
  const heights = [1.42, 1.18, 0.94, 0.7];
  // petrol · kerosene · diesel · bitumen — bright so flasks read on white bg
  const flaskColors = [0x2f9dff, 0xffe033, 0xff8a1a, 0x2a2218];
  const flaskOpacity = [0.88, 0.9, 0.92, 0.95];
  heights.forEach((hy, i) => {
    const arm = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 12), metal(0x6a7a84)));
    arm.rotation.z = Math.PI / 2;
    arm.position.set(0.86, hy, 0);
    const bulb = prep(new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 18), glass()));
    bulb.position.set(1.06, hy - 0.02, 0);
    const flask = prep(new THREE.Mesh(new THREE.SphereGeometry(0.078, 22, 16), liquid(flaskColors[i], flaskOpacity[i])), false);
    flask.position.set(1.06, hy - 0.03, 0);
    const neck = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.1, 14), glass()));
    neck.position.set(1.06, hy + 0.08, 0);
    const rim = prep(new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 20), metal(0xd5eef2, { metalness: 0.2, roughness: 0.3 })));
    rim.rotation.x = Math.PI / 2;
    rim.position.set(1.06, hy + 0.13, 0);
    group.add(arm, bulb, flask, neck, rim);
    flasks.push(flask);
  });

  const marker = prep(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0xffb02e, emissive: 0xc45a1a, emissiveIntensity: 0.85 }),
    ),
  );
  marker.position.set(0.82, 1.2, 0.12);
  group.add(marker);

  const earthTag = makeLabel("coal + oil");
  earthTag.position.set(-0.7, 1.05, 0.2);
  const towerTag = makeLabel("refinery");
  towerTag.position.set(0.62, 1.92, 0);
  group.add(earthTag, towerTag);
  addEasel(group, "/images/poster-fuels.jpg", -0.05, -0.48, 0.82);

  return {
    group,
    update(sim) {
      const s = sim as FuelsSim;
      const r = fuelReserves(s.years);
      earth.scale.set(1, 0.55 + r.coal * 0.45, 1);
      oil.scale.set(1.3 * Math.max(0.2, r.oil), 0.55 * Math.max(0.2, r.oil), 0.9);
      marker.position.y = 0.55 + (s.temp / 520) * 1.15;
      flasks.forEach((f, i) => {
        f.visible = s.fractionsSeen.includes(i) || s.temp > 80 + i * 90;
        f.scale.setScalar(s.fractionsSeen.includes(i) ? 1.08 : 0.85);
      });
    },
  };
}

function electrolyteScene(): SceneApi {
  const group = new THREE.Group();
  addGround(group);
  blob(group, 0, 0, 0.62, 0.4);

  const beaker = makeBeaker(0.3, 0.46);
  beaker.position.set(0, 0.145, 0);
  group.add(beaker);
  const fluid = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.27, 0.26, 40), liquid(0x2f9dff, 0.72)), false);
  fluid.position.set(0, 0.28, 0);
  group.add(fluid);

  const saltCrystals: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i += 1) {
    const crystal = prep(
      new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.028, 0.028), matte(0xffffff, { roughness: 0.35, metalness: 0.05 })),
      false,
    );
    crystal.position.set(((i % 5) - 2) * 0.05, 0.18 + (i % 3) * 0.02, ((i % 3) - 1) * 0.04);
    crystal.rotation.set(0.4 * i, 0.5 * i, 0.2 * i);
    crystal.visible = false;
    group.add(crystal);
    saltCrystals.push(crystal);
  }

  const left = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 12), metal(0x44484c)));
  const right = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.52, 12), metal(0xb87333)));
  left.position.set(-0.12, 0.48, 0);
  right.position.set(0.12, 0.48, 0);
  group.add(left, right);

  const batt = prep(new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.16, 0.18, 3, 0.03), metal()));
  batt.position.set(-0.02, 1.02, -0.08);
  const plus = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 12), matte(0xc45a1a)));
  plus.position.set(0.14, 1.12, -0.08);
  const minus = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 12), matte(0x1a6574)));
  minus.position.set(-0.18, 1.12, -0.08);
  group.add(batt, plus, minus);

  const ledMat = new THREE.MeshStandardMaterial({ color: 0x8fd3e0, emissive: 0x34acc4, emissiveIntensity: 0.2 });
  const led = prep(new THREE.Mesh(new THREE.SphereGeometry(0.05, 18, 16), ledMat));
  led.position.set(0.42, 1.02, 0.04);
  const ledBase = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.05, 12), metal(0xcfd8dc, { metalness: 0.4 })));
  ledBase.position.set(0.42, 0.97, 0.04);
  group.add(led, ledBase);
  addEasel(group, "/images/poster-electro.jpg", -0.86, -0.3, 0.9);

  group.add(
    makeWire(new THREE.Vector3(-0.12, 0.74, 0), new THREE.Vector3(-0.18, 1.02, -0.08), 0.12, 0x222428),
    makeWire(new THREE.Vector3(0.12, 0.74, 0), new THREE.Vector3(0.42, 0.99, 0.04), 0.08, 0xc45a1a),
    makeWire(new THREE.Vector3(0.14, 1.12, -0.08), new THREE.Vector3(0.42, 1.02, 0.04), 0.1, 0xc45a1a),
  );

  const keyGroup = new THREE.Group();
  const ring = prep(new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 10, 20), metal(0x8a9098, { roughness: 0.32 })));
  ring.rotation.x = Math.PI / 2;
  const stem = prep(new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.09, 0.012), metal(0x8a9098)));
  stem.position.y = -0.08;
  const tooth = prep(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.012), metal(0x8a9098)));
  tooth.position.set(0.012, -0.12, 0);
  keyGroup.add(ring, stem, tooth);
  keyGroup.position.set(0.12, 0.3, 0.03);
  group.add(keyGroup);
  const keyMat = ring.material as THREE.MeshStandardMaterial;

  const bubbles: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i += 1) {
    const b = prep(
      new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })),
      false,
    );
    group.add(b);
    bubbles.push(b);
  }

  return {
    group,
    update(sim, time) {
      const s = sim as ElectrolyteSim;
      const colors: Record<string, number> = {
        distilled: 0xeaf6ff,
        tap: 0x2f9dff,
        salt: 0xf4f7fb,
        sugar: 0xffc978,
        lemon: 0xffe033,
        oil: 0xffb000,
        acid: 0xff7a3a,
      };
      const opacities: Record<string, number> = {
        distilled: 0.18,
        tap: 0.78,
        salt: 0.82,
        sugar: 0.72,
        lemon: 0.8,
        oil: 0.9,
        acid: 0.78,
      };
      const mat = fluid.material as THREE.MeshPhysicalMaterial;
      mat.color.setHex(s.plating ? 0x1e6fff : colors[s.liquid]);
      mat.opacity = s.plating ? 0.85 : opacities[s.liquid];
      saltCrystals.forEach((c) => {
        c.visible = s.liquid === "salt" && !s.plating;
      });
      const glow = s.power ? conducts(s.liquid) : 0;
      ledMat.emissiveIntensity = 0.12 + glow * 2.6;
      ledMat.color.set(glow > 0.15 ? 0x7ef0ff : 0x8aa0a8);
      keyMat.color.lerp(new THREE.Color(0xb87333), s.plate);
      bubbles.forEach((b, i) => {
        b.visible = s.power && glow > 0.4;
        const side = i % 2 === 0 ? -0.12 : 0.12;
        b.position.set(side + (i % 3) * 0.01, 0.2 + ((time * (0.28 + glow) + i * 0.11) % 0.34), (i % 4) * 0.01);
      });
    },
  };
}

function fibresScene(): SceneApi {
  const group = new THREE.Group();
  addGround(group);
  blob(group, -0.15, 0, 0.7, 0.4);

  const postL = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.72, 6, 16), metal()));
  const postR = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.72, 6, 16), metal()));
  postL.position.set(-0.52, 0.52, 0);
  postR.position.set(0.22, 0.52, 0);
  const bar = prep(new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.74, 6, 16), metal()));
  bar.rotation.z = Math.PI / 2;
  bar.position.set(-0.15, 0.9, 0);
  const jointL = prep(new THREE.Mesh(new THREE.SphereGeometry(0.042, 18, 14), metal()));
  const jointR = prep(new THREE.Mesh(new THREE.SphereGeometry(0.042, 18, 14), metal()));
  jointL.position.set(-0.52, 0.9, 0);
  jointR.position.set(0.22, 0.9, 0);
  const footL = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.04, 16), metal()));
  const footR = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.04, 16), metal()));
  footL.position.set(-0.52, 0.16, 0);
  footR.position.set(0.22, 0.16, 0);
  group.add(postL, postR, bar, jointL, jointR, footL, footR);

  const clothMat = matte(0xf2efe4, { roughness: 0.88 });
  const cloth = prep(new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.48, 0.03, 2, 0.015), clothMat));
  cloth.position.set(-0.15, 0.58, 0.02);
  group.add(cloth);

  const threads: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i += 1) {
    const thread = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.46, 8), clothMat));
    thread.position.set(-0.4 + i * 0.08, 0.58, 0.04);
    group.add(thread);
    threads.push(thread);
  }

  const bowl = makeBeaker(0.16, 0.16);
  bowl.position.set(0.72, 0.145, 0.18);
  const water = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.145, 0.08, 28), liquid(0x2f9dff, 0.72)), false);
  water.position.set(0.72, 0.2, 0.18);
  group.add(bowl, water);

  const burner = new THREE.Group();
  const base = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.07, 20), metal()));
  const barrel = prep(new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.045, 0.28, 16), metal(0x1a5562)));
  barrel.position.y = 0.17;
  const collar = prep(new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.012, 8, 18), metal(0xcfd8dc, { metalness: 0.5 })));
  collar.position.y = 0.1;
  burner.add(base, barrel, collar);
  burner.position.set(0.72, 0.18, -0.22);
  group.add(burner);
  group.add(makeWire(new THREE.Vector3(0.72, 0.16, -0.22), new THREE.Vector3(1.05, 0.14, -0.48), 0.08, 0x222428));

  const flame = makeFlame();
  flame.group.scale.setScalar(0.55);
  flame.group.position.set(0.72, 0.48, -0.22);
  group.add(flame.group);

  addEasel(group, "/images/poster-fibres.jpg", 0.02, -0.48, 0.86);
  const sampleIds = ["cotton", "wool", "nylon", "plastic"] as const;
  const sampleUrls = ["/images/card-cotton.jpg", "/images/card-wool.jpg", "/images/card-nylon.jpg", "/images/card-plastic.jpg"];
  const sampleLabels = ["Cotton", "Wool", "Nylon", "Plastic"];
  const pickables: THREE.Object3D[] = [];
  const rings: THREE.Mesh[] = [];
  sampleUrls.forEach((url, i) => {
    const wrap = new THREE.Group();
    wrap.position.set(-0.72 + i * 0.34, 0.17, 0.42);
    wrap.userData.pick = { action: "fibre", value: sampleIds[i] };
    const card = makePictureCard(url, 0.26);
    const ring = prep(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 8, 24), metal(0x64c4d4)), false);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.02;
    ring.visible = i === 0;
    const tag = makeLabel(sampleLabels[i]);
    tag.scale.set(0.3, 0.085, 1);
    tag.position.set(0, 0.1, 0.16);
    wrap.add(card, ring, tag);
    group.add(wrap);
    pickables.push(wrap);
    rings.push(ring);
  });
  const fibreImg: Record<string, string> = {
    cotton: "/images/card-cotton.jpg",
    wool: "/images/card-wool.jpg",
    nylon: "/images/card-nylon.jpg",
    polyester: "/images/card-nylon.jpg",
    plastic: "/images/card-plastic.jpg",
  };
  let shownFibre = "";

  return {
    group,
    pickables,
    update(sim) {
      const s = sim as FibresSim;
      rings.forEach((ring, i) => {
        ring.visible = s.fibre === sampleIds[i];
      });
      const colors: Record<string, number> = {
        cotton: 0xf2efe4,
        wool: 0xd7c4a0,
        nylon: 0xd9eef3,
        polyester: 0xc5d6e8,
        plastic: 0x64c4d4,
      };
      clothMat.color.setHex(colors[s.fibre]);
      if (shownFibre !== s.fibre) {
        shownFibre = s.fibre;
        loadMap(fibreImg[s.fibre], (tex) => {
          clothMat.map = tex;
          clothMat.needsUpdate = true;
        });
      }
      cloth.scale.z = 1 + s.wet * absorbOf(s.fibre) * 0.8;
      cloth.scale.x = 1 + s.stretch * (s.fibre === "nylon" ? 0.38 : 0.12);
      threads.forEach((th) => {
        th.scale.y = 1 + s.stretch * (s.fibre === "nylon" ? 0.35 : 0.08);
      });
      const k = s.heat;
      flame.inner.visible = k > 0.08;
      flame.middle.visible = k > 0.08;
      flame.outer.visible = k > 0.08;
      flame.group.scale.setScalar(0.2 + k * 0.55);
      flame.glow.intensity = k * 1.4;
      if (s.fibre === "plastic" || s.fibre === "nylon" || s.fibre === "polyester") {
        cloth.scale.y = Math.max(0.35, 1 - s.heat * 0.35);
      }
    },
  };
}

const BUILDERS: Record<LabId, () => SceneApi> = {
  combustion: combustionScene,
  rusting: rustingScene,
  displacement: displacementScene,
  fuels: fuelsScene,
  electrolyte: electrolyteScene,
  fibres: fibresScene,
  cell: () => extraScene("cell"),
  microbes: () => extraScene("microbes"),
  crops: () => extraScene("crops"),
  reproduce: () => extraScene("reproduce"),
  conserve: () => extraScene("conserve"),
  pollution: () => extraScene("pollution"),
  percent: () => extraScene("percent"),
  interest: () => extraScene("interest"),
  proportion: () => extraScene("proportion"),
  mensuration: () => extraScene("mensuration"),
  graph: () => extraScene("graph"),
  exponents: () => extraScene("exponents"),
  pressure: () => extraScene("pressure"),
  friction: () => extraScene("friction"),
  sound: () => extraScene("sound"),
  light: () => extraScene("light"),
  charge: () => extraScene("charge"),
  stars: () => extraScene("stars"),
};

/** Live school-bench figure used by the panel canvas and 2D fallback. */
export function drawLabFigure(ctx: CanvasRenderingContext2D, w: number, h: number, lab: LabId, sim: AnySim): void {
  draw2d(ctx, w, h, lab, sim);
}

function draw2d(ctx: CanvasRenderingContext2D, w: number, h: number, lab: LabId, sim: AnySim): void {
  if (isExtraLab(lab)) {
    drawExtra2d(ctx, w, h, lab, sim);
    return;
  }
  ctx.clearRect(0, 0, w, h);
  const g = ctx.createRadialGradient(w * 0.5, h * 0.2, 10, w * 0.5, h * 0.6, w * 0.7);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(1, "#d7f3f7");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#f4fbfc";
  ctx.strokeStyle = "#2a8090";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(w * 0.18, h * 0.62, w * 0.64, h * 0.12, 12);
  ctx.fill();
  ctx.stroke();

  if (lab === "combustion") {
    const s = sim as CombustionSim;
    const k = s.lit ? s.oxygen * s.fuel : 0;
    ctx.fillStyle = "#f3efe2";
    ctx.fillRect(w * 0.47, h * 0.42, w * 0.06, h * 0.2);
    if (k > 0.05) {
      ctx.fillStyle = `rgba(74, 167, 255, ${0.45 * k})`;
      flamePath(ctx, w * 0.5, h * 0.42, 28 * k);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 176, 46, ${0.85 * k})`;
      flamePath(ctx, w * 0.5, h * 0.44, 18 * k);
      ctx.fill();
    }
    if (s.glass) {
      ctx.strokeStyle = "#7ec8e8";
      ctx.strokeRect(w * 0.4, h * 0.22, w * 0.2, h * 0.38);
    }
  } else if (lab === "rusting") {
    const s = sim as RustingSim;
    ["a", "b", "c"].forEach((id, i) => {
      const x = w * (0.3 + i * 0.18);
      ctx.strokeStyle = "#2a8090";
      ctx.strokeRect(x, h * 0.28, 36, h * 0.32);
      ctx.fillStyle = `rgba(138, 58, 28, ${rustAmount(s, id as "a" | "b" | "c")})`;
      ctx.fillRect(x + 14, h * 0.36, 8, h * 0.18);
    });
  } else if (lab === "displacement") {
    const s = sim as DisplacementSim;
    ctx.fillStyle = s.solution === "cuso4" ? "#2a6db4aa" : s.solution === "feso4" ? "#6aa56aaa" : "#d5e4e8aa";
    ctx.fillRect(w * 0.38, h * 0.38, w * 0.24, h * 0.22);
    ctx.fillStyle = "#b8c0c8";
    ctx.fillRect(w * 0.48, s.dipped ? h * 0.34 : h * 0.22, 10, h * 0.28);
  } else if (lab === "fuels") {
    const s = sim as FuelsSim;
    const r = fuelReserves(s.years);
    ctx.fillStyle = "#222428";
    ctx.fillRect(w * 0.22, h * (0.55 - r.coal * 0.18), 70, r.coal * h * 0.18);
    ctx.fillStyle = "#2a8090";
    ctx.fillRect(w * 0.62, h * 0.22, 28, h * 0.4);
    ctx.fillStyle = "#ffb02e";
    ctx.beginPath();
    ctx.arc(w * 0.72, h * (0.55 - (s.temp / 520) * 0.28), 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (lab === "electrolyte") {
    const s = sim as ElectrolyteSim;
    const glow = s.power ? conducts(s.liquid) : 0;
    ctx.fillStyle = "#7ec8e8aa";
    ctx.fillRect(w * 0.36, h * 0.4, w * 0.28, h * 0.2);
    ctx.fillStyle = glow > 0.15 ? `rgba(80, 230, 255, ${glow})` : "#8aa0a8";
    ctx.beginPath();
    ctx.arc(w * 0.66, h * 0.3, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const s = sim as FibresSim;
    ctx.fillStyle = "#f2efe4";
    ctx.fillRect(w * 0.35, h * 0.4, w * 0.3 * (1 + s.stretch * 0.2), h * 0.08 * (1 + s.wet * absorbOf(s.fibre)));
  }
}

function flamePath(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.6);
  ctx.quadraticCurveTo(x + r, y - r * 0.2, x, y + r * 0.4);
  ctx.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.6);
}

export class Viewport {
  readonly canvas: HTMLCanvasElement;
  mode: "3d" | "2d" = "3d";
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private content = new THREE.Group();
  private current: SceneApi | null = null;
  private lab: LabId = "combustion";
  private sim: AnySim | null = null;
  private theta = 0.46;
  private phi = 1.02;
  private radius = 3.05;
  private lookY = 0.52;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private ro: ResizeObserver | null = null;
  private host: HTMLElement;
  private pmrem: THREE.PMREMGenerator | null = null;
  onLook?: () => void;
  onPick?: (action: string, value: string) => void;
  onAdjust?: (dx: number) => void;
  adjustEnabled = false;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private downX = 0;
  private downY = 0;
  private dragged = false;

  constructor(host: HTMLElement) {
    this.host = host;
    this.canvas = document.createElement("canvas");
    this.canvas.setAttribute("role", "img");
    host.appendChild(this.canvas);
    try {
      const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer = renderer;
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
      addLights(this.scene);
      this.scene.add(this.content);
      this.pmrem = new THREE.PMREMGenerator(renderer);
      const env = new RoomEnvironment() as unknown as THREE.Scene;
      this.scene.environment = this.pmrem.fromScene(env, 0.04).texture;
      this.mode = "3d";
    } catch {
      this.mode = "2d";
    }
    this.bind();
    this.resize();
    this.placeCamera();
  }

  private bind(): void {
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.host);
    const onDown = (event: PointerEvent) => {
      this.dragging = true;
      this.dragged = false;
      this.downX = event.clientX;
      this.downY = event.clientY;
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      this.canvas.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!this.dragging) return;
      const dx = event.clientX - this.lastX;
      const dy = event.clientY - this.lastY;
      if (Math.abs(event.clientX - this.downX) + Math.abs(event.clientY - this.downY) > 8) this.dragged = true;
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      // Coworker-style: horizontal drag changes the main control; vertical looks around.
      if (this.adjustEnabled && this.onAdjust && Math.abs(dx) > Math.abs(dy) * 1.15) {
        this.onAdjust(dx);
        return;
      }
      this.theta -= dx * 0.008;
      this.phi = Math.min(1.42, Math.max(0.38, this.phi - dy * 0.008));
      this.placeCamera();
      this.onLook?.();
    };
    const onUp = (event: PointerEvent) => {
      this.dragging = false;
      if (!this.dragged) this.tryPick(event);
    };
    this.canvas.addEventListener("pointerdown", onDown);
    this.canvas.addEventListener("pointermove", onMove);
    this.canvas.addEventListener("pointerup", onUp);
    this.canvas.addEventListener("pointercancel", onUp);
  }

  private tryPick(event: PointerEvent): void {
    if (!this.camera || !this.current?.pickables?.length) return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.current.pickables, true);
    const hit = hits[0];
    if (!hit) return;
    let node: THREE.Object3D | null = hit.object;
    while (node) {
      const pick = node.userData.pick as { action: string; value: string } | undefined;
      if (pick) {
        this.onPick?.(pick.action, pick.value);
        return;
      }
      node = node.parent;
    }
  }

  private resize(): void {
    const rect = this.host.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    if (this.renderer && this.camera) {
      this.renderer.setSize(width, height, false);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
    } else {
      this.canvas.width = width;
      this.canvas.height = height;
    }
  }

  private placeCamera(): void {
    if (!this.camera) return;
    const x = this.radius * Math.sin(this.phi) * Math.sin(this.theta);
    const y = this.radius * Math.cos(this.phi) + 0.48;
    const z = this.radius * Math.sin(this.phi) * Math.cos(this.theta);
    this.camera.position.set(x, y, z);
    this.camera.lookAt(0, this.lookY, 0);
  }

  setLab(lab: LabId): void {
    this.lab = lab;
    const frame = FRAMING[lab];
    this.radius = frame.radius;
    this.phi = frame.phi;
    this.theta = frame.theta;
    this.lookY = frame.lookY;
    clearGroup(this.content);
    this.current = BUILDERS[lab]();
    this.content.add(this.current.group);
    this.placeCamera();
  }

  setSim(sim: AnySim): void {
    this.sim = sim;
  }

  render(time: number): void {
    if (this.current && this.sim) this.current.update(this.sim, time);
    if (this.mode === "3d" && this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    const ctx = this.canvas.getContext("2d");
    if (ctx && this.sim) drawLabFigure(ctx, this.canvas.width, this.canvas.height, this.lab, this.sim);
  }

  dispose(): void {
    this.ro?.disconnect();
    clearGroup(this.content);
    this.pmrem?.dispose();
    this.renderer?.dispose();
  }
}
