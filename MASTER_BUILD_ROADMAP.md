# GYLPH — Master Build Roadmap

**Document version:** 1.0  
**Prepared:** 26 December 2026  
**Project repository inspected:** `VEYZERETH/GYLPH-Integration-Lab`  
**Latest published source snapshot inspected:** `v0.21.1`  
**Purpose:** One ordered, testable plan for completing the GYLPH / The Nine Realms project without mixing unfinished systems or confusing design with implementation.

---

## 1. How this roadmap should be used

This is the master order of work. We follow it from the first stage to the last. A stage is not considered finished because code was written or a ZIP was uploaded. It is finished only when its acceptance checks pass in the deployed game and the result has been reviewed in the actual target environment.

Each small stage should produce:

1. A clearly defined change with no unrelated features bundled into it.
2. The exact replacement files and paths, if code changes are required.
3. Automated or structural checks appropriate to the change.
4. A published-build check.
5. A phone/device visual and gameplay check where the change affects the player experience.
6. A brief record of what passed, what did not, and what remains deferred.

**Do not begin the next dependent stage while a blocking acceptance check from the current stage is failing.** A small, verified step is better than a large package that is only partly working.

### Requirement status labels

- **Working prototype:** The inspected live code contains a working first version. It is not necessarily final quality.
- **Partial prototype:** Some data, UI, visuals or logic exists, but the complete intended behaviour is missing.
- **Designed:** The requirements are present in the project documents/conversations, but the inspected live implementation does not provide the complete feature.
- **Not started:** No meaningful implementation was found in the inspected live source.
- **Needs decision:** The source material conflicts or the user has not made a final choice. Do not hardcode a permanent rule until resolved.
- **Recommendation:** An improvement proposed for approval; it is not automatically an agreed feature.

### Source-of-truth order

When two sources disagree, use this order:

1. The user's latest direct correction or explicit decision.
2. The latest authoritative project-design document, especially `GYLPH(1).txt` and `martial arts systems and more(1).docx`.
3. The Realm I World Bible, combat notes, Glyph design and travel documents.
4. Older conversation exports and earlier stage files.
5. Existing code, which proves what currently runs but does not override the intended design.
6. Assistant recommendations, which must remain marked as recommendations until accepted.

A document that describes a feature is not evidence that the feature has been implemented.

---

## 2. The game we are building

GYLPH (also referred to as *The Nine Realms* in the lore) is intended to become a large, persistent open-world fantasy action RPG. It takes the breadth of a living open-world game—exploration, travel, vehicles, professions, economy, crime, factions, NPCs and player freedom—and combines it with GYLPH's own combat identity, races, Glyphs, martial arts, Aura, Instinct, Tower and Nine Realms story.

It is **not** intended to remain a survival-wave arena. Survival and free-roam practice can remain as developer/test modes, but the normal game loop should eventually be exploration, progression, quests, combat, travel, relationships, professions and world consequences.

### Three distinct combat pillars

1. **Glyph users:** elemental/supernatural powers, ranged attacks, area control, mobility and elemental interactions.
2. **Martial artists:** physical hand-to-hand technique, stance, combos, pressure, movement mastery and Aura enhancement.
3. **Weapon users:** weapon-specific timing, reach, stance, M1 patterns, skills and mastery.

These are distinct combat identities. The active attack profile must come from the player's actual build. Do not give every character the same generic fighting stance or five-hit M1. A character who has not equipped a martial art should not stand in a martial-arts ready stance. A player holding a firearm should see firearm controls; a player holding a sword should see melee controls.

### The overall world

The long-term setting is a world shattered into Nine Realms. Realm I is a huge island-and-ocean world organised around the central Tower. The Tower is a central landmark and a prison/trial structure tied to the ancient Gods, the original Great War, Veyzereth, Zeyn and the origin of Aura.

The world should include major islands, faction territories, cities, wilderness, ruined districts, oceans, dangerous routes, dungeons, corrupted zones and the Tower. Realm I must become coherent, beautiful, navigable and performant before expanding to Realm II and beyond.

**First playable world slice:** the Human Kingdom should be developed as a substantial area, not a tiny test patch: a large royal capital/castle, surrounding districts, gates, streets, soldiers, guards, services and believable points of interest. This first slice must still fit the larger Tower-centred sea-and-islands geography.

### Keep and evolve

Keep useful work that supports the final vision: the current GLB character and rig, useful animations, renderer, weapon meshes, guns, grenades, cars, vehicles, movement, camera, inventory foundations, Aura/Tiger Fist foundations and map/editor foundations. Improve or replace weak parts only when there is a technical or design reason.

### Replace or redesign over time

- The small flat prototype world must be rebuilt into a convincing Realm I world.
- Survival waves must not be the main game loop.
- Static always-visible mobile buttons must become contextual controls.
- Prototype dummy/enemy spawning must eventually give way to world encounters and living NPCs.
- Any current combat or Aura behaviour that contradicts the authoritative GYLPH designs must be corrected.

---

## 3. Current project audit — what is really there

This section is based on the latest published GitHub Pages artifact available for inspection on 26 December 2026, which reports `v0.21.1`. It is not a claim that every previous ZIP is deployed.

### Current baseline

- The browser game uses a custom WebGL renderer and JavaScript modules.
- The GLB character appears in the live game now, following the character-rendering compatibility repair. The user has confirmed that the character is visible again.
- The player can move, aim, shoot and damage practice targets.
- A basic melee/greatsword system is present; the user considers the sword swing acceptable to some extent, but would like overall movement to feel more responsive while preserving greatsword weight.
- A five-move greatsword attack profile exists, with controlled variation/no immediate repeated move.
- An inventory foundation exists, with owned weapons, item collections and equipment slots including a back slot.
- A Jetpack item record and a Jetpack visual mesh exist in the source.
- Aura and Tiger Fist have prototype logic/visuals.
- A few defensive controls and a basic guard/parry prototype exist.
- Cars and other vehicle foundations exist.
- The current world is still a small prototype, not the intended finished Human Kingdom/Realm I world.

### Important incomplete or broken areas confirmed by source inspection

| Area | Current inspected state | What remains |
|---|---|---|
| Character model | Working prototype; user confirms it is visible | Refine attachment points, locomotion, transitions and complete animation library |
| Greatsword | Partial prototype; swing is acceptable to user to some extent | Raise back mount; add draw/sheath transition; tune movement responsiveness and later weapon skills |
| Jetpack item | Data/mesh/back slot exist partially | Make acquisition/equip path clear; correctly mount on back; connect full flight states and fuel behaviour |
| Flight | Partial prototype | Current live logic still behaves primarily like upward acceleration while Fly is held; not a reliable tap-to-hover state machine; Jetpack and Aura flight are not fully distinct in all states |
| Flight poses | Procedural pose hooks exist | Need separate, visually verified hover/cruise/burst silhouettes, effects and resource behaviours per flight source |
| Double-tap Burst | Input detection exists in current source | The current logic does not provide a complete Jetpack Burst behaviour |
| Mobile controls | Many action buttons are permanently visible | Build a contextual HUD that only shows relevant controls for current equipment/build/activity |
| Sword skills | Not built as a complete skill set | Do not show empty sword skill buttons; design and implement weapon skills in the weapon stage |
| Martial arts | Tiger Fist foundation exists | Complete framework and implement Tiger Fist, Deadly Steps and Iron Body separately from Glyph and weapon work |
| Glyphs | Design exists in documents; live prototype is not a complete roster | Build a configurable Glyph framework, then each Glyph as its own sub-stage |
| Aura/Instinct | Some visuals and prototype mechanics exist | Complete resource rules, progression, counters and style integrations after conflicts are resolved |
| Inventory/economy | Inventory schema and some UI exist | Full acquisition, capacity, crafting, currency, banks, trade, cargo and professions are later systems |
| Map/world | Prototype map foundations only | Build the Human Kingdom vertical slice and then expand Realm I |
| NPCs/quests | Practice target/enemy logic exists | Persistent world NPCs, schedules, dialogue, memory, quests and faction behaviours are not complete |
| Multiplayer | Not present as authoritative MMO infrastructure | Requires a separate backend/network architecture and security plan |

