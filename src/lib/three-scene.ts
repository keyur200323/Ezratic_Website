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
    const tx = wide
      ? Math.sin(p * Math.PI * 3) * 2.6 +
        (p < 0.15 ? 2.4 * (1 - p / 0.15) : 0)
      : 0;

    group.position.x += (tx - group.position.x) * 0.05;
    group.position.y =
      Math.sin(p * Math.PI * 2) * 0.8 + (wide ? 0 : 1.2);
    group.rotation.y = t * 0.15 + p * 6 + mouse.sx * 0.5;
    group.rotation.x = mouse.sy * 0.3 + p * 2;

    // Shrink slightly near the bottom so CTA text stays clear
    const endFade = p > 0.75 ? 1 - (p - 0.75) * 1.2 : 1;
    const s = (1 + Math.sin(p * Math.PI) * 0.35) * Math.max(0.55, endFade);
    group.scale.setScalar(s * (wide ? 1 : 0.7));

    // Nudge the group down a bit on the final section
    if (p > 0.8) {
      group.position.y -= (p - 0.8) * 2.5;
    }

    core.rotation.y = -t * 0.3;
    edges.rotation.set(t * 0.4, t * 0.5, 0);
    inner.rotation.copy(edges.rotation);

    rings.forEach((r, i) => {
      r.rotation.x +=
        r.userData.s[0] * 0.01 + Math.sin(t * 0.5 + i) * 0.002;
      r.rotation.y += r.userData.s[1] * 0.01;
    });

    satellites.forEach((m) => {
      const d = m.userData;
      const a = t * d.sp + d.ph;
      const w = Math.sin(t * d.w + d.ph) * 0.6;

      m.position.set(
        Math.cos(a) * (d.r + w),
        Math.sin(a * d.tx * 0.3 + d.ph) * (d.r * 0.5) +
          Math.sin(t * 2 + d.ph) * 0.15,
        Math.sin(a) * (d.r + w)
      );
      m.rotation.x = t * 2;
      m.rotation.y = t * 1.5;
    });

    particles.rotation.y = t * 0.01 + p * 1.2;
    particles.position.y = p * 3;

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

