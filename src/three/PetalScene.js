// Hero scene: drifting rose / marigold petals and warm golden bokeh over the hero photo.
// Everything moves on the GPU (one draw call for petals, one for sparkles), so it stays smooth on phones.
import * as THREE from "three";

const PETAL_COLORS = [
  ["#f6d3d0", 3], // blush
  ["#eeb3b8", 2], // rose
  ["#fbf1e3", 3], // ivory
  ["#f2a541", 2], // marigold
  ["#e8c47e", 2], // champagne gold
];

function weightedColors() {
  const list = [];
  PETAL_COLORS.forEach(([hex, w]) => {
    for (let i = 0; i < w; i++) list.push(new THREE.Color(hex));
  });
  return list;
}

const petalVertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uBounds;
  attribute vec3 aOffset;
  attribute vec4 aParams;   // fall speed, size, phase, spin
  attribute vec3 aAxis;
  attribute vec3 aColor;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vShade;
  varying float vFade;

  mat3 rotAxis(vec3 axis, float a) {
    axis = normalize(axis);
    float s = sin(a), c = cos(a), oc = 1.0 - c;
    return mat3(
      oc*axis.x*axis.x + c,        oc*axis.x*axis.y + axis.z*s, oc*axis.z*axis.x - axis.y*s,
      oc*axis.x*axis.y - axis.z*s, oc*axis.y*axis.y + c,        oc*axis.y*axis.z + axis.x*s,
      oc*axis.z*axis.x + axis.y*s, oc*axis.y*axis.z - axis.x*s, oc*axis.z*axis.z + c
    );
  }

  void main() {
    vUv = uv;
    vColor = aColor;
    float speed = aParams.x;
    float size  = aParams.y;
    float phase = aParams.z;
    float spin  = aParams.w;

    // petal shape: narrow, cupped and gently curled
    vec3 p = position;
    p.x *= 0.62;
    p.z += p.x * p.x * 1.4 + sin(p.y * 3.0 + uTime * 1.5 + phase) * 0.04;
    p *= size;

    float t = uTime + phase * 10.0;
    mat3 R = rotAxis(aAxis, t * spin);
    p = R * p;
    vShade = 0.62 + 0.38 * abs((R * vec3(0.0, 0.0, 1.0)).z);

    // fall + sway, wrapping from bottom back to top
    float h = uBounds.y * 2.0;
    float y = mod(aOffset.y + uBounds.y - uTime * speed, h) - uBounds.y;
    float depth = (aOffset.z + 6.0) / 10.0; // 0 far .. 1 near
    float x = aOffset.x
      + sin(t * 0.55 * (0.6 + speed)) * 0.7
      + sin(t * 0.21) * 0.4
      + uMouse.x * 0.9 * depth;
    float z = aOffset.z;
    y += uMouse.y * 0.4 * depth;

    vFade = smoothstep(uBounds.y, uBounds.y - 1.5, y) * smoothstep(-uBounds.y, -uBounds.y + 1.5, y);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p + vec3(x, y, z), 1.0);
  }
`;

const petalFragment = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vShade;
  varying float vFade;

  void main() {
    vec2 q = vUv * 2.0 - 1.0;              // -1..1
    float taper = 0.45 + 0.55 * (q.y * 0.5 + 0.5);
    float r = length(vec2(q.x / taper, q.y));
    float notch = smoothstep(0.08, 0.0, abs(q.x)) * smoothstep(0.7, 1.0, q.y) * 0.35;
    float alpha = smoothstep(1.0, 0.86, r + notch);
    if (alpha < 0.01) discard;

    vec3 col = vColor;
    col *= mix(0.78, 1.08, vUv.y);                                   // darker at the base
    col *= 1.0 - smoothstep(0.035, 0.0, abs(q.x)) * 0.08 * (1.0 - vUv.y); // centre vein
    col += vec3(1.0, 0.93, 0.85) * pow(1.0 - r, 3.0) * 0.18;         // soft sheen
    col *= vShade;

    gl_FragColor = vec4(col, alpha * 0.95 * vFade);
  }
`;

const sparkVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uBounds;
  uniform vec2 uMouse;
  attribute vec4 aParams; // size, speed, phase, twinkle
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float h = uBounds.y * 2.0;
    p.y = mod(p.y + uBounds.y + uTime * aParams.y, h) - uBounds.y;
    p.x += sin(uTime * 0.3 + aParams.z * 6.28) * 0.3 + uMouse.x * 0.5 * ((p.z + 6.0) / 10.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aParams.x * uPixelRatio * (24.0 / -mv.z);
    float tw = 0.55 + 0.45 * sin(uTime * aParams.w + aParams.z * 40.0);
    vAlpha = tw * smoothstep(uBounds.y, uBounds.y - 2.0, p.y);
  }
