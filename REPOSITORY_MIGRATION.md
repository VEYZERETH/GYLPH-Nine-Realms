# Repository Migration Plan

## Existing repository

`VEYZERETH/GYLPH-Integration-Lab`

The repository was inspected on 2026-12-26. The `main` tree includes the 16,202,476-byte `GYLPH_Master_Character_v6.glb` and a set of interdependent prototype scripts, preview pages, icons and deployment files.

## Carry into the clean project

| Item | Decision | Reason |
|---|---|---|
| `GYLPH_Master_Character_v6.glb` | KEEP | Approved character asset with its embedded animation clips. |
| `gylph-glb-character-preview.html` | KEEP, renamed | Useful isolated GLB/animation inspection tool; not gameplay code. |
| Current approved design decisions and roadmap | REWRITE/CARRY | Preserve the actual vision but use a single fresh roadmap and requirements ledger. |
| Old app icons | OPTIONAL | They are branded for the old Tabletop Troopers shell; replace when new visual identity is approved. |
| `character.js`, `glb.js` | REFERENCE ONLY | Coupled to the old custom renderer and data structures. Do not drop into the new runtime without an explicit port. |
| `game.js`, `engine.js`, `hero.js`, `logic.js`, `input.js`, `inventory.js`, `combat.js`, `martial.js`, `aura.js`, `vehicles.js`, `world.js`, `map.js`, `ai.js`, `blast.js`, `modes.js`, `settings.js`, `sound.js`, `anim.js`, `guns.js` | DO NOT MIGRATE AS BASE | Intertwined prototype implementation; contains partial/temporary systems and architecture that should not become the new foundation. Keep the entire old repository available as reference until the new build passes its gates. |
| Old `index.html`, `sw.js`, deployment shell | DO NOT MIGRATE AS BASE | Replace with a clean app shell, fresh asset paths and intentional cache/build setup. |
| Old patches/installers | DO NOT MIGRATE | Do not reuse old patch zips or installer scripts as the new project foundation. |

## Safe order for retiring the old repository

1. Create a new repository, recommended name: `GYLPH-Nine-Realms` (alternative: `GYLPH-Game`).
2. Upload this starter bundle. Keep the GLB at the repository root for the included preview page.
3. Confirm the new repository contains the roadmap, vision, migration note, model and preview page.
4. Enable GitHub Pages or the chosen preview deployment and verify the animation preview loads from the new repository.
5. Complete Stage 0 design/technical setup and confirm a recoverable backup exists.
6. Only after the new repository is verified and the old source is no longer needed, decide whether to archive or delete the old repository.

**Recommendation:** archive the old repository instead of deleting it. That keeps its commit history and old prototype available for recovery without letting it remain the active project. If permanent deletion is still the user's choice, do it only after the new repository and an offline backup are verified.

## Important access limitation

The GitHub connection used for this review can inspect the current repository and its files. It does not expose repository-creation or repository-deletion actions. Therefore this bundle is prepared for upload, but the new repository must be created by the owner through GitHub's interface. No repository has been created, archived or deleted by this preparation.
