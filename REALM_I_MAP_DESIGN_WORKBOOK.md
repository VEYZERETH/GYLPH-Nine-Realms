# GYLPH — Realm I Map Design Workbook

**Document:** Stage 3 — World Design and Macro-Geography  
**Status:** Working design canvas; not final canon  
**Revision:** 0.1  
**Purpose:** Prepare the Realm I world map and the first Human Kingdom region without inventing unsupported geography.

> This workbook is a planning sheet. It does not authorise runtime terrain construction, map coordinates, island positions, or new lore. Confirmed facts, unresolved questions, and recommendations are kept separate.

---

## 1. How this workbook is governed

Follow this order whenever sources disagree:

1. The owner's latest direct instruction or correction.
2. `BUILD_SEQUENCE.md` — the approved production order.
3. `PROJECT_DECISION_REGISTER.md` — approved and unresolved decisions.
4. `REALM_I_GEOGRAPHY_REGISTER.md` — known locations and supported relationships.
5. `PROJECT_VISION.md` and the detailed world/source documents.
6. Older notes and prototype code.
7. Assistant recommendations, which remain proposals until accepted.

Do not treat an existing prototype, placeholder, sketch, or suggested arrangement as established world canon.

### Stage boundary

Stage 3 is a design and reconciliation stage. It must produce an approved geography plan before final map construction. The Human Kingdom's substantial playable-world implementation belongs to the later world-building stage in `BUILD_SEQUENCE.md`.

The workbook may be prepared as design work, but map implementation must not bypass the Stage 2 player-movement and camera acceptance gate. On the inspected `main` branch, the newer collision module is not present; do not describe jump, fall, landing, and collision foundations as complete until the committed code and deployed phone test demonstrate them.

---

## 2. Confirmed Realm I macro concept

The following high-level facts are established:

- Realm I is a large ocean-and-islands world.
- The central Tower is a major landmark and a defining anchor of the Realm I world.
- Large separated islands and regions are surrounded by dangerous waters and travel corridors.
- The wider world includes settlements, faction territories, wilderness, ruins, corrupted areas, Dead Zones, dungeons, sea threats, and dangerous routes.
- The Human Kingdom is the first substantial playable-region target. It must fit into the larger Tower-centred world; it is not the whole world.
- Travel is part of gameplay. Sea, ground, and sky routes have different vehicles, hazards, access rules, and progression.

**Not established yet:** final compass orientation, exact coordinates, distances, island dimensions, coastlines, the spacing of regions, or a complete route network.

---

## 3. Location and landform register

Use this table as the map's working inventory. “Unplaced” means that a location may be real and approved in the setting while its map position remains undecided.

| Location | Supported identity / facts | Known local relationship | Placement status |
|---|---|---|---|
| Central Tower | Central landmark and prison/trial structure | Central anchor of the Realm I macro concept | Centrality is established; exact surrounding geography and dimensions are open |
| Human Kingdom | First substantial playable region; royal capital/castle, districts, walls/gates, streets, services, soldiers and guards | Must fit the wider Tower-centred world | Unplaced; coastline, island status, neighbouring regions and capital layout need design |
| Crimson Dominion | Large volcanic island; homeland associated with Fireborn and Dwarves; colossal volcano toward the far edge; lava reaches the ocean; Great Forge partly built into the volcano | Praetor fortress is near the Dominion; a beginner forest/hunting area lies between | Island identity and local relationships established; global position unplaced |
| Praetor martial fortress | Martial fortress near the Crimson Dominion | Beginner forest/hunting area lies between the fortress and Dominion | Local relationship established; exact site and global position unplaced |
| Skylands | Formerly one large floating landmass, shattered into floating islands linked by enormous chains; upper islands associated with Angel and Cyborg populations; ruins/corrupted battlefields below; one island is missing with a broken chain hanging down | Pyramid Prison of Kyel is on the highest island | Floating-island identity and internal facts established; global placement, heights, count and routes unplaced |
| Marine Kingdom / Marine Territory | Underwater city inside a protective bubble; quiet fog-covered surface dock; giant whirlpool entry; old underwater ruins, trenches and sea threats outside the protected city; River of Time passes through the city | Surface dock connects to the underwater city through the whirlpool | Name equivalence needs a decision; exact sea location, depth and layout unplaced |
| Origin | Named Realm I progression location | No safe adjacency established | Type and placement unconfirmed |
| The Badlands | Named Realm I progression location | No safe adjacency established | Type and placement unconfirmed |
| The Living Wake | Named Realm I progression location | No safe adjacency established | Type and placement unconfirmed |
| Upper Skylands | Named separately in some source material | May be an altitude layer or distinct location | Relationship to Skylands needs a decision |
| Forgefall Expanse | Named Realm I progression location | Possible relationship to the Great Forge / Crimson Dominion is not settled | Type and placement unconfirmed |

Do not mark an unplaced entry as an island, city, territory, district, or biome until the source material or the owner confirms its category.

