# GYLPH — The Nine Realms

**Foundation version:** 0.1.0  
**Runtime:** PlayCanvas Engine 2.25.0  
**Application:** TypeScript + Vite  
**Initial graphics baseline:** WebGL 2

This is the first runnable application foundation for the clean GYLPH repository. The current scene is a deliberately small diagnostic scene. It is not the Human Kingdom map, a character controller, or a playable game level.

## What this foundation includes

- A standalone PlayCanvas Engine application using the approved 2.25.0 version.
- A WebGL 2-first graphics-device setup.
- A minimal scene with a camera, directional light, ground and rotating diagnostic marker.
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

## Stage 0 verification still required

A successful GitHub Actions build is the first automated gate. The owner must then open the published URL on the target Android phone and confirm that the diagnostic scene appears, the status reads `Running`, and the renderer reports `WEBGL2`. The FPS readout is diagnostic only; the final mobile performance target has not yet been approved.

## Rollback

GitHub commits are the rollback points. To restore a known working version, use the repository's commit history and revert the foundation commit through GitHub. Do not delete the old `GYLPH-Integration-Lab` repository; it remains a separate backup/reference project.
