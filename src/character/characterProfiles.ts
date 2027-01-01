/**
 * GYLPH reusable character contract.
 *
 * The original v6 skin uses these 22 names. Stylised characters may change
 * their mesh proportions, materials and optional extension bones, but should
 * retain this core name set when they need to reuse the locomotion clips.
 */
export const GYLPH_CORE_BONE_NAMES = [
  'Hips', 'Spine', 'Chest', 'UpperChest', 'Neck', 'Head',
  'LeftShoulder', 'LeftUpperArm', 'LeftLowerArm', 'LeftHand',
  'RightShoulder', 'RightUpperArm', 'RightLowerArm', 'RightHand',
  'LeftUpperLeg', 'LeftLowerLeg', 'LeftFoot', 'LeftToes',
  'RightUpperLeg', 'RightLowerLeg', 'RightFoot', 'RightToes'
] as const;

export type GylphCoreBoneName = typeof GYLPH_CORE_BONE_NAMES[number];

export interface CharacterRuntimeTuning {
  /** Height used to normalise the visual model in metres. */
  targetHeightMetres: number;
  /** Capsule/cylinder collision approximation, measured from the feet. */
  collisionRadius: number;
  collisionHeight: number;
  /** Third-person camera target offset from the player-root feet. */
  cameraTargetHeight: number;
  cameraInitialDistance: number;
  cameraMinDistance: number;
  cameraMaxDistance: number;
}

export type CharacterBodyStyle =
  | 'block-humanoid'
  | 'short-broad-humanoid'
  | 'winged-humanoid'
  | 'serpentine-lower-body'
  | 'draconic-humanoid';

export interface CharacterProfile {
  id: string;
  displayName: string;
  bodyStyle: CharacterBodyStyle;
  coreRig: 'GYLPH-HUMANOID-22';
  targetHeightMetres: number;
  runtime: CharacterRuntimeTuning;
  extensionBones: readonly string[];
  notes: string;
}

/**
 * Standard exactly preserves the current v6 movement/camera/collision values.
 * The other entries are tuning/design templates for future imported assets;
 * they do not create the corresponding race mesh by themselves.
 */
export const CHARACTER_PROFILES: Record<string, CharacterProfile> = {
  standard: {
    id: 'standard',
    displayName: 'GYLPH Standard Block Humanoid',
    bodyStyle: 'block-humanoid',
    coreRig: 'GYLPH-HUMANOID-22',
    targetHeightMetres: 2.15,
    runtime: {
      targetHeightMetres: 2.15,
      collisionRadius: 0.36,
      collisionHeight: 1.95,
      cameraTargetHeight: 1.2,
      cameraInitialDistance: 4.6,
      cameraMinDistance: 2.8,
      cameraMaxDistance: 8.5
    },
    extensionBones: [],
    notes: 'Baseline profile. Keeps the approved v6 movement dimensions.'
  },
  dwarf: {
    id: 'dwarf',
    displayName: 'Dwarf',
    bodyStyle: 'short-broad-humanoid',
    coreRig: 'GYLPH-HUMANOID-22',
    targetHeightMetres: 1.38,
    runtime: {
      targetHeightMetres: 1.38,
      collisionRadius: 0.4,
      collisionHeight: 1.25,
      cameraTargetHeight: 0.78,
      cameraInitialDistance: 3.1,
      cameraMinDistance: 1.9,
      cameraMaxDistance: 6.2
    },
    extensionBones: [],
    notes: 'Use a separately modelled short, broad mesh; do not merely squash the standard mesh.'
  },
  angel: {
    id: 'angel',
    displayName: 'Angel',
    bodyStyle: 'winged-humanoid',
    coreRig: 'GYLPH-HUMANOID-22',
    targetHeightMetres: 2.15,
    runtime: {
      targetHeightMetres: 2.15,
      collisionRadius: 0.38,
      collisionHeight: 1.95,
      cameraTargetHeight: 1.2,
      cameraInitialDistance: 4.8,
      cameraMinDistance: 2.8,
      cameraMaxDistance: 8.5
    },
    extensionBones: [
      'LeftWingRoot', 'LeftWingMid', 'LeftWingTip',
      'RightWingRoot', 'RightWingMid', 'RightWingTip'
    ],
    notes: 'Retain the humanoid core; add separately animated wing chains.'
  },
  snakefolk: {
    id: 'snakefolk',
    displayName: 'Snakefolk',
    bodyStyle: 'serpentine-lower-body',
    coreRig: 'GYLPH-HUMANOID-22',
    targetHeightMetres: 2.15,
    runtime: {
      targetHeightMetres: 2.15,
      collisionRadius: 0.44,
      collisionHeight: 1.85,
      cameraTargetHeight: 1.08,
      cameraInitialDistance: 4.9,
      cameraMinDistance: 2.9,
      cameraMaxDistance: 8.7
    },
    extensionBones: [
      'TailRoot', 'Tail_01', 'Tail_02', 'Tail_03',
      'Tail_04', 'Tail_05', 'Tail_06', 'Tail_07', 'Tail_08'
    ],
    notes: 'Shares the upper-body core; tail locomotion/collision needs a dedicated controller before gameplay.'
  },
  draconic: {
    id: 'draconic',
    displayName: 'Draconic',
    bodyStyle: 'draconic-humanoid',
    coreRig: 'GYLPH-HUMANOID-22',
    targetHeightMetres: 2.2,
    runtime: {
      targetHeightMetres: 2.2,
      collisionRadius: 0.43,
      collisionHeight: 2.0,
      cameraTargetHeight: 1.23,
      cameraInitialDistance: 4.9,
      cameraMinDistance: 2.9,
      cameraMaxDistance: 8.8
    },
    extensionBones: [
      'LeftWingRoot', 'LeftWingMid', 'LeftWingTip',
      'RightWingRoot', 'RightWingMid', 'RightWingTip',
      'TailRoot', 'Tail_01', 'Tail_02', 'Tail_03',
      'Tail_04', 'Tail_05'
    ],
    notes: 'Shares the humanoid core with optional wing and tail animation chains.'
  }
};

export const STANDARD_CHARACTER_PROFILE = CHARACTER_PROFILES.standard;

export function getCharacterProfile(id: string): CharacterProfile {
  return CHARACTER_PROFILES[id] || STANDARD_CHARACTER_PROFILE;
}

export function inspectCoreRig(boneNames: Iterable<string>): {
  compatible: boolean;
  present: string[];
  missing: string[];
} {
  const names = new Set(boneNames);
  const present = GYLPH_CORE_BONE_NAMES.filter((name) => names.has(name));
  const missing = GYLPH_CORE_BONE_NAMES.filter((name) => !names.has(name));
  return {
    compatible: missing.length === 0,
    present: [...present],
    missing: [...missing]
  };
}
