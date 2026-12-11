// CTA scene: thousands of gold particles that gather from a scattered cloud into a slowly turning
// floral mandala (inspired by rangoli and marigold toran), tilting gently towards the cursor.
import * as THREE from "three";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uPixelRatio;
  attribute vec3 aScatter;
  attribute vec4 aParams;  // size, ring spin speed, phase, colour mix
  varying float vMix;
  varying float vAlpha;

  vec2 rot(vec2 v, float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c) * v; }

  void main() {
    float p = smoothstep(0.0, 1.0, clamp(uProgress * 1.25 - aParams.z * 0.25, 0.0, 1.0));
    vec3 target = position;
    target.xy = rot(target.xy, uTime * aParams.y);
    float r = length(target.xy);
    target *= 1.0 + sin(uTime * 0.9 - r * 1.6) * 0.025;   // breathing ripple
    target.z += sin(r * 2.5 - uTime * 1.2) * 0.12;

    vec3 pos = mix(aScatter, target, p);
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float tw = 0.65 + 0.35 * sin(uTime * (1.5 + aParams.z * 3.0) + aParams.z * 50.0);
    gl_PointSize = aParams.x * uPixelRatio * tw * (15.0 / -mv.z);
    vMix = aParams.w;
    vAlpha = mix(0.35, 1.0, p);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uGold;
  uniform vec3 uMarigold;
  uniform vec3 uBlush;
  varying float vMix;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    vec3 col = vMix < 0.7 ? uGold : (vMix < 0.88 ? uMarigold : uBlush);
    col += pow(a, 4.0) * 0.35;
    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

function buildMandala(count) {
  const target = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const params = new Float32Array(count * 4);

  // ring layout: [radius, petal count k, amplitude, share of points, spin direction]
  const rings = [
    [0.45, 6, 0.35, 0.06, 1],
    [1.05, 8, 0.28, 0.1, -1],
    [1.75, 12, 0.22, 0.14, 1],
    [2.5, 16, 0.18, 0.17, -1],
    [3.3, 24, 0.12, 0.2, 1],
    [4.1, 32, 0.07, 0.18, -1],
    [4.75, 48, 0.035, 0.15, 1],
  ];
  let i = 0;
  rings.forEach(([R, k, amp, share, dir], ri) => {
    const n = Math.floor(count * share);
    for (let j = 0; j < n && i < count; j++, i++) {
      const th = Math.random() * Math.PI * 2;
      const petal = Math.abs(Math.cos((k / 2) * th));
      const fill = Math.random() < 0.7 ? 1 : Math.random(); // mostly on the outline, some inside
      const r = R * (1 - amp + amp * petal) * (0.82 + 0.18 * fill) + (Math.random() - 0.5) * 0.05;
      target.set([Math.cos(th) * r, Math.sin(th) * r, (Math.random() - 0.5) * 0.25], i * 3);
      params.set([1.6 + Math.random() * 3.2 + (ri < 2 ? 1 : 0), 0.035 * dir * (1 + ri * 0.12), Math.random(), Math.random()], i * 4);
    }
  });
  // centre bindu + loose dust
  for (; i < count; i++) {
    const center = i % 3 === 0;
    const th = Math.random() * Math.PI * 2;
    const r = center ? Math.random() * 0.3 : 5 + Math.random() * 2.2;
    target.set([Math.cos(th) * r, Math.sin(th) * r, (Math.random() - 0.5) * 0.6], i * 3);
    params.set([center ? 4 + Math.random() * 3 : 1 + Math.random() * 2, 0.02, Math.random(), Math.random() * 0.75], i * 4);
  }
  for (let s = 0; s < count; s++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 10);
    scatter.set([v.x * 1.6, v.y, v.z - 4], s * 3);
  }
  return { target, scatter, params };
}

export default class MandalaScene {
  constructor(canvas, { points = 9000 } = {}) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
    this.camera.position.set(0, 0, 15);
    this.lastTime = 0;
    this.mouse = new THREE.Vector2();
    this.mouseTarget = new THREE.Vector2();
    this.progress = 0;
    this.progressTarget = 0;
    this.running = false;

    this.uniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: 1 },
      uGold: { value: new THREE.Color("#e9c46a") },
      uMarigold: { value: new THREE.Color("#f08a24") },
      uBlush: { value: new THREE.Color("#f4c7c3") },
    };

    const { target, scatter, params } = buildMandala(points);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(target, 3));
    geo.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
    geo.setAttribute("aParams", new THREE.BufferAttribute(params, 4));
    this.points = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: this.uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    this.points.frustumCulled = false;
    this.group = new THREE.Group();
    this.group.add(this.points);
    this.scene.add(this.group);

    this.onPointer = (e) => {
      const r = this.canvas.getBoundingClientRect();
      this.mouseTarget.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    };
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    this.resize();
  }

  /** Gather the particles into the mandala. */
  reveal() {
    this.progressTarget = 1;
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the whole mandala in frame on narrow (portrait) screens
    this.camera.position.z = this.camera.aspect < 1 ? 15 / Math.max(this.camera.aspect, 0.5) : 15;
    this.camera.updateProjectionMatrix();
    this.uniforms.uPixelRatio.value = dpr;
  }

  #frame = () => {
    if (!this.running) return;
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    this.uniforms.uTime.value += dt;
    this.progress += (this.progressTarget - this.progress) * Math.min(dt * 0.9, 1);
    this.uniforms.uProgress.value = this.progress;
    this.mouse.lerp(this.mouseTarget, 0.05);
    this.group.rotation.x = -0.35 + this.mouse.y * 0.25;
    this.group.rotation.y = this.mouse.x * 0.35;
    this.group.rotation.z += dt * 0.02;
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
    this.points.geometry.dispose();
    this.points.material.dispose();
    this.renderer.dispose();
  }
}