---

## 4. Relationships that may be preserved on draft diagrams

These relationships are supported and may be shown without adding compass directions or distances:

1. **Crimson Dominion cluster:** Crimson Dominion — beginner forest/hunting area — Praetor martial fortress. The fortress is near the Dominion; the forest lies between them.
2. **Great Forge:** Built partly into the colossal volcano on the Crimson Dominion.
3. **Skylands vertical structure:** floating islands connected by huge chains; the Pyramid Prison of Kyel is on the highest island; one island is missing and its chain is broken.
4. **Marine access structure:** surface dock settlement — giant whirlpool — protected underwater city. Ruins and trenches lie beyond the protective bubble.
5. **Tower:** central world landmark. The precise positions of surrounding regions remain open.

A diagram may show these as relationship clusters. Do not add north/south/east/west, distances, scale, or exact coordinates until those decisions are made.

---

## 5. Map layers to design separately

Keep the design separated into layers so a change to one map type does not silently change another.

| Layer | Purpose | Stage 3 output |
|---|---|---|
| Realm I macro geography | Overall world silhouette, oceans, Tower and major regions | Approved topology diagram; positions only where supported or approved |
| Location taxonomy | Classify islands, floating groups, cities, territories, subregions and landmarks | Canonical location list with stable IDs and types |
| Regional geography | Coastlines, terrain regions, internal landmarks and settlements | Human Kingdom regional plan first; other regions remain at their agreed detail level |
| Vertical geography | Skylands altitude, underwater depth, volcano elevation and other vertical layers | Vertical relationships and access points |
| Travel topology | Sea, ground and air routes, hazards, access and unlock conditions | Route relationship plan; no fabricated travel times |
| Player-facing navigation | World map, local maps, minimap, labels and discovery state | Requirements only; UI implementation stays in its later stage |

---

## 6. Blank macro-map planning canvas

Do not fill these fields by guessing. Complete them during the Stage 3 design review.

| Decision | Current entry | Owner decision / source |
|---|---|---|
| Map orientation (which direction is up) | OPEN | |
| Macro-map projection / drawing style | OPEN | |
| Coordinate origin | OPEN | |
| World-unit and display-scale relationship | OPEN | |
| Tower footprint and surrounding restricted area | OPEN | |
| Human Kingdom landform and position | UNPLACED | |
| Crimson Dominion landform and position | UNPLACED | |
| Skylands group position and altitude | UNPLACED | |
| Marine region position and depth | UNPLACED | |
| Origin classification and position | OPEN | |
| Badlands classification and position | OPEN | |
| Living Wake classification and position | OPEN | |
| Upper Skylands relationship | OPEN | |
| Forgefall Expanse relationship | OPEN | |
| Major sea lanes and dangerous waters | OPEN | |
| Realm I outer boundary / map edge | OPEN | |

### Coordinate worksheet

When a coordinate convention has been approved, record positions here. Until then, leave the coordinate cells blank.

| Stable location ID | Canonical name | X | Y / height / depth | Z | Confidence / approval |
|---|---|---:|---:|---:|---|
| tower.central | Central Tower | — | — | — | Central anchor; coordinates not assigned |
| kingdom.human | Human Kingdom | — | — | — | Unplaced |
| dominion.crimson | Crimson Dominion | — | — | — | Unplaced |
| fortress.praetor | Praetor martial fortress | — | — | — | Relative relationship only |
| skylands.group | Skylands | — | — | — | Unplaced |
| marine.city | Marine underwater city | — | — | — | Unplaced |
| region.origin | Origin | — | — | — | Classification unresolved |
| region.badlands | The Badlands | — | — | — | Classification unresolved |
| region.living-wake | The Living Wake | — | — | — | Classification unresolved |
| skylands.upper | Upper Skylands | — | — | — | Relationship unresolved |
| region.forgefall | Forgefall Expanse | — | — | — | Relationship unresolved |

Stable IDs are proposed working identifiers for documentation and data consistency; they are not visible in-game names and do not settle location classification.

---

## 7. Human Kingdom regional planning canvas

The Human Kingdom is the first substantial playable slice. Plan it as a region within Realm I, not as a disconnected starter arena.

### Required high-level anchors

- A major royal capital with a castle / royal seat.
- Defensible walls and gates.
- Multiple believable districts connected by streets and routes.
- Soldiers, guards, services, and useful points of interest.
- Surrounding explorable territory so the capital has a meaningful approach and context.
- A clear relationship to the Realm I macro map and its travel network.

### Blank regional layout

