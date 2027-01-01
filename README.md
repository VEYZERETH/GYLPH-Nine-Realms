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
- The approved GYLPH v6 GLB loader, skeleton inspection and embedded reference animation diagnostics.
- A touch/keyboard player controller with Idle, Walk, Sprint, Jump, Fall and Landing state transitions.
- A kinematic capsule-style collision test and third-person camera controls.
- A profile-driven runtime dimensions interface that keeps standard v6 height, collider and camera values unchanged.
- Named equipment sockets and a capped low-poly combat FX preview for slash, impact burst and ground slam.
- Runtime diagnostics for renderer, frame rate, canvas dimensions and device pixel ratio.
- TypeScript checks and a Vite production build.
- GitHub Actions build and GitHub Pages deployment workflow.
- Relative asset paths so the app can run under the repository's GitHub Pages URL.

## What it deliberately does not include

- No copied prototype gameplay scripts.
- No temporary replacement character or rig.
- No weapon or Jetpack models.
- No movement, combat, inventory, flight, map or multiplayer systems.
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

The proposed `feature/stylized-character-foundation` branch adds a reusable character contract while preserving the approved v6 GLB:

- A 22-bone canonical animation-name list and a compatibility inspection report.
- Standard, Dwarf, Angel, Snakefolk and Draconic profile templates with race-specific height, collision and camera starting values.
- Named equipment sockets on the head, chest, back, hips, hands and feet for rigid gear; flexible clothing is expected to be skinned to the same core rig.
- Profile-driven player collision dimensions and camera framing. The Standard profile exactly retains the existing 2.15 m height, 0.36 m radius, 1.95 m collision height, 1.20 m camera target and current camera distance limits.
- A small developer-only procedural FX preview (blade slash, impact burst and ground slam).

The branch does not replace the original v6 asset or change the movement state machine. The other race profiles are technical templates only; their actual meshes, wing/tail assets, face designs and special movement/collision still need to be authored and tested. See [STYLIZED-CHARACTER-FOUNDATION.md](STYLIZED-CHARACTER-FOUNDATION.md).

## Stylised character and asset pipeline

The proposed feature branch adds the 22-bone GYLPH core contract, race profile templates, modular rigid-equipment sockets and a developer FX preview. See STYLIZED-CHARACTER-FOUNDATION.md and CHARACTER-ASSET-ACCEPTANCE-CHECKLIST.md. The standard profile is wired to the current player controller; non-standard race profiles are configuration templates until their actual meshes and special controllers are authored.

## Modular clothing and simple face foundation

- Rigid accessories use named sockets (head, face, back, chest, hips, hands and feet).
- Flexible clothing can be exported as skinned GLB parts using the same GYLPH core bones, scale and rest/bind pose. The runtime shared-skeleton outfit helper validates bone-name availability and rebinds each garment RenderComponent to the character's Hips root so it can share one skeleton instead of carrying a duplicate rig. A matching name list alone does not guarantee matching rest pose; test the outfit deformation before use.
- Original block-character face variants are available in code: neutral, determined, hurt and surprised. They use simple eye, brow and mouth geometry attached to the Head face socket. Texture expressions and detailed facial animation remain future improvements.
