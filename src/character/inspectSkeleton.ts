interface Vector3Data {
  x: number;
  y: number;
  z: number;
}

interface BoneNode {
  name: string;
  parent: BoneNode | null;
  getLocalPosition(): Vector3Data;
  getPosition(): Vector3Data;
  getLocalEulerAngles(): Vector3Data;
}

interface SkinInstanceData {
  bones: BoneNode[];
}

interface MeshInstanceData {
  skinInstance?: SkinInstanceData | null;
}

interface RenderComponentData {
  meshInstances: MeshInstanceData[];
}

export interface SkeletonBoneRecord {
  index: number;
  name: string;
  parentName: string | null;
  depth: number;
  localPosition: Vector3Data;
  worldPosition: Vector3Data;
  localRotation: Vector3Data;
}

export interface SkeletonInspection {
  boneCount: number;
  uniqueBoneCount: number;
  bones: SkeletonBoneRecord[];
}

function copyVector(value: Vector3Data): Vector3Data {
  return {
    x: Number(value.x.toFixed(5)),
    y: Number(value.y.toFixed(5)),
    z: Number(value.z.toFixed(5))
  };
}

/**
 * Calculates depth relative to the skin skeleton.
 *
 * Only ancestors that belong to the skin's bone list
 * contribute to the depth.
 *
 * This prevents Armature and other container nodes
 * above the skeleton root from affecting the result.
 *
 * Expected result:
 * Hips = 0
 * Spine = 1
 * Chest = 2
 */
function getSkeletonDepth(
  bone: BoneNode,
  skeletonBones: Set<BoneNode>
): number {
  let depth = 0;
  let current: BoneNode | null = bone.parent;

  while (current) {
    if (skeletonBones.has(current)) {
      depth += 1;
    }

    current = current.parent;
  }

  return depth;
}

export function inspectSkeleton(
  character: {
    findComponents(type: string): unknown[];
  }
): SkeletonInspection {
  const components = character.findComponents(
    'render'
  ) as RenderComponentData[];

  // Collect unique skeleton bones across all render components.
  const uniqueBones = new Map<string, BoneNode>();

  for (const component of components) {
    for (const mesh of component.meshInstances) {
      const skin = mesh.skinInstance;

      if (!skin) {
        continue;
      }

      for (const bone of skin.bones) {
        if (!uniqueBones.has(bone.name)) {
          uniqueBones.set(bone.name, bone);
        }
      }
    }
  }

  const bones = Array.from(uniqueBones.values());

  // Use the actual bone objects to identify skeleton ancestors.
  const skeletonBoneSet = new Set<BoneNode>(bones);

  // Generate the complete inspection record.
  const records: SkeletonBoneRecord[] = bones.map(
    (bone, index) => ({
      index,
      name: bone.name,
      parentName: bone.parent?.name ?? null,

      depth: getSkeletonDepth(
        bone,
        skeletonBoneSet
      ),

      localPosition: copyVector(
        bone.getLocalPosition()
      ),

      worldPosition: copyVector(
        bone.getPosition()
      ),

      localRotation: copyVector(
        bone.getLocalEulerAngles()
      )
    })
  );

  return {
    boneCount: bones.length,
    uniqueBoneCount: uniqueBones.size,
    bones: records
  };
}
