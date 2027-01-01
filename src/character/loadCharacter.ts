import { AppBase, Entity } from 'playcanvas';
import type { AnimTrack } from 'playcanvas';

import characterModelUrl from '../../GYLPH_Human_Block_v1.gltf?url';

import { inspectSkeleton } from './inspectSkeleton';
import { STANDARD_CHARACTER_PROFILE, type CharacterRuntimeTuning } from './characterProfiles';
import { attachSkinnedOutfitToCharacter, createCharacterSockets, type CharacterSocketName, type OutfitAttachReport } from './characterSockets';
import { setCharacterFaceVariant, type FaceExpression } from './createFaceVariants';

const TARGET_CHARACTER_HEIGHT = STANDARD_CHARACTER_PROFILE.targetHeightMetres;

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
  skeletonInspection: ReturnType<typeof inspectSkeleton>;
  runtime: CharacterRuntimeTuning;
  sockets: Map<CharacterSocketName, Entity>;
  attachOutfit(outfit: Entity): OutfitAttachReport;
  setFace(expression: FaceExpression): Entity | null;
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
  app: AppBase,
  parent: Entity = app.root
): Promise<LoadedCharacter> {
  return new Promise((resolve, reject) => {
    app.assets.loadFromUrl(
      characterModelUrl,
      'container',
      (error, asset) => {
        if (error) {
          reject(
            new Error(
              `Failed to load the GYLPH Human character asset: ${String(error)}`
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

          character = resource.instantiateRenderEntity({
            castShadows: false
          });

          character.name = 'GYLPH Human — Block Vanguard v1';

          // Attach the character beneath the player root.
          parent.addChild(character);

          app.root.syncHierarchy();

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

          // Normalize character height.
          const scale =
            TARGET_CHARACTER_HEIGHT / originalHeight;

          character.setLocalScale(scale, scale, scale);

          app.root.syncHierarchy();

          const scaledBounds = collectBounds(character);

          // Centre the character and place its feet on the floor.
          character.setPosition(
            -(scaledBounds.minX + scaledBounds.maxX) / 2,
            -scaledBounds.minY,
            -(scaledBounds.minZ + scaledBounds.maxZ) / 2
          );

          app.root.syncHierarchy();

          // Inspect the final positioned skeleton.
          const skeletonInspection =
            inspectSkeleton(character);

          // Empty attachment points make rigid gear modular without changing
          // the skin or the v6 animation hierarchy.
          const sockets = createCharacterSockets(character);

          // Collect embedded reference animations.
          const referenceClips: CharacterClipInfo[] = [];

          const referenceTracks: Array<{
            stateName: string;
            track: AnimTrack;
          }> = [];

          for (const animationAsset of resource.animations) {
            const track = animationAsset.resource;

            if (!track) {
              continue;
            }

            const clipNumber =
              referenceClips.length + 1;

            const stateName =
              `Reference_${String(clipNumber).padStart(2, '0')}`;

            const displayName =
              track.name ||
              animationAsset.name ||
              `Reference ${clipNumber}`;

            referenceClips.push({
              stateName,
              displayName,
              durationSeconds: track.duration
            });

            referenceTracks.push({
              stateName,
              track
            });
          }

          // Register the animation component without autoplay.
          if (referenceTracks.length > 0) {
            character.addComponent('anim', {
              activate: false,
              speed: 1
            });

            const animationComponent = character.anim;

            if (!animationComponent) {
              throw new Error(
                'Could not initialise the character animation component.'
              );
            }

            for (const referenceTrack of referenceTracks) {
              animationComponent.assignAnimation(
                referenceTrack.stateName,
                referenceTrack.track,
                undefined,
                1,
                true
              );
            }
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
            skeletonInspection,
            runtime: STANDARD_CHARACTER_PROFILE.runtime,
            sockets,
            attachOutfit: (outfit: Entity) => attachSkinnedOutfitToCharacter(character as Entity, outfit),
            setFace: (expression: FaceExpression) => setCharacterFaceVariant(sockets, expression)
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
