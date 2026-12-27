# GYLPH — Stage 0 Decision Addendum

**Date:** 27 December 2026  
**Applies to:** `PROJECT_DECISION_REGISTER.md` and `MASTER_BUILD_ROADMAP.md`

This addendum records newer decisions and supersedes conflicting provisional entries in earlier foundation documents.

## Approved decisions

| Topic | Decision |
|---|---|
| Runtime engine | PlayCanvas Engine 2.25.0 is selected. The owner tested the approved v6 GLB on Android and confirmed the model and selected animations loaded and played. |
| Application language | TypeScript. |
| Build tool | Vite 8.4.6. |
| Initial graphics backend | WebGL 2-first. WebGPU is not a dependency for the first stable mobile build and may be benchmarked separately later. |
| Application architecture | Standalone PlayCanvas Engine application. Register only the component systems and resource handlers required by each stage where practical. |
| Preview/deployment | GitHub Actions build and GitHub Pages preview. The first deployed build still needs to pass its acceptance check. |
| Production sequence | `BUILD_SEQUENCE.md` is the current canonical execution order. It supersedes the original execution ordering in Sections 8–9 of `MASTER_BUILD_ROADMAP.md`; the master roadmap remains the detailed design/requirements reference. |
| Character foundation | Continue using `GYLPH_Master_Character_v6.glb`. Do not revert to the old rig. |
| Equipment production | Do not create isolated final Jetpack or weapon models during the initial character foundation. First define the approved equipment catalogue, then create/source models in the dedicated equipment stage, then integrate them into character attachment points and animations in the following stage. |

## Open decisions — not silently approved

- Final mobile performance target and minimum supported device remain to be decided after controlled testing.
- WebGPU adoption remains optional until tested on the supported device range.
- Backend, database and multiplayer infrastructure remain deferred until their requirements are ready; server authority remains a required architectural principle for future multiplayer.
- Model sourcing/creation tools and exact asset licences will be reviewed during the equipment-production stage.

## Performance note

The earlier PlayCanvas benchmark displayed approximately 4.9 average FPS on the owner's current Android phone. The owner reported that the animation looked reasonably smooth, with playback feeling only slightly slow. Treat this as a performance warning from a single device and benchmark page, not as an approved performance target or proof of final engine performance.