### Version and deployment warning

The latest published snapshot inspected reports `v0.21.1`. A separately prepared `v0.22.0` flight package exists in the project files, but a package is not the same thing as a deployed build. It should only be treated as live after its exact files have been committed, GitHub Pages has deployed them, and the live page/version has been checked. The next roadmap stage must re-establish one known baseline before more code is changed.

---

## 4. Character, weapon and control requirements already established

These are direct requirements to carry into the early stages.

### Character and equipment placement

- Keep the latest approved GLB rig; do not revert to the older rig.
- The Jetpack must sit visibly on the character's back, attached to a proper upper/mid-back mount rather than floating beside the torso or clipping through it.
- The greatsword must sit higher on the back than the current user-tested position. Its hilt must rise above the shoulder line, while the blade descends diagonally across the back.
- The sword and Jetpack need separate attachment points/offsets so both can be worn without overlapping or clipping.
- When switching from unarmed/firearm to melee, the character should visibly reach back, grip the hilt, draw the sword and transition it into the hand. It must not instantly teleport from the back to the hand.
- When switching away, the weapon should return to its back mount through a deliberate sheath/put-away animation.
- Weapon placement must be checked from front, back, both sides, above, and moving/turning camera angles.

### Sword feel

- Preserve the heavy identity of the greatsword. Its attacks should have anticipation, impact, follow-through and recovery.
- Improve general walking/running/turning responsiveness without making heavy weapon attacks feel weightless.
- Tune attack speed only after reviewing the full cycle and confirming whether the perceived sluggishness is movement, recovery or attack startup.
- No sword skills should be shown until there are actual skills to use.

### Flight behaviour

- Tapping the flight control should activate flight and begin in Hover automatically; the player should not need to keep holding the button just to remain airborne.
- The player should be able to steer into Cruise, climb, descend, trigger Burst and land/exit flight deliberately.
- Hover should maintain altitude rather than continuously accelerating upward.
- Flight input must be reorganised for mobile: directional movement should be distinct from vertical ascend/descend controls.
- Aura flight, Jetpack flight and elemental flight are separate systems with separate visual identities and resources.
- The Jetpack is equipment: acquire it, equip it to the back slot, and use its own fuel. It is not a free power granted to every character.
- Martial-art movement abilities remain separate from flight. For example, Predator Step or Phantom Step is not the same thing as Aura flight.

### Contextual controls

The user does not want the screen covered in buttons. Only the controls valid for the current state should appear.

- **Exploration:** movement/look, interact, map, inventory and only essential traversal actions.
- **Firearm equipped:** fire, aim/scope, reload, firearm switch and relevant utility controls. Hide sword-only or martial-only actions.
- **Melee weapon equipped:** melee attack, block/parry/dodge and only skills that actually exist for that weapon. Hide firearm controls.
- **Martial art equipped:** show that style's M1 and available skill controls. If no martial art is equipped, do not show a martial stance or martial-skill bar.
- **Glyph build:** show the selected Glyph's M1 and its available ability slots. Do not show the wrong combat profile.
- **Flight active:** show flight-relevant direction/altitude/burst/land controls and hide irrelevant combat buttons when appropriate.
- **Vehicle occupied:** show only the vehicle's driving, camera and exit controls.
- **Menus/interactions:** suppress combat inputs and focus on the current panel.

The HUD must adapt to portrait and landscape layouts and respect the existing button layout/accessibility preferences where practical.

---

## 5. Combat and power design summary

### Combat resources must remain separate

Do not merge all abilities into one generic meter.

- **Health:** damage, healing and survival.
- **Physical Energy/Stamina:** physical movement, martial actions and ordinary combat costs as defined by the final resource rules.
- **Aura:** Aura enhancement, Aura flight, Pressure Aura and Aura-enabled techniques.
- **Instinct:** awareness and finite defensive dodge charges.
- **Glyph energy:** elemental abilities and the appropriate Glyph flight/skills.
- **Jetpack fuel:** equipment-specific flight resource.

Exact drain/recovery values must be configurable and approved through balance tests rather than invented during a technical patch.

### Aura

Aura has three states:

1. **Dormant:** invisible, no active drain, present internally.
2. **Active:** visible flame-like/pressure effect; improves defence, attack weight and knockback resistance; supports Aura-enhanced martial techniques and compatible weapon techniques.
3. **Pressure:** short high-intensity overdrive with stronger visual/environmental pressure, rapid drain and risk of burnout/temporary weakness/Instinct instability.

Aura should amplify the identity of the martial art, not turn every martial artist into a generic spellcaster.

- Tiger Fist: claw pressure, compression, aggression, physical impact.
- Deadly Steps: speed, flowing afterimages and kinetic pressure.
- Iron Body: dense pressure, impact absorption, heavy distortion and defensive presence.

Aura mastery is designed to grow through behaviour and combat decisions, not just level grinding. The colour rules are currently conflicted in the archive and must be decided before final balancing.

### Instinct

Instinct is manually activated awareness/defensive evasion with a limited number of dodge charges. It must not become unlimited invulnerability.

- V1 Awareness: names, level visibility rules, health/energy information and activity indicators.
- V2 Perception: enemy combat-style/ability-category awareness and limited detection of hidden enemies.
- V3 is a future concept only; do not build it early.
- Large area attacks, rapid multi-hit attacks, pressure attacks, lingering fields, environmental hazards and some ultimate effects can counter or consume multiple charges.
- Instinct should not function in key punish states such as stun, exhaustion or GuardBroken.
- Distinct martial arts should have distinct evade presentation.

### Defense and clashes

- Standard guard baseline: five qualifying consecutive blocked hits before GuardBreak in the current prototype/design direction.
- Keep guard capacity, guard-break threshold, full guard-drain attacks, unblockables and perfect block as separate configurable concepts.
- Perfect block rewards timing with reduced defensive cost, a controlled stagger or punish opportunity; it must not cancel every ultimate.
- Parry is a timing-based compatible close-combat clash, not a spam button. The usual successful result is a reset/knockback and short stun, with no automatic damage from the clash itself.
- Beam clashes are only for compatible ranged skills. They should have clear eligibility, resource drain, readable power-gap outcomes and a short struggle window (roughly 3–4 seconds for the manual-struggle version).
- Long combos should scale damage/stun down to prevent infinite oppressive chains. Ultimates may have carefully defined partial resistance to combo scaling.

### Martial arts: only three fully detailed schools at present

The latest martial arts document establishes three complete styles. Do not invent substitute schools or generic M1 sequences.

#### Tiger Fist

Identity: savage, predator-like rushdown, close-range pressure, momentum and bleed.

M1 sequence:
1. Left Claw Strike.
2. Right Claw Strike.
3. Double Claw Rake.
4. Rising Roundhouse.
5. Axe Kick Slam.

Passive: Predator Momentum; successful M1 hits briefly increase attack speed/forward momentum/pressure. A miss or broken combo resets the momentum.

Five skills plus ultimate:
- Predator Barrage: tap six hits; hold twelve or more, with greater commitment and punishability if it misses.
- Tiger Spin Kick: ground vertical spinning arc; aerial horizontal spinning wheel; held version travels farther and pulls slightly inward.
- Power Punch: compressed physical-force punch; Aura version gains a tiger-head pressure shape and greater projection.
- Predator Step: tap leap; hold low four-legged feral sprint; drains stamina and disables blocking while sprinting.
- Primal Rage: claw trails, glowing eyes, body vapour and heartbeat-like pulse; Bleed pressure; followed by Predator Exhaustion.
- Ultimate: compressed sphere forms in front of the mouth, charges and releases a tiger-shaped pressure blast. Final name is not locked; do not fire it from the hands.

