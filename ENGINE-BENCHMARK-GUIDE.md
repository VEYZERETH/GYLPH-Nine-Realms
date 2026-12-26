# GYLPH — Engine Benchmark Guide

**Purpose:** Compare PlayCanvas Engine and Babylon.js using the same approved character asset, on the same phone, before we commit to a runtime.

**This is a benchmark only.** It is not the start of gameplay implementation, and it does not approve either engine.

## Files in this pack

Upload these four files to the repository root without renaming them:

- `ENGINE-BENCHMARK-PLAYCANVAS.html`
- `ENGINE-BENCHMARK-BABYLON.html`
- `ENGINE-BENCHMARK-GUIDE.md`
- `ENGINE-BENCHMARK-REPORT-TEMPLATE.md`

The report template is optional to use during testing, but keeping it in the repository gives us a permanent comparison record. The GLB already in the root must stay named `GYLPH_Master_Character_v6.glb`. Both test pages load it from the same folder.

## Step 1 — Upload

1. Open `https://github.com/VEYZERETH/GYLPH-Nine-Realms`.
2. Use **Add file → Upload files**.
3. Upload the three benchmark files into the repository root, beside the GLB.
4. Commit them to `main`. Do not replace or delete the existing files.

## Step 2 — Publish the pages

If GitHub Pages is not already enabled:

1. Open `https://github.com/VEYZERETH/GYLPH-Nine-Realms/settings/pages`.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose branch `main` and folder `/(root)`, then save.
4. Wait for GitHub Pages to show the published website URL. This is a GitHub deployment step; do not assume the pages are live until GitHub says they are.

The benchmark pages will be at:

- `https://veyzereth.github.io/GYLPH-Nine-Realms/ENGINE-BENCHMARK-PLAYCANVAS.html`
- `https://veyzereth.github.io/GYLPH-Nine-Realms/ENGINE-BENCHMARK-BABYLON.html`

If your GitHub Pages URL differs, use the domain GitHub displays in Settings → Pages and append the filenames.

## Step 3 — Test on the same phone

Use the same phone, browser, screen orientation, network connection and power mode for both tests. Close other heavy apps first. Keep each page in the foreground while testing.

For each engine:

1. Open the page and wait for the full character to appear. The first load downloads the 16.2 MB model and engine libraries, so do not compare one cached run with one first-time run. Ideally run each page once to warm the cache, then run the 60-second test.
2. Rotate the character by dragging on the 3D view. Try the on-screen zoom control as well.
3. Select at least five different animation clips, including some combat/sword movements. Observe the hands, joints and any jitter. Try the speed control.
4. Choose a rig joint from the joint list and press **Attach test marker**. Change clips and verify whether the marker follows that joint. This checks basic skeletal node access and attachment feasibility; it is not yet the final Jetpack/sword placement system.
5. Tick each manual-check box only when that item actually works.
6. Press **Start 60-second test**. Keep the page visible and do not switch apps until it completes.
7. Press **Copy report**. If clipboard access is blocked, tap the report text area, select all and copy it manually.
8. Keep a note of any visual faults, freezes, long pauses or error messages.

Repeat the same steps with the other engine.

## Fair-test notes

- Both pages use a pinned engine version and a WebGL 2 baseline, so we compare the same rendering API rather than letting one page use WebGPU and the other use WebGL.
- Both pages request the exact same GLB from the same repository.
- Engine/CDN files are downloaded from the public internet. A weak or interrupted connection can affect loading results.
- The load-time result includes the page's JavaScript initialization and model import after the page begins executing; it is not a full cold-start network benchmark of the browser.
- FPS varies with temperature, battery saver, browser backgrounding, screen refresh rate and other apps. Compare repeated runs, not one number in isolation.
- The 60-second test reports average FPS and the 95th-percentile frame time. It does not prove multiplayer performance or large-world performance.

## What we will decide after the test

We will compare:

1. Reliable GLB loading and visual quality.
2. Animation count, playback, blending and stability.
3. Joint discovery and attachment marker behaviour.
4. Touch camera handling.
5. Load time and 60-second performance.
6. Browser compatibility and errors.
7. Practical long-term development workflow and mobile performance potential.

No engine is selected until we review both reports and your observations. If both perform well, we can run a second, more targeted test for real sword/Jetpack attachment and representative combat animation sequences before making the final decision.

## Safety rule for the project

Do not create gameplay systems, map content or a permanent application architecture inside either benchmark page. Keep these files isolated and disposable. They exist only to help us choose the technical foundation.
