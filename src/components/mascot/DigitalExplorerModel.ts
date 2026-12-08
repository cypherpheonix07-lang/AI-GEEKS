import type * as THREE from "three";

type Three = typeof import("three");

export const MASCOT_ANIMATION_NAMES = [
  "Idle",
  "Blink",
  "Wave",
  "LookAround",
  "Think",
  "Point",
  "Celebrate",
  "Turn",
  "IntroReveal",
  "ScrollTransition",
] as const;

export type MascotAnimationName = (typeof MASCOT_ANIMATION_NAMES)[number];

export interface MascotAccentMaterials {
  cyan?: THREE.MeshStandardMaterial;
  coral?: THREE.MeshStandardMaterial;
  amber?: THREE.MeshStandardMaterial;
  jade?: THREE.MeshStandardMaterial;
}

export interface DigitalExplorerRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  headPivot: THREE.Group;
  leftEye: THREE.Mesh;
  rightEye: THREE.Mesh;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  rightForearmPivot: THREE.Group;
  antennaPivot: THREE.Group;
  coreRing: THREE.Mesh;
  thrusterHalo: THREE.Mesh;
  accentMaterials?: MascotAccentMaterials;
  clips: Record<MascotAnimationName, THREE.AnimationClip>;
  dispose: () => void;
}

/**
 * Locked AI GEEKS base blues paired with scoped 4-family mascot accents
 * validated via UI/UX Pro Max & WCAG 2.2 luminance checks against #020813.
 */
const PALETTE = {
  navyChassis: 0x091b32,
  deepArmor: 0x0f2744,
  cobaltTrim: 0x2b6cb0,
  skyExterior: 0x4da8da,
  electricCyan: 0x80d8ff,
  iceFrost: 0xc4eeff,
  visorDark: 0x020813,
  carbonJoint: 0x16202c,
  coralSignal: 0xff6b61,
  amberSolar: 0xffc247,
  jadeQuantum: 0x2ecf9b,
} as const;

function quatFromEuler(T: Three, x: number, y: number, z: number): [number, number, number, number] {
  const q = new T.Quaternion().setFromEuler(new T.Euler(x, y, z, "XYZ"));
  return [q.x, q.y, q.z, q.w];
}

