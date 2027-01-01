# GYLPH — Project Status

**Repository:** `VEYZERETH/GYLPH-Nine-Realms`  
**Default branch:** `main`  
**Current stage:** Character and movement prototype integration — technical preview  
**Foundation package:** 0.1.0

## Approved technical direction

- **Runtime:** PlayCanvas Engine 2.25.0.
- **Language:** TypeScript.
- **Build tool:** Vite.
- **Initial graphics baseline:** WebGL 2.
- **Preview/deployment:** GitHub Actions and GitHub Pages.
- **Target:** Browser-first, mobile-supported 3D game.

PlayCanvas was selected after the owner tested the actual v6 GLB on an Android phone: the model appeared and selected animations played. The earlier benchmark reported approximately 4.9 average FPS. The owner described the animation playback as normal/slightly slow rather than visibly stuttering. The number remains a performance warning; it is not proof of the engine's final performance or a final acceptance target.

## Repository assets retained

- `GYLPH_Master_Character_v6.glb` — approved v6 character asset.
- `GYLPH-Character-Animation-Preview.html` — standalone asset preview.
- Master roadmap, vision, decision register, geography register and production workflow documents.
- Engine benchmark pages and report template.

The old `GYLPH-Integration-Lab` repository remains untouched as a backup/reference. Its interdependent prototype gameplay scripts are not the new foundation.

## Foundation and movement-preview progress

- [x] New repository established and checked.
- [x] Approved v6 character asset and design references retained.
- [x] Actual GLB/animation benchmark run by the owner.
- [x] PlayCanvas Engine 2.25.0 selected.
- [x] Revised production sequence documented in `BUILD_SEQUENCE.md`.
- [ ] TypeScript/Vite application passes GitHub Actions build.
- [ ] GitHub Pages preview deploys.
- [ ] Published preview is checked on the owner's Android device.
- [ ] Rollback procedure is verified.

## Current implementation boundary

The first foundation scene is diagnostic only: camera, light, ground and a rotating marker. It is not a game map or a character prototype. No old prototype runtime has been migrated. The v6 GLB remains at the repository root and will be integrated in Stage 1 under the revised sequence: **Character and animation foundation**.

No gameplay feature is marked complete in this clean repository merely because it exists in older prototype code or in the design documents.


## Proposed stylised character follow-up (feature branch)

A feature branch, `feature/stylized-character-foundation`, now contains a proposed continuation of Stage 1:
- The v6 22-joint core naming contract is formalised and checked at runtime.
- Standard collision and camera settings are passed through a character runtime profile without changing their current values.
- Empty equipment sockets are created on supported character bones for future rigid gear attachment.
- A mobile-friendly, developer-only primitive VFX preview is available for blade slash, impact burst and ground slam.
- Race profile templates are documented for Dwarf, Angel, Snakefolk and Draconic characters.

This is **not yet merged or deployed**. The v6 GLB remains the only loaded game character in this foundation. New race meshes, modular skinned clothing assets, face/eye/mouth variants, wing/tail animation assets and race-specific movement/collision controllers remain future production work. Review the feature branch and its GitHub Actions build before merging.


## Stylised character feature branch

Branch: `feature/stylized-character-foundation` (not yet merged). It preserves the v6 asset and existing movement state machine while introducing a core-rig compatibility report, standard runtime profile, race configuration templates, rigid-equipment sockets and low-cost developer FX previews. Review `STYLIZED-CHARACTER-FOUNDATION.md` and `CHARACTER-ASSET-ACCEPTANCE-CHECKLIST.md`.
## Clothing and face starter systems

The feature branch now includes a shared-skeleton outfit attachment helper with bone-name checks, a Head face socket, and primitive face-expression variants. Garments must be authored/exported against the same core bone names and bind/rest pose. No production clothing models or texture-based facial artwork are bundled yet.
