import { Color, Entity, StandardMaterial } from 'playcanvas';

import { createCharacterSockets, type CharacterSocketName } from './characterSockets';
import { setCharacterFaceVariant, type FaceExpression } from './createFaceVariants';

export interface GylphAnimationDriver {
  play(name: string, loop?: boolean): void;
  pause(): void;
  update(dt: number): void;
  readonly currentAnimation: string;
}

type Vec3 = { x: number; y: number; z: number };
type BonePose = { rotation: Vec3; position: Vec3 };

const CORE_BONES = [
  'Root', 'Hips', 'Spine', 'Chest', 'UpperChest', 'Neck', 'Head',
  'LeftShoulder', 'LeftUpperArm', 'LeftLowerArm', 'LeftHand',
  'RightShoulder', 'RightUpperArm', 'RightLowerArm', 'RightHand',
  'LeftUpperLeg', 'LeftLowerLeg', 'LeftFoot', 'LeftToes',
  'RightUpperLeg', 'RightLowerLeg', 'RightFoot', 'RightToes'
] as const;

function makeMaterial(color: Color, metalness = 0.08, gloss = 0.42): StandardMaterial {
  const material = new StandardMaterial();
  material.diffuse = color;
  material.metalness = metalness;
  material.gloss = gloss;
  material.update();
  return material;
}

function bone(parent: Entity, name: string, position: Vec3): Entity {
  const entity = new Entity(name);
  entity.setLocalPosition(position.x, position.y, position.z);
  parent.addChild(entity);
  return entity;
}

function block(
  parent: Entity,
  name: string,
  size: [number, number, number],
  position: Vec3,
  material: StandardMaterial,
  rotation: Vec3 = { x: 0, y: 0, z: 0 }
): Entity {
  const part = new Entity(name);
  part.addComponent('render', { type: 'box', material });
  part.setLocalScale(size[0], size[1], size[2]);
  part.setLocalPosition(position.x, position.y, position.z);
  part.setLocalEulerAngles(rotation.x, rotation.y, rotation.z);
  parent.addChild(part);
  return part;
}

function vector(value: { x: number; y: number; z: number }): Vec3 {
  return { x: value.x, y: value.y, z: value.z };
}

