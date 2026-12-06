// Chidex hero 3D scene: a phone charging from a power bank.
// Source for public/chidex/hero3d.js — rebuild with the command in README.md (esbuild + three).
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial,
  MeshBasicMaterial, PlaneGeometry, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping,
  DirectionalLight, PMREMGenerator, CatmullRomCurve3, TubeGeometry, Vector3, SphereGeometry, MathUtils, InstancedMesh, Object3D
} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const INK = '#0b100d', VOLT = '#c6f135', EMBER = '#ff7a1a';

function canvasTexture(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return {c, ctx: c.getContext('2d'), t};
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawScreen(s, pct) {
  const {ctx, c} = s, W = c.width, H = c.height;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141d17'); g.addColorStop(1, '#070a08');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // camera pill + status bar
  ctx.fillStyle = '#000'; roundRect(ctx, W / 2 - 60, 26, 120, 34, 17); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = '700 26px Manrope, sans-serif';
  ctx.textAlign = 'left'; ctx.fillText('9:41', 40, 54);
  ctx.textAlign = 'right'; ctx.fillText('Chidex', W - 40, 54);
  // battery outline
  const bx = W / 2 - 92, by = 200, bw = 184, bh = 360;
  ctx.fillStyle = 'rgba(255,255,255,.18)'; roundRect(ctx, W / 2 - 34, by - 26, 68, 30, 10); ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,.22)'; roundRect(ctx, bx, by, bw, bh, 34); ctx.stroke();
  const fill = (bh - 28) * pct / 100;
  ctx.fillStyle = pct >= 100 ? VOLT : (pct < 20 ? EMBER : VOLT);
  roundRect(ctx, bx + 14, by + bh - 14 - fill, bw - 28, Math.max(fill, 1), 22); ctx.fill();
  // bolt
  ctx.fillStyle = INK;
  ctx.beginPath();
  const cx = W / 2, cy = by + bh / 2;
  ctx.moveTo(cx + 18, cy - 70); ctx.lineTo(cx - 34, cy + 10); ctx.lineTo(cx - 2, cy + 10);
  ctx.lineTo(cx - 18, cy + 70); ctx.lineTo(cx + 34, cy - 10); ctx.lineTo(cx + 2, cy - 10); ctx.closePath();
  ctx.globalAlpha = fill > bh / 2 ? 1 : .0; ctx.fill(); ctx.globalAlpha = 1;
  // percentage
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
  ctx.font = '800 ' + (pct >= 100 ? 128 : 146) + 'px Unbounded, Manrope, sans-serif';
  ctx.fillText(pct + '%', W / 2, 760);
  ctx.font = '700 32px Manrope, sans-serif';
  ctx.fillStyle = pct >= 100 ? VOLT : 'rgba(255,255,255,.7)';
  ctx.fillText(pct >= 100 ? 'Fully charged' : 'Fast charging · 22.5W', W / 2, 830);
  // bottom card
  ctx.fillStyle = 'rgba(255,255,255,.07)'; roundRect(ctx, 40, 900, W - 80, 110, 28); ctx.fill();
  ctx.fillStyle = VOLT; roundRect(ctx, 66, 926, 58, 58, 16); ctx.fill();
  ctx.fillStyle = INK; ctx.font = '800 32px Unbounded, sans-serif'; ctx.fillText('C', 95, 967);
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = '700 28px Manrope, sans-serif';
  ctx.fillText('Chidex Phones', 146, 950);
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.font = '500 24px Manrope, sans-serif';
  ctx.fillText('Accessories · Repairs', 146, 984);
  s.t.needsUpdate = true;
}

function drawLed(s, pct) {
  const {ctx, c} = s;
  ctx.fillStyle = '#050706'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = VOLT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const n = String(100 - Math.floor(pct / 12));
  ctx.font = '800 76px Unbounded, Manrope, sans-serif';
  const nw = ctx.measureText(n).width;
  ctx.font = '700 30px Manrope, sans-serif';
  const x0 = (c.width - nw - 26) / 2;
  ctx.textAlign = 'left'; ctx.fillText('%', x0 + nw + 6, c.height / 2 + 16);
  ctx.font = '800 76px Unbounded, Manrope, sans-serif'; ctx.fillText(n, x0, c.height / 2 + 4);
  s.t.needsUpdate = true;
}