#### Deadly Steps

Identity: speed, precision, evasion, repositioning and leg-based combat. The user walks calmly with hands behind the back and fights with the legs; this stance is a defining visual trait.

M1 sequence:
1. Right Side Kick.
2. Left Straight Kick.
3. Mid Spinning Kick.
4. Full Roundhouse.
5. Axe Kick Slam.

Five skills plus ultimate:
- Mirage Barrage: six bicycle kicks on tap; twelve on hold; drifts forward.
- Tempest Break: spinning spacing tool; held version adds wider pressure and weak inward pull, not a permanent stun lock.
- Crescent Drive: compressed-air crescent kick; held version charges a stronger leap/projectile.
- Phantom Step: tap dash with two afterimages; hold sustained high-speed sprint with multiple afterimages; not teleportation.
- Godspeed Rhythm: speed/M1/afterimage buff with momentum that resets when the chain breaks.
- Ultimate Severing Moon: ground horizontal crescent; air vertical descending crescent; Aura makes the crescent more visible/forceful.

#### Iron Body

Identity: grounded heavy impact, armour, durability, disruption and defence. It is not invulnerability.

M1 sequence:
1. Right Hook.
2. Left Hook.
3. Right Hook.
4. Left Elbow.
5. Spinning Right Elbow.

Five skills plus ultimate:
- Titan Breaker: armoured dash/grab/knee strikes/uppercut/finishing straight; held version adds heavier startup/finish.
- Seismic Heel: stomp, destabilise and kick; at range rocks erupt and can be kicked forward; held version supports an aerial follow-up.
- Heaven Splitter: two-hand clap releases a compressed-air shockwave.
- Earthbound Leap: powerful heavy jumps; hold supports repeated jumps and shockwave landings.
- Unmovable: defensive buff that suppresses enemy momentum and reduces incoming force; not total invulnerability.
- Ultimate Mountain Funeral: tear a physical boulder from terrain and throw it; held version creates a larger, slower, high-area attack.

### Glyph roster

The currently documented ten Glyph identities are:

| Glyph | Basic attack identity | Other defined direction |
|---|---|---|
| Fire | Five-hit Flaming Blade Combo | Flame Barrage, Supernova, Flaming Pillars, Heatwave, Fire Blast; Boiling Flame Flight |
| Water | Rapid Water Bubble Shots | Water Blade, Water Dragon, Tide Sphere, Tidal Shark, Tidal Wave; Water Dragon Bubble free flight |
| Wind | Compressed Wind Blades | Towering Tornado, Wind Blade Barrage, Gale Guard, Soaring Eagles, Wind Lance; Tempest Lift |
| Lightning | Lightning Chains | Lightning Cloud, Lightning Spear, Lightning Beam, Overcharge, Judgment; straight-line Lightning Transportation |
| Earth | Stone Step Combo | Stone Barrage, Giant Boulder, Burial Ground, Stone Guardian, Rock Clap; Earth movement concept still needs final selection |
| Gravity | Gravity Pull Strikes | Gravity Well, Compression, Inversion, Singularity; Gravity Step |
| Shadow | Shadow Slashes | Shadow Veil, Shadow Bind, Doppelshade, Umbral Execution; Shadow Slip |
| Magma | Molten Blows | Lava Spill, Magma Burst, Core Heat, Volcanic Cannon; Lava Flow |
| Light | Light Cuts | Flashstep, Radiant Barrage, Luminance Guard, Judgment Ray; Light Dash |
| Dark | Dark Tendrils | Void Grasp, Corrupt Zone, Abyssal Form, Oblivion Surge; Void Drift |

Each Glyph must have its own attack model, timing, visual identity, resource costs, counters and environmental interactions. Do not build all ten at once. Build and test them one at a time. Lightning's M1 has a later user correction: hold should run a repeating three-strike chain-lashing pattern until released, rather than stopping after only three hits. Its ultimate name remains pending approval.

### Weapons

Weapon combat is separate from martial arts. Weapon classes described include longswords, dual swords, greatswords, Giant Arks, Double Arks, spears and guns. Each weapon family needs its own stance, M1 rhythm, attacks, reach, defence, animation and mastery.

- Weapon skills belong to the weapon type/family.
- Weapon mastery passives belong to the player.
- Infusion may alter compatible weapon-skill presentation/properties only after the eligibility rules are resolved.
- Veyzereth's Fang is permanently bound to Veyzereth: it cannot be sold, traded, removed or owned by another player.
- Only owned/equipped weapons should be carried; catalogue definitions do not mean the player owns those items.

---

## 6. Realm I, travel and living-world design summary

### Realm I geography and locations

The World Bible describes Realm I as enormous islands surrounding a central Tower, with dangerous oceans, corrupted waters, storms, sea beasts, pirates, dead zones and ancient ruins. Named locations/factions include:

- Human Kingdom / the first large Human Kingdom play area and royal capital.
- Crimson Dominion: Fireborn and Dwarves, a colossal volcano, lava coast, Great Forge, blacksmiths/engineers and a Praetor martial fortress.
- Skylands: Holy faction, shattered floating islands joined by immense chains; Angel and Cyborg populations, ruins and the Pyramid Prison of Kyel.
- Marine Kingdom: underwater city inside a protective bubble, River of Time, ruined districts, trenches and sea monsters.
- Other Realm I progression locations named in the GYLPH archive include Origin, The Badlands, The Living Wake, Upper Skylands and Forgefall Expanse.

These names need a canonical location map so we know which are islands, territories, regions, cities or progression hubs. Do not silently treat every name as a separate continent.

### Races and factions

The World Bible lists Human, Angel, Fireborn, Dwarf, Marine, Beastman, Snakefolk, Insectoid, Cyborg, Draconic and Praetor races. Factions include Celestial Creed, Vanguard Dominion, Martial Hall, Praetor Faction, Crimson Dominion, Marine Kingdom and Allied Coalition. Race, faction, profession and combat build must be separate character attributes.

### Travel

Travel is intended to be gameplay, not just loading screens.

- Sea: skiffs, merchant vessels, warships, cruisers, fortress ships, smuggler ships; pirates, sea beasts, storms and corrupted waters.
- Sky: airships, flying ships, flying mounts, griffin caravans and sky wagons; sky beasts and tempests.
- Ground: cars, bikes, wagons, mounts, beast carriages and public caravans.
- Public transport may wait for travelers and be populated by NPCs. Players may pay normal fare or take a cheaper mercenary-traveler option and accept protection duty.
- Routes can be safe/faction-controlled, trade, smuggling, corrupted or dynamically dangerous.
- Cargo, piracy, escorts, weather, route maps, hidden islands, repairs and travel professions make transport part of the economy.
- Faction portals/teleportation are expensive and progression-gated. A player must physically travel to and unlock a destination before using its portal; portals should not make exploration irrelevant.
- Mounts can be bought/rented, trained and levelled; rented mounts return after the journey, while owned mounts persist according to final ownership rules.

### NPCs, buildings and everyday interaction

The world should eventually have civilians, merchants, trainers, guards, military, pirates, bandits, criminals, faction members, quest givers, beasts and bosses. NPCs should have roles, schedules, reactions, dialogue and memory where feasible.

Buildings should not be empty shells. The user specifically wants interaction with furniture and ordinary spaces: beds (including lying down), chairs, doors, shops, beds/rooms, crafting spaces and other objects. The Lagos Life reference is an inspiration for the *level of everyday interaction and immersion*, not a request to copy its world or assets.

### Economy, professions and life systems

Professions are life paths, not combat classes. Initial named examples:

- Faction military.
- Blacksmith.
- Shipwright.
- Airship mechanic.
- Beast tamer.
- Beast breeder.
- Merchant.
- Mercenary.
- Pirate.
- Rogue mercenary.
- Assassin.

Beast tamer captures/trains/handles creatures; breeder hatches eggs and develops bloodlines/traits. Additional professions should only be added when their gameplay is defined.

