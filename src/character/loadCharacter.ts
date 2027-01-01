import { AppBase, Entity } from 'playcanvas';

import type { SkeletonInspection, SkeletonBoneRecord } from './inspectSkeleton';
import { STANDARD_CHARACTER_PROFILE, type CharacterRuntimeTuning } from './characterProfiles';
import { attachSkinnedOutfitToCharacter, type CharacterSocketName, type OutfitAttachReport } from './characterSockets';
import type { FaceExpression } from './createFaceVariants';
import { createBlockHuman, type GylphAnimationDriver } from './createBlockHuman';

export interface CharacterClipInfo {
  stateName: string;
  displayName: string;
  durationSeconds: number;
}

export interface CharacterMetrics {
  height: number;
  width: number;
  depth: number;
  meshCount: number;
  materialCount: number;
  boneCount: number;
  referenceClipCount: number;
}

export interface LoadedCharacter {
  entity: Entity;
  referenceClips: CharacterClipInfo[];
  metrics: CharacterMetrics;
  skeletonInspection: SkeletonInspection;
  runtime: CharacterRuntimeTuning;
  sockets: Map<CharacterSocketName, Entity>;
  animator: GylphAnimationDriver;
  attachOutfit(outfit: Entity): OutfitAttachReport;
  setFace(expression: FaceExpression): Entity | null;
}

function inspectBlockBones(bones: Map<string, Entity>): SkeletonInspection {
  const entries = [...bones.entries()];
  const boneSet = new Set(entries.map(([, item]) => item));
  const records: SkeletonBoneRecord[] = entries.map(([name, item], index) => {
    let depth = 0;
    let parent: Entity | null = item.parent as Entity | null;
    while (parent) {
      if (boneSet.has(parent)) depth += 1;
      parent = parent.parent as Entity | null;
    }
    const local = item.getLocalPosition();
    const world = item.getPosition();
    const rotation = item.getLocalEulerAngles();
    return {
      index,
      name,
      parentName: item.parent?.name ?? null,
      depth,
      localPosition: { x: Number(local.x.toFixed(5)), y: Number(local.y.toFixed(5)), z: Number(local.z.toFixed(5)) },
      worldPosition: { x: Number(world.x.toFixed(5)), y: Number(world.y.toFixed(5)), z: Number(world.z.toFixed(5)) },
      localRotation: { x: Number(rotation.x.toFixed(5)), y: Number(rotation.y.toFixed(5)), z: Number(rotation.z.toFixed(5)) }
    };
  });
  return {
    boneCount: records.length,
    uniqueBoneCount: records.length,
    bones: records
  };
}

/**
 * The current GYLPH movement test uses an original block-human assembled from
 * low-cost rigid parts parented to the canonical named bone hierarchy.
 * The former v6 GLB remains in the repository as an untouched backup asset.
 */
export async function loadCharacter(
  app: AppBase,
  parent: Entity = app.root
): Promise<LoadedCharacter> {
  const built = createBlockHuman(parent);
  app.root.syncHierarchy();

  const skeletonInspection = inspectBlockBones(built.bones);
  const referenceClips: CharacterClipInfo[] = [
    { stateName: 'Idle', displayName: 'Idle', durationSeconds: 2.0 },
    { stateName: 'Walk', displayName: 'Walk', durationSeconds: 0.92 },
    { stateName: 'Sprint', displayName: 'Sprint', durationSeconds: 0.64 },
    { stateName: 'Jump', displayName: 'Jump', durationSeconds: 0.72 },
    { stateName: 'Fall', displayName: 'Fall', durationSeconds: 1.1 },
    { stateName: 'Landing', displayName: 'Landing', durationSeconds: 0.62 },
    { stateName: 'Collision_Rebound', displayName: 'Collision_Rebound', durationSeconds: 0.48 }
  ];

  const metrics: CharacterMetrics = {
    height: STANDARD_CHARACTER_PROFILE.targetHeightMetres,
    width: 1.95,
    depth: 0.46,
    meshCount: built.meshCount,
    materialCount: 6,
    boneCount: skeletonInspection.uniqueBoneCount,
    referenceClipCount: referenceClips.length
  };

  built.animator.play('Idle', true);

  return {
    entity: built.entity,
    referenceClips,
    metrics,
    skeletonInspection,
    runtime: STANDARD_CHARACTER_PROFILE.runtime,
    sockets: built.sockets,
    animator: built.animator,
    attachOutfit: (outfit: Entity) => attachSkinnedOutfitToCharacter(built.entity, outfit),
    setFace: built.setFace
  };
}
