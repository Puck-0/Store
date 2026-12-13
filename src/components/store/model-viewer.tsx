"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/i18n/client";

/**
 * Optional 3D preview of a .glb the admin uploaded for a color. three.js is only downloaded when this
 * component mounts (the shopper opened the 3D tab). Zoom is off so the page scroll is never hijacked.
 */
export default function ModelViewer({ url, label }: { url: string; label: string }) {
  const t = useT();
  const host = useRef<HTMLDivElement>(null);
  const reset = useRef<() => void>(() => {});
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        const THREE = await import("three");
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
        const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        el.appendChild(renderer.domElement);
        renderer.domElement.style.display = "block";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
        camera.position.set(2.6, 1.2, 3.4);

        // Neutral studio light with a faint Electric Blue rim.
        scene.add(new THREE.HemisphereLight(0xffffff, 0xb8b8b0, 1.6));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(3, 5, 4);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x405ce8, 1.6);
        rim.position.set(-4, 2, -3);
        scene.add(rim);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.enableDamping = true;
        controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        controls.autoRotateSpeed = 1.2;
        controls.minPolarAngle = Math.PI * 0.25;
        controls.maxPolarAngle = Math.PI * 0.6;
        renderer.domElement.style.touchAction = "pan-y"; // vertical swipes still scroll the page
        controls.addEventListener("start", () => {
          setHint(false);
          controls.autoRotate = false;
        });
        reset.current = () => {
          controls.reset();
          controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        };

        const gltf = await new GLTFLoader().loadAsync(url);
        if (disposed) {
          renderer.dispose();
          return;
        }
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const scale = 2 / Math.max(size.x, size.y, size.z || 1);
        model.scale.setScalar(scale);
        model.position.sub(box.getCenter(new THREE.Vector3()).multiplyScalar(scale));
        scene.add(model);
        controls.saveState();

        const resize = () => {
          const { clientWidth: w, clientHeight: h } = el;
          renderer.setSize(w, h);
          camera.aspect = w / Math.max(h, 1);
          camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(el);
        resize();

        renderer.setAnimationLoop(() => {
          controls.update();
          renderer.render(scene, camera);
        });
        setState("ready");

        cleanup = () => {
          observer.disconnect();
          renderer.setAnimationLoop(null);
          controls.dispose();
          model.traverse((o) => {
            const mesh = o as import("three").Mesh;
            mesh.geometry?.dispose();
            const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
            materials.forEach((m) => m.dispose());
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) setState("failed");
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [url]);

  return (
    <div className="relative size-full bg-surface" role="img" aria-label={label}>
      <div ref={host} className="size-full" />
      {state === "loading" && <p className="absolute inset-0 grid place-items-center text-sm text-muted">{t.loading}</p>}
      {state === "failed" && <p role="alert" className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-danger">{t.modelFailed}</p>}
      {state === "ready" && (
        <>
          <span className="tech absolute start-3 top-3 bg-ink px-2 py-1 text-[0.7rem] uppercase tracking-wider text-chalk">{t.preview3d}</span>
          {hint && <span className="absolute inset-x-0 bottom-3 text-center text-xs font-semibold text-muted">{t.dragRotate}</span>}
          <button type="button" onClick={() => reset.current()} className="chip absolute bottom-3 end-3 min-h-9!">
            {t.resetView}
          </button>
        </>
      )}
    </div>
  );
}
