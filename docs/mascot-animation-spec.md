# Mascot Animation Specification (10 Clips)

All 10 clips are authored as `THREE.AnimationClip` instances with `VectorKeyframeTrack` and `QuaternionKeyframeTrack` tracks driven by `THREE.AnimationMixer` in `src/components/mascot/DigitalExplorerModel.ts` and controlled by `src/components/mascot/MascotStage.tsx`.

| Clip Name | Duration | Tracks | Purpose |
|---|---|---|---|
| `Idle` | `3.2s` (LoopRepeat) | `BodyPivot.position`, `BodyPivot.quaternion`, `HeadPivot.quaternion`, `ThrusterHalo.scale` | Calm floating hover & core breathing |
| `Blink` | `0.28s` (One-shot every `3.8s`) | `LeftEye.scale`, `RightEye.scale` | Natural eye blink |
| `Wave` | `1.8s` | `RightArmPivot.quaternion`, `RightForearmPivot.quaternion`, `HeadPivot.quaternion` | Friendly builder greeting |
| `LookAround` | `2.8s` | `HeadPivot.quaternion`, `AntennaPivot.quaternion` | Curious environment scan |
| `Think` | `2.4s` | `HeadPivot.quaternion`, `RightArmPivot.quaternion`, `RightForearmPivot.quaternion`, `RightEye.scale` | Hand-to-chin reasoning squint |
| `Point` | `2.0s` | `RightArmPivot.quaternion`, `BodyPivot.quaternion` | Directional UI/feature callout |
| `Celebrate` | `1.8s` | `BodyPivot.position`, `LeftArmPivot.quaternion`, `RightArmPivot.quaternion`, `CoreRing.scale` | Double-arm cheer + core pulse |
| `Turn` | `2.2s` | `BodyPivot.quaternion` | Smooth 360° exploratory turn |
| `IntroReveal` | `2.0s` | `BodyPivot.position`, `BodyPivot.scale`, `BodyPivot.quaternion`, `RightArmPivot.quaternion` | Emergence upward + wave for intro |
| `ScrollTransition` | `1.0s` (Scrubbed) | `BodyPivot.quaternion`, `BodyPivot.position` | Dynamic scroll-driven hover tilt |
