# GYLPH — Canonical Project Decision Register

**Purpose:** Keep approved requirements, provisional details, unresolved conflicts and assistant recommendations separate. This register is subordinate to the source-of-truth order in `MASTER_BUILD_ROADMAP.md`.

## Status meanings

- **Approved:** Direct user decision or current authoritative project requirement.
- **Provisional:** Present in the design material, but not final enough to hard-code.
- **Needs decision:** Sources conflict or a user choice is still required.
- **Not started:** Planned, but no implementation exists in this repository.
- **Recommendation:** An assistant proposal only. It is not an agreed feature.

## Project-wide rules

| Topic | Status | Current rule |
|---|---|---|
| New repository | Approved | This repository is the clean development home for GYLPH / The Nine Realms. |
| Old repository | Approved | Leave `GYLPH-Integration-Lab` untouched as backup/reference. Do not delete or rewrite it. |
| Design authority | Approved | Follow the source-of-truth order in the master roadmap. Latest direct user corrections outrank older documents and prototype code. |
| Unplanned features | Approved | Do not add features merely because they are easy or present in an old prototype. Present new ideas separately for approval. |
| Build order | Approved | Follow the master roadmap in order and pass each stage's acceptance checks before dependent work begins. |
| Delivery | Approved | Provide complete replacement files at exact paths, a clear upload guide and honest test results. Do not require the user to use a terminal or local Git. |

## Game identity and world

| Topic | Status | Current rule |
|---|---|---|
| Game direction | Approved | A large open-world fantasy action RPG evolving toward the documented persistent multiplayer vision; not a survival-wave arena as the normal game loop. |
| Realm I macro geography | Approved | Enormous islands and regions around a central Tower, separated by dangerous seas and containing ruins, corrupted waters and Dead Zones. |
| First playable region | Approved | Human Kingdom is the first substantial vertical slice. It must fit the larger Tower-centred world and must not be treated as the whole world. |
| Human Kingdom detail | Approved at high level | A major royal capital/castle with surrounding districts, walls/gates, streets, services, soldiers and guards. Exact layout remains a map-design task. |
| Other Realm I locations | Needs decision | Reconcile the classifications and relationships of Crimson Dominion, Skylands, Marine Kingdom/Marine Territory, Origin, The Badlands, The Living Wake, Upper Skylands and Forgefall Expanse. |
| Exact world-map positions | Needs decision | The located design documents establish identities and some local relationships, but not a final coordinate-locked placement for every location. Do not invent one. |
| Race-specific starting locations | Provisional | The World Bible describes races starting near their homelands. The first development slice is Human Kingdom. Final launch onboarding/spawn rules remain to be resolved. |

## Character, equipment and combat

| Topic | Status | Current rule |
|---|---|---|
| Base character asset | Approved | Use `GYLPH_Master_Character_v6.glb`. Do not revert to the older rig. |
| Back equipment | Approved | Jetpack and greatsword must have separate back attachment points and coexist without clipping. |
| Greatsword mount | Approved | Raise it so the hilt sits above the shoulder line and the blade angles down across the back. |
| Draw/sheath | Approved | Switching to melee must visibly draw the sword from the back; switching away must return it through a sheath/put-away motion. |
| Veyzereth and Fang | Approved | Veyzereth is exclusive. Veyzereth's Fang is bound to him and cannot be used, owned, traded, sold or removed by another player. Enforce server-side when multiplayer exists. |
| Combat pillars | Approved | Glyph users, martial artists and weapon users have distinct attack identities. Do not apply one generic stance/M1 to every build. |
| First three fully specified martial arts | Approved | Tiger Fist, Deadly Steps and Iron Body. Do not invent additional complete styles without approval. |
| Glyph roster | Approved at roster level | Fire, Water, Wind, Lightning, Earth, Gravity, Shadow, Magma, Light and Dark. Missing or provisional kits must remain unfinished design tasks rather than invented abilities. |
| Resources | Approved | Keep Health, Physical Energy/Stamina, Aura, Instinct, Jetpack fuel and Glyph energy distinct where the approved design requires them. |
| Flight | Approved at behaviour level | Jetpack, Aura and each Glyph's own flight identity remain distinct. Tap-to-hover is the desired basic flight interaction; detailed controls are implemented in the relevant stage. |

## Decisions that must remain configurable or open

| Decision | Status | Safe rule until settled |
|---|---|---|
| Glyph users versus Aura | Needs decision | Keep combat paths separate. Do not grant Aura to Glyph users through an ambiguous older note. Keep any infusion interaction configurable. |
| Aura colour mechanics | Needs decision | Do not assign permanent stat bonuses to colour until the conflict between mechanical and prestige/visual interpretations is resolved. |
| Instinct charge cap | Needs decision | Do not hard-code the conflicting high/low caps. |
| Glyph unlock level | Provisional | Level 5 appears in the World Bible, but other progression notes conflict. Do not hard-code it as final. |
| Realm I level scale | Needs decision | Reconcile early 1–50 phases with the separate Realm I cap reference before progression implementation. |
| Guard-break exceptions | Needs decision | Five qualifying blocked hits is the normal corrected baseline; special exceptions remain configurable until approved. |
| Weapon loadout slots | Needs decision | Resolve the exact melee/ranged slot rule before permanent loadout implementation. |
| Prestige / profession mastery / infamy | Provisional | Keep these as separate concepts; do not introduce a separate Honor score unless the user reinstates it. |
| Lightning ultimate name | Needs decision | Leave the name and final move pending approval. |
| Incomplete Glyph details | Provisional | Build only fully specified and approved behaviour. |

## Technical and production decisions

| Topic | Status | Current rule |
|---|---|---|
| Runtime engine | Needs decision | Benchmark the leading candidate against the actual GLB and target mobile device before locking it. |
| Multiplayer authority | Approved principle; architecture not started | Gameplay-critical validation, damage, ownership and persistence must be server-authoritative in a multiplayer release. |
| Backend/database | Needs decision | Select only after the runtime and persistence requirements are documented. |
| Mobile performance target | Needs decision | Establish a measurable target on the actual supported device/browser before world-scale work. |
| Save format and migrations | Not started | Define versioned schemas and rollback before persistent player progression is added. |
| Test workflow | In progress | Follow `docs/engineering/BUILD_AND_TEST_WORKFLOW.md`. |

## Change control

When the user makes a new explicit decision, update this register with the date/context and adjust the roadmap or dependent design record. Never silently turn an assistant recommendation into an approved requirement.