function makeAnimator(bones: Map<string, Entity>): GylphAnimationDriver {
  const rest = new Map<string, BonePose>();
  for (const [name, item] of bones) {
    rest.set(name, {
      rotation: vector(item.getLocalEulerAngles()),
      position: vector(item.getLocalPosition())
    });
  }

  let current = 'Idle';
  let elapsed = 0;
  let paused = false;
  let looping = true;
  let duration = 2;

  const durations: Record<string, number> = {
    Idle: 2, Walk: 0.92, Sprint: 0.64, Jump: 0.72,
    Fall: 1.1, Landing: 0.62, Collision_Rebound: 0.48
  };

  const setRotation = (name: string, x = 0, y = 0, z = 0): void => {
    const item = bones.get(name);
    const base = rest.get(name);
    if (item && base) item.setLocalEulerAngles(
      base.rotation.x + x,
      base.rotation.y + y,
      base.rotation.z + z
    );
  };

  const setPosition = (name: string, x = 0, y = 0, z = 0): void => {
    const item = bones.get(name);
    const base = rest.get(name);
    if (item && base) item.setLocalPosition(
      base.position.x + x,
      base.position.y + y,
      base.position.z + z
    );
  };

  const reset = (): void => {
    for (const [name, item] of bones) {
      const base = rest.get(name);
      if (!base) continue;
      item.setLocalEulerAngles(base.rotation.x, base.rotation.y, base.rotation.z);
      item.setLocalPosition(base.position.x, base.position.y, base.position.z);
    }
  };

  const ease = (value: number): number => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  };

  function updatePose(): void {
    reset();
    const t = elapsed;
    const wave = t * Math.PI * 2 * (current === 'Sprint' ? 2.25 : current === 'Walk' ? 1.08 : 0.5);

    if (current === 'Idle') {
      setRotation('Spine', Math.sin(wave) * 0.012);
      setRotation('Head', Math.sin(wave * 0.5) * 0.012);
      setPosition('Hips', 0, Math.sin(wave) * 0.008, 0);
      return;
    }

    if (current === 'Walk' || current === 'Sprint') {
      const stride = current === 'Sprint' ? 0.66 : 0.42;
      const armSwing = current === 'Sprint' ? 0.5 : 0.29;
      const left = Math.sin(wave);
      const right = Math.sin(wave + Math.PI);
      setRotation('LeftUpperLeg', left * stride);
      setRotation('RightUpperLeg', right * stride);
      setRotation('LeftLowerLeg', Math.max(0, -left) * (current === 'Sprint' ? 0.72 : 0.46));
      setRotation('RightLowerLeg', Math.max(0, -right) * (current === 'Sprint' ? 0.72 : 0.46));
      setRotation('LeftShoulder', -right * armSwing);
      setRotation('RightShoulder', -left * armSwing);
      setRotation('LeftLowerArm', 0.12);
      setRotation('RightLowerArm', 0.12);
      setRotation('Spine', current === 'Sprint' ? -0.13 : -0.045);
      setPosition('Hips', 0, Math.abs(Math.sin(wave * 2)) * (current === 'Sprint' ? 0.035 : 0.02), 0);
      return;
    }

    if (current === 'Jump') {
      const p = ease(t / duration);
      const lift = Math.sin(p * Math.PI);
      setRotation('LeftShoulder', -0.62 * lift);
      setRotation('RightShoulder', -0.62 * lift);
      setRotation('LeftUpperLeg', 0.34 * lift);
      setRotation('RightUpperLeg', 0.34 * lift);
      setRotation('LeftLowerLeg', -0.28 * lift);
      setRotation('RightLowerLeg', -0.28 * lift);
      setRotation('Spine', -0.06 * lift);
      setPosition('Hips', 0, 0.035 * lift, 0);
      return;
    }

    if (current === 'Fall') {
      const bob = Math.sin(wave) * 0.025;
      setRotation('LeftShoulder', -0.72 + bob);
      setRotation('RightShoulder', -0.72 - bob);
      setRotation('LeftUpperArm', 0.08);
      setRotation('RightUpperArm', -0.08);
      setRotation('LeftUpperLeg', 0.16);
      setRotation('RightUpperLeg', 0.16);
      setRotation('Spine', -0.12);
      return;
    }

    if (current === 'Landing') {
      const p = Math.max(0, Math.min(1, t / duration));
      const crouch = Math.sin(Math.PI * p);
      setRotation('LeftUpperLeg', 0.5 * crouch);
      setRotation('RightUpperLeg', 0.5 * crouch);
      setRotation('LeftLowerLeg', -0.78 * crouch);
      setRotation('RightLowerLeg', -0.78 * crouch);
      setRotation('Spine', 0.12 * crouch);
      setRotation('LeftShoulder', -0.26 * crouch);
      setRotation('RightShoulder', -0.26 * crouch);
      setPosition('Hips', 0, -0.07 * crouch, 0);
      return;
    }

    if (current === 'Collision_Rebound') {
      const p = Math.max(0, Math.min(1, t / duration));
      const recoil = Math.sin(Math.PI * p);
      setRotation('Spine', -0.28 * recoil);
      setRotation('Chest', -0.12 * recoil);
      setRotation('Head', 0.14 * recoil);
      setRotation('LeftShoulder', 0.24 * recoil);
      setRotation('RightShoulder', 0.24 * recoil);
      setRotation('LeftUpperArm', -0.16 * recoil);
      setRotation('RightUpperArm', 0.16 * recoil);
      setRotation('LeftLowerArm', -0.4 * recoil);
      setRotation('RightLowerArm', -0.4 * recoil);
      setRotation('LeftUpperLeg', -0.08 * recoil);
      setRotation('RightUpperLeg', -0.08 * recoil);
      setPosition('Hips', 0, -0.025 * recoil, 0);
    }
  }

  return {
    get currentAnimation(): string { return current; },
    play(name: string, loop?: boolean): void {
      const supported = Object.prototype.hasOwnProperty.call(durations, name);
      if (!supported) return;
      current = name;
      elapsed = 0;
      duration = durations[name];
      looping = loop ?? ['Idle', 'Walk', 'Sprint', 'Fall'].includes(name);
      paused = false;
      updatePose();
    },
    pause(): void {
      paused = true;
      reset();
    },
    update(dt: number): void {
      if (paused || dt <= 0) return;
      elapsed += Math.min(dt, 0.05);
      if (looping) elapsed %= duration;
      else if (elapsed >= duration) {
        elapsed = duration;
        updatePose();
        current = 'Idle';
        elapsed = 0;
        duration = durations.Idle;
        looping = true;
        updatePose();
        return;
      }
      updatePose();
    }
  };
}