| Element | Requirement / design question | Draft placement |
|---|---|---|
| Coastline / landform | Island or mainland status and shape require confirmation | OPEN |
| Capital and royal castle | Major landmark and civic centre | OPEN |
| Outer walls and gates | Defensive perimeter and controlled entrances | OPEN |
| Main approach roads | Connect the capital to its wider region | OPEN |
| District boundaries | Define distinct areas without inventing names prematurely | OPEN |
| Barracks / guard presence | Support the documented military and guard presence | OPEN |
| Markets and services | Place only the services confirmed for the first slice | OPEN |
| Residential areas | Establish believable settlement structure | OPEN |
| Countryside / wilderness | Give the capital a surrounding explorable region | OPEN |
| Ports / docks | Required only after coast and travel decisions are settled | OPEN |
| Dungeons / ruins / special sites | Add only when supported by the world design and approved | OPEN |

### Human Kingdom review questions

- Is the Human Kingdom located on a large island, a section of a larger landmass, or another form of territory?
- What is its approved relationship to the Central Tower?
- Which coastline or sea approach should players encounter first?
- Where do the royal capital and castle sit in relation to the gates, districts, and surrounding countryside?
- Which locations are required for the first playable loop, and which belong to later expansion?

Do not answer these questions by treating a recommendation as canon.

---

## 8. Travel and navigation planning

Travel routes must connect approved places and preserve the danger and scale of the setting.

### Route categories

- **Sea:** vessels and sea routes, with possible pirates, sea beasts, storms, corrupted waters and faction threats.
- **Ground:** roads, mounts, wagons, caravans and regional paths.
- **Sky:** airships, flying ships, flying mounts and sky routes where the geography supports them.
- **Special access:** the Marine whirlpool and other source-supported entry points or progression gates.

### Route record template

| Route ID | From | To | Mode | Known hazards | Access / unlock | Status |
|---|---|---|---|---|---|---|
| route.marine.whirlpool | Surface dock | Marine underwater city | Special / underwater access | Outer sea and underwater hazards | Whirlpool entry is documented | Relationship known; route dimensions open |
| — | — | — | — | — | — | Not yet designed |

Do not invent route lengths, travel durations, costs, safe zones, unlock levels or vehicle availability.

---

## 9. Recommendations — not approved canon

These are production recommendations only. They require the owner's acceptance before becoming requirements.

1. Keep the canonical geography as structured data (stable location IDs, types, relationships and approval status) separately from its visual map drawing.
2. Use a simple relationship/topology diagram before drawing detailed coastlines. This makes contradictory placement easier to spot.
3. Use a separate vertical cross-section for Skylands and the Marine underwater city; a flat map alone cannot communicate their height and depth relationships well.
4. Approve the macro-map first, then the Human Kingdom regional map, then the capital/district map.
5. Keep runtime terrain, world streaming, minimaps and map UI out of this design workbook until their scheduled stages.

---

## 10. Stage 3 decision log

Add decisions here only after the owner confirms them or a source clearly establishes them.

| Decision ID | Topic | Decision | Source / date | Status |
|---|---|---|---|---|
| MAP-001 | Realm I macro concept | Ocean-and-islands world with central Tower | Existing approved world documents | APPROVED |
| MAP-002 | First playable region | Human Kingdom is the first substantial vertical slice | `BUILD_SEQUENCE.md`, project vision | APPROVED |
| MAP-003 | Exact global placements | No final coordinate-locked placement is established for every region | `REALM_I_GEOGRAPHY_REGISTER.md` | OPEN |
| MAP-004 | Marine Kingdom / Marine Territory naming | Determine whether the two names refer to one canonical location | Geography register | NEEDS DECISION |
| MAP-005 | Skylands / Upper Skylands relationship | Determine whether Upper Skylands is a layer or separate location | Geography register | NEEDS DECISION |
| MAP-006 | Origin / Badlands / Living Wake / Forgefall taxonomy | Determine each location's type and relationships | Geography register | NEEDS DECISION |

---

## 11. Stage 3 completion checklist

Stage 3 is ready for approval only when:

- [ ] All Realm I names are reconciled and each location has a canonical type.
- [ ] Confirmed local relationships are preserved without unsupported additions.
- [ ] The macro-map arrangement has been reviewed and approved by the owner.
- [ ] The coordinate/orientation/scale convention is documented, or intentionally deferred with a clear reason.
- [ ] Human Kingdom's place in the wider world is approved.
- [ ] Human Kingdom regional layout requirements and open decisions are recorded.
- [ ] Travel topology is consistent with the approved geography.
- [ ] Unresolved items remain visibly marked instead of being silently guessed.
- [ ] The owner accepts the Stage 3 design package before final map construction proceeds.

### Expected Stage 3 outputs

1. Canonical Realm I geography and location taxonomy.
2. Approved macro-map diagram and relationship graph.
3. Documented coordinate, orientation and scale convention, if required for the next production stage.
4. Human Kingdom regional map brief.
5. Human Kingdom capital/district planning brief.
6. Updated `REALM_I_GEOGRAPHY_REGISTER.md` and `PROJECT_DECISION_REGISTER.md`.

**Final rule:** A map sketch is not final canon; a geography document is not a playable map; and a playable map is not accepted until it has been tested in the deployed game on the target device.
