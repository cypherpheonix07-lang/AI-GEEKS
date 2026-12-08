# Mascot Asset Pipeline & Blender Replacement Path

## Current Runtime Pipeline
1. **Dynamic Three.js Loading:** `MascotStage.tsx` dynamically imports `three` and `DigitalExplorerModel.ts` only when `shouldUseStaticBaseline()` is false (skipping WebGL downloads in `?lite=1`, `prefers-reduced-motion: reduce`, and SSR).
2. **GPU & Offscreen Optimization:** Uses `createAlphaRenderer()` + `gpuQuality()` (`src/lib/gpu.ts`) for DPR capping (`1.5–2x`) and software-GL fallback, plus an `IntersectionObserver` to pause `requestAnimationFrame` when offscreen.
3. **Static Fallback:** Renders `/mascot/previews/digital-explorer-static.svg` (Digital Explorer illustration in metallic sky-blue, navy, Signal Coral, Solar Amber, and Quantum Jade) cleanly in `?lite=1`, `prefers-reduced-motion`, or WebGL context failure.
4. **Optional GLB Export (`scripts/export-mascot-glb.mjs`):** Exports the Three.js scene and 10 `AnimationClip`s to `public/mascot/models/ai-geeks-mascot.glb` for external GLTF viewers/inspection.

## Current Limitation & Future Blender Upgrade
- **Blender Status:** Blender is not installed on this machine (`blender` not found on `PATH` or `C:\Program Files\Blender Foundation`), so no `.blend` source file could be authored locally.
- **Drop-In Upgrade Path:** When a Blender sculpt (`public/mascot/source/ai-geeks-mascot.blend`) is exported via Khronos `glTF-Blender-IO` (`public/mascot/models/ai-geeks-mascot.glb`) and compressed with `gltf-transform`, `MascotStage.tsx` can load it via `GLTFLoader` while keeping the exact same `AnimationMixer` clip names (`Idle`..`ScrollTransition`).
