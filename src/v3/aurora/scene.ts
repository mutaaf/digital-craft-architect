import {
  AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Mesh, NormalBlending, PerspectiveCamera,
  PlaneGeometry, Points, Scene, ShaderMaterial, WebGLRenderer,
} from 'three';

// The aurora (2026-12-03, owner: "more three.js and aurora-field inspired design"): curtains of light
// folding in depth, with a slow field of motes drifting up through them, the camera easing toward
// the pointer. Loaded only by src/v3/Aurora.tsx, after first paint and only when it's on screen, so
// three.js never touches the critical path. `dark` adds light (additive); `light` tints a white page.

export type Tone = 'dark' | 'light';
export interface AuroraOptions { tone: Tone; accent?: 'aurora' | 'copper'; motes?: number; strength?: number }
export interface AuroraHandle { resize(): void; pointer(x: number, y: number): void; play(): void; pause(): void; dispose(): void; frame(): void }

const NOISE = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
`;

const CURTAIN_VS = /* glsl */ `
  uniform float uTime; uniform float uSeed;
  varying vec2 vUv; varying float vFold;
  ${NOISE}
  void main() {
    vUv = uv;
    vec3 p = position;
    float t = uTime * 0.06;
    float w = fbm(vec2(p.x * 0.18 + uSeed, t));
    p.z += (w - 0.5) * 3.2;                                   // the fold, in depth
    p.y += sin(p.x * 0.45 + t * 4.0 + uSeed) * 0.35;          // the slow wave
    p.x += (noise(vec2(p.x * 0.3, t * 2.0 + uSeed)) - 0.5) * 0.8;
    vFold = w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const CURTAIN_FS = /* glsl */ `
  uniform vec3 uLow; uniform vec3 uHigh; uniform float uTime; uniform float uAlpha; uniform float uSeed;
  varying vec2 vUv; varying float vFold;
  ${NOISE}
  void main() {
    float rays = fbm(vec2(vUv.x * 26.0 + uSeed * 3.0, uTime * 0.12 + vUv.y * 0.6));
    rays = smoothstep(0.25, 0.95, rays);
    float hem = exp(-vUv.y * 7.0);                                // the bright lower hem
    float body = smoothstep(0.0, 0.08, vUv.y) * pow(1.0 - vUv.y, 1.8);
    float sides = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
    float a = (body * 0.65 + hem * 0.55) * (0.35 + 0.9 * rays) * sides;
    vec3 col = mix(uLow, uHigh, clamp(vUv.y * 1.3 + vFold * 0.35, 0.0, 1.0));
    gl_FragColor = vec4(col, a * uAlpha);
  }
`;

const MOTE_VS = /* glsl */ `
  uniform float uTime; uniform float uScale;
  attribute float aSize; attribute float aPhase;
  varying float vTwinkle;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * 0.12 * (0.4 + aSize * 0.3) + 4.0, 8.0) - 4.0;   // drift up, wrap
    p.x += sin(uTime * 0.3 + aPhase) * 0.15;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vTwinkle = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase * 6.0);
    gl_PointSize = aSize * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const MOTE_FS = /* glsl */ `
  uniform vec3 uColor; uniform float uAlpha;
  varying float vTwinkle;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, a * a * vTwinkle * uAlpha);
  }
`;

const PALETTE = {
  aurora: { dark: [['#0b7d5e', '#7be3c3'], ['#0e6f8a', '#58d1c0'], ['#08624a', '#b9f2dc']], light: [['#0b7d5e', '#7be3c3'], ['#2bb3a3', '#c9f3e6'], ['#08624a', '#9fe6cf']], mote: { dark: '#b9f2dc', light: '#2bb3a3' } },
  copper: { dark: [['#b45a1c', '#e89862'], ['#0b7d5e', '#7be3c3'], ['#c2611f', '#f3c9a6']], light: [['#c2611f', '#e89862'], ['#0b7d5e', '#9fe6cf'], ['#ae561b', '#f3c9a6']], mote: { dark: '#f3c9a6', light: '#e89862' } },
} as const;

export function mountAurora(canvas: HTMLCanvasElement, opts: AuroraOptions): AuroraHandle {
  const { tone, accent = 'aurora', motes = 420, strength = 1 } = opts;
  const dark = tone === 'dark';
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, 0.1, 50);
  camera.position.set(0, 0, 7);

  const pal = PALETTE[accent];
  const blending = dark ? AdditiveBlending : NormalBlending;
  const curtains = pal[tone].map(([low, high], i) => {
    const mat = new ShaderMaterial({
      vertexShader: CURTAIN_VS, fragmentShader: CURTAIN_FS, transparent: true, depthWrite: false, blending,
      uniforms: { uTime: { value: 0 }, uSeed: { value: i * 7.31 + 1.7 }, uLow: { value: new Color(low) }, uHigh: { value: new Color(high) }, uAlpha: { value: (dark ? 0.9 : 0.32) * strength * (1 - i * 0.18) } },
    });
    const mesh = new Mesh(new PlaneGeometry(18, 4.2, 220, 1), mat);
    mesh.position.set(i * 0.8 - 0.8, -0.4 - i * 0.55, -i * 1.6);
    mesh.rotation.set(-0.32, 0, -0.08 + i * 0.07);
    scene.add(mesh);
    return mat;
  });

  const pos = new Float32Array(motes * 3), size = new Float32Array(motes), phase = new Float32Array(motes);
  for (let i = 0; i < motes; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pos[i * 3 + 2] = -Math.random() * 8 + 1.5;
    size[i] = 0.6 + Math.random() * 2.2;
    phase[i] = Math.random() * Math.PI * 2;
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new Float32BufferAttribute(size, 1));
  geo.setAttribute('aPhase', new Float32BufferAttribute(phase, 1));
  const moteMat = new ShaderMaterial({
    vertexShader: MOTE_VS, fragmentShader: MOTE_FS, transparent: true, depthWrite: false, blending,
    uniforms: { uTime: { value: 0 }, uScale: { value: 60 }, uColor: { value: new Color(pal.mote[tone]) }, uAlpha: { value: (dark ? 0.85 : 0.3) * strength } },
  });
  scene.add(new Points(geo, moteMat));

  let raf = 0, running = false, last = performance.now(), t = Math.random() * 100;
  const target = { x: 0, y: 0 };

  const frame = () => {
    const now = performance.now();
    t += Math.min(0.05, (now - last) / 1000);
    last = now;
    curtains.forEach((m) => (m.uniforms.uTime.value = t));
    moteMat.uniforms.uTime.value = t;
    camera.position.x += (target.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (target.y * 0.35 - camera.position.y) * 0.04;
    camera.lookAt(0, -0.6, -2);
    renderer.render(scene, camera);
  };
  const loop = () => { frame(); raf = requestAnimationFrame(loop); };

  const handle: AuroraHandle = {
    resize() {
      const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 0.8 ? 68 : 50;   // phones: pull back so the curtains still cross the frame
      camera.updateProjectionMatrix();
      moteMat.uniforms.uScale.value = 60 * renderer.getPixelRatio() * Math.min(1.4, Math.max(0.7, h / 600));
    },
    pointer(x, y) { target.x = x; target.y = y; },
    play() { if (running) return; running = true; last = performance.now(); loop(); },
    pause() { running = false; cancelAnimationFrame(raf); },
    frame,
    dispose() {
      handle.pause();
      scene.traverse((o) => { const m = o as Mesh; m.geometry?.dispose(); (m.material as ShaderMaterial | undefined)?.dispose?.(); });
      renderer.dispose();
    },
  };
  handle.resize();
  return handle;
}
