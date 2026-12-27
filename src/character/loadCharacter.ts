
import { AppBase, Entity } from 'playcanvas';

import characterModelUrl from '../../GYLPH_Master_Character_v6.glb?url';

const TARGET_CHARACTER_HEIGHT = 2.15;

interface Vector3Like {
  x: number;
  y: number;
  z: number;
}

interface MeshInstanceInspection {
  aabb: {
    center: Vector3Like;
    halfExtents: Vector3Like;
  };
  skinInstance?: {
    bones: Array<{ name: string }>;
  } | null;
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
  clipCount: number;
}

export interface LoadedCharacter {
  entity: Entity;
  clips: CharacterClipInfo[];
  metrics: CharacterMetrics;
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

  return { minX, minY, minZ, maxX, maxY, maxZ };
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
            new Error(`Failed to load the character GLB: ${String(error)}`)
          );
          return;
        }

        let character: Entity | undefined;

        try {
          const resource = asset.resource;

          if (!resource) {
            throw new Error(
              'The character container loaded without a resource.'
            );
          }

          // Create the complete model hierarchy.
          character = resource.instantiateRenderEntity({
            castShadows: false
          });

          character.name = 'GYLPH Master Character v6';

          app.root.addChild(character);

          // Enable animation playback on the character hierarchy.
          const anim = character.addComponent('anim', {
            activate: true,
            speed: 1
          });

          if (!anim) {
            throw new Error(
              'Could not create the character animation component.'
            );
          }

          // Register every embedded animation as an individual state.
          const clips: CharacterClipInfo[] = [];

          let clipIndex = 0;

          for (const animationAsset of resource.animations) {
            const track = animationAsset.resource;

            if (!track) {
              continue;
            }

            const stateName = `clip_${clipIndex + 1}`;

            const displayName =
              track.name ||
              animationAsset.name ||
              `Animation ${clipIndex + 1}`;

            anim.assignAnimation(stateName, track);

            clips.push({
              stateName,
              displayName,
              durationSeconds: track.duration
            });

            clipIndex += 1;
          }

          // Calculate the model's actual dimensions.
          app.root.syncHierarchy();

          const originalBounds = collectBounds(character);

          const originalHeight =
            originalBounds.maxY - originalBounds.minY;

          // Normalize the inspection model to 2.15 scene units.
          const scale = TARGET_CHARACTER_HEIGHT / originalHeight;

          character.setLocalScale(scale, scale, scale);

          app.root.syncHierarchy();

          const scaledBounds = collectBounds(character);

          // Centre the model horizontally and place its feet at ground level.
          character.setPosition(
            -(scaledBounds.minX + scaledBounds.maxX) / 2,
            -scaledBounds.minY,
            -(scaledBounds.minZ + scaledBounds.maxZ) / 2
          );

          app.root.syncHierarchy();

          // Inspect meshes, unique materials and skeleton bones.
          const renderComponents = character.findComponents(
            'render'
          ) as unknown as RenderInspection[];

          const boneNames = new Set<string>();
          const materials = new Set<unknown>();

          let meshCount = 0;

          for (const component of renderComponents) {
            for (const mesh of component.meshInstances) {
              meshCount += 1;

              if (mesh.material) {
                materials.add(mesh.material);
              }

              for (const bone of mesh.skinInstance?.bones ?? []) {
                boneNames.add(bone.name);
              }
            }
          }

          // Start with the first available embedded animation.
          if (clips.length > 0) {
            anim.baseLayer.transition(
              clips[0].stateName,
              0.15
            );
          }

          const finalBounds = collectBounds(character);

          const metrics: CharacterMetrics = {
            height: finalBounds.maxY - finalBounds.minY,
            width: finalBounds.maxX - finalBounds.minX,
            depth: finalBounds.maxZ - finalBounds.minZ,
            meshCount,
            materialCount: materials.size,
            boneCount: boneNames.size,
            clipCount: clips.length
          };

          resolve({
            entity: character,
            clips,
            metrics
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
