# GYLPH — Revised Production Sequence

**Revision:** 1.0  
**Date:** 27 December 2026  
**Status:** Approved execution order

This sequence replaces the earlier stage numbering/order in Sections 8–9 of `MASTER_BUILD_ROADMAP.md`. The older roadmap remains the detailed design and requirements reference. Its feature descriptions are not discarded; dependent work is simply moved into a more suitable production order.

## Governing production rules

1. Complete one stage's design discussion before implementation.
2. Keep confirmed requirements separate from assistant recommendations.
3. Build only what the current stage needs; use temporary test objects rather than prematurely creating final assets.
4. Test the stage, fix failures and obtain the owner's acceptance before starting its dependent stage.
5. Preserve the approved v6 character asset and the old repository. Do not migrate old prototype runtime code as the new foundation.
6. Do not create final equipment models or detailed map assets before their catalogue/design requirements are agreed.

## New execution order

### Stage 0 — Technical foundation and production workflow
PlayCanvas Engine 2.25.0, TypeScript, Vite, project structure, asset pipeline rules, automated build checks, GitHub Pages preview, versioning and rollback. Establish the server-authority boundary as an architectural principle without creating a backend prematurely.

### Stage 1 — Character and animation foundation
Inspect `GYLPH_Master_Character_v6.glb`; map its skeleton, bones, coordinate axes, scale, embedded clips and naming; establish reusable character/animation interfaces; verify clip playback and blending in PlayCanvas. Do not create final weapons, Jetpack or back-equipment placements in this stage.

### Stage 2 — Core player movement and camera
Build the player root/controller, grounded movement, acceleration, turning, stopping, jump, fall, landing, camera follow/orbit/zoom and collision foundations in a simple test environment. Use temporary primitives only where needed.

### Stage 3 — World design and macro-geography
Reconcile the source documents into a canonical Realm I geography; resolve location categories and regional relationships; establish scale, navigation logic and the Human Kingdom's place in the wider Tower-centred world. This is a design/planning stage before final map construction.

### Stage 4 — Input, interaction and contextual HUD foundation
Define action contexts, touch/keyboard input abstractions, interaction handling, responsive portrait/landscape layout and contextual HUD rules. Do not display controls for systems that do not yet exist.

### Stage 5 — Core combat architecture
Implement data-driven combat states, attack timing, hit validation, interruption/recovery, damage interfaces, defence, guard, perfect block and parry. Keep the three combat identities separate and design gameplay-critical validation for future server authority.

### Stage 6 — Equipment and weapon catalogue/design
Reconcile the full approved equipment and weapon categories; define each item's gameplay role, dimensions, style, materials, attachment needs and model specifications. Design and produce/source the agreed models in deliberate batches. Verify model licences and technical quality before use. This includes the Jetpack and all approved weapon families, not just one greatsword.

### Stage 7 — Character-equipment integration and animation
Create standard attachment sockets and per-item offsets; integrate the approved models; establish grip poses, back/hand/holster placement, draw/sheath/put-away, holding poses, weapon-specific stances and equipment locomotion. Test combinations for clipping and duplication. Veyzereth's Fang remains exclusive to Veyzereth.

### Stage 8 — Inventory, ownership and loadouts
Implement item definitions, acquisition, ownership, equipment slots, loadouts, ammunition, consumables, materials and item persistence using the approved catalogue and resolved slot rules. Crafting/trading/economy can expand in their later stages.

### Stage 9 — Aura and Instinct
Implement their separate states, resources, counters and visual/behaviour foundations after their unresolved colour and charge-cap rules are settled.

### Stage 10 — Martial arts framework and approved styles
Build the data-driven martial framework and implement Tiger Fist, Deadly Steps and Iron Body from their authoritative designs. Do not invent additional complete styles.

### Stage 11 — Glyph framework and individual Glyphs
Build the Glyph architecture and implement the ten approved Glyph identities one at a time, resolving incomplete kits before hard-coding them.

### Stage 12 — Player progression and unlocks
Define and implement levels, attributes, mastery, unlocks, quests and save-schema migrations after the dependent combat and power systems are stable.

### Stage 13 — Human Kingdom vertical slice and world technology
Build the first substantial playable region according to the approved macro-geography, including terrain, landforms, settlement layout, major routes, capital/castle, districts, walls, gates, streets and points of interest. Establish chunking/streaming and performance constraints.

### Stage 14 — Interiors and everyday interactions
Create building interiors, furniture, shops, doors, resting, crafting spaces and other approved environmental interactions.

### Stage 15 — Living NPCs, enemies and quest loop
Build NPC roles, behaviour, encounters, schedules, dialogue, quest progression and the first complete gameplay loop.

### Stage 16 — Realm I expansion
Expand the other approved Realm I territories and islands in dependency order, using the canonical geography and tested world-streaming approach.

### Stage 17 — Transportation and travel systems
Implement ground, sea and air transport, route hazards, cargo, mounts, travel services and progression-gated fast travel according to the design documents.

### Stage 18 — Economy, crafting, banking and professions
Implement currency, regional supply/demand, crafting, banks, trade, housing/storage rules and the approved life professions. Resolve transaction and ownership security before player-to-player exchange.

### Stage 19 — Factions, crime, infamy, law and world consequences
Implement faction roles, Prestige, Profession Mastery, Infamy, guard escalation, bounties, imprisonment and related living-world responses.

### Stage 20 — Tower story and Nine Realms expansion
Build the Tower's trials and story, Realm I completion and later Realm progression after the first world and gameplay loops are stable.

### Stage 21 — Multiplayer and authoritative online systems
Introduce networking, server-authoritative movement/combat/ownership/progression, persistence, social systems, security and scaling. Plan interfaces earlier, but do not build expensive online infrastructure before the game rules are stable.

### Stage 22 — Final optimisation, accessibility and release
Profile low-, mid- and high-tier mobile devices; optimise rendering, memory, loading, controls, UI, accessibility, deployment, monitoring, recovery and release readiness.

## Stage 0 completion gate

- [x] New repository established.
- [x] Approved GLB and design references retained.
- [x] PlayCanvas Engine 2.25.0 selected after the user tested the actual character and animation clips.
- [ ] TypeScript/Vite foundation builds successfully in GitHub Actions.
- [ ] GitHub Pages preview deploys successfully.
- [ ] The published diagnostic scene is confirmed on the owner's Android device.
- [ ] Backup/rollback procedure is confirmed.

The approximately 5 FPS result from the earlier diagnostic benchmark remains recorded as a performance concern. It does not set the final device target and must be profiled again in a controlled build on more than one device where possible.
