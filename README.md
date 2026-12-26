# GYLPH — The Nine Realms

**A clean restart of the GYLPH game project.**

This repository is the new development home for GYLPH. It is not a continuation of the old Tabletop Troopers integration prototype. We are rebuilding the game foundation in deliberate stages while preserving approved design decisions and the existing character asset.

## What is carried forward

- `GYLPH_Master_Character_v6.glb` — the approved character model and its embedded animation clips.
- `GYLPH-Character-Animation-Preview.html` — a standalone browser preview for inspecting the GLB and its animations.
- `MASTER_BUILD_ROADMAP.md` — the ordered development plan from project reset through release.
- `PROJECT_VISION.md` — the current high-level game vision and approved design rules.
- `REPOSITORY_MIGRATION.md` — what was retained, what was deliberately not migrated, and the safe old-repository retirement sequence.

## What is deliberately not carried forward

The old prototype's `game.js`, custom WebGL renderer, `logic.js`, `inventory.js`, `input.js`, `combat.js`, `world.js`, `martial.js`, `aura.js`, `vehicles.js`, and related runtime scripts are **not** the new project's foundation. They are retained only in the old repository/recovery archive for reference. They contain intertwined prototype logic and incomplete systems that should not be mistaken for finished GYLPH features.

## Current project status

- Project repository: clean restart scaffold.
- Character asset: retained; inspect it using the preview page.
- Runtime/gameplay code: not yet rebuilt in this repository.
- Current active stage: Stage 0 — project reset, requirements lock, technical foundation and test workflow.
- First playable development milestone after Stage 0: Stage 1 — character rig, Jetpack/sword attachments, draw/sheath and locomotion.

## Preview the character

Open `GYLPH-Character-Animation-Preview.html` from the deployed repository. The preview loads `./GYLPH_Master_Character_v6.glb` from the same repository root. It requires an internet connection because the preview imports Three.js from a CDN.

## Development discipline

1. Follow the roadmap in order. Do not mix unrelated stages.
2. Preserve user-approved decisions. Label new suggestions as suggestions until approved.
3. Inspect the current complete source before modifying a subsystem.
4. Deliver complete replacement files with exact repository paths. No fragile patch installers.
5. Run syntax, unit, asset and integration checks before packaging.
6. Distinguish automated checks from real in-game/mobile visual verification.
7. Do not mark a feature complete until its acceptance checks pass.

The first build is a vertical slice, not the whole MMO. It should establish a reliable character, camera, input, animation, world-rendering and save foundation before content volume expands.