`;

const sparkFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a = pow(a, 1.6);
    gl_FragColor = vec4(uColor, a * vAlpha * 0.75);
  }
`;

export default class PetalScene {
  constructor(canvas, { petals = 90, sparks = 140 } = {}) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
    this.camera.position.set(0, 0, 10);
    this.lastTime = 0;
    this.mouse = new THREE.Vector2();
    this.mouseTarget = new THREE.Vector2();
    this.bounds = new THREE.Vector3(9, 8, 0);
    this.running = false;

    this.uniforms = {
      uTime: { value: 0 },
      uMouse: { value: this.mouse },
      uBounds: { value: this.bounds },
      uPixelRatio: { value: 1 },
      uColor: { value: new THREE.Color("#f3cf7a") },
    };

    this.#buildPetals(petals);
    this.#buildSparks(sparks);

    this.onPointer = (e) => {
      this.mouseTarget.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    this.resize();
  }

  #buildPetals(count) {
    const base = new THREE.PlaneGeometry(1, 1, 8, 8);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute("position", base.getAttribute("position"));
    geo.setAttribute("uv", base.getAttribute("uv"));
    geo.instanceCount = count;

    const offsets = new Float32Array(count * 3);
    const params = new Float32Array(count * 4);
    const axes = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = weightedColors();
    const rand = (a, b) => a + Math.random() * (b - a);

    for (let i = 0; i < count; i++) {
      offsets.set([rand(-1, 1), rand(-1, 1), rand(-6, 4)], i * 3); // x scaled in resize via uniform-free trick below
      params.set([rand(0.35, 0.9), rand(0.22, 0.46), Math.random(), rand(0.4, 1.4) * (Math.random() < 0.5 ? -1 : 1)], i * 4);
      axes.set([rand(-1, 1), rand(-1, 1), rand(-0.4, 0.4)], i * 3);
      const c = palette[(Math.random() * palette.length) | 0];
      colors.set([c.r, c.g, c.b], i * 3);
    }
    this.petalUnitOffsets = offsets.slice();
    geo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(offsets, 3));
    geo.setAttribute("aParams", new THREE.InstancedBufferAttribute(params, 4));
    geo.setAttribute("aAxis", new THREE.InstancedBufferAttribute(axes, 3));
    geo.setAttribute("aColor", new THREE.InstancedBufferAttribute(colors, 3));

    const mat = new THREE.ShaderMaterial({
      vertexShader: petalVertex,
      fragmentShader: petalFragment,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.petals = new THREE.Mesh(geo, mat);
    this.petals.frustumCulled = false;
    this.scene.add(this.petals);
    base.dispose();
  }

  #buildSparks(count) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const params = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      pos.set([(Math.random() * 2 - 1) * 12, (Math.random() * 2 - 1) * 8, -6 + Math.random() * 9], i * 3);
      params.set([2 + Math.random() * 7, 0.08 + Math.random() * 0.25, Math.random(), 0.6 + Math.random() * 2.2], i * 4);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aParams", new THREE.BufferAttribute(params, 4));
    const mat = new THREE.ShaderMaterial({
      vertexShader: sparkVertex,
      fragmentShader: sparkFragment,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sparks = new THREE.Points(geo, mat);
    this.sparks.frustumCulled = false;
    this.scene.add(this.sparks);
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.uniforms.uPixelRatio.value = dpr;

    // visible half-height at the farthest petal depth (z = -6, 16 units from camera)
    const halfH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * 16;
    const halfW = halfH * this.camera.aspect;
    this.bounds.set(halfW + 1.5, halfH + 1.5, 0);

    // spread petals across the full width for this aspect ratio
    const attr = this.petals.geometry.getAttribute("aOffset");
    const u = this.petalUnitOffsets;
    for (let i = 0; i < attr.count; i++) {
      attr.array[i * 3] = u[i * 3] * (halfW * 0.95);
      attr.array[i * 3 + 1] = u[i * 3 + 1] * this.bounds.y;
    }
    attr.needsUpdate = true;
  }

  #frame = () => {
    if (!this.running) return;
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    this.uniforms.uTime.value += dt;
    this.mouse.lerp(this.mouseTarget, 0.04);
    this.camera.position.x = this.mouse.x * 0.35;
    this.camera.position.y = this.mouse.y * 0.2;
    this.camera.lookAt(0, 0, 0);
    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.#frame);
  };

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame(this.#frame);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  dispose() {
    this.stop();
    window.removeEventListener("pointermove", this.onPointer);
    [this.petals, this.sparks].forEach((o) => {
      o.geometry.dispose();
      o.material.dispose();
    });
    this.renderer.dispose();
  }
}
