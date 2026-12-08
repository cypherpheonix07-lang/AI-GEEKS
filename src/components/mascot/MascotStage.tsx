"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type * as THREE from "three";
import { createAlphaRenderer } from "@/lib/webgl";
import { gpuQuality } from "@/lib/gpu";
import { shouldUseStaticBaseline } from "@/lib/motion-prefs";
import { useClientValue } from "@/lib/useClientValue";
import {
  buildDigitalExplorerModel,
  MASCOT_ANIMATION_NAMES,
  type MascotAccentMaterials,
  type MascotAnimationName,
  type DigitalExplorerRig,
} from "@/components/mascot/DigitalExplorerModel";

function collectAccentMaterials(rootGroup: THREE.Object3D): MascotAccentMaterials {
  const found: MascotAccentMaterials = {};
  rootGroup.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.material) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      const std = mat as THREE.MeshStandardMaterial;
      if (!std.isMeshStandardMaterial) continue;
      if (std.name === "CyanElectricGlow" && !found.cyan) found.cyan = std;
      if (std.name === "CoralSignalGlow" && !found.coral) found.coral = std;
      if (std.name === "AmberSolarGlow" && !found.amber) found.amber = std;
      if (std.name === "JadeQuantumGlow" && !found.jade) found.jade = std;
    }
  });
  return found;
}

export interface MascotStageProps {
  mode: "intro" | "showcase";
  activeClip?: MascotAnimationName;
  scrollProgress?: number;
  className?: string;
  onReady?: () => void;
  onError?: () => void;
}

const CLIP_LABELS: Record<MascotAnimationName, string> = {
  Idle: "Idle",
  Blink: "Blink",
  Wave: "Wave",
  LookAround: "Look Around",
  Think: "Think",
  Point: "Point",
  Celebrate: "Celebrate",
  Turn: "Turn 360°",
  IntroReveal: "Intro Reveal",
  ScrollTransition: "Scroll Tilt",
};

/**
 * Lazy-loaded Three.js stage for AI GEEKS — The Digital Explorer.
 * Respects gpuQuality(), IntersectionObserver offscreen pausing, and
 * shouldUseStaticBaseline() with a static branded fallback.
 */
