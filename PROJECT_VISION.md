# GYLPH — Project Vision and Design Rules

## 1. Game identity

GYLPH (also discussed in the wider story as **The Nine Realms**) is a large fantasy open-world action RPG/MMO. The GTA comparison is about breadth of world activity—exploration, transport, NPC life, vehicles, economy, crime and freedom—not copying GTA's setting or identity. GYLPH's own identity comes from its factions, races, Glyphs, martial arts, weapons, Aura, Instinct, Tower and Nine Realms story.

The long-term world is enormous, ocean-centred and made of separated islands/regions, with the Tower as a major central landmark. Realm I must become coherent and enjoyable before expanding into later realms. The first build is a manageable **Human Kingdom vertical slice**, including a substantial royal capital/castle, districts, soldiers and nearby explorable territory—not a tiny test platform pretending to be the whole world.

## 2. Character and ownership

- Keep the current approved GLB character as the starting visual asset; do not revert to the older rig.
- The hilt of Veyzereth's Fang / the greatsword should sit above the shoulders, with the blade carried diagonally down the back.
- The Jetpack belongs on the character's back as an actual equipped back-slot item. It must coexist with the sword mount without clipping.
- Switching to melee should play a clear draw-from-back animation; switching away should return the weapon to its back mount with a sheath animation.
- Veyzereth is the unique signature character in the current prototype/lore context. Veyzereth's Fang is exclusive, bound, non-tradeable and cannot be sold, crafted by others, removed or equipped by another player. Future multiplayer enforcement must be server-side.
- Character movement should feel human and responsive. Greatsword attacks may retain weight, but the user wants movement and attack transitions tuned somewhat faster without making the weapon feel weightless.

## 3. Three separate combat pillars

The combat architecture must select the actual player build and must not show a generic fighting stance or generic attack profile when no such combat style is equipped.

### Glyph users

Elemental/supernatural combat with ten currently documented Glyph identities:
Fire, Water, Wind, Lightning, Earth, Gravity, Shadow, Magma, Light and Dark. Each Glyph needs its own attack behaviour, M1 profile, skills, movement/flight, VFX, strengths, weaknesses and ultimate framework. Do not simply recolour one shared attack set. Do not invent undocumented full skill kits for Glyphs where the source material is incomplete.

### Martial artists

Physical hand-to-hand technique, stance, timing, spacing, combos, counters and movement. Aura enhances this pillar; it does not turn every martial art into an elemental spell set.

Three fully described styles are authoritative for the first martial-arts implementation:

- **Tiger Fist:** aggressive predator-style rushdown; Left Claw Strike, Right Claw Strike, Double Claw Rake, Rising Roundhouse, Axe Kick Slam. Skills: Predator Barrage, Tiger Spin Kick, Power Punch, Predator Step, Primal Rage and a mouth-fired compressed-force ultimate (final name still open). Physical identity, bleed/momentum and feral movement must remain distinct.
- **Deadly Steps:** precision, speed, evasive footwork and leg-based attacks; Right Side Kick, Left Straight Kick, Mid Spinning Kick, Full Roundhouse, Axe Kick Slam. Skills: Mirage Barrage, Tempest Break, Crescent Drive, Phantom Step, Godspeed Rhythm and Severing Moon. Signature stance has hands behind the back; movement uses acceleration/afterimages rather than literal teleporting.
- **Iron Body:** heavy impact, defence, disruption and durability; Right Hook, Left Hook, Right Hook, Left Elbow, Spinning Right Elbow. Skills: Titan Breaker, Seismic Heel, Heaven Splitter, Earthbound Leap, Unmovable and Mountain Funeral. The boulder ultimate must remain a physical piece of terrain.

One martial art is equipped at a time. Switching styles happens through appropriate trainers, not a free mid-combat inventory swap. Each style has its own passive, six skill slots, movement identity, Aura enhancements, strengths and weaknesses. Do not create additional full martial arts without approval.

### Weapon users

Weapon combat is its own pillar: weapon-specific stance, cadence, range, reach, technique, defence and mastery. Families documented include longswords, dual swords, greatswords, Giant Arks, Double Arks, spears and guns. Weapon skills belong to weapon families; mastery passives belong to the player. Compatible Aura/Glyph infusions may modify a weapon skill without erasing its identity. Exact weapon slots/loadout rules should be resolved in the design decision register before final implementation.

## 4. Resources and power systems

Keep resources distinct:

- Health.
- Physical Energy / stamina for physical actions, movement and non-Aura techniques.
- Aura resource for Aura-enhanced techniques, Aura flight and related overdrive.
- Instinct charges for limited awareness/dodge functions.
- Jetpack fuel for equipment-driven flight.
- Glyph/element ability energy where the selected design requires a separate pool.

Do not silently combine Aura, physical stamina, Glyph energy and Jetpack fuel into one bar.

### Aura

Aura has three states:
1. Dormant — invisible, no drain.
2. Active — controlled visible amplification, stronger attack weight/defence/knockback resistance and compatible techniques.
3. Pressure — high-drain overdrive with burnout and temporary consequences.

Aura should amplify martial/weapon identity through pressure, force, speed, intimidation and controlled visuals. Style-specific presentation matters: Tiger Fist claw pressure; Deadly Steps kinetic afterimages; Iron Body dense impact absorption. The source archive contains conflicting decisions about whether Aura colours are mechanical or primarily prestige/visual. Keep that configurable until formally settled.

### Instinct