Trade economy requirements:

- Copper, silver, gold and platinum currencies; 100 of each lower tier equals one of the next tier.
- Regional supply and demand: locally common materials sell for less near their source and more elsewhere; open-sea creature materials may be more universally valuable.
- Inventory/backpack capacity limits bulk trading; large cargo is transported by ship.
- Player-to-player money transfers and loans are part of the later economy; secure transaction rules must exist before implementation.
- Banks can store goods; the user's early concept was a one-time storage payment, so storage terms need to be settled before building.
- Apartment buildings may provide instanced personal rooms with rent paid on a schedule. Rooms can be safe places to rest, craft and go AFK. The user explicitly corrected that home rooms are not the same thing as teleport home points.
- Teleport centres exist in cities/ports and are expensive and progression-gated.
- Guild halls are faction/profession destinations. Criminal groups (pirates, assassins, rogue mercenaries) have a separate remote hub near corrupted waters.
- Mission/quest notifications arrive in a player notification inbox.

### Prestige, infamy and law

Keep Prestige and Infamy distinct:

- **Prestige:** recognition, respect, accomplishment, authority and reputation earned through achievements, service, trade, discoveries, hunts, crafting, escort work and faction participation.
- **Infamy:** fear, terror and criminal reputation earned through crimes such as civilian murder, illegal raids, mass theft, betrayal, unauthorised assassinations and attacks on civilians.

The crime response includes normal guards, level-scaled sentry guards and highly dangerous royal guards. Minor offences may receive warnings/fines; repeated offences escalate. Serious actions such as murdering NPCs or far lower-level players may trigger immediate serious pursuit. Bounties and NPC reactions should affect the world. Prison should eventually have gameplay (prisoner interactions, smuggling, fights, escape routes), not just a timer.

---

## 7. Decision register — resolve before the affected code is made permanent

These conflicts were found across the archive. They are not small details; they affect architecture or balance.

| Decision | Conflicting material | Safe action until resolved |
|---|---|---|
| Glyph users vs Aura | Later combat notes describe Glyph users and Aura users as separate paths; some older weapon-infusion passages imply compatible Glyph/Aura combinations | Keep combat paths separate in the architecture. Do not allow a Glyph user to activate Aura unless the user explicitly changes this rule. Keep weapon infusion eligibility configurable. |
| Aura colour effects | GYLPH archive gives colours mechanical identities; a combat PDF says colours may be prestige/visual only | Store colour as data/configuration; do not finalise stat bonuses until approved. |
| Instinct maximum charges | Older GYLPH text suggests a cap around 20; newer combat material suggests a much lower top-end cap around 7 | Make capacity configurable and do not hardcode a final cap. |
| Glyph unlock level | Realm I World Bible says Level 5; other progression notes contain phases and tentative unlock discussions | Treat Level 5 as a proposal, not a final hard-coded gate. |
| Realm I level progression | GYLPH phases describe early levels 1–50; a combat PDF gives a Realm I cap of 700 | Decide whether phases are early milestones within a 700-level Realm or an older superseded scale. |
| Island/location naming | Origin, Badlands, Living Wake, Upper Skylands and Forgefall are mixed with Crimson Dominion, Skylands and Marine Kingdom | Build one canonical geography table with type, faction, purpose, access and quest gate. |
| Spawn rules | World Bible says races begin near their homelands; recent prototype direction prioritises a Human Kingdom first playable slice | Build Human Kingdom as the first vertical slice, but preserve future race-specific spawn design. Decide final onboarding/spawn rules before full Realm I launch. |
| Guard break | Current code and latest combat notes use five; some older notes mention seven | Keep five as normal prototype baseline. Iron Body/Unmovable seven-hit exception remains configurable and unapproved until balance review. |
| Profession scoring | Earlier notes mention separate Honor scores; later conversations distinguish Prestige and Profession Mastery | Recommended model: Prestige = public reputation; Profession Mastery = work skill/tier; Infamy = criminal fear. Do not create a new Honor currency/score unless the user reinstates it. |
| Lightning ultimate | Placeholder names exist; the archive says a reviewer has final say | Leave the ultimate name and final move open. |
| Some Glyph moves | Earth movement alternatives and some detailed M1 variants are provisional | Implement only fully defined/approved profiles; keep incomplete ones as design tasks. |
| Portal/access gates | Some documents describe several access rules and progression phases | Make access conditions data-driven and lock them in the Realm I progression design stage. |

---

# 8. Ordered build stages

The stages below intentionally separate systems that were previously mixed together. The first stages focus on fixing what the user sees and feels before building more powers or enlarging the map.

## STAGE 0 — Project reset, audit and build discipline

**Goal:** Establish one reliable baseline and one source of truth.

### 0.1 Freeze the current baseline
- Save a restorable copy of the complete repository and the current published version.
- Verify every script referenced by `index.html` exists and loads in the expected order.
- Record current local-save keys/schema and service-worker version.
- Do not mix new gameplay features into this reset.

### 0.2 Canonical requirements ledger
- Create a decision/status entry for every major system: approved, provisional, outdated, not built or tested.
- Attach the source documents and note conflicts from Section 7.
- Keep assistant recommendations separate from user-approved requirements.

### 0.3 Technical feasibility review
- Audit custom WebGL renderer, mobile support, model/animation support, world scale and performance.
- Decide whether the current browser/WebGL architecture is a prototype path or a viable long-term foundation.
- Decide early how future persistence and authoritative multiplayer could be added. Do not silently migrate engine or rewrite the whole project during a feature patch.

### 0.4 Test and release workflow
- Define version numbering, deployment checks, error/status reporting, backup and rollback.
- Keep a known test scene/test mode for combat, mounts, weapons and movement.

**Acceptance:** One reproducible baseline; no missing script dependencies; rollback path works; the repository and live deployment version are known; no design/code status is falsely labelled complete.

## STAGE 1 — Character rig, back equipment and weapon handling

**Goal:** Make the existing character and equipment presentation convincing before adding more animation complexity.

### 1.1 Rig and attachment audit
- Map the current GLB skeleton/bones and coordinate axes.
- Establish named attachment transforms for hands, back, torso, head and feet.
- Check scale, rotations, offsets and clipping on the real rig.

### 1.2 Correct Jetpack back mount
- Mount the Jetpack to the dorsal upper/mid-back area.
- Set proper depth, rotation and shoulder/torso alignment.
- Confirm the Jetpack is visibly attached, not floating or facing sideways.

### 1.3 Raise and correct the greatsword mount
- Raise the sword compared with the current user-tested position.
- Put the hilt above the shoulders.
- Keep the blade angled down diagonally across the back and close to the body.
- Check the sword does not intersect the Jetpack, hair, shoulders or arms.

### 1.4 Draw-from-back and sheath transitions
- Add a transition state for unequipped-on-back, drawing, held, sheathing.
- On switch to melee, the character reaches back, grips the hilt, draws and brings the sword into the correct hand.
- Only after the draw transition should melee attacks be enabled.
- Switching away returns the sword to its back mount through a matching motion.
- Prevent duplicate swords or instant teleporting between mount and hand.

### 1.5 Character locomotion pass
- Refine idle, walk, run, sprint, turn, start/stop, jump, fall, land, roll and slide.
- Make movement human-like and less mechanical.
- Separate general movement responsiveness from heavy-weapon attack timing.

**Acceptance:** User confirms the Jetpack and sword sit correctly from multiple camera angles; sword hilt is above shoulders; draw/sheath visibly works; no clipping/duplication; movement is smooth and the model remains stable.

## STAGE 2 — Core movement, camera and flight foundation

**Goal:** Build one consistent movement controller with distinct grounded, flight and vehicle states.

### 2.1 Ground movement and camera
- Stabilise walking/running/sprinting, directional movement, jump, fall and landing.
- Test camera obstruction and third-person/360 camera behaviour.
- Ensure model visibility is not accidentally tied to camera collision.

