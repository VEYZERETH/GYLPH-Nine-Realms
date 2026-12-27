import { AppBase, Entity } from 'playcanvas';

import characterModelUrl from '../../GYLPH_Master_Character_v6.glb?url';

import { inspectSkeleton } from './inspectSkeleton';

const TARGET_CHARACTER_HEIGHT = 2.15;

interface MeshInstanceInspection {
  aabb: {
    center: { x: number; y: number; z: number };
    halfExtents: { x: number; y: number; z: number };
  };
  material?: unknown;
}

interface RenderInspection {
  meshInstances: MeshInstanceInspection[];
}

interface ModelBounds {
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
}

export interface CharacterClipInfo {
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
  skeletonInspection: ReturnType<typeof inspectSkeleton>;
}

function collectBounds(character: Entity): ModelBounds {
  const components = character.findComponents(
    'render'
  ) as unknown as RenderInspection[];

  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;

  for (const component of components) {
    for (const mesh of component.meshInstances) {
      const { center, halfExtents } = mesh.aabb;

      minX = Math.min(minX, center.x - halfExtents.x);
      minY = Math.min(minY, center.y - halfExtents.y);
      minZ = Math.min(minZ, center.z - halfExtents.z);

      maxX = Math.max(maxX, center.x + halfExtents.x);
      maxY = Math.max(maxY, center.y + halfExtents.y);
      maxZ = Math.max(maxZ, center.z + halfExtents.z);
    }
  }

  if (
    !Number.isFinite(minX) ||
    !Number.isFinite(minY) ||
    !Number.isFinite(minZ) ||
    maxY <= minY
  ) {
    throw new Error(
      'The character has invalid or empty mesh bounds.'
    );
  }

  return {
    minX,
    minY,
    minZ,
    maxX,
    maxY,
    maxZ
  };
}

export function loadCharacter(
  app: AppBase
): Promise<LoadedCharacter> {
  return new Promise((resolve, reject) => {
    app.assets.loadFromUrl(
      characterModelUrl,
      'container',
      (error, asset) => {
        if (error) {
          reject(
            new Error(
              `Failed to load the character GLB: ${String(error)}`
            )
          );
          return;
        }

        if (!asset?.resource) {
          reject(
            new Error(
              'The character container loaded without a resource.'
            )
          );
          return;
        }

        let character: Entity | undefined;

        try {
          const resource = asset.resource;

          // Instantiate the original v6 skinned model.
          character = resource.instantiateRenderEntity({
            castShadows: false
          });

          character.name = 'GYLPH Master Character v6';

          app.root.addChild(character);
          app.root.syncHierarchy();

          // Measure the original runtime model bounds.
          const originalBounds = collectBounds(character);

          const originalHeight =
            originalBounds.maxY - originalBounds.minY;

          if (
            !Number.isFinite(originalHeight) ||
            originalHeight <= 0
          ) {
            throw new Error(
              'The character has an invalid original height.'
            );
          }

          // Normalize the character to the target height.
          const scale = TARGET_CHARACTER_HEIGHT / originalHeight;

          character.setLocalScale(scale, scale, scale);
          app.root.syncHierarchy();

          const scaledBounds = collectBounds(character);

          // Centre the character and align its feet with the ground.
          character.setPosition(
            -(scaledBounds.minX + scaledBounds.maxX) / 2,
            -scaledBounds.minY,
            -(scaledBounds.minZ + scaledBounds.maxZ) / 2
          );

          app.root.syncHierarchy();

          // Inspect the final positioned skeleton.
          // Synchronizing the hierarchy first ensures current
          // world positions are recorded.
          const skeletonInspection = inspectSkeleton(character);

          // Record embedded clips for inspection only.
          // They are not assigned to an animation component
          // and none of them are played.
          const referenceClips: CharacterClipInfo[] = [];

          for (const animationAsset of resource.animations) {
            const track = animationAsset.resource;

            if (!track) {
              continue;
            }

            referenceClips.push({
              displayName:
                track.name ||
                animationAsset.name ||
                `Reference ${referenceClips.length + 1}`,
              durationSeconds: track.duration
            });
          }

          // Inspect mesh and material information.
          const renderComponents = character.findComponents(
            'render'
          ) as unknown as RenderInspection[];

          const materials = new Set<unknown>();

          let meshCount = 0;

          for (const component of renderComponents) {
            for (const mesh of component.meshInstances) {
              meshCount += 1;

              if (mesh.material) {
                materials.add(mesh.material);
              }
            }
          }

          // Measure the final runtime bounds.
          const finalBounds = collectBounds(character);

          const metrics: CharacterMetrics = {
            height: finalBounds.maxY - finalBounds.minY,
            width: finalBounds.maxX - finalBounds.minX,
            depth: finalBounds.maxZ - finalBounds.minZ,
            meshCount,
            materialCount: materials.size,
            boneCount: skeletonInspection.uniqueBoneCount,
            referenceClipCount: referenceClips.length
          };

          resolve({
            entity: character,
            referenceClips,
            metrics,
            skeletonInspection
          });
        } catch (loadError) {
          character?.destroy();

          reject(
            loadError instanceof Error
              ? loadError
              : new Error(String(loadError))
          );
        }
      }
    );
  });
}
