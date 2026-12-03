import { useEffect, useRef } from 'react';

// Lazy, isolated Three.js scene: no WebGL work until the hero is visible.
export default function BusinessGlobe() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !('IntersectionObserver' in window)) return;

    let renderer, frame = 0, observer, disposed = false;
    let scene, camera, globe, ring, points;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const start = async () => {
      try {
        const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js');
        if (disposed || !host.isConnected) return;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0, 7);

        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(host.clientWidth, host.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        host.appendChild(renderer.domElement);

        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.45, 2),
          new THREE.MeshStandardMaterial({ color: 0x0fb9b1, metalness: 0.48, roughness: 0.34, wireframe: true, transparent: true, opacity: 0.72 })
        );
        globe = new THREE.Group();
        globe.add(core);

        const shell = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.38, 3),
          new THREE.MeshStandardMaterial({ color: 0x123c50, metalness: 0.35, roughness: 0.58, transparent: true, opacity: 0.22 })
        );
        globe.add(shell);
        scene.add(globe);

        ring = new THREE.Mesh(
          new THREE.TorusGeometry(2.05, 0.012, 8, 140),
          new THREE.MeshBasicMaterial({ color: 0xc9a24d, transparent: true, opacity: 0.8 })
        );
        ring.rotation.set(1.12, 0.32, 0.28);
        scene.add(ring);

        const starGeometry = new THREE.BufferGeometry();
        const coords = new Float32Array(240 * 3);
        for (let i = 0; i < 240; i++) {
          const radius = 2.4 + Math.random() * 2.4;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          coords[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          coords[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          coords[i * 3 + 2] = radius * Math.cos(phi);
        }
        starGeometry.setAttribute('position', new THREE.BufferAttribute(coords, 3));
        points = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0x8be6df, size: 0.018, transparent: true, opacity: 0.72 }));
        scene.add(points);

        scene.add(new THREE.AmbientLight(0xffffff, 1.1));
        const key = new THREE.PointLight(0x0fb9b1, 24, 12);
        key.position.set(3, 3, 4);
        scene.add(key);
        const gold = new THREE.PointLight(0xc9a24d, 12, 10);
        gold.position.set(-3, -2, 2);
        scene.add(gold);

        const resize = () => {
          if (!renderer || !camera) return;
          const width = Math.max(host.clientWidth, 1);
          const height = Math.max(host.clientHeight, 1);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);

        const draw = () => {
          if (disposed) return;
          if (!reduceMotion) {
            globe.rotation.y += 0.0025;
            globe.rotation.x = Math.sin(performance.now() * 0.00025) * 0.08;
            ring.rotation.z += 0.0012;
            points.rotation.y -= 0.00035;
          }
          renderer.render(scene, camera);
          if (!reduceMotion) frame = requestAnimationFrame(draw);
        };
        draw();

        host._threeCleanup = () => resizeObserver.disconnect();
      } catch {
        // The hero remains fully usable if WebGL or the CDN is unavailable.
      }
    };

    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        start();
      }
    }, { rootMargin: '120px' });
    observer.observe(host);

    return () => {
      disposed = true;
      observer?.disconnect();
      cancelAnimationFrame(frame);
      host._threeCleanup?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
      scene?.traverse((object) => {
        object.geometry?.dispose?.();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose?.();
      });
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute right-[-8%] top-1/2 z-[1] h-[min(82vw,680px)] w-[min(82vw,680px)] -translate-y-1/2 opacity-75 md:right-[-4%] md:opacity-90" />;
}
