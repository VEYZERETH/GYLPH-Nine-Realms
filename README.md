# GYLPH — The Nine Realms

**Foundation version:** 0.1.0  
**Runtime:** PlayCanvas Engine 2.25.0  
**Application:** TypeScript + Vite  
**Initial graphics baseline:** WebGL 2

This is the browser-first GYLPH technical foundation and character/movement preview. The current scene is a controlled test environment, not the final Human Kingdom map or a finished playable game level.

## What this foundation includes

- A standalone PlayCanvas Engine application using the approved 2.25.0 version.
- A WebGL 2-first graphics-device setup.
- A test scene with a camera, directional light, ground and collision test props.
- An original GYLPH Human Block Vanguard test character assembled from lightweight PlayCanvas geometry with the canonical 22-bone core hierarchy plus Root. The approved v6 GLB remains preserved in the repository as a backup/reference asset.
- A touch/keyboard player controller with Idle, Walk, Sprint, Jump, Fall, Landing and Collision_Rebound animation states driven by the new character's procedural animation driver.
- A kinematic capsule-style collision test and third-person camera controls.
- A profile-driven runtime dimensions interface that keeps standard v6 height, collider and camera values unchanged.
- Named equipment sockets and a capped low-poly combat FX preview for slash, impact burst and ground slam.
- Runtime diagnostics for renderer, frame rate, canvas dimensions and device pixel ratio.
- TypeScript checks and a Vite production build.
- GitHub Actions build and GitHub Pages deployment workflow.
- Relative asset paths so the app can run under the repository's GitHub Pages URL.

## What it deliberately does not include

- No copied prototype gameplay scripts.
- No finished production race models yet; the current Human Block Vanguard is the first playable-style test character.
- No weapon or Jetpack models.
- No production combat/damage, inventory, flight, final world map or multiplayer systems.
- No server or database. Those are introduced only when the approved architecture requires them.

The approved `GYLPH_Master_Character_v6.glb` and animation preview remain unchanged at the repository root.

## Build environment

- Node.js 22.16.0 (or a compatible Node 22 release at least 22.12.0)
- npm

Commands for a development machine:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

The current architecture decisions and revised stage order are recorded in `STAGE0_DECISIONS_ADDENDUM.md` and `BUILD_SEQUENCE.md`. The owner does not need to run these commands on the phone. GitHub Actions performs the build after the files are committed to `main`.

## GitHub Pages setup

In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source if it is not already selected. The workflow at `.github/workflows/deploy.yml` then builds the project and publishes `dist/` after pushes to `main`.

The published project URL should be:

`https://veyzereth.github.io/GYLPH-Nine-Realms/`

## Current preview verification

A successful GitHub Actions build is the first automated gate. The owner must then open the published URL on the target Android phone and confirm that the diagnostic scene appears, the status reads `Running`, and the renderer reports `WEBGL2`. The FPS readout is diagnostic only; the final mobile performance target has not yet been approved.

## Rollback

GitHub commits are the rollback points. To restore a known working version, use the repository's commit history and revert the foundation commit through GitHub. Do not delete the old `GYLPH-Integration-Lab` repository; it remains a separate backup/reference project.


## Stylised GYLPH character foundation (feature branch)

The `feature/stylized-character-foundation` branch now includes the new runtime-built Human Block Vanguard test character and reusable character contract while preserving the approved v6 GLB as a backup:

- A 22-bone canonical animation-name list and a compatibility inspection report.
- Standard, Dwarf, Angel, Snakefolk and Draconic profile templates with race-specific height, collision and camera starting values.
- Named equipment sockets on the head, chest, back, hips, hands and feet for rigid gear; flexible clothing is expected to be skinned to the same core rig.
- Profile-driven player collision dimensions and camera framing. The Standard profile exactly retains the existing 2.15 m height, 0.36 m radius, 1.95 m collision height, 1.20 m camera target and current camera distance limits.
- A small developer-only procedural FX preview (blade slash, impact burst and ground slam).

The movement/collision state machine and standard runtime dimensions remain compatible. The new Human test model uses the same core 22 bone names and includes procedural Idle, Walk, Sprint, Jump, Fall, Landing and Collision_Rebound animation states. The original v6 GLB has not been deleted. Other race profiles remain technical templates; their actual meshes, wing/tail assets and special movement/collision still need to be authored and tested. See [STYLIZED-CHARACTER-FOUNDATION.md](STYLIZED-CHARACTER-FOUNDATION.md).

## Stylised character and asset pipeline

The proposed feature branch adds the 22-bone GYLPH core contract, race profile templates, modular rigid-equipment sockets and a developer FX preview. See STYLIZED-CHARACTER-FOUNDATION.md and CHARACTER-ASSET-ACCEPTANCE-CHECKLIST.md. The standard profile is wired to the current player controller; non-standard race profiles are configuration templates until their actual meshes and special controllers are authored.

## Modular clothing and simple face foundation

- Rigid accessories use named sockets (head, face, back, chest, hips, hands and feet).
- Flexible clothing can be exported as skinned GLB parts using the same GYLPH core bones, scale and rest/bind pose. The runtime shared-skeleton outfit helper validates bone-name availability and rebinds each garment RenderComponent to the character's Hips root so it can share one skeleton instead of carrying a duplicate rig. A matching name list alone does not guarantee matching rest pose; test the outfit deformation before use.
- Original block-character face variants are available in code: neutral, determined, hurt and surprised. They use simple eye, brow and mouth geometry attached to the Head face socket. Texture expressions and detailed facial animation remain future improvements.

 
## Human Block Vanguard test character

- The current movement test loader creates an original block-stylised Human from low-cost PlayCanvas box parts, parented to a reusable named skeleton. It does not load or overwrite the previous v6 GLB.
- The skeleton exposes Root plus the 22 GYLPH core animation bone names. The starter body uses rigid part-to-bone parenting for mobile-friendly performance; this is a blockout rig, not a final smooth-deformation skinned mesh.
- The built-in procedural animation driver supplies Idle, Walk, Sprint, Jump, Fall, Landing and Collision_Rebound. The player controller plays these according to its existing movement, jump, fall, landing and obstacle-collision states.
- The standard 2.15 m target height, 0.36 m collision radius, 1.95 m collision height and 1.20 m camera target remain the same. The actual character must still be checked on the target Android device for feet contact, camera framing and collision feel.