### 2.2 Tap-to-hover state machine
- Tapping Fly toggles flight on and automatically enters Hover.
- Hover maintains altitude; it does not continuously accelerate upward.
- Tapping the control again or using an explicit Land/Exit action returns to grounded movement.
- Add clear state/energy/fuel feedback.

### 2.3 Cruise, ascend, descend and land
- Directional input controls forward/back/strafe while airborne.
- Separate vertical Ascend and Descend controls on mobile.
- Climb, descend, drift and land without fighting the camera or grounded controls.

### 2.4 Burst and flight transitions
- Double-tap or a dedicated Burst action triggers a clearly defined forward Burst where permitted.
- Burst returns to Cruise/Hover after its duration.
- Prevent stuck flight, repeated accidental Burst, infinite upward acceleration and state overlap.

### 2.5 Jetpack flight
- Jetpack requires ownership and back-slot equipment.
- Jetpack uses its own fuel.
- Give Jetpack its own Hover, Cruise and Burst states, animation silhouette, nozzle effects and shutdown/landing behaviour.

### 2.6 Aura flight
- Aura flight is a separate ability for eligible Aura users.
- Aura resource, active Aura state and flight cost are handled independently from Jetpack fuel.
- Style-specific flight modifiers can be integrated after the martial styles exist.

### 2.7 Elemental flight hooks
- Reserve a separate interface for Fire, Water, Wind and Lightning flight.
- Do not implement elemental flight as a generic Aura or Jetpack reskin.
- Full elemental flight is built later inside the appropriate Glyph sub-stages.

**Acceptance:** Tap activates stable Hover; the player can steer, ascend, descend, Burst and land; Aura and Jetpack draw from the correct separate resources; the Jetpack remains visibly mounted; all transitions work on the actual phone.

## STAGE 3 — Contextual mobile HUD and input framework

**Goal:** Remove button clutter and make every visible control meaningful.

### 3.1 Input/action architecture
- Define action contexts independently from UI visibility.
- A control should map to one valid action in the active context.
- Prevent hidden buttons from receiving accidental input.

### 3.2 Exploration HUD
- Keep movement/look, Interact, Map and Inventory.
- Hide combat-specific buttons until a combat build/weapon is active.

### 3.3 Firearm HUD
- Show Fire, Aim/Scope, Reload, firearm switching and relevant utility controls.
- Hide melee-only and martial-art-only controls.

### 3.4 Melee HUD
- Show melee attack, weapon switch, guard/block, parry/dodge and only real weapon skills.
- No empty sword skill slots.

### 3.5 Martial-art HUD
- Show the selected martial art's M1, the style's actual available skills and valid movement action.
- If no style is equipped, no martial stance or martial skill controls appear.

### 3.6 Glyph HUD
- Show only the selected Glyph's actual controls, not all ten elements.

### 3.7 Flight HUD
- Show directional flight, ascend, descend, Burst (when available) and Land/Exit.
- Arrange for thumb reach in portrait and landscape.

### 3.8 Vehicle HUD
- Show current vehicle controls, camera and exit; hide player combat controls where invalid.

### 3.9 Layout and accessibility
- Test button placement, sizing, handedness, portrait/landscape and screen safe areas.
- Preserve or improve the layout editor without making users manually arrange every new context.

**Acceptance:** Only relevant controls appear for each tested state; no inactive/empty skill buttons; no overlap; controls are reachable and functional on the user's phone in portrait and landscape.

## STAGE 4 — Core combat architecture and defensive rules

**Goal:** Stabilise the shared rules that weapon skills, martial arts and Glyphs will all depend on.

### 4.1 Combat state machine
- Separate attack start, active hit window, recovery, interruption, stagger, knockback, downed and recovery states.
- Avoid conflicting animation or input states.

### 4.2 Data-driven attack profiles
- Support sequential combos, repeating combos, projectile taps, continuous channels, heavy strikes, multi-hit barrages and area attacks.
- Attack data defines animation, hit timing, hitbox, damage, knockback, status effects, cost and recovery.

### 4.3 Damage and hit validation
- Keep damage calculation separate from visual animation playback.
- For eventual multiplayer, damage/hit registration must be authoritative on the server.
- Add combat logs/test cases for duplicate hits and exploit-prone states.

### 4.4 Guard, perfect block and parry
- Implement standard five-hit guard break as the current baseline.
- Keep guard capacity and guard-break threshold as distinct values.
- Add block-drain skills and unblockable classifications as data, not hard-coded exceptions scattered through scripts.
- Perfect block and melee parry use defined timing windows and recoveries.

### 4.5 Combo scaling, status and aerial states
- Add combo damage/stun scaling, bleed/burn/shock and other status framework as required.
- Define launch, downslam, air recovery, ragdoll and knockdown states.

### 4.6 Shared combat QA
- Test no infinite stun/guard loops, no attacks while invalidly stunned/occupied, no ghost hitboxes and no duplicate damage.

**Acceptance:** One stable combat foundation; attack types are data-driven; guard/parry/damage timing works; all later combat content can be built without inventing a new combat pipeline each time.

## STAGE 5 — Weapon system foundation and Greatsword/Fang polish

**Goal:** Finish the first weapon family properly before expanding the catalogue.

### 5.1 Weapon catalogue, ownership and loadout rules
- Separate catalogue from owned weapons.
- Only owned weapons can be equipped.
- Preserve the current one-firearm/one-melee-slot prototype rule until the full two-weapon design is resolved.
- Keep Veyzereth's Fang permanently bound to Veyzereth.

### 5.2 Greatsword/Fang combat profile
- Polish the five current attack profiles: overhead, horizontal cleave, reverse cleave, rising slash and heavy finisher.
- Align animation timing with active hit windows.
- Preserve weight, impact and recovery.
- Tune player locomotion separately so the character can move responsively while holding a heavy weapon.

### 5.3 Greatsword defence and handling
- Draw/sheath, guard, parry, stance, turn and weapon recovery must all use the same weapon state machine.
- Add weapon-specific hit reactions and sound/impact cues.

### 5.4 Weapon-class data model
Prepare data profiles for longsword, dual swords, greatsword, Giant Ark, Double Ark, spear and guns. Do not build all move sets at this step.

### 5.5 Weapon skills
Build skills by family only after its M1/stance/defence is stable. Longsword example skills in the archive include Pierce, Cross Impact, Sword Slash and Crescent Arc. These examples are a design reference, not a claim they are already implemented.

### 5.6 Weapon mastery
- Separate universal skills belonging to weapon type from player-owned mastery passives.
- Mastery unlocks appropriate handling, efficiency and advanced techniques.

### 5.7 Infusion rules
- Only implement Aura/Glyph weapon infusion after the eligibility conflicts in Stage 0 are resolved.
- Infusion changes weapon-skill expression; it must not erase the weapon's identity.

**Acceptance:** Greatsword/Fang feel, animation, hand placement, back mount and draw/sheath pass; later weapon families can reuse a stable data-driven structure.

## STAGE 6 — Aura and Instinct foundations

**Goal:** Build the resource and awareness layers before applying them to every style.

### 6.1 Resource model
- Separate physical energy/stamina, Aura, Instinct, Glyph energy and Jetpack fuel.
- Establish clear regeneration/drain rules and HUD displays.

### 6.2 Aura states
- Implement Dormant, Active and Pressure states.
- Add controlled burnout/exhaustion and recovery.
- Keep visual intensity readable on mobile.

### 6.3 Aura progression
- Add behaviour-based mastery hooks for strong opponents, blocking, low-health survival and controlled use.
- Defer final colour stat effects until approved.

### 6.4 Instinct V1
- Manual activation, finite charges, valid auto-dodge windows and explicit failure cases.
- Add awareness display with visibility rules.

### 6.5 Instinct V2
- Enemy combat-style/ability-category awareness and limited hidden-enemy perception.
- V3 remains a future roadmap item only.