function buildAnimationClips(T: Three): Record<MascotAnimationName, THREE.AnimationClip> {
  const idle = new T.AnimationClip("Idle", 3.2, [
    new T.VectorKeyframeTrack(
      "BodyPivot.position",
      [0, 1.6, 3.2],
      [0, 0, 0, 0, 0.085, 0, 0, 0, 0],
    ),
    new T.QuaternionKeyframeTrack(
      "BodyPivot.quaternion",
      [0, 1.6, 3.2],
      [...quatFromEuler(T, 0, 0, 0), ...quatFromEuler(T, 0.03, 0.05, 0), ...quatFromEuler(T, 0, 0, 0)],
    ),
    new T.QuaternionKeyframeTrack(
      "HeadPivot.quaternion",
      [0, 1.6, 3.2],
      [...quatFromEuler(T, 0, 0, 0), ...quatFromEuler(T, -0.04, -0.05, 0.02), ...quatFromEuler(T, 0, 0, 0)],
    ),
    new T.VectorKeyframeTrack(
      "ThrusterHalo.scale",
      [0, 1.6, 3.2],
      [1, 1, 1, 1.12, 1.12, 1.12, 1, 1, 1],
    ),
  ]);

  const blink = new T.AnimationClip("Blink", 0.28, [
    new T.VectorKeyframeTrack(
      "LeftEye.scale",
      [0, 0.11, 0.16, 0.28],
      [1, 1, 1, 1.08, 0.08, 1, 1.08, 0.08, 1, 1, 1, 1],
    ),
    new T.VectorKeyframeTrack(
      "RightEye.scale",
      [0, 0.11, 0.16, 0.28],
      [1, 1, 1, 1.08, 0.08, 1, 1.08, 0.08, 1, 1, 1, 1],
    ),
  ]);

  const wave = new T.AnimationClip("Wave", 1.8, [
    new T.QuaternionKeyframeTrack(
      "RightArmPivot.quaternion",
      [0, 0.35, 0.7, 1.05, 1.4, 1.8],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -0.25, 0, 2.35),
        ...quatFromEuler(T, -0.25, 0, 1.95),
        ...quatFromEuler(T, -0.25, 0, 2.4),
        ...quatFromEuler(T, -0.25, 0, 1.95),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "RightForearmPivot.quaternion",
      [0, 0.35, 0.7, 1.05, 1.4, 1.8],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, 0, 0, 0.35),
        ...quatFromEuler(T, 0, 0, -0.28),
        ...quatFromEuler(T, 0, 0, 0.35),
        ...quatFromEuler(T, 0, 0, -0.25),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "HeadPivot.quaternion",
      [0, 0.45, 1.35, 1.8],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -0.06, -0.1, -0.09),
        ...quatFromEuler(T, -0.06, -0.1, -0.09),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
  ]);

  const lookAround = new T.AnimationClip("LookAround", 2.8, [
    new T.QuaternionKeyframeTrack(
      "HeadPivot.quaternion",
      [0, 0.7, 1.4, 2.1, 2.8],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -0.05, 0.42, 0.04),
        ...quatFromEuler(T, 0.04, 0, 0),
        ...quatFromEuler(T, -0.05, -0.42, -0.04),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "AntennaPivot.quaternion",
      [0, 0.7, 2.1, 2.8],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, 0.14, 0, -0.18),
        ...quatFromEuler(T, 0.14, 0, 0.18),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
  ]);

  const think = new T.AnimationClip("Think", 2.4, [
    new T.QuaternionKeyframeTrack(
      "HeadPivot.quaternion",
      [0, 0.5, 1.9, 2.4],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, 0.12, 0.18, 0.14),
        ...quatFromEuler(T, 0.1, 0.16, 0.14),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "RightArmPivot.quaternion",
      [0, 0.5, 1.9, 2.4],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -0.95, 0.3, 0.55),
        ...quatFromEuler(T, -0.95, 0.3, 0.55),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "RightForearmPivot.quaternion",
      [0, 0.5, 1.9, 2.4],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -1.1, 0, 0.65),
        ...quatFromEuler(T, -1.1, 0, 0.65),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.VectorKeyframeTrack(
      "RightEye.scale",
      [0, 0.4, 2.0, 2.4],
      [1, 1, 1, 1.05, 0.62, 1, 1.05, 0.62, 1, 1, 1, 1],
    ),
  ]);

  const point = new T.AnimationClip("Point", 2.0, [
    new T.QuaternionKeyframeTrack(
      "RightArmPivot.quaternion",
      [0, 0.4, 1.5, 2.0],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -1.35, -0.25, 0.2),
        ...quatFromEuler(T, -1.35, -0.25, 0.2),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "BodyPivot.quaternion",
      [0, 0.4, 1.5, 2.0],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, 0.05, -0.18, 0),
        ...quatFromEuler(T, 0.05, -0.18, 0),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
  ]);

  const celebrate = new T.AnimationClip("Celebrate", 1.8, [
    new T.VectorKeyframeTrack(
      "BodyPivot.position",
      [0, 0.35, 0.7, 1.05, 1.4, 1.8],
      [0, 0, 0, 0, 0.32, 0, 0, 0.05, 0, 0, 0.28, 0, 0, 0.04, 0, 0, 0, 0],
    ),
    new T.QuaternionKeyframeTrack(
      "LeftArmPivot.quaternion",
      [0, 0.35, 1.4, 1.8],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -0.2, 0, -2.5),
        ...quatFromEuler(T, -0.2, 0, -2.35),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "RightArmPivot.quaternion",
      [0, 0.35, 1.4, 1.8],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -0.2, 0, 2.5),
        ...quatFromEuler(T, -0.2, 0, 2.35),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.VectorKeyframeTrack(
      "CoreRing.scale",
      [0, 0.45, 0.9, 1.35, 1.8],
      [1, 1, 1, 1.24, 1.24, 1.24, 1.05, 1.05, 1.05, 1.24, 1.24, 1.24, 1, 1, 1],
    ),
  ]);

  const turn = new T.AnimationClip("Turn", 2.2, [
    new T.QuaternionKeyframeTrack(
      "BodyPivot.quaternion",
      [0, 0.55, 1.1, 1.65, 2.2],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, 0, Math.PI * 0.5, 0),
        ...quatFromEuler(T, 0, Math.PI, 0),
        ...quatFromEuler(T, 0, Math.PI * 1.5, 0),
        ...quatFromEuler(T, 0, Math.PI * 2, 0),
      ],
    ),
  ]);

  const introReveal = new T.AnimationClip("IntroReveal", 2.0, [
    new T.VectorKeyframeTrack(
      "BodyPivot.position",
      [0, 0.65, 1.2, 2.0],
      [0, -1.15, 0, 0, 0.22, 0, 0, -0.04, 0, 0, 0, 0],
    ),
    new T.VectorKeyframeTrack(
      "BodyPivot.scale",
      [0, 0.7, 1.2, 2.0],
      [0.35, 0.35, 0.35, 1.06, 1.06, 1.06, 0.98, 0.98, 0.98, 1, 1, 1],
    ),
    new T.QuaternionKeyframeTrack(
      "BodyPivot.quaternion",
      [0, 0.85, 1.4, 2.0],
      [
        ...quatFromEuler(T, 0.2, -0.9, 0),
        ...quatFromEuler(T, -0.05, 0.12, 0),
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
    new T.QuaternionKeyframeTrack(
      "RightArmPivot.quaternion",
      [0, 0.95, 1.35, 1.7, 2.0],
      [
        ...quatFromEuler(T, 0, 0, 0),
        ...quatFromEuler(T, -0.25, 0, 2.2),
        ...quatFromEuler(T, -0.25, 0, 1.85),
        ...quatFromEuler(T, -0.25, 0, 2.2),
        ...quatFromEuler(T, 0, 0, 0),
      ],
    ),
  ]);

  const scrollTransition = new T.AnimationClip("ScrollTransition", 1.0, [
    new T.QuaternionKeyframeTrack(
      "BodyPivot.quaternion",
      [0, 0.5, 1.0],
      [
        ...quatFromEuler(T, 0, -0.25, 0),
        ...quatFromEuler(T, 0.14, 0.18, -0.04),
        ...quatFromEuler(T, 0.08, 0.38, 0.03),
      ],
    ),
    new T.VectorKeyframeTrack(
      "BodyPivot.position",
      [0, 0.5, 1.0],
      [0, 0.05, 0, 0, -0.1, 0.15, 0, 0.04, 0],
    ),
  ]);

  return {
    Idle: idle,
    Blink: blink,
    Wave: wave,
    LookAround: lookAround,
    Think: think,
    Point: point,
    Celebrate: celebrate,
    Turn: turn,
    IntroReveal: introReveal,
    ScrollTransition: scrollTransition,
  };
}

/**
 * Procedural 3D Three.js prototype of **AI GEEKS — The Digital Explorer**.
 * Note: Blender is not installed in the build environment, so this builds
 * articulated Three.js geometry with ~70% metallic sky-blue/navy armor,
 * ~15% ice-cyan optics/reactor halo, ~15% Signal Coral / Solar Amber /
 * Quantum Jade telemetry accents, and 10 named AnimationClips in WebGL.
 */
export function buildDigitalExplorerModel(T: Three): DigitalExplorerRig {
  const disposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] } = {
    geometries: [],
    materials: [],
  };

  const trackGeo = <G extends THREE.BufferGeometry>(g: G): G => {
    disposables.geometries.push(g);
    return g;
  };
  const trackMat = <M extends THREE.Material>(m: M): M => {
    disposables.materials.push(m);
    return m;
  };

  const armorSkyMat = trackMat(
    new T.MeshStandardMaterial({
      name: "SkyMetallicArmor",
      color: PALETTE.skyExterior,
      metalness: 0.74,
      roughness: 0.22,
    }),
  );
  const navyStructMat = trackMat(
    new T.MeshStandardMaterial({
      name: "NavyChassisSteel",
      color: PALETTE.navyChassis,
      metalness: 0.58,
      roughness: 0.38,
    }),
  );
  const deepArmorMat = trackMat(
    new T.MeshStandardMaterial({
      name: "DeepArmorSteel",
      color: PALETTE.deepArmor,
      metalness: 0.64,
      roughness: 0.32,
    }),
  );
  const cobaltTrimMat = trackMat(
    new T.MeshStandardMaterial({
      name: "CobaltAnodizedTrim",
      color: PALETTE.cobaltTrim,
      metalness: 0.68,
      roughness: 0.26,
    }),
  );
  const carbonJointMat = trackMat(
    new T.MeshStandardMaterial({
      name: "CarbonJointMatte",
      color: PALETTE.carbonJoint,
      metalness: 0.45,
      roughness: 0.52,
    }),
  );
  const visorMat = trackMat(
    new T.MeshStandardMaterial({
      name: "ObsidianVisorGlass",
      color: PALETTE.visorDark,
      metalness: 0.92,
      roughness: 0.08,
    }),
  );
  const cyanGlowMat = trackMat(
    new T.MeshStandardMaterial({
      name: "CyanElectricGlow",
      color: PALETTE.iceFrost,
      emissive: PALETTE.electricCyan,
      emissiveIntensity: 1.45,
      roughness: 0.18,
      metalness: 0.2,
    }),
  );
  const thrusterGlowMat = trackMat(
    new T.MeshStandardMaterial({
      name: "ThrusterCyanGlow",
      color: PALETTE.electricCyan,
      emissive: PALETTE.skyExterior,
      emissiveIntensity: 1.25,
      transparent: true,
      opacity: 0.85,
      roughness: 0.2,
    }),
  );
  const coralSignalMat = trackMat(
    new T.MeshStandardMaterial({
      name: "CoralSignalGlow",
      color: PALETTE.coralSignal,
      emissive: PALETTE.coralSignal,
      emissiveIntensity: 1.22,
      metalness: 0.35,
      roughness: 0.22,
    }),
  );
  const amberSolarMat = trackMat(
    new T.MeshStandardMaterial({
      name: "AmberSolarGlow",
      color: PALETTE.amberSolar,
      emissive: PALETTE.amberSolar,
      emissiveIntensity: 1.02,
      metalness: 0.52,
      roughness: 0.22,
    }),
  );
  const jadeQuantumMat = trackMat(
    new T.MeshStandardMaterial({
      name: "JadeQuantumGlow",
      color: PALETTE.jadeQuantum,
      emissive: PALETTE.jadeQuantum,
      emissiveIntensity: 1.02,
      metalness: 0.42,
      roughness: 0.24,
    }),
  );

  const root = new T.Group();
  root.name = "DigitalExplorerRoot";

  const bodyPivot = new T.Group();
  bodyPivot.name = "BodyPivot";
  root.add(bodyPivot);

  // Torso (layered futuristic explorer shell)
  const torsoMain = new T.Mesh(trackGeo(new T.CylinderGeometry(0.46, 0.34, 0.88, 12)), armorSkyMat);
  torsoMain.name = "TorsoShell";
  torsoMain.position.y = 0.02;
  bodyPivot.add(torsoMain);

  const chestPlate = new T.Mesh(trackGeo(new T.BoxGeometry(0.68, 0.52, 0.42)), navyStructMat);
  chestPlate.name = "ChestChassis";
  chestPlate.position.set(0, 0.08, 0.22);
  bodyPivot.add(chestPlate);

  const chestCollar = new T.Mesh(trackGeo(new T.BoxGeometry(0.74, 0.11, 0.44)), deepArmorMat);
  chestCollar.name = "ChestBevelCollar";
  chestCollar.position.set(0, 0.34, 0.2);
  bodyPivot.add(chestCollar);

  // Asymmetric dual-accent circuit bars on torso (Solar Amber + Quantum Jade)
  const circuitBarGeo = trackGeo(new T.BoxGeometry(0.42, 0.024, 0.02));
  const circuitBarMaterials = [amberSolarMat, jadeQuantumMat];
  [-0.12, -0.19].forEach((yOffset, idx) => {
    const bar = new T.Mesh(circuitBarGeo, circuitBarMaterials[idx]);
    bar.name = `ChestCircuitBar_${idx}`;
    bar.position.set(0, yOffset, 0.436);
    bodyPivot.add(bar);
  });

  // Glowing ice-cyan reactor halo framing a warm Solar Amber core lens
  const coreRing = new T.Mesh(trackGeo(new T.TorusGeometry(0.145, 0.026, 14, 32)), cyanGlowMat);
  coreRing.name = "CoreRing";
  coreRing.position.set(0, 0.12, 0.442);
  bodyPivot.add(coreRing);

  const coreLens = new T.Mesh(trackGeo(new T.CylinderGeometry(0.088, 0.088, 0.032, 24)), amberSolarMat);
  coreLens.name = "CoreReactorLens";
  coreLens.rotation.x = Math.PI / 2;
  coreLens.position.set(0, 0.12, 0.444);
  bodyPivot.add(coreLens);

  // Backpack telemetry thrusters + rear Signal Coral / Quantum Jade telemetry indicators
  const jetpack = new T.Mesh(trackGeo(new T.BoxGeometry(0.48, 0.5, 0.24)), navyStructMat);
  jetpack.name = "TelemetryPack";
  jetpack.position.set(0, 0.08, -0.34);
  bodyPivot.add(jetpack);

  const dorsalCoralPip = new T.Mesh(trackGeo(new T.BoxGeometry(0.22, 0.036, 0.024)), coralSignalMat);
  dorsalCoralPip.name = "TelemetryCoralPip";
  dorsalCoralPip.position.set(0, 0.2, -0.466);
  bodyPivot.add(dorsalCoralPip);

  const dorsalJadeBar = new T.Mesh(trackGeo(new T.BoxGeometry(0.3, 0.024, 0.02)), jadeQuantumMat);
  dorsalJadeBar.name = "TelemetryJadeBar";
  dorsalJadeBar.position.set(0, -0.02, -0.466);
  bodyPivot.add(dorsalJadeBar);

  // Hover waist & thruster ring
  const waist = new T.Mesh(trackGeo(new T.CylinderGeometry(0.28, 0.2, 0.2, 16)), carbonJointMat);
  waist.position.y = -0.48;
  bodyPivot.add(waist);

  const thrusterNozzle = new T.Mesh(trackGeo(new T.CylinderGeometry(0.2, 0.3, 0.18, 18)), cobaltTrimMat);
  thrusterNozzle.position.y = -0.64;
  bodyPivot.add(thrusterNozzle);

  const thrusterHalo = new T.Mesh(trackGeo(new T.TorusGeometry(0.32, 0.032, 12, 36)), thrusterGlowMat);
  thrusterHalo.name = "ThrusterHalo";
  thrusterHalo.rotation.x = Math.PI / 2;
  thrusterHalo.position.y = -0.82;
  bodyPivot.add(thrusterHalo);

  // Head & Expressive Visor Assembly
  const headPivot = new T.Group();
  headPivot.name = "HeadPivot";
  headPivot.position.set(0, 0.66, 0);
  bodyPivot.add(headPivot);

  const neck = new T.Mesh(trackGeo(new T.CylinderGeometry(0.14, 0.17, 0.18, 16)), carbonJointMat);
  neck.position.y = -0.14;
  headPivot.add(neck);

  const helmet = new T.Mesh(trackGeo(new T.SphereGeometry(0.5, 28, 22)), armorSkyMat);
  helmet.name = "ExplorerHelmet";
  helmet.scale.set(1.16, 0.9, 1.0);
  helmet.position.y = 0.24;
  headPivot.add(helmet);

  const helmetCrown = new T.Mesh(trackGeo(new T.BoxGeometry(0.26, 0.12, 0.68)), cobaltTrimMat);
  helmetCrown.position.set(0, 0.65, -0.02);
  headPivot.add(helmetCrown);

  // Recessed obsidian visor
  const visorFrame = new T.Mesh(trackGeo(new T.BoxGeometry(0.84, 0.4, 0.24)), navyStructMat);
  visorFrame.position.set(0, 0.24, 0.36);
  headPivot.add(visorFrame);

  const visorScreen = new T.Mesh(trackGeo(new T.BoxGeometry(0.74, 0.3, 0.08)), visorMat);
  visorScreen.name = "VisorScreen";
  visorScreen.position.set(0, 0.24, 0.45);
  headPivot.add(visorScreen);

  // Expressive glowing eyes
  const eyeGeo = trackGeo(new T.CapsuleGeometry(0.055, 0.06, 8, 14));
  const leftEye = new T.Mesh(eyeGeo, cyanGlowMat);
  leftEye.name = "LeftEye";
  leftEye.position.set(-0.16, 0.25, 0.49);
  headPivot.add(leftEye);

  const rightEye = new T.Mesh(eyeGeo, cyanGlowMat);
  rightEye.name = "RightEye";
  rightEye.position.set(0.16, 0.25, 0.49);
  headPivot.add(rightEye);

  // Side sensor ear pods (Left harmonic Quantum Jade, Right harmonic Solar Amber)
  const earPodGeo = trackGeo(new T.CylinderGeometry(0.14, 0.14, 0.12, 18));
  const earRingGeo = trackGeo(new T.TorusGeometry(0.11, 0.018, 10, 24));
  [-1, 1].forEach((side) => {
    const pod = new T.Mesh(earPodGeo, navyStructMat);
    pod.name = side < 0 ? "LeftEarPod" : "RightEarPod";
    pod.rotation.z = Math.PI / 2;
    pod.position.set(side * 0.58, 0.24, 0);
    headPivot.add(pod);

    const ring = new T.Mesh(earRingGeo, side < 0 ? jadeQuantumMat : amberSolarMat);
    ring.name = side < 0 ? "LeftEarRing" : "RightEarRing";
    ring.rotation.y = Math.PI / 2;
    ring.position.set(side * 0.645, 0.24, 0);
    headPivot.add(ring);
  });

  // Dorsal neural antenna beacon (Signal Coral focal beacon)
  const antennaPivot = new T.Group();
  antennaPivot.name = "AntennaPivot";
  antennaPivot.position.set(0, 0.7, -0.05);
  headPivot.add(antennaPivot);

  const antennaStem = new T.Mesh(trackGeo(new T.CylinderGeometry(0.022, 0.035, 0.28, 10)), cobaltTrimMat);
  antennaStem.name = "AntennaStem";
  antennaStem.position.y = 0.14;
  antennaPivot.add(antennaStem);

  const antennaOrb = new T.Mesh(trackGeo(new T.OctahedronGeometry(0.075, 1)), coralSignalMat);
  antennaOrb.name = "AntennaBeaconOrb";
  antennaOrb.position.y = 0.31;
  antennaPivot.add(antennaOrb);

  // Articulated Left & Right Explorer Arms
  const pauldronGeo = trackGeo(new T.SphereGeometry(0.14, 16, 14));
  const upperArmGeo = trackGeo(new T.CapsuleGeometry(0.075, 0.24, 8, 12));
  const forearmGeo = trackGeo(new T.CapsuleGeometry(0.068, 0.22, 8, 12));
  const wristCuffGeo = trackGeo(new T.TorusGeometry(0.068, 0.012, 8, 20));
  const handGeo = trackGeo(new T.SphereGeometry(0.082, 14, 12));

  const leftArmPivot = new T.Group();
  leftArmPivot.name = "LeftArmPivot";
  leftArmPivot.position.set(-0.54, 0.32, 0);
  bodyPivot.add(leftArmPivot);

  const leftPauldron = new T.Mesh(pauldronGeo, cobaltTrimMat);
  leftArmPivot.add(leftPauldron);
  const leftUpper = new T.Mesh(upperArmGeo, armorSkyMat);
  leftUpper.position.set(-0.04, -0.22, 0);
  leftArmPivot.add(leftUpper);
  const leftForearm = new T.Mesh(forearmGeo, navyStructMat);
  leftForearm.position.set(-0.05, -0.48, 0.05);
  leftArmPivot.add(leftForearm);
  const leftWristCuff = new T.Mesh(wristCuffGeo, jadeQuantumMat);
  leftWristCuff.name = "LeftWristCuff";
  leftWristCuff.rotation.x = Math.PI / 2;
  leftWristCuff.position.set(-0.05, -0.58, 0.065);
  leftArmPivot.add(leftWristCuff);
  const leftHand = new T.Mesh(handGeo, cyanGlowMat);
  leftHand.position.set(-0.05, -0.66, 0.08);
  leftArmPivot.add(leftHand);

  const rightArmPivot = new T.Group();
  rightArmPivot.name = "RightArmPivot";
  rightArmPivot.position.set(0.54, 0.32, 0);
  bodyPivot.add(rightArmPivot);

  const rightPauldron = new T.Mesh(pauldronGeo, cobaltTrimMat);
  rightArmPivot.add(rightPauldron);
  const rightUpper = new T.Mesh(upperArmGeo, armorSkyMat);
  rightUpper.position.set(0.04, -0.22, 0);
  rightArmPivot.add(rightUpper);

  const rightForearmPivot = new T.Group();
  rightForearmPivot.name = "RightForearmPivot";
  rightForearmPivot.position.set(0.05, -0.36, 0);
  rightArmPivot.add(rightForearmPivot);

  const rightForearm = new T.Mesh(forearmGeo, navyStructMat);
  rightForearm.position.set(0, -0.14, 0.04);
  rightForearmPivot.add(rightForearm);
  const rightWristCuff = new T.Mesh(wristCuffGeo, jadeQuantumMat);
  rightWristCuff.name = "RightWristCuff";
  rightWristCuff.rotation.x = Math.PI / 2;
  rightWristCuff.position.set(0, -0.24, 0.055);
  rightForearmPivot.add(rightWristCuff);
  const rightHand = new T.Mesh(handGeo, cyanGlowMat);
  rightHand.position.set(0, -0.32, 0.07);
  rightForearmPivot.add(rightHand);

  const clips = buildAnimationClips(T);

  return {
    root,
    bodyPivot,
    headPivot,
    leftEye,
    rightEye,
    leftArmPivot,
    rightArmPivot,
    rightForearmPivot,
    antennaPivot,
    coreRing,
    thrusterHalo,
    accentMaterials: {
      cyan: cyanGlowMat,
      coral: coralSignalMat,
      amber: amberSolarMat,
      jade: jadeQuantumMat,
    },
    clips,
    dispose: () => {
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
    },
  };
}
