# Mascot Model Hierarchy — Digital Explorer Rig

```text
DigitalExplorerRoot (THREE.Group)
└── BodyPivot (THREE.Group — root hover, bounce, lean, turn)
    ├── TorsoShell (CylinderGeometry 12-seg metallic sky blue)
    ├── ChestChassis (BoxGeometry deep navy)
    ├── ChestCircuitBar_0 / ChestCircuitBar_1 (emissive ice-cyan traces)
    ├── CoreRing (TorusGeometry emissive AI core)
    ├── coreLens (CylinderGeometry cobalt core lens)
    ├── TelemetryPack (BoxGeometry dorsal pack)
    ├── waist / thrusterNozzle / ThrusterHalo (TorusGeometry hover ring)
    ├── HeadPivot (THREE.Group — neck, gaze, tilt, look-around)
    │   ├── ExplorerHelmet (SphereGeometry scaled 1.16 x 0.90 x 1.00)
    │   ├── helmetCrown (cobalt ridge)
    │   ├── visorFrame / VisorScreen (recessed #020813 obsidian visor)
    │   ├── LeftEye / RightEye (CapsuleGeometry emissive blink-scalable eyes)
    │   ├── EarPods + EarRings (left & right side telemetry pods)
    │   └── AntennaPivot (THREE.Group — dorsal stem + Octahedron beacon)
    ├── LeftArmPivot (THREE.Group — shoulder pauldron, upper arm, forearm, emitter hand)
    └── RightArmPivot (THREE.Group — shoulder pauldron, upper arm)
        └── RightForearmPivot (THREE.Group — articulated elbow, forearm, emitter hand)
```