### 6.6 Defensive integration
- Connect guard, parry, Instinct, Aura and resource states without turning any one into invulnerability.

**Acceptance:** Separate resources behave correctly; Aura and Instinct cannot be abused as permanent protection; all counters/cooldowns are readable and testable.

## STAGE 7 — Martial arts framework and complete styles

**Goal:** Finish martial arts as a dedicated combat pillar, one complete style at a time.

### 7.1 Shared martial-art framework
- One martial art equipped at a time.
- Trainers/NPCs handle learning and switching, not the inventory menu.
- Each style has its own M1, passive, five core skills plus ultimate, movement identity, Aura enhancement, strengths, weaknesses and awakening conditions.
- Keep style content in data/configuration and use the shared combat pipeline.

### 7.2 Tiger Fist — complete pass
- Build the five exact M1 moves and Predator Momentum.
- Add Predator Barrage, Tiger Spin Kick, Power Punch, Predator Step, Primal Rage and the mouth-fired ultimate.
- Add Bleed/Predator Exhaustion and Aura enhancements.
- Test ground/air differences, feral sprint, interruption and resource cost.

### 7.3 Deadly Steps — complete pass
- Build the hands-behind-back stance and leg-only combat identity.
- Add the five exact kick M1s and Mirage Barrage, Tempest Break, Crescent Drive, Phantom Step, Godspeed Rhythm and Severing Moon.
- Add genuine afterimage/air-pressure behaviour, not literal duplicate clones.

### 7.4 Iron Body — complete pass
- Build the five exact hook/elbow M1s.
- Add Titan Breaker, Seismic Heel, Heaven Splitter, Earthbound Leap, Unmovable and Mountain Funeral.
- Preserve physical rocks and heavy grounded movement.
- Seven-hit Unmovable guard threshold remains configurable until approved.

### 7.5 Style animation/VFX pass
- Add distinct stance, start, attack, recovery and movement animations for each style.
- Add only style-appropriate effects; Aura modifies physical expression rather than converting everything to elemental magic.

### 7.6 Martial balance and mastery
- Test all three against each other, weapon users and a basic Glyph test opponent.
- Add trainer unlock, mastery and awakening progression.

**Acceptance:** All three styles are recognisably different, all named skills work as designed, no generic M1 substitutions, no infinite combos/locks, and style switching follows trainer rules.

## STAGE 8 — Glyph framework and ten individual Glyphs

**Goal:** Build elemental combat as its own complete pillar, without recolouring one generic attack.

### 8.1 Glyph unlock and build eligibility
- Resolve unlock level, rarity/roll and combat-path exclusivity.
- Define the correct Glyph resource and loadout rules.

### 8.2 Glyph attack framework
- Support distinct M1 types: sequential combo, projectile, continuous channel, repeating sequence, heavy strike and other needed patterns.
- Define passive, five skills, movement/flight, ultimate, counters and environmental interactions per Glyph.

### 8.3 Implement Glyphs individually
Recommended order for build/test management:
1. Fire.
2. Water.
3. Wind.
4. Lightning.
5. Earth.
6. Gravity.
7. Shadow.
8. Magma.
9. Light.
10. Dark.

This is a suggested implementation order, not a ranking of power or rarity. Each Glyph must pass its own stage before the next begins.

### 8.4 Flight and mobility by Glyph
- Fire: Boiling Flame Flight — aggressive propulsion, less fine control.
- Water: Water Dragon Bubble — sphere-based free flight and strong hover/directional control.
- Wind: Tempest Lift — tornado effects around legs and free hover/flight.
- Lightning: Lightning Transportation — fast straight-line bolt movement, energy-limited and forced drop on exhaustion.
- Other Glyphs use only their defined mobility ability; do not give everyone generic free flight.

### 8.5 Ultimates, awakenings and environment interactions
- Add base and awakening ultimates as separately approved.
- Lightning ultimate remains pending the named reviewer decision.
- Add compatible beam clashes and terrain effects after basic attacks are stable.

**Acceptance:** Each built Glyph has a unique M1/skill/flight identity, resource use, counters, correct animations and mobile performance; no generic recoloured attacks.

## STAGE 9 — Player progression, attributes and unlock logic

**Goal:** Connect combat and exploration to a coherent long-term progression system.

### 9.1 Player progression data
- Level, XP, attributes, power stage, titles, race/faction and unlock flags.
- Keep Beginner, Master, Grandmaster, Semi-Saint, Saint, Immortal and Demigod as the documented power-stage structure, with actual gates resolved separately.

### 9.2 Attributes
- Strength/Attack, Defense, Agility, Dexterity, Stamina and the relevant mastery stats.
- Ensure stat choices influence builds without overpowering skill.

### 9.3 Quest and unlock framework
- Reusable quest conditions/rewards for Glyphs, Aura, Instinct, martial arts, weapons and regions.
- Some awakenings require trials, bosses, hidden NPCs or world events—not merely reaching a level.

### 9.4 Save migration and backup
- Preserve owned weapons, bound items, loadouts, resources, unlocks and quest progress through version changes.
- Add safe migrations, backup and recovery before large save changes.

**Acceptance:** A restart preserves player progression correctly; unlock gates are data-driven; older saves can migrate or recover safely.

## STAGE 10 — Human Kingdom vertical slice and world technology

**Goal:** Build one high-quality, playable portion of Realm I rather than scattering effort across unfinished islands.

### 10.1 Canonical Realm I geography
- Resolve island/region/city names and the central Tower layout.
- Place the Human Kingdom in the world map with believable sea routes and neighbouring lands.

### 10.2 World-scale technology
- Create terrain/region chunking or streaming before expanding the world.
- Establish object budgets, LOD/visibility rules and mobile framerate targets.
- Separate world simulation from rendering so distant systems are not fully active.

### 10.3 Human Kingdom landmass
- Build a substantial landmass and coastline with a readable silhouette and navigation landmarks.
- Add ports, roads, gates, countryside and approaches to the capital.

### 10.4 Royal capital and districts
- Build the royal castle/palace and surrounding city districts.
- Add military barracks, guard posts, markets, residential areas, service areas, plazas, walls and roads.
- Populate with soldiers/guards and essential civic NPC roles as later stages become ready.

### 10.5 Map and navigation UX
- World map, local map/minimap, landmarks, roads, ports, district labels and discovered/undiscovered locations.

### 10.6 Environmental presentation
- Establish lighting, time of day and first weather effects without sacrificing mobile performance.

**Acceptance:** A polished Human Kingdom region that feels like a real starting area, has coherent navigation and performance, and fits the larger Tower-centred Realm I plan.

## STAGE 11 — Building interiors, interactions and everyday life

**Goal:** Make the world usable and inhabited, not just scenery.

### 11.1 Interaction framework
- One context-sensitive interaction prompt and interaction state machine.
- Doors, switches, vendors, chests and objects use consistent interaction rules.

### 11.2 Furniture interactions
- Beds: sit/lie down/rest where appropriate.
- Chairs/benches: sit.
- Doors: open/close/enter.
- Tables, storage, crafting stations and other furniture have meaningful actions where appropriate.

### 11.3 Shops and services
- Weapon merchants, general goods, services, repair points and other first-slice service NPCs.

### 11.4 Rooms and apartments foundation
- Design instanced rooms and safe private spaces before building the full rent economy.
- Keep house/apartment use separate from teleport home points.

**Acceptance:** Interior interactions work on phone; objects do not become decorative buttons with no actual outcome; player can enter/leave interiors without breaking camera/state.

## STAGE 12 — Living NPCs, enemies and quest loop

**Goal:** Replace practice-wave gameplay as the normal game experience.

### 12.1 NPC roles and dialogue
- Civilians, merchants, guards, military, trainers, quest givers, faction members and hostile roles.
- Dialogue reacts to player status, quest state and world context.

### 12.2 NPC schedules and memory
- Basic daily schedules, routes and state changes first.
- Remember important player interactions and crimes within sensible persistence limits.
- Do not begin ageing/birth/death simulation yet.