export function MascotStage({
  mode,
  activeClip,
  scrollProgress = 0,
  className = "",
  onReady,
  onError,
}: MascotStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const staticBaseline = useClientValue(shouldUseStaticBaseline, true);
  const [webglFailed, setWebglFailed] = useState(false);
  const [selectedClip, setSelectedClip] = useState<MascotAnimationName>(
    activeClip ?? (mode === "intro" ? "IntroReveal" : "Wave"),
  );

  const activeClipRef = useRef<MascotAnimationName>(selectedClip);
  const scrollRef = useRef<number>(scrollProgress);
  const triggerClipRef = useRef<((name: MascotAnimationName) => void) | null>(null);
  const onReadyRef = useRef(onReady);
  const onErrorRef = useRef(onError);
  onReadyRef.current = onReady;
  onErrorRef.current = onError;

  useEffect(() => {
    if (activeClip) {
      setSelectedClip(activeClip);
      activeClipRef.current = activeClip;
      triggerClipRef.current?.(activeClip);
    }
  }, [activeClip]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || staticBaseline || webglFailed) return;

    let disposed = false;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let rig: DigitalExplorerRig | null = null;
    let observer: IntersectionObserver | null = null;
    let cleanupListeners: (() => void) | null = null;
    let isVisible = true;
    let pointerX = 0;
    let pointerY = 0;

    void (async () => {
      try {
        const [T, { GLTFLoader }] = await Promise.all([
          import("three"),
          import("three/addons/loaders/GLTFLoader.js"),
        ]);
        if (disposed || !host) return;

        const quality = gpuQuality();
        const width = Math.max(host.clientWidth, 240);
        const height = Math.max(host.clientHeight, 240);

        const scene = new T.Scene();
        const camera = new T.PerspectiveCamera(36, width / height, 0.1, 30);
        camera.position.set(0, 0.34, 4.65);

        renderer = createAlphaRenderer(T.WebGLRenderer, host, {
          pixelRatio: quality.pixelRatio,
          antialias: quality.antialias,
        });
        renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;

        // Studio 3-point metallic sky-blue lighting
        const ambient = new T.AmbientLight(0x80d8ff, 0.75);
        const keyLight = new T.DirectionalLight(0xc4eeff, 2.4);
        keyLight.position.set(2.5, 3.8, 3.6);
        const rimLight = new T.DirectionalLight(0x4da8da, 1.85);
        rimLight.position.set(-3.2, 1.4, -2.5);
        const underFill = new T.PointLight(0x2b6cb0, 1.6, 8);
        underFill.position.set(0, -1.6, 1.2);
        scene.add(ambient, keyLight, rimLight, underFill);

        // Lazily load the exported GLB model, falling back to procedural builder if unavailable
        let rootGroup: THREE.Group;
        let coreRingObj: THREE.Object3D | null = null;
        let clipMap: Partial<Record<MascotAnimationName, THREE.AnimationClip>> = {};
        let disposeModel: () => void;

        try {
          const loader = new GLTFLoader();
          const gltf = await loader.loadAsync("/mascot/models/ai-geeks-mascot.glb");
          if (disposed || !host) return;
          rootGroup = gltf.scene;
          coreRingObj = rootGroup.getObjectByName("CoreRing") ?? null;
          for (const clip of gltf.animations) {
            clipMap[clip.name as MascotAnimationName] = clip;
          }
          disposeModel = () => {
            rootGroup.traverse((obj) => {
              const mesh = obj as THREE.Mesh;
              if (mesh.geometry) mesh.geometry.dispose();
              if (mesh.material) {
                const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                mats.forEach((m) => m.dispose());
              }
            });
          };
        } catch {
          if (disposed || !host) return;
          rig = buildDigitalExplorerModel(T);
          rootGroup = rig.root;
          coreRingObj = rig.coreRing;
          clipMap = rig.clips;
          disposeModel = rig.dispose;
        }

        const accentMaterials = rig?.accentMaterials ?? collectAccentMaterials(rootGroup);

        rig = {
          root: rootGroup,
          bodyPivot: rootGroup.getObjectByName("BodyPivot") as THREE.Group,
          headPivot: rootGroup.getObjectByName("HeadPivot") as THREE.Group,
          leftEye: rootGroup.getObjectByName("LeftEye") as THREE.Mesh,
          rightEye: rootGroup.getObjectByName("RightEye") as THREE.Mesh,
          leftArmPivot: rootGroup.getObjectByName("LeftArmPivot") as THREE.Group,
          rightArmPivot: rootGroup.getObjectByName("RightArmPivot") as THREE.Group,
          rightForearmPivot: rootGroup.getObjectByName("RightForearmPivot") as THREE.Group,
          antennaPivot: rootGroup.getObjectByName("AntennaPivot") as THREE.Group,
          coreRing: (coreRingObj as THREE.Mesh) ?? (rootGroup as unknown as THREE.Mesh),
          thrusterHalo: rootGroup.getObjectByName("ThrusterHalo") as THREE.Mesh,
          accentMaterials,
          clips: clipMap as Record<MascotAnimationName, THREE.AnimationClip>,
          dispose: disposeModel,
        };

        rootGroup.position.y = -0.15;
        scene.add(rootGroup);

        const mixer = new T.AnimationMixer(rootGroup);
        const actions = Object.fromEntries(
          (Object.keys(clipMap) as MascotAnimationName[]).map((name) => [
            name,
            mixer.clipAction(clipMap[name]!),
          ]),
        ) as Record<MascotAnimationName, THREE.AnimationAction>;

        const idleAction = actions.Idle;
        idleAction.setLoop(T.LoopRepeat, Infinity);
        idleAction.play();

        const blinkAction = actions.Blink;
        blinkAction.setLoop(T.LoopOnce, 1);

        const scrollAction = actions.ScrollTransition;
        scrollAction.setLoop(T.LoopOnce, 1);
        scrollAction.clampWhenFinished = true;

        let currentOneShot: THREE.AnimationAction | null = null;

        const playClip = (name: MascotAnimationName) => {
          activeClipRef.current = name;
          if (name === "Idle") {
            currentOneShot?.fadeOut(0.25);
            currentOneShot = null;
            idleAction.reset().fadeIn(0.25).play();
            return;
          }
          if (name === "ScrollTransition") {
            currentOneShot?.fadeOut(0.2);
            currentOneShot = null;
            scrollAction.reset().play();
            scrollAction.paused = true;
            return;
          }
          const next = actions[name];
          if (!next) return;
          if (currentOneShot && currentOneShot !== next) {
            currentOneShot.fadeOut(0.2);
          }
          next.reset();
          next.setLoop(T.LoopOnce, 1);
          next.clampWhenFinished = false;
          next.fadeIn(0.18).play();
          currentOneShot = next;
        };

        triggerClipRef.current = playClip;
        playClip(activeClipRef.current);

        // Periodic natural blink
        const blinkTimer = window.setInterval(() => {
          if (!disposed && isVisible) {
            blinkAction.reset().play();
          }
        }, 3800);

        const onPointerMove = (e: PointerEvent) => {
          const rect = host.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          pointerX = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(rect.width * 0.7, 220)));
          pointerY = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(rect.height * 0.7, 220)));
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        const onResize = () => {
          if (!host || !renderer) return;
          const w = Math.max(host.clientWidth, 1);
          const h = Math.max(host.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 },
        );
        observer.observe(host);

        let lastTime = performance.now();
        const animate = (now: number) => {
          if (disposed) return;
          rafId = requestAnimationFrame(animate);
          if (!isVisible || !renderer || !rig) return;

          const dt = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;

          if (activeClipRef.current === "ScrollTransition") {
            scrollAction.time = Math.max(0, Math.min(0.99, scrollRef.current));
          }

          mixer.update(dt);

          // Calm, restrained sinusoidal pulse across the scoped telemetry accent nodes (<= 0.4 Hz)
          const elapsed = now * 0.001;
          const accentBoost =
            activeClipRef.current === "IntroReveal" || activeClipRef.current === "Celebrate" ? 0.22 : 0;
          if (accentMaterials.coral) {
            accentMaterials.coral.emissiveIntensity =
              1.2 + accentBoost + 0.16 * Math.sin(elapsed * 2.1);
          }
          if (accentMaterials.amber) {
            accentMaterials.amber.emissiveIntensity =
              1.02 + accentBoost + 0.14 * Math.sin(elapsed * 1.8 + 1.2);
          }
          if (accentMaterials.jade) {
            accentMaterials.jade.emissiveIntensity =
              1.02 + accentBoost + 0.14 * Math.sin(elapsed * 1.8 + Math.PI + 1.2);
          }

          // Subtle cursor-following yaw/pitch layered gently on the root
          rig.root.rotation.y += (pointerX * 0.28 - rig.root.rotation.y) * 0.08;
          rig.root.rotation.x += (pointerY * 0.12 - rig.root.rotation.x) * 0.08;
          rig.coreRing.rotation.z += dt * 0.9;

          renderer.render(scene, camera);
        };

        rafId = requestAnimationFrame(animate);
        onReadyRef.current?.();

        cleanupListeners = () => {
          window.clearInterval(blinkTimer);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
        };
      } catch {
        if (!disposed) {
          setWebglFailed(true);
          onErrorRef.current?.();
          onReadyRef.current?.();
        }
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cleanupListeners?.();
      observer?.disconnect();
      triggerClipRef.current = null;
      rig?.dispose();
      if (renderer) {
        const dom = renderer.domElement;
        renderer.dispose();
        if (dom.parentNode === host) host.removeChild(dom);
      }
    };
  }, [staticBaseline, webglFailed]);

  const handleSelectClip = (clip: MascotAnimationName) => {
    setSelectedClip(clip);
    activeClipRef.current = clip;
    triggerClipRef.current?.(clip);
  };

  const showFallback = staticBaseline || webglFailed;

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <div
        className={`relative w-full overflow-hidden ${
          mode === "intro" ? "h-[270px] sm:h-[340px] max-w-[440px]" : "h-[320px] sm:h-[380px]"
        }`}
      >
        {showFallback ? (
          <div className="relative flex h-full w-full items-center justify-center">
            <Image
              src="/mascot/previews/digital-explorer-static.svg"
              alt="AI GEEKS Digital Explorer Mascot"
              width={320}
              height={320}
              priority={mode === "intro"}
              className="h-56 w-56 object-contain drop-shadow-[0_0_28px_rgba(128,216,255,0.4)] sm:h-64 sm:w-64"
            />
          </div>
        ) : (
          <div
            ref={hostRef}
            aria-label="AI GEEKS Digital Explorer 3D Mascot"
            className="h-full w-full cursor-grab active:cursor-grabbing"
          />
        )}
      </div>

      {mode === "showcase" && !showFallback && (
        <div
          className="mt-3 flex flex-wrap items-center justify-center gap-1.5"
          role="group"
          aria-label="Mascot animation controls"
        >
          {MASCOT_ANIMATION_NAMES.filter((n) => n !== "ScrollTransition").map((clip) => {
            const active = selectedClip === clip;
            return (
              <button
                key={clip}
                type="button"
                onClick={() => handleSelectClip(clip)}
                aria-pressed={active}
                className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-all ${
                  active
                    ? "ag-btn-primary text-[#020813]"
                    : "ag-btn-secondary text-[#C4EEFF]/85 hover:text-white"
                }`}
              >
                {CLIP_LABELS[clip]}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
