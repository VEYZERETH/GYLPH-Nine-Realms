# GYLPH stylised character foundation

**Target style:** compact, low-poly / block-stylised original characters. This is a GYLPH art direction and technical contract; it does not use Roblox meshes or assets.

## Compatibility contract

The approved v6 GLB remains preserved. New stylised biped characters should retain these 22 core bone names so the locomotion and animation tracks can be reused or retargeted by name:

`Hips, Spine, Chest, UpperChest, Neck, Head, LeftShoulder, LeftUpperArm, LeftLowerArm, LeftHand, RightShoulder, RightUpperArm, RightLowerArm, RightHand, LeftUpperLeg, LeftLowerLeg, LeftFoot, LeftToes, RightUpperLeg, RightLowerLeg, RightFoot, RightToes`.

A neutral `Root` control above `Hips` is allowed for whole-character positioning. It is a control bone, not a replacement for the core rig. Keep the skeleton rest pose, local axes and proportions documented. Do not change the core names casually: the current player controller searches reference clips by names such as Idle, Walk, Sprint, Jump/Takeoff, Fall and Landing; clip bone bindings also depend on the hierarchy.

The supplied visual skeleton reference has fewer visible labels than the 22-bone runtime contract. Multiple compatibility bones can sit along a shared torso or limb segment and need not create extra visible geometry.

## Standard body and runtime profiles

- Standard: 2.15 m visual height; collision radius 0.36 m; collision height 1.95 m; camera target 1.20 m; initial camera distance 4.6 m. These retain the current Stage 2 test values.
- Dwarf: starting design target 1.38 m, broader torso/limbs and its own collision/camera tune. Make a new short/broad mesh; do not squash the standard model.
- Angel: standard core plus left/right wing root, mid and tip extension bones.
- Snakefolk: humanoid upper core plus a tail root and eight tail segments. This needs a segmented-tail collision and movement controller before gameplay.
- Draconic: humanoid core plus wings and a shorter tail chain.

The profile registry is configuration scaffolding. The current game loader still loads the approved v6 GLB as the standard character; the other race profiles are not playable assets yet.

## Modular equipment and clothing

- Rigid equipment (backpack, sword, helmet, hand props) attaches to named sockets created on Head, UpperChest, Chest, Hips, hands and feet.
- Flexible clothing/armour should be authored as separate skinned meshes using the same core bone names, compatible rest pose, bind space, scale and UV/material conventions. It must be tested in movement and combat poses for clipping.
- Do not attach a loose clothing mesh as a rigid object if it must bend at elbows, knees or torso.
- Clothing models and face textures are art assets still to be created. The socket module is the initial attachment foundation, not a complete wardrobe system.

## Faces

The first face pass should use interchangeable eye/mouth meshes or texture/material variants (neutral, determined, hurt, surprised). Later facial animation can use morph targets or a separate facial rig. No face asset library is included in this foundation update.

## Simple animation and effects direction

The game should begin with short readable clips: Idle, Walk, Jump, Fall, Land, Slash, Dash, Hit and Cast. The Model Maker GYLPH Block rig preset uses the canonical bone names and provides lightweight previews for these clip types. Export the character as GLB to retain skeleton and clips.

The game foundation includes a developer-only procedural VFX preview for blade slash, impact burst and ground slam. These are low-poly primitive demonstrations, not final combat abilities, networking, particles, audio or hit detection.

## Collision and camera

The runtime dimensions are profile-driven. Standard values remain unchanged. New profile values are starting estimates and must be tested against the actual race mesh. Snakefolk requires custom swept/segmented collision; the current capsule-style controller is not sufficient for its lower body.

## Asset pipeline / quality gates

1. Model the block-stylised body in Model Maker or another DCC; keep scale in metres and face +Z.
2. Create the GYLPH Block rig with the 22 required bone names plus optional Root control.
3. Bind and test Idle/Walk/Jump/Fall/Land/Slash before adding detailed clothing.
4. Export GLB, inspect the hierarchy/animation tracks, and keep a source project backup.
5. Add modular skinned clothing and rigid socket attachments.
6. Add race extension chains and race-specific controller/camera/collision only as needed.
7. Accept the asset only after front/side/three-quarter checks, floor contact, collision, camera framing and mobile FPS/memory tests pass.

## Not included / not claimed complete

No Dwarf, Angel, Snakefolk or Draconic finished mesh; no final clothing models; no face/eye/mouth asset pack; no full facial animation; no final combat animation library; no multiplayer VFX authority. Those require separate art and gameplay stages.

## Shared-skeleton clothing and face variants

Flexible clothing can be exported as separate skinned GLB meshes using the same GYLPH core bone names, scale and bind/rest pose. The runtime helper attachSkinnedOutfitToCharacter validates that the outfit's skinned mesh instances reference bone names present in the character, then points each outfit RenderComponent rootBone at the character's Hips entity so the garment shares the existing skeleton rather than duplicating it. The API reports missing bones and refuses incompatible assets. It cannot prove that an artist used the same inverse bind matrices/rest pose; validate the outfit against Idle, Walk, Jump, Fall, Landing and combat poses before accepting it.

Rigid equipment such as swords, helmets and backpacks uses named sockets. Flexible garments use the shared-skeleton outfit path instead; do not parent a skinned jacket to a hand/back socket.

A face socket is provided on Head. The initial face expression helper creates original low-poly neutral, determined, hurt and surprised eye/mouth variants from primitive geometry. These are starter expressions for block characters; texture atlases, blink timing, lip sync and morph-target facial animation remain later work.
