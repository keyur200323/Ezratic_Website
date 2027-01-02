// src/lib/three-scene.ts

import * as THREE from 'three';

interface SceneConfig {
  canvas: HTMLCanvasElement;
}

export function createScene({ canvas }: SceneConfig) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 7;

  // const ACC = 0xc8ff3d;
  const ACC = 0x78f0ff;
  const INK = 0xf3f0e8;

  const group = new THREE.Group();
  scene.add(group);

  // Core wireframe icosahedron
  const coreMaterial = new THREE.MeshBasicMaterial({
    color: ACC,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.5, 1),
    coreMaterial
  );

  // Inner solid icosahedron
  const innerMaterial = new THREE.MeshBasicMaterial({ color: 0x141414 });
  const inner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.1, 0),
    innerMaterial
  );

  // Edge lines
  const edgesMaterial = new THREE.LineBasicMaterial({ color: INK });
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.1, 0)),
    edgesMaterial
  );

  group.add(core, inner, edges);

  // Orbital rings
  const ringConfigs: [number, number][] = [
    [2.3, 0.01],
    [3.0, 0.006],
    [3.8, 0.004],
  ];

  const rings: THREE.Mesh[] = [];
  ringConfigs.forEach(([r, w], i) => {
    const material = new THREE.MeshBasicMaterial({
      color: i ? INK : ACC,
      transparent: true,
      opacity: i ? 0.28 : 0.7,
    });
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(r, w, 8, 160),
      material
    );
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    mesh.userData.s = [
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4,
    ];
    group.add(mesh);
    rings.push(mesh);
  });

  // Satellites
  const satellites: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i++) {
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.07 + Math.random() * 0.06),
      new THREE.MeshBasicMaterial({ color: i % 2 ? ACC : INK })
    );
    mesh.userData = {
      r: 2.2 + Math.random() * 2,
      sp: 0.3 + Math.random() * 0.7,
      ph: Math.random() * Math.PI * 2,
      tx: Math.random() * 3,
      ty: Math.random() * 3,
      w: Math.random() * 0.9 + 0.2,
    };
    group.add(mesh);
    satellites.push(mesh);
  }

  // Star field particles
  const PARTICLE_COUNT = 1600;
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const r = 5 + Math.random() * 22;
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(2 * Math.random() - 1);
    positions.set(
      [
        r * Math.sin(b) * Math.cos(a),
        r * Math.sin(b) * Math.sin(a) - 2,
        r * Math.cos(b) - 6,
      ],
      i * 3
    );
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
  );
  const particleMaterial = new THREE.PointsMaterial({
    color: INK,
    size: 0.03,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  // Fading: every material remembers its full opacity, then gets scaled
  const fadeable: { m: THREE.Material & { opacity: number }; base: number }[] = [];
  group.traverse((obj) => {
    const mat = (obj as THREE.Mesh).material as (THREE.Material & { opacity: number }) | undefined;
    if (mat && !fadeable.some((f) => f.m === mat)) {
      mat.transparent = true;
      fadeable.push({ m: mat, base: mat.opacity });
    }
  });
  let dim = 1;
  function applyDim(value: number) {
    fadeable.forEach((f) => {
      f.m.opacity = f.base * value;
    });
  }

  // Mouse tracking
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };

  function onPointerMove(e: PointerEvent) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  }

  // Resize
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  // Theme change handler
  function setTheme(theme: string) {
    const isLight = theme === 'light';
    const accColor = isLight ? 0x141414 : 0x78f0ff;
    const inkColor = isLight ? 0x4a4540 : 0xf3f0e8;
    const innerColor = isLight ? 0xf3f0e8 : 0x141414;

    coreMaterial.color.setHex(accColor);
    innerMaterial.color.setHex(innerColor);
    edgesMaterial.color.setHex(inkColor);

    rings.forEach((r, i) => {
      (r.material as THREE.MeshBasicMaterial).color.setHex(
        i ? inkColor : accColor
      );
    });

    satellites.forEach((m, i) => {
      (m.material as THREE.MeshBasicMaterial).color.setHex(
        i % 2 ? accColor : inkColor
      );
    });

    particleMaterial.color.setHex(inkColor);
  }

  function onThemeChange(e: Event) {
    const detail = (e as CustomEvent).detail;
    setTheme(detail?.theme || 'dark');
  }

  // Check reduced motion
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // Clock for animation
  const startTime = performance.now();
  let animationId: number;

  // Closest [data-scene-anchor] element to the middle of the viewport,
  // or null when the page has none or none is near the screen.
  function findAnchor(): DOMRect | null {
    const nodes = document.querySelectorAll<HTMLElement>('[data-scene-anchor]');
    if (!nodes.length) return null;
    const mid = window.innerHeight / 2;
    let best: DOMRect | null = null;
    let bestDist = Infinity;
    nodes.forEach((node) => {
      const r = node.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const d = Math.abs((r.top + r.bottom) / 2 - mid);
      if (d < bestDist) {
        bestDist = d;
        best = r;
      }
    });
    return best;
  }

  function tick() {
    const t = (performance.now() - startTime) / 1000;
    const maxScroll = Math.max(
      1,
      document.body.scrollHeight - window.innerHeight
    );
    const p = window.scrollY / maxScroll;

    // Smooth mouse
    mouse.sx += (mouse.x - mouse.sx) * 0.05;
    mouse.sy += (mouse.y - mouse.sy) * 0.05;

    const wide = window.innerWidth > 900;

    // After the hero, the object steps back: it moves to the right edge,
    // shrinks a little and fades, so it stays a quiet backdrop to the text.
    const vh = window.innerHeight;
    const away = Math.min(1, Math.max(0, (window.scrollY - vh * 0.35) / (vh * 0.6)));

    let tx = wide ? 2.4 + away * 1.6 : 0;
    let ty = (wide ? 0 : 1.2) + Math.sin(t * 0.35) * 0.12;
    let ts = (1 - away * 0.25) * (wide ? 1 : 0.7);
    let targetDim = 1 - away * (wide ? 0.6 : 0.7);

    // Anchor mode: if the page marks elements with data-scene-anchor
    // (the blurred flow panels on /projects), park the object behind
    // whichever one is closest to the middle of the screen.
    const anchor = findAnchor();
    let follow = 0.05;
    if (anchor) {
      const halfH =
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const halfW = halfH * camera.aspect;
      const cx = (anchor.left + anchor.right) / 2;
      const cy = (anchor.top + anchor.bottom) / 2;
      tx = (cx / window.innerWidth) * 2 * halfW - halfW;
      ty = halfH - (cy / window.innerHeight) * 2 * halfH;
      // Fit the object (rings included) inside the panel
      const panelWorld = ((anchor.right - anchor.left) / window.innerWidth) * 2 * halfW;
      ts = Math.min(0.6, panelWorld / 8.4);
      follow = 0.09;
      targetDim = 0.85; // behind a blurred panel it can stay fairly visible
    }

    dim += (targetDim - dim) * 0.06;
    applyDim(dim);

    group.position.x += (tx - group.position.x) * follow;
    group.position.y += (ty - group.position.y) * follow;
    const sNow = group.scale.x;
    group.scale.setScalar(sNow + (ts - sNow) * follow);
    group.rotation.y = t * 0.06 + p * 1.2 + mouse.sx * 0.25;
    group.rotation.x = mouse.sy * 0.15 + p * 0.4;

    core.rotation.y = -t * 0.12;
    edges.rotation.set(t * 0.15, t * 0.2, 0);
    inner.rotation.copy(edges.rotation);

    rings.forEach((r, i) => {
      r.rotation.x +=
        r.userData.s[0] * 0.004 + Math.sin(t * 0.3 + i) * 0.0008;
      r.rotation.y += r.userData.s[1] * 0.004;
    });

    satellites.forEach((m) => {
      const d = m.userData;
      const a = t * d.sp * 0.45 + d.ph;
      const w = Math.sin(t * d.w + d.ph) * 0.6;

      m.position.set(
        Math.cos(a) * (d.r + w),
        Math.sin(a * d.tx * 0.3 + d.ph) * (d.r * 0.5) +
          Math.sin(t * 2 + d.ph) * 0.15,
        Math.sin(a) * (d.r + w)
      );
      m.rotation.x = t * 0.8;
      m.rotation.y = t * 0.6;
    });

    particles.rotation.y = t * 0.006 + p * 0.3;
    particles.position.y = p * 1.2;

    camera.position.x = mouse.sx * 0.4;
    camera.position.y = -mouse.sy * 0.3;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);

    if (!prefersReducedMotion) {
      animationId = requestAnimationFrame(tick);
    }
  }

  // Initialize
  function init() {
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', resize);
    window.addEventListener('ezratic-theme-change', onThemeChange);

    // Apply current theme
    const currentTheme =
      document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(currentTheme);

    resize();
    tick();
  }

  // Cleanup function
  function dispose() {
    if (animationId) {
      cancelAnimationFrame(animationId);
    }
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', resize);
    window.removeEventListener('ezratic-theme-change', onThemeChange);

    // Dispose geometries and materials
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        if (object.material instanceof THREE.Material) {
          object.material.dispose();
        }
      }
      if (object instanceof THREE.LineSegments) {
        object.geometry.dispose();
        if (object.material instanceof THREE.Material) {
          object.material.dispose();
        }
      }
      if (object instanceof THREE.Points) {
        object.geometry.dispose();
        if (object.material instanceof THREE.Material) {
          object.material.dispose();
        }
      }
    });

    renderer.dispose();
  }

  init();

  return { dispose };
}

