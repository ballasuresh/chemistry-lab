declare module "three" {
  type AnyObj = {
    [key: string]: any;
  };

  export const ACESFilmicToneMapping: number;
  export const SRGBColorSpace: string;
  export const PCFShadowMap: number;
  export const DoubleSide: number;
  export const BackSide: number;

  export class Object3D {
    [key: string]: any;
    traverse(fn: (object: Object3D) => void): void;
    children: Object3D[];
    add(...object: Object3D[]): this;
    remove(...object: Object3D[]): this;
  }
  export class Group extends Object3D {}
  export class Scene extends Object3D {}
  export class Mesh extends Object3D {
    constructor(geometry?: AnyObj, material?: AnyObj);
    geometry: { dispose: () => void };
    material: AnyObj;
  }
  export class Sprite extends Object3D {
    constructor(material?: AnyObj);
  }
  export class WebGLRenderer {
    constructor(params?: AnyObj);
    [key: string]: any;
  }
  export class PerspectiveCamera extends Object3D {
    constructor(fov?: number, aspect?: number, near?: number, far?: number);
    aspect: number;
    updateProjectionMatrix(): void;
  }
  export class Color {
    constructor(color?: number | string);
    [key: string]: any;
  }
  export class Vector2 {
    constructor(x?: number, y?: number);
    x: number;
    y: number;
    [key: string]: any;
  }
  export class Vector3 {
    constructor(x?: number, y?: number, z?: number);
    [key: string]: any;
  }
  export class Raycaster {
    constructor();
    [key: string]: any;
    setFromCamera(coords: { x: number; y: number }, camera: PerspectiveCamera): void;
    intersectObjects(objects: Object3D[], recursive?: boolean): { object: Object3D }[];
  }
  export class QuadraticBezierCurve3 {
    constructor(v0: Vector3, v1: Vector3, v2: Vector3);
    [key: string]: any;
  }
  export class HemisphereLight extends Object3D {
    constructor(sky?: number, ground?: number, intensity?: number);
  }
  export class DirectionalLight extends Object3D {
    constructor(color?: number, intensity?: number);
  }
  export class PointLight extends Object3D {
    constructor(color?: number, intensity?: number, distance?: number);
  }
  export class AmbientLight extends Object3D {
    constructor(color?: number, intensity?: number);
  }
  export class Texture {
    [key: string]: any;
    colorSpace: string;
    needsUpdate: boolean;
  }
  export class TextureLoader {
    load(url: string, onLoad?: (texture: Texture) => void): Texture;
  }
  export class CanvasTexture {
    constructor(canvas: HTMLCanvasElement);
    needsUpdate: boolean;
  }
  export class SpriteMaterial {
    constructor(params?: AnyObj);
  }
  export class MeshBasicMaterial {
    constructor(params?: AnyObj);
    [key: string]: any;
  }
  export class MeshStandardMaterial {
    constructor(params?: AnyObj);
    [key: string]: any;
  }
  export class MeshPhysicalMaterial extends MeshStandardMaterial {
    constructor(params?: AnyObj);
  }
  export class CircleGeometry {
    constructor(...args: any[]);
  }
  export class RingGeometry {
    constructor(...args: any[]);
  }
  export class PlaneGeometry {
    constructor(...args: any[]);
  }
  export class BoxGeometry {
    constructor(...args: any[]);
  }
  export class CapsuleGeometry {
    constructor(...args: any[]);
  }
  export class CylinderGeometry {
    constructor(...args: any[]);
  }
  export class ConeGeometry {
    constructor(...args: any[]);
  }
  export class SphereGeometry {
    constructor(...args: any[]);
  }
  export class TorusGeometry {
    constructor(...args: any[]);
  }
  export class TubeGeometry {
    constructor(...args: any[]);
  }
  export class LatheGeometry {
    constructor(...args: any[]);
  }
  export class IcosahedronGeometry {
    constructor(...args: any[]);
  }
  export class PMREMGenerator {
    constructor(renderer: WebGLRenderer);
    fromScene(scene: Scene, sigma?: number): { texture: AnyObj };
    dispose(): void;
  }
}

declare module "three/addons/geometries/RoundedBoxGeometry.js" {
  export class RoundedBoxGeometry {
    constructor(width?: number, height?: number, depth?: number, segments?: number, radius?: number);
  }
}

declare module "three/addons/environments/RoomEnvironment.js" {
  export class RoomEnvironment {
    constructor();
    dispose?: () => void;
  }
}