export function mount(el, {reduced = false} = {}) {
  const renderer = new WebGLRenderer({antialias: true, alpha: true, powerPreference: 'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  el.appendChild(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.55;
  room.dispose();

  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.05, 9.4);

  const key = new DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 6); scene.add(key);
  const rimWarm = new DirectionalLight(0xff8a33, 2.4); rimWarm.position.set(-5, 1.5, -3); scene.add(rimWarm);
  const rimCool = new DirectionalLight(0xd8ff6a, 1.2); rimCool.position.set(5, -2, -2); scene.add(rimCool);

  const rig = new Group();
  scene.add(rig);

  // Phone
  const phone = new Group();
  const phoneBody = new Mesh(new RoundedBoxGeometry(1.5, 3.1, 0.16, 4, 0.2),
    new MeshPhysicalMaterial({color: 0x1b231e, metalness: 0.65, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12}));
  phone.add(phoneBody);
  const screenTex = canvasTexture(512, 1060);
  const screen = new Mesh(new PlaneGeometry(1.36, 2.84), new MeshBasicMaterial({map: screenTex.t, toneMapped: false}));
  screen.position.z = 0.081;
  phone.add(screen);
  phone.position.set(0.9, 0.2, 0.45);
  phone.rotation.set(0.04, -0.36, 0.07);
  rig.add(phone);

  // Power bank (dark body, orange strap like the 1st Eagle E40 on the counter)
  const bank = new Group();
  const bankBody = new Mesh(new RoundedBoxGeometry(1.4, 2.55, 0.48, 4, 0.16),
    new MeshPhysicalMaterial({color: 0x101512, metalness: 0.25, roughness: 0.42, clearcoat: 0.7, clearcoatRoughness: 0.35}));
  bank.add(bankBody);
  const strap = new Mesh(new RoundedBoxGeometry(0.16, 1.5, 0.05, 3, 0.02),
    new MeshStandardMaterial({color: 0xff7a1a, roughness: 0.55}));
  strap.position.set(0.42, -0.1, 0.25);
  bank.add(strap);
  const ledTex = canvasTexture(256, 128);
  const led = new Mesh(new PlaneGeometry(0.62, 0.31), new MeshBasicMaterial({map: ledTex.t, toneMapped: false}));
  led.position.set(-0.22, 0.86, 0.242);
  bank.add(led);
  const port = new Mesh(new RoundedBoxGeometry(0.34, 0.08, 0.1, 2, 0.03), new MeshBasicMaterial({color: 0x000000}));
  port.position.set(0, -1.27, 0);
  bank.add(port);
  bank.position.set(-1.0, -0.1, -0.45);
  bank.rotation.set(-0.06, 0.44, -0.09);
  rig.add(bank);

  // Cable between them
  scene.updateMatrixWorld(true);
  const a = bank.localToWorld(new Vector3(0, -1.32, 0));
  const b = phone.localToWorld(new Vector3(0, -1.6, 0));
  const curve = new CatmullRomCurve3([
    a, new Vector3(a.x + 0.05, a.y - 0.55, a.z + 0.1), new Vector3((a.x + b.x) / 2, Math.min(a.y, b.y) - 0.9, (a.z + b.z) / 2 + 0.2),
    new Vector3(b.x - 0.02, b.y - 0.55, b.z), b
  ]);
  const cable = new Mesh(new TubeGeometry(curve, 72, 0.04, 8, false),
    new MeshStandardMaterial({color: 0xe7efe4, roughness: 0.45, metalness: 0.05}));
  rig.add(cable);
  const plugGeo = new RoundedBoxGeometry(0.16, 0.28, 0.1, 2, 0.04);
  const plugMat = new MeshStandardMaterial({color: 0xdfe6dc, roughness: 0.35, metalness: 0.2});
  for (const [p, t] of [[a, 0.012], [b, 0.988]]) {
    const plug = new Mesh(plugGeo, plugMat);
    plug.position.copy(p);
    const tan = curve.getTangentAt(t);
    plug.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), tan);
    rig.add(plug);
  }
  // Energy pulses travelling along the cable
  const pulseGeo = new SphereGeometry(0.055, 12, 8);
  const pulseMat = new MeshBasicMaterial({color: 0xc6f135, toneMapped: false});
  // One instanced draw call for all pulses (threejs-performance: fewer draw calls)
  const PULSES = 5;
  const pulses = new InstancedMesh(pulseGeo, pulseMat, PULSES);
  pulses.frustumCulled = false;
  rig.add(pulses);
  const dummy = new Object3D();

  // Soft contact shadow
  const sh = canvasTexture(256, 256);
  const rg = sh.ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg.addColorStop(0, 'rgba(0,0,0,.55)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  sh.ctx.fillStyle = rg; sh.ctx.fillRect(0, 0, 256, 256); sh.t.needsUpdate = true;
  const shadow = new Mesh(new PlaneGeometry(5.2, 1.6), new MeshBasicMaterial({map: sh.t, transparent: true, depthWrite: false}));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -2.75, 0);
  scene.add(shadow);

  // Sizing
  function resize() {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = camera.aspect < 0.85 ? 11 : 9.4;
    camera.updateProjectionMatrix();
    if (!running) renderer.render(scene, camera);
  }

  // Interaction: pointer parallax + drag to spin
  const target = {x: 0, y: 0}; let spin = 0, dragging = false, lastX = 0, dragYaw = 0;
  const host = el.closest('.hero') || el;
  const onMove = e => {
    const r = host.getBoundingClientRect();
    target.y = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
    target.x = ((e.clientY - r.top) / r.height - 0.5) * 0.22;
    if (dragging) { spin += (e.clientX - lastX) * 0.004; lastX = e.clientX; }
  };
  const onDown = e => { dragging = true; lastX = e.clientX; el.setPointerCapture?.(e.pointerId); };
  const onUp = () => { dragging = false; };
  if (!reduced) {
    host.addEventListener('pointermove', onMove, {passive: true});
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp, {passive: true});
  }

  // Animation
  let pct = 8, lastPct = -1, running = false, yaw = 0, start = performance.now(), lastNow = start;
  const easeOut = t => 1 - Math.pow(2, -10 * t);
  function frame(now) {
    const t = (now - start) / 1000;
    const intro = easeOut(Math.min(t / 1.6, 1));
    // battery: 8 → 100 over ~7s, hold 2.5s, loop
    const cycle = t % 9.5;
    pct = Math.min(100, Math.round(8 + cycle / 7 * 92));
    if (pct !== lastPct) { drawScreen(screenTex, pct); drawLed(ledTex, pct); lastPct = pct; }
    dragYaw += spin; spin *= 0.92;
    const dt = Math.min(0.05, (now - lastNow) / 1000); lastNow = now;
    yaw = MathUtils.damp(yaw, target.y + dragYaw, 4, dt);
    rig.rotation.y = MathUtils.lerp(-1.1, 0, intro) + yaw;
    rig.rotation.x = MathUtils.damp(rig.rotation.x, target.x, 4, dt);
    rig.scale.setScalar(MathUtils.lerp(0.8, 1, intro));
    rig.position.y = Math.sin(t * 0.9) * 0.06;
    phone.position.y = 0.2 + Math.sin(t * 1.3 + 1) * 0.05;
    dragYaw *= 0.985;
    for (let i = 0; i < PULSES; i++) {
      const u = (t * 0.32 + i / PULSES) % 1;
      curve.getPointAt(u, dummy.position);
      dummy.scale.setScalar(pct >= 100 ? 0.0001 : 0.7 + Math.sin(u * Math.PI) * 0.5);
      dummy.updateMatrix();
      pulses.setMatrixAt(i, dummy.matrix);
    }
    pulses.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function play() { if (reduced || running) return; running = true; renderer.setAnimationLoop(frame); }
  function pause() { running = false; renderer.setAnimationLoop(null); }

  const ro = new ResizeObserver(resize); ro.observe(el);
  const io = new IntersectionObserver(([en]) => (en.isIntersecting ? play() : pause()), {threshold: 0.05});
  io.observe(el);
  const onVis = () => (document.hidden ? pause() : play());
  document.addEventListener('visibilitychange', onVis);

  const firstPaint = () => {
    if (reduced) { drawScreen(screenTex, 100); drawLed(ledTex, 0); }
    resize();
    renderer.render(scene, camera);
  };
  (document.fonts?.ready || Promise.resolve()).then(() => { lastPct = -1; firstPaint(); });
  firstPaint();

  if (/[?&]debug3d\b/.test(location.search)) {
    window.__chidex3d = () => ({calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, programs: renderer.info.programs.length});
  }

  return {
    dispose() {
      pause(); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      scene.traverse(o => { o.geometry?.dispose(); const m = o.material; if (m) { m.map?.dispose(); m.dispose(); } });
      pmrem.dispose(); renderer.dispose(); renderer.domElement.remove();
    }
  };
}