### 12.3 Quest and mission framework
- Main story, side quests, profession missions, escorts, hunts, delivery, faction tasks and discovery tasks.
- Player notification inbox for missions and important messages.

### 12.4 World encounter AI
- Region-based enemies, patrols, ambushes, monsters, bosses and faction encounters.
- Survival mode remains available only as a developer test loop.

### 12.5 Bosses and events
- Add Realm I bosses and dynamic events such as pirate raids, volcanic eruptions, sea-beast threats, Dead Zone outbreaks and faction conflict.

**Acceptance:** Normal gameplay can be played as an open-world quest/encounter loop without relying on endlessly spawning survival waves.

## STAGE 13 — Realm I island expansion and progression

**Goal:** Expand the world one complete region at a time.

### 13.1 Island progression map
- Establish the role, faction, level/quest gates, travel route, NPC types and boss/event for each island.
- Reconcile Origin, Badlands, Living Wake, Upper Skylands and Forgefall Expanse with Crimson Dominion, Skylands, Marine Kingdom and other named places.

### 13.2 First additional region
- Choose the next region based on the Realm I progression design and dependencies from Human Kingdom.
- Complete one region's terrain, settlement, NPCs, quests, encounters, travel access and map before starting another.

### 13.3 Remaining Realm I regions
- Add the remaining islands in sequence, preserving each region's distinct faction, biome, culture, dangers and progression purpose.

### 13.4 Tower and Dead Zones as world landmarks
- Add the Tower's world presence, approach routes, restricted zones and Dead Zone areas when the surrounding Realm I progression supports them.

**Acceptance:** Each new island is a complete playable region, not a disconnected scenery prototype; travel/progression gates and return-to-old-island reasons work.

## STAGE 14 — Transportation and travel economy

**Goal:** Make movement between islands a meaningful game system.

### 14.1 Ground vehicles
- Keep and improve cars and bikes.
- Add ownership/garage/repair/fuel as the wider economy is ready.
- Provide arcade controls first; realistic controls can be an optional preset later.

### 14.2 Sea vessels
- Small boats, skiffs, merchant ships, warships, cruisers, fortress ships and smuggler vessels as each is needed.
- Boarding, ship damage, repair, cargo and passenger seats.

### 14.3 Sky travel
- Airships, sky vessels, flying mounts and faction-specific methods where supported by the world design.

### 14.4 Public transport and escorts
- NPC-filled passenger transports; normal fare or lower-cost mercenary-traveler option with protection duty.

### 14.5 Routes and dangers
- Pirates, sea beasts, storms, corrupted waters, sky threats, regional monsters, inspections and faction-controlled routes.

### 14.6 Mount ownership and training
- Owned vs rented mounts, stables, feeding/rest if confirmed, mount stats and mount progression.

### 14.7 Travel profession integration
- Shipwright repairs ships; Airship Mechanic maintains airships; other travel roles only when their mechanics are defined.

**Acceptance:** Players can travel between built regions, own/operate the supported vehicles, encounter meaningful route dangers and take part in transport missions.

## STAGE 15 — Inventory, crafting, banking, currency and professions

**Goal:** Turn ownership and gathering into a coherent economy.

### 15.1 Inventory capacity and item model
- Weapons, ammo reserves, materials, equipment, armour, consumables, quest items, products, trade goods and currency.
- Distinguish loaded magazine from reserve ammo.
- Add capacity/weight rules once cargo and inventory design is approved.

### 15.2 Acquisition pipeline
- One item-acquisition API for loot, quest reward, merchant purchase, crafting and trade.
- Prevent catalogue entries from bypassing ownership.

### 15.3 Currency
- Copper, Silver, Gold and Platinum; 100:1 conversion from one tier to the next.
- Build safe wallet/bank transaction records.

### 15.4 Regional markets and supply/demand
- Local common resources sell cheaper near origin.
- Remote demand creates profitable trade.
- Open-sea creature materials can have broader market demand.

### 15.5 Crafting and professions
- Blacksmithing: gather/buy materials, rent/use forge, craft, repair and sell.
- Enchanting: create/use scrolls and enchant eligible gear/pets if approved.
- Shipwright and Airship Mechanic: repair/upgrade appropriate transport.
- Beast Tamer: capture/train/handle creatures.
- Beast Breeder: hatch eggs and develop traits/bloodlines.
- Merchant: buy/sell/market operations.
- Military/Mercenary/Pirate/Rogue Mercenary/Assassin: missions and reputation through their distinct institutions.

### 15.6 Profession Mastery and Prestige
- Profession Mastery measures ability/progression in a profession.
- Prestige measures wider recognition/reputation.
- Do not add separate Honor counters unless expressly approved.

### 15.7 Banks and storage
- Island banks and item storage; confirm whether the user's one-time storage payment remains the final rule.

### 15.8 Player trade, transfers and loans
- Direct player-to-player money transfers.
- Loans with terms, repayment schedule, record and safeguards against exploit loops.
- Implement only after secure transaction and persistence rules exist.

### 15.9 Apartments/housing
- Instanced rooms in shared apartment buildings.
- Scheduled rent deduction and notifications.
- Safe resting/crafting/AFK use.
- Do not turn an apartment into an unrestricted teleport point.

**Acceptance:** Every acquisition is recorded; currency cannot duplicate; crafting costs and outputs are auditable; profession progression persists; trade and storage respect capacity and ownership.

## STAGE 16 — Professions, factions, crime, infamy and law

**Goal:** Make player choices matter to the world.

### 16.1 Faction institutions and guild halls
- Military faction recruitment, ranks, missions and rewards.
- Mercenary guilds and profession guild halls.
- Separate criminal hub near corrupted waters for pirates, assassins and rogue mercenaries.

### 16.2 Profession mission systems
- Mission inbox, rank-appropriate assignments, patrol, escort, capture, delivery and participation in faction wars.
- Military rank and mercenary mission access should be driven by a clearly approved mastery/reputation model.

### 16.3 Crime rules
- Warnings/fines for minor crimes, repeated violations and immediate serious responses for specified severe actions.
- Define offences, evidence, witnesses, inspections and jurisdiction.

### 16.4 Guard escalation
- Tier 1 normal guards.
- Tier 2 sentry guards scaled to the threat/player power.
- Tier 3 royal guards for the most dangerous wanted players.
- Escape, pursuit, naval chase and flight response where valid.

### 16.5 Prestige, Infamy and bounties
- Prestige rewards meaningful achievements and respect.
- Infamy increases fear, hostility, restricted access and bounty.
- NPCs and factions react to known wanted players.

### 16.6 Prison and consequences
- Bail rules, sentence rules by crime/jurisdiction and prison activities.
- Sentence lengths must be approved before implementation; do not invent fixed real-time or in-game-time periods during coding.

**Acceptance:** The law system responds consistently; players can understand consequences; criminal and lawful careers are both viable without collapsing into a simple good/evil toggle.

## STAGE 17 — Tower story, Realm I completion and Nine Realms expansion

**Goal:** Connect the living world to the main story and long-term progression.

### 17.1 Realm I story arc
- Establish the main quest line, Veyzereth/Zeyn history, faction conflict and the reason players approach the Tower.

### 17.2 Tower floors/trials
- Build Tower progression, trials, bosses and sealed powers as distinct gameplay spaces.

### 17.3 Realm I final gates
- Ensure all Realm I regions, progression, travel, economy, story and boss gates work before Realm II opens.

### 17.4 Realm II onward
- Expand one realm at a time, reusing stable region/quest/NPC/travel systems.
- Keep the Nine Realms long-range structure; do not build all realms before Realm I quality is proven.

**Acceptance:** Realm I is a complete playable chapter; Tower progression and region gates are coherent; later realm expansion uses existing pipelines instead of duplicating systems.

## STAGE 18 — Multiplayer, authoritative backend and social systems

