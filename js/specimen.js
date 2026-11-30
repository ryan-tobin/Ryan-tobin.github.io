import * as THREE from 'three';
import { vertexShader, fragmentShader } from './shaders.js';
import { cellShape, helixShape, networkShape, signatureShape } from './shapes.js';

// Use colours exactly as written (no linear conversion), since the
// custom shader outputs them straight to the screen.
THREE.ColorManagement.enabled = false;

const PALETTE = {
  ink: '#16171b',
  accent: '#2340e8',
  stain: '#ff4f2b',
};

export class Specimen {
  constructor(canvas, { count = 34000 } = {}) {
    this.count = count;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    this.camera.position.set(0, 0, 10);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Rendered state eases toward target state every frame
    this.state = { morph: 0, x: 0, y: 0, scale: 1, opacity: 0, spin: 0.1, focus: 0 };
    this.target = { ...this.state };
    this.focusT = 0.5;
    this.focusTarget = 0.5;
    this.angle = 0;
    this.timeScale = 1;
    this.ease = 3.5;

    this.raycaster = new THREE.Raycaster();
    this.plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    this.mouseWorld = new THREE.Vector3(999, 999, 0);
    this.ndc = new THREE.Vector2();
    this.tmp = new THREE.Vector3();

    this.resize();
  }

  async init(signatureSrc) {
    const n = this.count;
    const helix = helixShape(n);

    const rand = new Float32Array(n);
    for (let i = 0; i < n; i++) rand[i] = Math.random();

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(cellShape(n), 3));
    geometry.setAttribute('aHelix', new THREE.BufferAttribute(helix.positions, 3));
    geometry.setAttribute('aNet', new THREE.BufferAttribute(networkShape(n), 3));
    geometry.setAttribute('aSig', new THREE.BufferAttribute(await signatureShape(n, signatureSrc), 3));
    geometry.setAttribute('aT', new THREE.BufferAttribute(helix.t, 1));
    geometry.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));

    this.uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: 26 },
      uPixelRatio: { value: this.renderer.getPixelRatio() },
      uOpacity: { value: 0 },
      uFocus: { value: 0.5 },
      uFocusAmt: { value: 0 },
      uMouse: { value: this.mouseWorld },
      uInk: { value: new THREE.Color(PALETTE.ink) },
      uAccent: { value: new THREE.Color(PALETTE.accent) },
      uStain: { value: new THREE.Color(PALETTE.stain) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
    });

    this.points = new THREE.Points(geometry, material);
    this.points.frustumCulled = false;
    this.group.add(this.points);
  }

  setTarget(target) {
    Object.assign(this.target, target);
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    if (this.uniforms) this.uniforms.uPixelRatio.value = dpr;
  }

  update(dt, pointer) {
    if (!this.points) return;

    // Ease state toward target (frame-rate independent)
    const k = 1 - Math.exp(-dt * this.ease);
    for (const key in this.target) {
      this.state[key] += (this.target[key] - this.state[key]) * k;
    }
    this.focusT += (this.focusTarget - this.focusT) * (1 - Math.exp(-dt * 6));
    const s = this.state;

    // Spin, but settle face-on as the signature forms
    this.angle += dt * s.spin * this.timeScale;
    const home = Math.round(this.angle / (Math.PI * 2)) * Math.PI * 2;
    const sigWeight = THREE.MathUtils.clamp(s.morph - 2, 0, 1);
    this.group.rotation.y = THREE.MathUtils.lerp(this.angle, home, sigWeight);

    // Mouse position in normalized device coordinates
    const nx = (pointer.x / this.width) * 2 - 1;
    const ny = -(pointer.y / this.height) * 2 + 1;
    const tiltX = Number.isFinite(ny) && pointer.x > -1000 ? -ny * 0.2 * (1 - sigWeight) : 0;
    this.group.rotation.x += (tiltX - this.group.rotation.x) * k;

    this.group.position.set(s.x, s.y, 0);
    this.group.scale.setScalar(s.scale);
    this.group.updateMatrixWorld(true);

    // Where the cursor meets the z = 0 plane
    this.ndc.set(nx, ny);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    if (!this.raycaster.ray.intersectPlane(this.plane, this.mouseWorld)) {
      this.mouseWorld.set(999, 999, 0);
    }

    const u = this.uniforms;
    u.uTime.value += dt * this.timeScale;
    u.uMorph.value = s.morph;
    u.uOpacity.value = s.opacity;
    u.uFocusAmt.value = s.focus;
    u.uFocus.value = this.focusT;

    this.renderer.render(this.scene, this.camera);
  }

  // Local specimen coordinates -> screen pixels
  project(local, out = { x: 0, y: 0 }) {
    this.tmp.set(local[0], local[1], local[2]).applyMatrix4(this.points.matrixWorld).project(this.camera);
    out.x = (this.tmp.x * 0.5 + 0.5) * this.width;
    out.y = (-this.tmp.y * 0.5 + 0.5) * this.height;
    return out;
  }
}