/**
 * Builds the original GYLPH Human block character with a named 22-bone core.
 * Separate rigid parts are parented to bones so the lightweight prototype
 * remains mobile-friendly and does not need a heavyweight skinning pipeline.
 */
export function createBlockHuman(parent: Entity): {
  entity: Entity;
  bones: Map<string, Entity>;
  animator: GylphAnimationDriver;
  sockets: Map<CharacterSocketName, Entity>;
  attachOutfit(outfit: Entity): { attached: boolean; skinnedParts: number; missingBones: string[]; unskinnedParts: number; message: string };
  setFace(expression: FaceExpression): Entity | null;
  meshCount: number;
} {
  const character = new Entity('GYLPH Human — Block Vanguard v1');
  parent.addChild(character);

  const boneMap = new Map<string, Entity>();
  const root = bone(character, 'Root', { x: 0, y: 0, z: 0 });
  boneMap.set('Root', root);

  const hips = bone(root, 'Hips', { x: 0, y: 0.98, z: 0 });
  boneMap.set('Hips', hips);
  const spine = bone(hips, 'Spine', { x: 0, y: 0.24, z: 0 });
  boneMap.set('Spine', spine);
  const chest = bone(spine, 'Chest', { x: 0, y: 0.25, z: 0 });
  boneMap.set('Chest', chest);
  const upperChest = bone(chest, 'UpperChest', { x: 0, y: 0.16, z: 0 });
  boneMap.set('UpperChest', upperChest);
  const neck = bone(upperChest, 'Neck', { x: 0, y: 0.16, z: 0 });
  boneMap.set('Neck', neck);
  const head = bone(neck, 'Head', { x: 0, y: 0.16, z: 0 });
  boneMap.set('Head', head);

  const armor = makeMaterial(new Color(0.78, 0.84, 0.9), 0.18, 0.43);
  const navy = makeMaterial(new Color(0.055, 0.095, 0.16), 0.05, 0.72);
  const skin = makeMaterial(new Color(0.58, 0.36, 0.24), 0.0, 0.82);
  const hair = makeMaterial(new Color(0.025, 0.035, 0.055), 0.02, 0.65);
  const gold = makeMaterial(new Color(0.65, 0.43, 0.16), 0.48, 0.38);
  const dark = makeMaterial(new Color(0.012, 0.019, 0.03), 0.0, 0.5);
  let meshCount = 0;
  const add = (...args: Parameters<typeof block>): Entity => {
    meshCount += 1;
    return block(...args);
  };

  // The torso is assembled as clear, articulated block sections.
  add(hips, 'Pelvis_Armor', [0.49, 0.25, 0.34], { x: 0, y: 0.005, z: 0 }, armor);
  add(hips, 'Waist_Belt', [0.52, 0.075, 0.36], { x: 0, y: -0.135, z: 0 }, navy);
  add(hips, 'Belt_Buckle', [0.11, 0.10, 0.035], { x: 0, y: -0.13, z: 0.195 }, gold);
  add(spine, 'Lower_Torso', [0.47, 0.34, 0.31], { x: 0, y: 0.035, z: 0 }, navy);
  add(chest, 'Chest_Armor', [0.64, 0.40, 0.36], { x: 0, y: 0.06, z: 0 }, armor);
  add(upperChest, 'Upper_Chest_Plate', [0.59, 0.14, 0.37], { x: 0, y: 0.045, z: 0.012 }, armor);
  add(upperChest, 'Chest_Crest', [0.12, 0.16, 0.035], { x: 0, y: 0.02, z: 0.205 }, gold);

  // Neck, head, hair and the face socket all use the canonical head chain.
  add(neck, 'Neck_Guard', [0.22, 0.19, 0.22], { x: 0, y: 0, z: 0 }, navy);
  add(head, 'Human_Head', [0.43, 0.44, 0.37], { x: 0, y: 0.018, z: 0 }, skin);
  add(head, 'Hair_Cap', [0.45, 0.15, 0.40], { x: 0, y: 0.235, z: -0.005 }, hair);
  add(head, 'Hair_Front', [0.28, 0.08, 0.045], { x: 0, y: 0.15, z: 0.205 }, hair);

  // Arms: shoulder → upper arm → forearm → hand.
  for (const side of ['Left', 'Right'] as const) {
    const sign = side === 'Left' ? 1 : -1;
    const shoulder = bone(upperChest, side + 'Shoulder', { x: sign * 0.34, y: -0.055, z: 0 });
    const upperArm = bone(shoulder, side + 'UpperArm', { x: sign * 0.19, y: -0.12, z: 0 });
    const lowerArm = bone(upperArm, side + 'LowerArm', { x: sign * 0.24, y: -0.20, z: 0 });
    const hand = bone(lowerArm, side + 'Hand', { x: sign * 0.19, y: -0.12, z: 0.02 });
    boneMap.set(side + 'Shoulder', shoulder);
    boneMap.set(side + 'UpperArm', upperArm);
    boneMap.set(side + 'LowerArm', lowerArm);
    boneMap.set(side + 'Hand', hand);

    add(shoulder, side + '_Shoulder_Guard', [0.24, 0.25, 0.28], { x: 0, y: 0, z: 0 }, armor);
    add(upperArm, side + '_Upper_Arm', [0.19, 0.32, 0.21], { x: sign * 0.095, y: -0.075, z: 0 }, navy);
    add(upperArm, side + '_Upper_Arm_Plate', [0.20, 0.17, 0.225], { x: sign * 0.09, y: -0.045, z: 0.025 }, armor);
    add(lowerArm, side + '_Forearm', [0.17, 0.31, 0.20], { x: sign * 0.08, y: -0.085, z: 0 }, navy);
    add(lowerArm, side + '_Forearm_Guard', [0.19, 0.20, 0.23], { x: sign * 0.075, y: -0.045, z: 0.025 }, armor);
    add(hand, side + '_Block_Hand', [0.22, 0.15, 0.24], { x: 0, y: 0, z: 0 }, skin);

    const hip = bone(hips, side + 'UpperLeg', { x: sign * 0.15, y: -0.21, z: 0 });
    const lowerLeg = bone(hip, side + 'LowerLeg', { x: 0, y: -0.42, z: 0 });
    const foot = bone(lowerLeg, side + 'Foot', { x: 0, y: -0.24, z: 0.02 });
    const toes = bone(foot, side + 'Toes', { x: 0, y: -0.035, z: 0.18 });
    boneMap.set(side + 'UpperLeg', hip);
    boneMap.set(side + 'LowerLeg', lowerLeg);
    boneMap.set(side + 'Foot', foot);
    boneMap.set(side + 'Toes', toes);

    add(hip, side + '_Thigh', [0.27, 0.43, 0.28], { x: 0, y: -0.205, z: 0 }, navy);
    add(hip, side + '_Thigh_Plate', [0.28, 0.17, 0.30], { x: 0, y: -0.12, z: 0.02 }, armor);
    add(lowerLeg, side + '_Shin', [0.24, 0.38, 0.25], { x: 0, y: -0.19, z: 0 }, navy);
    add(lowerLeg, side + '_Knee_Guard', [0.255, 0.14, 0.28], { x: 0, y: -0.025, z: 0.12 }, armor);
    add(foot, side + '_Boot', [0.29, 0.15, 0.42], { x: 0, y: 0, z: 0.06 }, navy);
    add(toes, side + '_Toe_Cap', [0.27, 0.075, 0.19], { x: 0, y: 0, z: 0.045 }, armor);
  }

  const sockets = createCharacterSockets(character);
  const setFace = (expression: FaceExpression): Entity | null =>
    setCharacterFaceVariant(sockets, expression);
  setFace('determined');

  const animator = makeAnimator(boneMap);
  const attachOutfit = (outfit: Entity) => {
    // The starter human is assembled from rigid parts. The shared skinned-outfit
    // pathway is available for future garment GLBs on the same named core rig.
    const report = {
      attached: false,
      skinnedParts: 0,
      missingBones: [] as string[],
      unskinnedParts: 0,
      message: 'Use a skinned GLB garment on the GYLPH core rig for flexible clothing.'
    };
    void outfit;
    return report;
  };

  return { entity: character, bones: boneMap, animator, sockets, attachOutfit, setFace, meshCount };
}