Instinct is a manually activated, limited defensive/perception system—not invulnerability. V1 Awareness and V2 Perception are planned; V3 remains a future concept. AoE, multi-hit, heavy pressure, stun, guard break and environmental hazards may counter it. The maximum charge count and some progression numbers conflict in older material; keep them configurable until confirmed.

### Flight

Flight types must remain distinct:
- Aura flight for eligible Aura users.
- Glyph flight/movement according to each Glyph's own design (for example, Fire's aggressive flame propulsion, Water's free-flowing bubble, Wind's tornado lift, Lightning's straight-line transportation).
- Jetpack flight from acquired/equipped back equipment with its own fuel.
- Martial movement abilities remain the martial art's own techniques; they must not be converted into Aura/Glyph flight.

The desired basic flight interaction is that choosing Hover Flight or Jetpack flight initiates flight, with clear ascend/descend/steer/land controls. The final mobile control layout must be designed and tested, not improvised by adding more permanent buttons.

## 5. Combat rules

- Standard guard break is based on five qualifying blocked hits in the latest corrected combat notes; keep guard capacity, full guard-drain skills, unblockables and perfect block as separate mechanics.
- Perfect block rewards precise timing but does not nullify every ultimate.
- Parry is a compatible close-combat clash with tight timing, knockback/reset and a short stun; it is not a universal damage-negation button.
- Beam clashes are only for compatible ranged attacks. Equal/near-equal clashes may use a short controlled struggle; level/mastery/skill tier/energy and small elemental modifiers affect the result. No endless button mashing.
- Longer combos receive controlled damage/stun scaling; aerial movement, downslams, hit reactions and recovery states need explicit rules.
- Client animations are presentation only. In a networked build, the server validates attacks, hit windows, damage, cooldowns and state.

## 6. Inventory, equipment and economy

The catalogue is not ownership. Weapons/items must be acquired through permitted sources such as purchase, crafting, quest rewards or loot, then stored as owned items. Only equipped weapons are carried/usable. The general inventory will eventually include weapons, ammunition/reserves, materials/parts (including screws), armour, equipment, consumables, trade goods, products, currency and quest items.

Jetpack is a real acquired/equipped back-slot item, not a free ability. The inventory/equipment architecture must support bank storage, cargo, item identity, quality/durability and migration as the economy grows.

Economy notes include copper/silver/gold/platinum coins at 100:1 conversion between adjacent tiers, regional supply/demand differences for island-specific resources, more universal value for dangerous open-sea/sky creature materials, limited personal carrying capacity, ship cargo, banks, player-to-player transfers and loans. Those systems should be built only after a stable item/currency ledger exists.

## 7. World, professions and daily life

Long-term Realm I plans include the Human Kingdom, Crimson Dominion, Skylands/Upper Skylands, Marine Kingdom, Origin, Badlands, Living Wake, Forgefall and other documented regions. Exact names, faction control, starting race areas and progression/quest gates must be reconciled into one world bible before map production. Avoid mixing similar but inconsistent location names from different drafts.

World travel is gameplay: boats, personal/public/merchant/faction ships, ground transport, airships, mounts and dangerous routes. Keep useful vehicle/gun prototype assets for later integration, but do not let them define the whole game.

The world should contain persistent-role NPCs (civilian, merchant, trainer, guard, military, pirate, criminal, faction member, quest giver and boss); NPC memory/reactions and daily life can be phased in. Buildings need usable interiors and furniture interactions such as sitting, resting/lying on beds, using shops/services and apartments. Rented apartments can provide a safe personal interior/AFK location; banks are a separate permanent item-storage service; teleportation centres are expensive and progression-gated after travel/quest access.

Professions are life paths, not combat classes. Documented professions include faction military, blacksmith, shipwright, ship/airship mechanic, beast tamer, beast breeder, merchant, mercenary, pirate, rogue mercenary, assassin and enchanter. Professional mastery, profession rank, general Prestige and criminal Infamy must remain distinct concepts unless a later approved decision merges them. Military rank/pay/mission access, pirate/assassin guilds, public guild halls, and notification-box contracts are planned.

Crime/law includes warning/fines for lesser offences, repeat-offence escalation, immediate severe response for specified murder/abuse cases, guard tiers, warrants/bounties, faction-specific jurisdiction and jail/bail rules. The exact sentences and thresholds remain balance tasks, not hard-coded guesses.

## 8. Mobile controls and usability

Only relevant controls should be visible for the current state/build:
- Exploration: movement, interaction, inventory/map as appropriate.
- Firearm equipped: aim/fire/reload/switch and firearm-related controls.
- Melee weapon equipped: melee/weapon skills/guard/parry; no firearm controls unless a compatible firearm is equipped and selected.
- Martial art selected: that style's M1 and skill controls; no martial stance if no martial art is equipped.
- Glyph selected: that Glyph's own M1/skills/movement.
- Flight active: relevant ascend/descend/steer/land controls.
- Vehicle occupied: driving controls only, plus valid exit/vehicle actions.

Controls must remain reachable on portrait and landscape Android, support adjustable layout and avoid a crowded permanent HUD.

## 9. Development workflow

The developer/user primarily uploads from an Android phone. Every implementation delivery must contain actual replacement source files at exact repository paths, a short upload guide, version/cache updates where needed and a report of exactly what was and was not tested. Do not deliver installer-only ZIPs, guessed anchors or patch scripts. Do not ask the user to use PowerShell, terminal or local Git.

No feature is “done” because code was written. Completion requires tests and an in-game check appropriate to that feature. A syntax/unit check is not a substitute for a real mobile visual test.
