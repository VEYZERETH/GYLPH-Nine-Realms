
# GYLPH — Master Character v6 Skeleton Map

**Asset:** GYLPH_Master_Character_v6.glb
**Asset version:** glTF 2.0
**Status:** Stage 1 — Character and Animation Foundation

## 1. Asset structure

- GLB file size: 16,202,476 bytes.
- Scene count: 1.
- Scene name: AuxScene.
- Total glTF nodes: 27.
- Skin count: 1.
- Skin joints: 22.
- Mesh definitions: 1.
- Skinned mesh primitives: 1.
- Vertex records: 30,053.
- Index records: 149,898.
- Embedded animation references: 78.
- Asset generator: Marrow by bxzex.

## 2. Coordinate system

The asset uses the glTF 2.0 coordinate convention:

- Right-handed coordinate system.
- +Y: Up.
- +Z: Forward.
- -X: Right.
- Linear units: metres.
- Angles: radians.

No additional rotation, translation or scaling is present
on the outer container hierarchy nodes.

The character's visual facing direction must also be
confirmed in the PlayCanvas inspection scene.

## 3. Original mesh dimensions

Raw POSITION accessor bounds:

- X minimum: -0.509458 m.
- X maximum: 0.509458 m.
- Y minimum: 0.000000 m.
- Y maximum: 1.800000 m.
- Z minimum: -0.314668 m.
- Z maximum: 0.314668 m.

Approximate dimensions:

- Width: 1.018916 m.
- Height: 1.800000 m.
- Depth: 0.629335 m.

These are source geometry bounds, not a substitute
for the final runtime skinned bounds.

The current inspection loader normalizes the character
using its measured runtime height.

## 4. Skeleton hierarchy

Armature
└── Hips
    ├── Spine
    │   └── Chest
    │       └── UpperChest
    │           ├── Neck
    │           │   └── Head
    │           ├── LeftShoulder
    │           │   └── LeftUpperArm
    │           │       └── LeftLowerArm
    │           │           └── LeftHand
    │           └── RightShoulder
    │               └── RightUpperArm
    │                   └── RightLowerArm
    │                       └── RightHand
    ├── LeftUpperLeg
    │   └── LeftLowerLeg
    │       └── LeftFoot
    │           └── LeftToes
    └── RightUpperLeg
        └── RightLowerLeg
            └── RightFoot
                └── RightToes

## 5. Complete skin joint list

1. Hips
2. Spine
3. Chest
4. UpperChest
5. Neck
6. Head
7. LeftShoulder
8. LeftUpperArm
9. LeftLowerArm
10. LeftHand
11. RightShoulder
12. RightUpperArm
13. RightLowerArm
14. RightHand
15. LeftUpperLeg
16. LeftLowerLeg
17. LeftFoot
18. LeftToes
19. RightUpperLeg
20. RightLowerLeg
21. RightFoot
22. RightToes

## 6. Rig observations

- Hips is the root joint of the skin.
- There is no separate Root joint above Hips.
- The rig contains no individually named finger joints.
- The rig contains no individually named twist joints.
- The head, spine, arms, hands, legs and feet have separate joints.
- The mesh is bound to the 22-joint skin.
- The mesh node and Armature are separate children
  of the character model container.

These are structural observations, not instructions
to modify or replace the approved rig.

## 7. Embedded animation policy

The GLB contains 78 embedded animation clips.

They are retained as reference material only.

They are not the final GYLPH animation library.

Do not automatically assign, play, adopt or integrate
these clips into the final gameplay animation system.

Final GYLPH movements, poses, transitions and combat
animations will follow the approved game design.

The existing skeleton is the foundation for that work.
The embedded clips may be consulted as optional
visual references when useful.

## 8. Stage 1 remaining inspections

- [ ] Verify the character's visual forward direction.
- [ ] Inspect the 22 bone positions and local orientations.
- [ ] Inspect arm, wrist, hip, knee and ankle joint alignment.
- [ ] Verify the runtime character dimensions.
- [ ] Verify mesh deformation suitability.
- [ ] Establish reusable character and skeleton interfaces.
- [ ] Record the approved skeleton mapping for future animation work.

## 9. Implementation boundaries

Do not introduce:

- Final weapon models.
- Jetpack or armour attachments.
- Weapon grips and draw/sheath systems.
- Player locomotion controllers.
- Combat systems.
- Final gameplay animations.

Those belong to their later approved production stages.

The original v6 GLB must remain preserved.