**Goal:** Convert local prototype systems into reliable shared-world systems.

### 18.1 Account and identity architecture
- Accounts, player identities, character records and server-side entitlements.
- Veyzereth and Fang exclusivity must be server-validated, not trusted to localStorage.

### 18.2 Server-authoritative gameplay
- Server owns damage, hit validation, inventory, currency, trades, quests, player progression and ownership.
- Client sends intent/input and renders approved state.

### 18.3 Persistence and world services
- Durable database, save migration, backup and recovery.
- World-state services for NPCs, economy, events and factions.

### 18.4 Multiplayer movement/combat
- Replication, interpolation, hit validation, lag handling, reconnect and anti-cheat boundaries.

### 18.5 Social systems
- Friends, teams, groups, team matches, trading and supported local/hotspot modes where feasible.

**Acceptance:** Two or more players can interact without client-side authority over damage, ownership or currency; reconnect and persistence tests pass; exploit-sensitive systems are server-validated.

## STAGE 19 — Final mobile experience, optimisation and release

**Goal:** Make the game stable and understandable for real players.

### 19.1 Mobile performance
- Frame-time and memory budgets, asset streaming, effects limits, animation budget and world visibility/LOD.

### 19.2 Controls and accessibility
- Contextual HUD polish, handedness, gamepad support, button sizing, safe-area layout and clear tutorials.

### 19.3 Onboarding and player support
- Tutorials, help, notification inbox, settings, save recovery and accessible feedback.

### 19.4 QA and release
- Regression tests for every stage.
- Android packaging/release plan.
- Crash/error reporting and rollback.
- Content/performance checks on low-end and mid-range phones.

**Acceptance:** Stable release candidate; all critical player paths tested; performance and recovery targets met; no known blocker in core combat, movement, inventory or world progression.

---

## 9. Recommended execution order inside the first milestone

The next work should not be “build all the flight system, sword skills, map and martial arts together.” The actual order should be:

1. **Stage 0.1–0.4:** freeze and verify the true live baseline.
2. **Stage 1.1–1.4:** fix the Jetpack mount, raise the sword, create draw/sheath animation and polish basic locomotion.
3. **Stage 2.1–2.5:** finish ground movement and the tap-to-hover/Jetpack flight controller with ascend, descend, Cruise, Burst and Land.
4. **Stage 3.1–3.9:** make the HUD contextual so the controls match the current equipment/build/vehicle/flight state.
5. **Stage 4:** stabilise the shared combat foundation.
6. **Stage 5:** complete Greatsword/Fang weapon handling and later weapon skills.
7. **Stage 6–8:** Aura/Instinct, then the martial styles and Glyphs in their designated stages.

The map, NPC population and large economy should not be mixed into the character/flight repair. The first map vertical slice begins at Stage 10, after the player systems and core gameplay foundations are stable.

---

## 10. Project rules to stop the previous cycle of rework

### Rule 1 — One sub-stage per delivery

Do not combine unrelated changes just because they are all “small.” For example, a sword-mount patch should not also change Aura drain, vehicle controls or map generation.

### Rule 2 — Say exactly what is in the package

Every delivery must list:
- Exact files changed.
- Exact features implemented.
- Features not included.
- Tests run.
- Checks not possible to run.
- Whether the result was structurally tested, simulated, visually tested or live-tested.

### Rule 3 — Do not call a hook a finished feature

A pose table is not a complete flight system. A Jetpack item record is not a finished Jetpack acquisition/equipment experience. A skill slot is not a skill. A map primitive is not a finished world. Use the status labels in this document.

### Rule 4 — Test in the deployed game

A local syntax check is not a mobile visual check. A test report must clearly separate automated checks from actual browser/phone tests. For visual features, the user should see the deployed result before the next dependent stage.

### Rule 5 — Keep a known-good rollback

Every accepted sub-stage should be restorable. Never overwrite several working modules without a baseline copy and clear diff.

### Rule 6 — Preserve the whole vision

Keep future requirements visible in this roadmap even when they are not being built yet. Do not drop cars, guns, ships, professions, NPC life, the Tower or the Nine Realms merely because the current milestone is focused on character presentation.

### Rule 7 — No invented permanent design

Where exact skill names, costs, unlock levels, prison terms, island gates or resource values remain undecided, keep them configurable or mark them awaiting approval. Do not fill gaps with generic anime-game assumptions.

---

## 11. Recommendations (not additional approved requirements)

These are recommendations to make development safer and more manageable. They are not declared approved game features until the user accepts them.

1. **Build one polished vertical slice before scaling.** Human Kingdom should contain a small but complete loop: spawn, move, interact, meet an NPC, accept a quest, fight, loot, equip an item, return and receive a reward. This tests more real systems than a huge empty map.
2. **Create a developer sandbox.** It should allow temporary spawning of test weapons, skills, vehicles and NPCs without granting those items to the real player save.
3. **Use data-driven definitions.** Weapons, martial arts, Glyphs, skills, NPCs, quests, items, recipes, professions, regions and access gates should be defined as data wherever practical.
4. **Separate simulation from rendering.** NPC schedules, trade updates, faction state and world events should not require every entity to be fully animated/rendered every frame.
5. **Set mobile performance targets early.** Streaming, LOD, draw-call limits, animation budgets and VFX cleanup are foundational for the scale of world being planned.
6. **Treat the current WebGL project as a technical proof until Stage 0.3 is passed.** The long-term MMO scope may need stronger engine/backend infrastructure. Make that decision from a real performance/architecture assessment, not from frustration or guesswork.
7. **Keep progression and economy auditable.** Every item, currency change, reward, trade, loan and crafted result should have a transaction record in the eventual authoritative backend.
8. **Delay expensive simulation features.** Ageing, births, deaths, offline NPC life, full political simulation and country leadership belong after Realm I persistence and basic NPC schedules are stable.
9. **Use explicit acceptance screenshots for visual changes.** Mount placement, animation quality, HUD arrangement and map quality should be reviewed in the actual phone build, not inferred from code.

---

## 12. Source material reviewed

The roadmap consolidates the available project material, including:

- `MASTER_ROADMAP.md` (older master roadmap; superseded by this file after user acceptance).
- `STAGES.md` and `README-STAGE-2.txt` (older short-stage/prototype notes).
- `GYLPH(1).txt` (main GYLPH systems, progression, professions, economy, travel, crime, Aura, Instinct and Glyph archive).
- `martial arts systems and more(1).docx` (long-form martial arts, M1, abilities, movement and combat specification).
- `Realm_1_Complete_World_Bible_Rewritten.pdf`.
- `Realm_Travel_System_Design_Document.pdf`.
- `Game_Combat_Design_Notes.pdf`.
- `glyph_game_design.pdf`.
- `/my game/chat gpt.txt` (separate project conversation archive and corrected combat implementation notes).
- The latest available GitHub Pages source artifact from `VEYZERETH/GYLPH-Integration-Lab`, inspected at `v0.21.1`.
- The separately stored `GYLPH_Flight_System_v0.22.0_PHONE.zip`, treated as a prepared package rather than proof of live deployment.

**Coverage note:** I searched the available project Library files and conversation exports, including the separate `/my game` archive and the major design documents. This is a consolidation of the material available to me in those sources; it cannot guarantee that every conversation ever held outside the available archive is represented.

---

## 13. Current next stage

**Next stage: Stage 0 — Project reset, audit and build discipline.**

Once that baseline is locked, the first gameplay work is **Stage 1 — Character rig, back equipment and weapon handling**, beginning with:

1. Correct Jetpack placement on the back.
2. Raise the greatsword so the hilt clears the shoulders.
3. Ensure both items can be mounted together without overlap.
4. Add the visible draw-from-back and sheath transitions.
5. Verify locomotion and animation blending on the actual device.

No new Glyph, martial-art skill, map expansion or profession system should be bundled into that first character milestone.

**This document is a plan, not a claim that these future stages have already been implemented.**
