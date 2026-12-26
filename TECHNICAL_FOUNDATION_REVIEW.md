# GYLPH — Technical Foundation Review

**Status:** Research and benchmark plan. No runtime has been approved or implemented in this repository.

## 1. Requirements the runtime must satisfy

- Browser-first 3D game with Android/mobile support and desktop testing.
- Load the approved `GYLPH_Master_Character_v6.glb` and its embedded animation clips.
- Support rigged/skinned animation, animation blending, attachment transforms, third-person camera, physics/collisions, input contexts and contextual mobile UI.
- Support large environments through a region/chunk/streaming strategy rather than loading the entire world at full detail.
- Keep rendering/presentation separate from gameplay rules and persistent player data.
- Leave a clean path toward server-authoritative multiplayer and automated tests.
- Be practical to build and update through complete files uploaded from the user's phone.

## 2. Candidate runtimes

### Candidate A — PlayCanvas Engine (leading recommendation; not yet approved)

The official PlayCanvas documentation describes an open-source web 3D engine with WebGL 2 and WebGPU rendering, mobile and desktop browser targets, entity/component architecture, animation, physics, UI and optimization documentation. It also documents headless Node.js use for servers, asset tools and tests.

Why it is worth testing first:
- It is a game engine rather than only a rendering library.
- It has built-in systems relevant to the first stages.
- It has a documented WebGL 2 path for broader browser compatibility, with WebGPU available where supported.
- Its headless Node support may help automated tests and future server-side tooling.

Official references:
- https://developer.playcanvas.com/user-manual/engine/
- https://developer.playcanvas.com/user-manual/engine/supported-browsers/
- https://github.com/playcanvas/engine

### Candidate B — Babylon.js

Babylon.js is another full browser 3D engine. Its official documentation says WebGL and WebGPU are maintained side by side, and its specifications list scene, animation, physics/collision and related engine systems.

Why it remains a comparison candidate:
- It offers a broad built-in 3D feature set.
- It supports both WebGL and WebGPU.
- It may be a better fit if the asset/animation or workflow benchmark favours it.

Official references:
- https://doc.babylonjs.com/setup/support/webGPU/
- https://www.babylonjs.com/specifications/

### Candidate C — Three.js

Three.js is a strong rendering library and remains useful for previews, tools and custom rendering. Its documented WebGLRenderer uses WebGL 2; its newer WebGPURenderer can fall back to a WebGL 2 backend.

It is not the leading recommendation for this project's first runtime because more game-level systems—such as entity/component structure, gameplay physics, input contexts and higher-level editor workflows—would need to be selected and integrated separately.

Official references:
- https://threejs.org/docs/pages/WebGLRenderer
- https://threejs.org/manual/pages/webgpurenderer

## 3. Proposed benchmark — before engine approval

Use the same GLB and the same small test scene in each candidate:
1. Load the model without losing its skin or animation data.
2. Enumerate all embedded animation clips and verify they can be selected.
3. Test idle, walk/run, turn, jump/fall/land and several combat clips.
4. Test animation blending and transitions without visible bone/weapon jitter.
5. Add temporary sword and Jetpack attachment points and inspect transform accuracy.
6. Test camera orbit, collision and touch input.
7. Measure load time, memory use and frame rate on the actual target Android browser and a desktop browser.
8. Record failures and compare the same test conditions.

The existing HTML preview is an asset-inspection tool; it is not proof that a runtime passes this benchmark.

## 4. Provisional architecture direction

**Recommendation only — not approved yet:**
- Browser runtime: benchmark PlayCanvas Engine first.
- Language: TypeScript for new gameplay and systems code.
- Build tooling: Vite or the engine's supported starter workflow.
- Project organisation: modular feature domains, with rendering/input/UI separated from gameplay state and data.
- Tests: automated unit/asset checks plus a browser preview build.
- Multiplayer: keep gameplay-critical rules designed for server authority; do not treat the client as the source of truth for damage, ownership or progression.
- Persistence: choose the database and backend after player data, save requirements and server model are specified.

Do not create a server, database or monetisation subsystem merely to make the scaffold look complete. Add infrastructure when the approved stage requires it.

## 5. Approval gate

The runtime decision can be locked only after:
- the benchmark scene works with the approved GLB;
- animation selection and blending work;
- weapon/back attachment transforms can be inspected;
- the target Android browser can run the test scene at an acceptable measured performance;
- the project owner approves the chosen runtime.

Until then, PlayCanvas is a candidate recommendation, not a permanent project decision.
