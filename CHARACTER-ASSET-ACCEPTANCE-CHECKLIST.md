# GYLPH character asset acceptance checklist

Use this before accepting a new stylised race model into the game.

## Mesh and scale
- [ ] Original project/source mesh is retained.
- [ ] Character is intentionally block-stylised and uses original GYLPH art, not ripped Roblox assets.
- [ ] Model faces +Z, uses +Y up, and is authored in metres.
- [ ] Actual final bounds, feet position, shoulder width and head size have been recorded.
- [ ] Standard biped target height is 2.15 m unless its approved race profile says otherwise.
- [ ] No hidden or detached mesh changes the collision bounds unexpectedly.

## Skeleton / animation compatibility
- [ ] All 22 `GYLPH-HUMANOID-22` bone names exist for a standard biped.
- [ ] A neutral Root control may parent Hips, but the canonical names remain unchanged.
- [ ] Rest pose and local axes are recorded.
- [ ] Idle, Walk and Sprint are checked.
- [ ] Jump take-off, Fall and Landing are checked.
- [ ] Slash / Dash / Hit / Cast are checked where the race uses them.
- [ ] No animation depends on a deleted or renamed core bone.
- [ ] Wings/tail are extension bones, not replacements for the core humanoid chain unless the profile explicitly defines a different locomotion controller.

## Skinning and clothing
- [ ] Skin weights are normalized and inspected at shoulders, elbows, hips and knees.
- [ ] Clothing that bends is a skinned mesh using the same core rig and bind/rest pose.
- [ ] Rigid equipment uses the named character sockets.
- [ ] Backpack, sword, helmet and hand props are checked from front, back and side views.
- [ ] Clothing does not clip or detach during locomotion and attack previews.

## Collision and camera
- [ ] Character height, collision height and radius are measured against the actual runtime mesh.
- [ ] Feet contact the floor in idle, walk and landing.
- [ ] Head and body collision do not clip through low obstacles.
- [ ] Camera target and distance frame the full model at near/far distances.
- [ ] Jump, fall and landing remain correctly grounded.
- [ ] Camera collision remains clear around walls and props.

## Race-specific checks
- **Dwarf:** short, broad body proportions; re-test camera and capsule fit.
- **Angel:** wing root/mid/tip deformation and folded/spread silhouette.
- **Snakefolk:** tail articulation and custom segmented collision; do not ship with the biped capsule alone.
- **Draconic:** wing and tail chains, tail clearance, large silhouette camera framing.

## Mobile performance
- [ ] Mesh density and materials are appropriate for Android.
- [ ] VFX use capped lightweight meshes/particles.
- [ ] Character and clothing draw calls are measured in the actual device preview.
- [ ] Low-end Android frame rate and memory are checked before acceptance.
