# Chapter map

Every chapter of the game: where it sits in `index.html`, what it does, the numbers that are safe to tweak, and every function in it with a one-line note. Made by `python3 tools/chapter_map.py`.

**How to use it:** find the chapter, open its file in `src/` (or jump to the line in `index.html`) and look for the `CHAPTER` box at the top. Functions have a `//` note just above them.

**After changing a number:** if you edited `index.html`, run `python3 tools/build.py split`. If you edited a file in `src/`, run `python3 tools/build.py`. Then open `index.html` in a browser to test.

| Chapter | File | Lines in index.html |
|---|---|---|
| [SIM 1 · Basics](#sim-1--basics) | `src/js/sim/01-core.js` | 613 to 681 |
| [SIM 2 · Units, civs and buildings](#sim-2--units-civs-and-buildings) | `src/js/sim/02-units-buildings.js` | 682 to 840 |
| [SIM 3 · Ages, resources, AI difficulty, maps](#sim-3--ages-resources-ai-difficulty-maps) | `src/js/sim/03-ages-resources-ai-maps.js` | 841 to 969 |
| [SIM 4 · Starting a game](#sim-4--starting-a-game) | `src/js/sim/04-game-setup.js` | 970 to 1416 |
| [SIM 5 · Units, costs and ages](#sim-5--units-costs-and-ages) | `src/js/sim/05-entities-ages.js` | 1417 to 1644 |
| [SIM 6 · Finding the way](#sim-6--finding-the-way) | `src/js/sim/06-paths-and-searching.js` | 1645 to 1826 |
| [SIM 7 · Orders](#sim-7--orders) | `src/js/sim/07-orders.js` | 1827 to 2181 |
| [SIM 8 · Building and training](#sim-8--building-and-training) | `src/js/sim/08-building-training.js` | 2182 to 2396 |
| [SIM 9 · Every tick: buildings, soldiers, fire](#sim-9--every-tick-buildings-soldiers-fire) | `src/js/sim/09-every-tick.js` | 2397 to 2879 |
| [SIM 10 · Gathering, repairing, damage](#sim-10--gathering-repairing-damage) | `src/js/sim/10-gather-repair-damage.js` | 2880 to 3223 |
| [SIM 11 · What you tapped, and the enemy AI](#sim-11--what-you-tapped-and-the-enemy-ai) | `src/js/sim/11-enemy-ai.js` | 3224 to 3508 |
| [ART 1 · Drawing basics](#art-1--drawing-basics) | `src/js/art/01-core.js` | 3509 to 3578 |
| [ART 2 · People](#art-2--people) | `src/js/art/02-people.js` | 3579 to 3791 |
| [ART 3 · Nature](#art-3--nature) | `src/js/art/03-nature.js` | 3792 to 3838 |
| [ART 4 · Ships](#art-4--ships) | `src/js/art/04-ships.js` | 3839 to 4014 |
| [ART 5 · Melaka and Majapahit buildings](#art-5--melaka-and-majapahit-buildings) | `src/js/art/05-melaka-majapahit-buildings.js` | 4015 to 4342 |
| [ART 6 · Ayutthaya](#art-6--ayutthaya) | `src/js/art/06-ayutthaya.js` | 4343 to 5253 |
| [ART 7 · Soldiers through the ages](#art-7--soldiers-through-the-ages) | `src/js/art/07-age-looks.js` | 5254 to 5598 |
| [ART 8 · Shared buildings and walls](#art-8--shared-buildings-and-walls) | `src/js/art/08-shared-buildings.js` | 5599 to 5820 |
| [ART 9 · Icons](#art-9--icons) | `src/js/art/09-icons.js` | 5821 to 5864 |
| [ART 10 · Ground](#art-10--ground) | `src/js/art/10-terrain.js` | 5865 to 5956 |
| [SCREEN 1 · Screen, camera, fog](#screen-1--screen-camera-fog) | `src/js/ui/01-screen-camera-fog.js` | 5957 to 6077 |
| [SCREEN 2 · Drawing the battlefield](#screen-2--drawing-the-battlefield) | `src/js/ui/02-drawing.js` | 6078 to 6578 |
| [SCREEN 3 · Selecting and giving orders](#screen-3--selecting-and-giving-orders) | `src/js/ui/03-selecting.js` | 6579 to 6782 |
| [SCREEN 4 · Touch, mouse and keys](#screen-4--touch-mouse-and-keys) | `src/js/ui/04-touch-mouse-keys.js` | 6783 to 6913 |
| [SCREEN 5 · Action panel](#screen-5--action-panel) | `src/js/ui/05-action-panel.js` | 6914 to 7150 |
| [SCREEN 6 · Top bar, game flow and saves](#screen-6--top-bar-game-flow-and-saves) | `src/js/ui/06-hud-saves.js` | 7151 to 7287 |
| [SCREEN 7 · Menus and encyclopedia](#screen-7--menus-and-encyclopedia) | `src/js/ui/07-menus-encyclopedia.js` | 7288 to 7692 |
| [SCREEN 8 · Sound](#screen-8--sound) | `src/js/ui/08-sound.js` | 7693 to 7949 |
| [SCREEN 9 · Main loop](#screen-9--main-loop) | `src/js/ui/09-main-loop.js` | 7950 to 7990 |
| [EXTRA 1 · Calm map look and new maps](#extra-1--calm-map-look-and-new-maps) | `src/js/extras/01-maps.js` | 7991 to 8519 |
| [EXTRA 2 · Animals and kerbau](#extra-2--animals-and-kerbau) | `src/js/extras/02-animals-kerbau.js` | 8520 to 9010 |
| [EXTRA 3 · Smarter AI](#extra-3--smarter-ai) | `src/js/extras/03-ai-plus.js` | 9011 to 9058 |
| [EXTRA 4 · Groups, facing and taps](#extra-4--groups-facing-and-taps) | `src/js/extras/04-groups-facing-taps.js` | 9059 to 9305 |
| [EXTRA 5 · Compact screen](#extra-5--compact-screen) | `src/js/extras/05-compact-hud.js` | 9306 to 9430 |
| [EXTRA 6 · Base footprints, wading, wet ports, house drop-off](#extra-6--base-footprints-wading-wet-ports-house-drop-off) | `src/js/extras/06-footprint-wading.js` | 9431 to 9478 |
| [EXTRA 7 · Fire Arrows research](#extra-7--fire-arrows-research) | `src/js/extras/07-fire-arrows.js` | 9479 to 9545 |
| [EXTRA 8 · Khmer](#extra-8--khmer) | `src/js/extras/08-khmer.js` | 9546 to 11883 |
| [EXTRA 9 · The computer's Ayutthaya households](#extra-9--the-computers-ayutthaya-households) | `src/js/extras/09-ai-households.js` | 11884 to 11958 |
| [EXTRA 10 · Computer-player fixes](#extra-10--computer-player-fixes) | `src/js/extras/10-ai-fixes.js` | 11959 to 12063 |
| [EXTRA 11 · Rowing oars](#extra-11--rowing-oars) | `src/js/extras/11-oar-animation.js   (drafted by the demos thread, added in v0.9.53)` | 12064 to 12085 |
| Styles | `src/css/game.css` | inside `<style>` |
| Page layout (menus, HUD) | `src/index.html` | outside the script and styles |

## SIM 1 · Basics

`src/js/sim/01-core.js` · lines 613 to 681

Map size, tile types, saving helpers and random numbers. Everything in the SIM chapters is the game rules only: no drawing, so it can run in tests.

**Things you can tweak**

- W, H: map size in tiles (96 x 72). Missions change it in their own build.
- MAXPOP: population cap (100).
- STEP: the game ticks 30 times a second. Leave it.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `snapEnc` | 637 | Sets, Maps and typed arrays survive JSON as tagged objects |
| `snapDec` | 644 | turn saved data back into Sets, Maps and arrays |
| `mulberry32` | 653 | the seeded random number maker (same seed = same map) |
| `hash2` | 664 | a fixed pseudo-random number for a tile |
| `vnoise` | 671 | smooth noise for map shapes |
| `fbm` | 678 | layered noise for natural-looking coasts and woods |

## SIM 2 · Units, civs and buildings

`src/js/sim/02-units-buildings.js` · lines 682 to 840

The big tables. UD lists every unit, BD every building. Each civ's names and bonuses live here too.

**Things you can tweak**

- UD.<unit>: hp, spd (tiles/s), atk, rng (range in tiles), rate (seconds between hits), ma/pa (melee/pierce armour), sight, cost, time (seconds to train), bonus (extra damage vs a class).
- BD.<building>: hp, size (tiles), cost, time, pop (housing), train (what it makes), atk (towers).
- TEAMMOD: per-civ multipliers (Majapahit: hp 0.92, speed 1.12, cost 0.85, armour -1).
- NAVMOD: Majapahit ship multipliers. MEL_LEVY: Melaka land soldiers' price (0.9 = 10% off).
- BURN / BURNMAT: how fast fire hurts and burns per civ's building material.
- CIV_NAMES / BRIEF: the local names and the short help text on buttons.
- TRADE, HOUSEHOLD, FISH_RATE, TRIBUTE, WALL_MAX, RAFT: trade gold, Ayutthaya household food, Majapahit tribute, longest wall drag, fire raft cooldown.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `CV` | 733 | which civ a team plays (0 Melaka, 1 Majapahit, 3 Ayutthaya) |
| `CI` | 738 | which column of a [Melaka, Majapahit, Ayutthaya, Khmer] table to read |
| `civOk` | 740 | can this civ use this unit or building? |
| `civEntry` | 778 | the civ's name entry for a unit or building |
| `civRole` | 780 | the English role name ("Spearman") |
| `civName` | 782 | the local name ("Tombak Warrior") |
| `shortName` | 784 | the short button label |
| `enName` | 800 | the English name, when the local name differs from it |
| `btnName` | 802 | button text: local name with (English) under it |
| `fullName` | 804 | "Local name (English)" |

## SIM 3 · Ages, resources, AI difficulty, maps

`src/js/sim/03-ages-resources-ai-maps.js` · lines 841 to 969

The four ages, gunpowder rules, how much each tree/bush/gold holds, AI difficulty, and the skirmish map layouts.

**Things you can tweak**

- AGE_TABLE: cost, research time, Town Centre hp and needed buildings per age. AGE_START_BONUS: resources for Start in.
- ARCHER_LINE: what each civ's archer becomes in each age.
- GUN: gun armour-pierce and the stand-still bonus. SKIRM_PSN / SUMPIT_PSN: poison damage.
- NK: resource amounts and gather speed (tree 200 wood, berry 250, gold 1000, fish 400).
- FARM_RATE, FARM_ENDLESS: farm speed, and whether farms run out.
- DIFF: AI per difficulty. wave0 = quiet start (s), gap = least time between attacks, base/grow = attack size, vil = AI villagers.
- MAPDEF: each skirmish map's starts, gold, deer and village spots.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `lineKind` | 895 | which archer-line unit a civ gets in an age |
| `ageFits` | 897 | is this unit allowed in this age? |
| `costWords` | 899 | cost as words ("50 food, 20 gold") |
| `rectOfTiles` | 950 | a rectangle from tile corners |
| `rectDist` | 952 | distance from a point to a rectangle |

## SIM 4 · Starting a game

`src/js/sim/04-game-setup.js` · lines 970 to 1416

The Game class begins here. Makes the map (genMap, rivers, islands), thins trees (openWoods), places villages, bases and resources (populate), and saves/loads (snapshot).

**Things you can tweak**

- populate(): what each side starts with and where resources go.
- openWoods(): how many trees get cleared. Missions turn it off.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `init` | 979 | ======================= setup ======================= |
| `openWoods` | 1016 | thin the woods so nothing gets trapped: no one-tile squeezes between trees, and no little clearings walled in by trees (a kerbau or deer could spawn in one... |
| `reserveRoute` | 1068 | keep a road clear of trees |
| `inb` | 1090 | is this tile inside the map? |
| `computeRegions` | 1092 | land masses: every land tile gets the number of the island (or river bank) it sits on |
| `regionAt` | 1110 | which island or river bank a point is on |
| `coastNear` | 1112 | a dry tile on the shore near (x, y), at least 5 tiles out: where a base's port road goes |
| `snapshot` | 1126 | Everything that can't be rebuilt goes into a plain JSON object. Lookup tables (byId, the spatial hash, path scratch, claims) and short-lived effects are... |
| `genMap` | 1153 | make the land, water and cliffs for a skirmish map |
| `genRiverlands` | 1218 | Riverlands: four rivers that meet in the middle; sandy fords are the only dry crossings |
| `genIslands` | 1242 | Big Islands: four large islands, one for each side and two to fight over, with deep channels between |
| `landConnected` | 1253 | can you walk from A to B? |
| `isLand` | 1268 | is the tile land? |
| `isWater` | 1270 | is the tile water? |
| `freeTile` | 1272 | is the tile empty land? |
| `addNode` | 1275 | put a tree, bush, gold or fish on the map |
| `removeNode` | 1284 | remove a used-up resource |
| `populate` | 1291 | place bases, villagers, resources and villages at the start |
| `addVillage` | 1384 | place a neutral Orang Laut village with its landing |
| `siteAt` | 1415 | the free village landing whose corner is at (tx, ty), if any |

## SIM 5 · Units, costs and ages

`src/js/sim/05-entities-ages.js` · lines 1417 to 1644

Adding units and buildings, working out prices (costOf), what a building can train, and climbing the ages.

**Things you can tweak**

- costOf(): where civ discounts are applied.
- applyAge(): what happens when an age finishes.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `addUnit` | 1426 | ======================= entities ======================= |
| `unitName` | 1445 | a unit's civ name |
| `costOf` | 1447 | price of a unit or building after civ discounts (MEL_LEVY, TEAMMOD) |
| `trainable` | 1455 | what a building can train for this team (unique units and ships belong to one civ) |
| `lockedTrain` | 1457 | what this building will train in a later age (shown greyed out with the age it needs) |
| `countOf` | 1462 | how many of a kind a team has |
| `canAfford` | 1469 | enough resources? |
| `pay` | 1471 | take the cost |
| `refund` | 1473 | give the cost back |
| `teamAge` | 1476 | ======================= ages ======================= |
| `ageText` | 1478 | what the next age still needs, as text |
| `ageNeedMet` | 1484 | are the next age's needed buildings built? |
| `startAge` | 1491 | begin researching the next age |
| `cancelAge` | 1502 | stop an age-up and refund it |
| `ageTick` | 1508 | count down age research |
| `applyAge` | 1515 | finish an age-up: Town Centre hp, unit looks, unlocks |
| `morphUnit` | 1528 | swap a unit for another kind in place, keeping its share of health |
| `armForAge` | 1535 | foot soldiers get mail in the Age of Commerce and more in the Golden Age; light ranged units turn elite in the Golden Age |
| `addBuilding` | 1544 | add a building to the map |
| `evict` | 1561 | push units off a new building's tiles |
| `setGateLock` | 1572 | an own gate: open lets your own people through and stops enemies, closed stops everyone |
| `walkable` | 1579 | can a unit stand on this tile? |
| `nearestFree` | 1587 | the closest empty tile |
| `unitNear` | 1604 | is another unit close to this spot? |
| `openSpot` | 1609 | centre of the nearest walkable tile nobody is standing on |
| `findSpawn` | 1625 | spawn tile next to a building, preferring the side facing 'toward' (and tiles nobody stands on) |

## SIM 6 · Finding the way

`src/js/sim/06-paths-and-searching.js` · lines 1645 to 1826

A* pathfinding, straight-line checks, and quick searches like "nearest enemy" or "units near here".

**Things you can tweak**

- Mostly leave alone. nearestEnemy() decides what idle soldiers notice.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `findPath` | 1653 | ======================= pathfinding ======================= |
| `los` | 1700 | straight line clear between two points? |
| `smooth` | 1713 | straighten a path so units don't zig-zag |
| `pathToRect` | 1724 | path to within `reach` of a rectangle (continuous coords) |
| `pathToPoint` | 1742 | find a path to a spot |
| `setPath` | 1757 | give a unit its new path |
| `stepMove` | 1762 | move a unit along its path for one tick |
| `rebuildHash` | 1783 | ======================= spatial queries ======================= |
| `unitsNear` | 1792 | all units within a radius (fast grid lookup) |
| `isVisible` | 1801 | is this spot out of the fog? |
| `nearestEnemy` | 1803 | the closest enemy a unit can see |

## SIM 7 · Orders

`src/js/sim/07-orders.js` · lines 1827 to 2181

What happens when you tap: gather, attack, board a ship, land, shelter in the Town Centre (town bell), trade, move in formation.

**Things you can tweak**

- BD.towncentre.garrison / BD.tower.garrison (chapter 2): how many villagers shelter.
- groupMove(): spacing of formations.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `idleOrder` | 1836 | ======================= orders ======================= |
| `gatherInfo` | 1838 | what a target gives and how fast, if it can be gathered |
| `orderGather` | 1845 | send a villager to gather |
| `orderAttack` | 1855 | send a unit to attack |
| `orderBoard` | 1860 | send a unit onto a ship |
| `roomIn` | 1862 | garrison: villagers shelter in a Town Centre (15) or tower (5); each one inside adds an arrow |
| `orderGarrison` | 1864 | send a villager to shelter in a building |
| `doGarrison` | 1866 | walk to the shelter and go inside |
| `shelterFor` | 1884 | nearest building with room to shelter |
| `ringBell` | 1890 | the town bell: every villager runs for the nearest shelter with room; All clear sends them back to work |
| `ungarrison` | 1906 | let sheltered villagers out |
| `allClear` | 1920 | end the town bell: everyone back to work |
| `orderLand` | 1928 | send a loaded ship to a beach |
| `shoreTile` | 1930 | the water tile next to a beach nearest (x, y), leaning towards (bx, by) |
| `waterReach` | 1945 | every water tile a ship can sail to from where it is |
| `doBoard` | 1959 | a land unit climbs aboard once it reaches the galley |
| `doLand` | 1980 | a galley sails to the beach nearest (x, y) and puts its troops ashore |
| `launchRaft` | 2011 | a Port pushes a burning raft out at the nearest enemy ship |
| `orderTrade` | 2025 | start a trade ship's route |
| `orderBuild` | 2027 | send a villager to build |
| `orderMove` | 2029 | plain move |
| `orderAMove` | 2031 | attack-move (fight anything on the way) |
| `command` | 2034 | group order from the player (or the AI). ids -> units owned by `team` |
| `groupMove` | 2132 | move a group in formation |

## SIM 8 · Building and training

`src/js/sim/08-building-training.js` · lines 2182 to 2396

Where a building may go, laying walls in lines, the build queue, population, and drop-off points.

**Things you can tweak**

- WALL_MAX (chapter 2) limits a wall drag.
- popCap(): MAXPOP from chapter 1.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `canPlace` | 2191 | ======================= building / training ======================= |
| `underPortArt` | 2215 | a port's hall stands up above its deck: nothing may be built where the hall's art goes, and a port's hall can't cover another building |
| `canFloat` | 2228 | Ayutthaya raft house moored out on the river: the whole 2x2 on water, its edge against the bank (a bamboo gangway), and open water on the river side so... |
| `houseKind` | 2243 | an Ayutthaya house set down on the water floats as a raft house; one built on land always stays a house (Iylia, 2026-11-08) |
| `waterSide` | 2245 | how many open water tiles ring a footprint |
| `wallPieceAt` | 2254 | the team's own palisade or wall (or any wall piece, gates included, unless plain) on a tile |
| `lineTiles` | 2260 | tiles of a wall line from (ax, ay) to (bx, by), stepping one axis at a time so there are no diagonal gaps |
| `placeLine` | 2271 | lay a palisade or wall line; own wall tiles on the way are kept, blocked tiles are skipped. returns {ok, n, why} |
| `placeBuilding` | 2293 | returns {ok, b, why} |
| `queueUnit` | 2313 | add a unit to a building's training queue |
| `cancelQueue` | 2327 | remove one from the queue and refund it |
| `popOf` | 2334 | how many people a team has |
| `popCap` | 2336 | housing limit |
| `dropOffs` | 2338 | buildings that take a resource |
| `nearestDrop` | 2343 | nearest drop-off for a resource |
| `nearestNode` | 2349 | nearest resource of a type; one with a free gathering slot wins over a full one |
| `freeSameKind` | 2373 | nearest other resource of the same kind as `like` (tree -> tree, farm -> own farm) with a free slot |
| `gatherCap` | 2384 | how many villagers (or boats) may work one resource at once |
| `claimsOf` | 2386 | how many villagers are on a resource |
| `countClaims` | 2388 | recount villagers per resource |
| `setRally` | 2393 | set where new units walk to |

## SIM 9 · Every tick: buildings, soldiers, fire

`src/js/sim/09-every-tick.js` · lines 2397 to 2879

Runs 30 times a second: buildings train and heal, soldiers pick fights by stance, healers heal, ships shoot, buildings burn.

**Things you can tweak**

- guardOrder(): how far Defensive soldiers chase (r: 11 tiles).
- fireOn(): who sets buildings alight and how often (archers 20% from Age 2).
- BURN (chapter 2) for fire strength.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `update` | 2407 | ======================= per-tick update ======================= |
| `doFishHouse` | 2425 | fishing from a raft house's deck: no walking to a drop-off, the catch goes straight into the store |
| `households` | 2442 | household while its paddy is worked, and a raft house while its woman fishes from the deck |
| `housePairs` | 2450 | one paddy per house: pair each finished land house with the nearest unused paddy touching it (farm id -> house) |
| `householdTick` | 2466 | Ayutthaya households pay food |
| `updateBuilding` | 2476 | one tick for a building: build, train, shoot, heal |
| `finishBuilding` | 2537 | a building is finished |
| `updateUnit` | 2559 | one tick for a unit: cooldowns, then its current order |
| `doIdle` | 2603 | what an idle unit does (look for enemies by stance) |
| `guardOrder` | 2629 | stances: 'agg' chases whatever it sees, 'def' (default) chases up to 11 tiles from its post then walks back, 'hold' never moves |
| `orderReturn` | 2631 | walk back to the post; a soldier hit on the way fights back instead of ignoring it |
| `breach` | 2633 | a land soldier whose way is walled off attacks the enemy wall piece that is most in the way to (gx, gy) |
| `doAMove` | 2644 | attack-move step |
| `doAttack` | 2660 | chase and hit a target |
| `doWander` | 2712 | animals wander |
| `doFlee` | 2724 | animals run from hunters |
| `doTrade` | 2736 | trade ship: sail to the Trading Post, load goods, sail home to the nearest Port and get paid by distance |
| `canHeal` | 2760 | healing: allies on land, hurt, and out of combat for HEAL_CALM seconds |
| `healOne` | 2762 | heal one unit |
| `healStep` | 2764 | idle healer: heal what's in reach, or walk over to the worst-hurt ally it can see |
| `doHeal` | 2788 | healer walks to and heals a target |
| `shipShot` | 2797 | a ship's main weapon: arrows (fire arrows from tier 1), boarding, or cannon (tier 2) |
| `secShot` | 2811 | secondary weapon (galley archers, flagship arrows) on its own reload |
| `fireOn` | 2824 | fire on buildings (lore/siege.md, Iylia 2026-10-25), all of it automatic: foot soldiers carry obor torches, gunners throw gunpowder fire pots (two fires at... |
| `ignite` | 2832 | set a building or wooden ship burning; stacks up to BURN.max |
| `updateBurning` | 2840 | burning buildings and ships lose hp |
| `explode` | 2867 | fire ship: burns everything hostile around it and sinks itself |

## SIM 10 · Gathering, repairing, damage

`src/js/sim/10-gather-repair-damage.js` · lines 2880 to 3223

Villagers gathering and carrying, repairing and demolishing, building, units pushing apart, and the damage formula. Also fog of war and the win/lose check.

**Things you can tweak**

- damage(): the damage formula (attack + bonus - armour).
- doRepair(): repair cost and speed.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `doGather` | 2889 | villager gathers, carries the load to a drop-off, and goes back |
| `workSpot` | 2989 | where a gatherer stands while working: inside a farm, or hugging the side of a node it walked up to |
| `doRepair` | 3019 | repair: a full fix takes 1.5x the build time for one villager (more help, faster) and costs half the building's price in wood (at least 25), paid as the... |
| `canDemolish` | 3041 | knock down your own building: nothing comes back. The Town Centre can't be (losing it loses the game) |
| `demolish` | 3043 | take down your own building |
| `doBuild` | 3052 | villager builds |
| `separate` | 3076 | push units apart so they don't stack |
| `nudge` | 3098 | small push for one unit |
| `gunFx` | 3104 | gunpowder at the muzzle: a flash, then thick pale smoke billowing forward and drifting up |
| `damage` | 3110 | the damage formula: attack + bonus - armour |
| `onKilled` | 3149 | something died: score, loot, messages |
| `msg` | 3173 | show a short message |
| `cleanup` | 3176 | remove the dead |
| `updateFx` | 3189 | age out effects |
| `updateFog` | 3203 | recompute what each side can see |
| `checkEnd` | 3219 | win or lose? |

## SIM 11 · What you tapped, and the enemy AI

`src/js/sim/11-enemy-ai.js` · lines 3224 to 3508

pick() finds what is under your finger. aiTick() is the computer player: it gathers, builds, trains, ages up, attacks and retreats.

**Things you can tweak**

- DIFF (chapter 3) is the safest place to change the AI.
- aiRetreat(): when a beaten attack falls back.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `pick` | 3233 | ======================= picking ======================= |
| `aiTick` | 3259 | ======================= enemy AI (Majapahit) ======================= |
| `aiFerry` | 3417 | Big Islands: board a wave onto the galleys, sail them over and land it by the enemy base; anyone already ashore over there marches on the nearest enemy... |
| `aiRetreat` | 3460 | an attack that has clearly failed comes home: under a third left, or still fighting after 3 minutes |
| `aiBuild` | 3471 | AI places a building near its Town Centre |
| `aiBuildShore` | 3484 | AI places a port on the coast |
| `aiBuildNear` | 3494 | AI places a drop-off near resources |

## ART 1 · Drawing basics

`src/js/art/01-core.js` · lines 3509 to 3578

All art is drawn by code, pixel by pixel, then cached as pictures. Team colours and the sprite helper live here.

**Things you can tweak**

- TEAMC: each team's colours. SKIN, HAIR, STEEL, WOOD: shared colours.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `cv` | 3531 | make a blank drawing canvas |
| `sprite` | 3533 | draw a picture once with the pixel painter P, then reuse the cached copy |
| `outlineCanvas` | 3544 | add the dark outline around a sprite |
| `whiteOf` | 3558 | a white copy of a sprite (flash when hit) |
| `disc` | 3565 | paint a filled pixel circle |
| `planks` | 3567 | paint a wooden plank wall |
| `roofGable` | 3569 | paint a sloped gable roof |
| `posts` | 3577 | paint wooden stilts or posts |

## ART 2 · People

`src/js/art/02-people.js` · lines 3579 to 3791

Villagers and soldiers: bodies, legs, weapons and the walk cycle.

**Things you can tweak**

- GOLD, LUK, LEGS: shared colours and leg poses.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `drawUnit` | 3599 | paint a Melaka/Majapahit person: body, clothes, weapon and pose |
| `unitAge` | 3727 | the team's age picks the look (AGEART, below); neutral and pre-age callers get the Kingdom Age roster |
| `unitSprite` | 3729 | the picture for a unit, with its age look |
| `civUnitSprite` | 3731 | the picture for a unit by civ (Ayutthaya has its own art) |
| `deerSprite` | 3737 | deer picture |
| `carcassSprite` | 3747 | hunted animal carcass picture |
| `hull` | 3756 | hull with upswept bow and stern; x0..x1 is the deck length, y the deck line |
| `tanja` | 3763 | tanja: slanted four-sided sail between two spars, the classic Nusantara rig |
| `boatSprite` | 3771 | fishing boat picture |

## ART 3 · Nature

`src/js/art/03-nature.js` · lines 3792 to 3838

Trees, bushes, gold, fish and deer.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `treeSprite` | 3797 | ------------------------------ nature ------------------------------ |
| `bushSprite` | 3823 | berry bush picture |
| `goldSprite` | 3831 | gold deposit picture |

## ART 4 · Ships

`src/js/art/04-ships.js` · lines 3839 to 4014

Every civ's ships, sails and hulls (NAVAL).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `hull` | 3859 | Hull with an upswept bow and stern. x0..x1 is the deck length, y the deck line. |
| `tanja` | 3867 | Tanja sail: slanted four-sided sail between two spars, the classic Nusantara rig. |
| `fan` | 3875 | Junk-style battened fan sail (the green sails of the great Jong). |
| `sq` | 3883 | Square sail with a darker belly edge (European-influenced late ships). |
| `mast` | 3885 | paint a ship mast |
| `flag` | 3887 | paint a small flag |
| `oars` | 3889 | paint a row of oars |
| `crew` | 3895 | paint a crewman on deck |
| `flames` | 3897 | paint flames |
| `navalSprite` | 3911 | a ship picture by kind and civ |

## ART 5 · Melaka and Majapahit buildings

`src/js/art/05-melaka-majapahit-buildings.js` · lines 4015 to 4342

Town Centres, houses, barracks and other buildings for the first two civs (CIVB).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `weave` | 4029 | paint woven bamboo walls |
| `sacks` | 4031 | paint grain sacks |
| `crates` | 4033 | paint trade crates |
| `banner` | 4035 | paint a Melaka banner |
| `melakaBuilding` | 4038 | a Melaka building picture |
| `neutralSite` | 4088 | Neutral map sites. Pangkalan can only be built on a landing next to a settlement. |
| `brick` | 4116 | paint red brick courses |
| `meru` | 4118 | meru: stacked black thatch tiers, each narrower than the one below |
| `surya` | 4120 | sun of Majapahit (Surya Majapahit) emblem |
| `mjBanner` | 4122 | paint a Majapahit banner |
| `majapahitBuilding` | 4125 | a Majapahit building picture |
| `ijukRoof` | 4182 | black ijuk gable roof with a thick dark edge |
| `majapahitBase` | 4185 | Majapahit Town Centre and palace base |
| `pier` | 4227 | pier() and rack() from buildings-mainland.js, used by the Majapahit port and barracks |
| `rack` | 4229 | paint a drying rack |
| `drawHealer` | 4239 | paint a healer (Tabib, Acaraki, Mo) |
| `healerSprite` | 4286 | healer picture |
| `herbBed` | 4294 | paint a herb bed |
| `healerBuilding` | 4297 | healer building picture (Rumah Tabib, Patirthan) |

## ART 6 · Ayutthaya

`src/js/art/06-ayutthaya.js` · lines 4343 to 5253

All Ayutthaya art: people, elephants, buildings and boats (AYART).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `ayUnit` | 4367 | an Ayutthaya unit picture |
| `ayuPerson` | 4375 | paint an Ayutthaya person |
| `ayuElephant` | 4493 | ---------- Chang Suek: war elephant, 32x32, facing right ---------- |
| `ayuCannon` | 4564 | ---------- bronze cannon on a field carriage, 26x18, with a purple pennant ---------- |
| `ayRoofTri` | 4604 | steep roof triangle seen from the gable end: tile courses, a coloured rim along both slopes |
| `ayChofa` | 4612 | chofa: slender gold hook rising from the gable apex |
| `ayHangHong` | 4614 | hang hong: small upturned gold curls at the lower ends of the gable boards |
| `ayGable` | 4616 | Thai gable: tiled triangle, dark gable face framed by gold pan lom boards, chofa on top, hang hong at the foot |
| `ayEave` | 4634 | eave skirt: a lower roof tier spreading out under a gable |
| `ayWhite` | 4642 | white-washed brick: lime plaster with faint courses and weathering |
| `ayLeaf` | 4648 | bai sema merlon: a leaf shape with a point on top |
| `ayBanner` | 4653 | purple thong banner with a little white elephant |
| `ayTeak` | 4659 | teak panel wall (fa pakon): framed panels |
| `ayHouse` | 4665 | small Ruean Thai, used by the house and the raft house |
| `ayBuilding` | 4685 | an Ayutthaya building picture |
| `hull` | 4826 | Hull with an upswept bow and stern. x0..x1 is the deck length, y the deck line. |
| `tanja` | 4834 | Tanja sail: slanted four-sided sail between two spars, the classic Nusantara rig. |
| `fan` | 4842 | Junk-style battened fan sail (the green sails of the great Jong). |
| `sq` | 4850 | Square sail with a darker belly edge (European-influenced late ships). |
| `mast` | 4852 | paint a ship mast |
| `flag` | 4854 | paint a small flag |
| `oars` | 4856 | paint a row of oars |
| `crew` | 4862 | paint a crewman on deck |
| `flames` | 4864 | paint flames |
| `navalSprite` | 4878 | a ship picture by kind and civ |
| `junk` | 4997 | Battened junk sail: a tall rectangle with battens and a rounded top-front corner. |
| `prow` | 5002 | Tall curving prow (Thai and Khmer barges). |
| `eye` | 5004 | Painted bow eye, the mark of Vietnamese boats. |
| `pavilion` | 5006 | Pavilion with a tiered pointed roof. |
| `mainlandShip` | 5012 | a Khmer/Dai Viet ship picture (battle demos) |
| `womanSprite` | 5131 | Phrai Ying: a village woman of Ayutthaya. Short hair (as European visitors noted of Siamese women), a sabai cloth across the chest, an ankle-length pha sin,... |
| `aySpears` | 5169 | rack of spears with red tassels |
| `ayShield` | 5171 | small purple round shield with a gold boss |
| `ayBuildingX` | 5173 | Ayutthaya barracks, port, granary, teak store and farm pictures |
| `unit` | 5241 | an Ayutthaya unit picture (falls back to the shared art) |
| `building` | 5249 | Ayutthaya building picture (shared entry point) |
| `ship` | 5251 | Ayutthaya ship picture (shared entry point) |

## ART 7 · Soldiers through the ages

`src/js/art/07-age-looks.js` · lines 5254 to 5598

How soldiers' dress changes each age (AGEART), plus guns and armour (XU).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `hexRGB` | 5270 | Melaka age progression mockups. Runs in the game page after art.js (and heroes-art.js). melAge(kind, age, anim, f): keris / tombak / archer drawn with the... |
| `recolor` | 5272 | swap colours on a finished picture |
| `melAge` | 5280 | Melaka soldier picture for a given age |
| `melGunner` | 5306 | Melaka gunner picture |
| `melMeriam` | 5330 | Melaka bronze cannon picture |
| `xuFlash` | 5360 | muzzle flash pointing right, x = first pixel past the muzzle, y = bore centre |
| `xuSmoke` | 5363 | a few puffs drifting up from (x, y) |
| `xUnit` | 5369 | extra unit pictures (guns, armour) |
| `mpAge` | 5486 | ---------- Majapahit: the game's Majapahit drawing, a kere (mail coat) from age 2, a bronze helmet in age 3 ---------- |
| `helmet` | 5505 | paint a bronze helmet |
| `mpMusket` | 5510 | the Bedil Kraton (Golden Age): the bedil gunner in a kere with a gold belt |
| `lightAge` | 5520 | ---------- light ranged units: levy cloth in age 1, a gold sash and band in age 4, never mail ---------- |
| `canvasRecolor` | 5531 | copy a picture with colours swapped |
| `ayAge` | 5539 | Ayutthaya soldier picture for a given age |
| `unit` | 5558 | pick the right age look for any civ's soldier |
| `shipSprite` | 5583 | the picture for a ship on the map |
| `raftSprite` | 5585 | rakit api: a bamboo raft heaped with dry fronds and husks, already alight |
| `shipAnchor` | 5597 | where a ship picture sits on its tile |

## ART 8 · Shared buildings and walls

`src/js/art/08-shared-buildings.js` · lines 5599 to 5820

Walls, gates, farms, ports and other buildings every civ shares, and wall styles by age.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `wallSprite` | 5607 | one wall tile. mask: 1 N, 2 E, 4 S, 8 W neighbours of the same side; open: a gate with friends close by. Palisade: sharpened logs. Melaka Kubu: planked... |
| `sawahSprite` | 5733 | Sawah: stepped rice terraces with water between the rows, earth bunds and a dangau hut (lore/scenes/bld-extra.js, fitted to 3 tiles) |
| `buildingSprite` | 5757 | the picture for a building |
| `civBuildingSprite` | 5759 | the picture for a building by civ |

## ART 9 · Icons

`src/js/art/09-icons.js` · lines 5821 to 5864

Small pictures for buttons, and marks on the ground.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `iconSprite` | 5826 | ------------------------------ icons & decals ------------------------------ |
| `rubbleSprite` | 5855 | rubble left by a destroyed building |

## ART 10 · Ground

`src/js/art/10-terrain.js` · lines 5865 to 5956

Grass, sand, water and cliffs (PAL is the ground palette).

**Things you can tweak**

- PAL: ground colours.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `buildTerrain` | 5878 | paint the whole ground map once at the start |
| `buildMiniBase` | 5949 | paint the minimap ground |

## SCREEN 1 · Screen, camera, fog

`src/js/ui/01-screen-camera-fog.js` · lines 5957 to 6077

Everything the player sees and touches starts here: the canvas, the camera, the fog of war and the build list.

**Things you can tweak**

- setZoom(): zoom limits, clamp(z, 0.38, 2.6). 0.38 = furthest out.
- clampCam(): how far past the map edge you can pan (0.3 and 0.35 of the screen).
- BUILD_ORDER, ECO_BLD: the order of build buttons and which tab they sit in.
- FORMS: formation types.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `clamp` | 5991 | ---------------- helpers ---------------- |
| `s2w` | 5993 | screen point to map point |
| `w2s` | 5995 | map point to screen point |
| `fmtTime` | 5997 | seconds as m:ss |
| `dataURL` | 6000 | picture as an image link (cached) |
| `fitIcon` | 6005 | shrink a sprite into an icon |
| `unitIcon` | 6014 | button icon for a unit |
| `bldIcon` | 6016 | button icon for a building |
| `resIcon` | 6022 | icon for food, wood or gold |
| `nodeIcon` | 6024 | icon for a resource on the map |
| `toast` | 6029 | pop-up message on screen |
| `resize` | 6037 | ---------------- view and camera ---------------- |
| `clampCam` | 6045 | the camera may run a little past each edge, so the corners can be brought out from under the HUD |
| `setZoom` | 6051 | zoom the camera, kept between 0.38 (far) and 2.6 (close) |
| `centerOn` | 6058 | move the camera to a tile |
| `inView` | 6060 | is this on screen? |
| `initFog` | 6063 | ---------------- fog ---------------- |
| `refreshFog` | 6068 | repaint the fog layer |

## SCREEN 2 · Drawing the battlefield

`src/js/ui/02-drawing.js` · lines 6078 to 6578

Draws ground, buildings, units, health bars, fire, arrows and the minimap every frame, sorted so nearer things cover farther ones.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `ell` | 6084 | ---------------- drawing ---------------- |
| `shadow` | 6086 | soft shadow under a unit |
| `hpBar` | 6088 | health bar |
| `isSel` | 6093 | is this selected? |
| `toolFor` | 6096 | which tool a villager holds for its job |
| `paintUnit` | 6103 | draw one unit |
| `torchFor` | 6151 | foot soldiers burn buildings with an obor (torch) rather than hacking at them with their weapons (lore/siege.md) |
| `paintTorch` | 6157 | draw the obor torch pose |
| `paintNode` | 6174 | draw a resource |
| `buildWallGrid` | 6198 | map of where wall pieces are |
| `wallMask` | 6204 | which neighbours a wall piece joins |
| `raftSide` | 6211 | which way a raft house leans to the water |
| `paintRaftHouse` | 6218 | draw a raft house |
| `paintFisher` | 6245 | draw the woman fishing from a raft house |
| `paintBuilding` | 6258 | draw one building with fire, flags and bars |
| `paintFx` | 6288 | draw effects (corpses, sparks) |
| `paintTop` | 6306 | draw top-layer effects (gun flashes) |
| `drawArrow` | 6350 | draw arrows and bullets in flight |
| `jobTarget` | 6379 | where a unit is headed for its job (gather / build / hunt target), if anywhere |
| `targetRing` | 6385 | ring around a target |
| `paintJobs` | 6391 | dashed trail from selected workers to their job |
| `paintMarkers` | 6406 | tap markers on the ground |
| `paintPlacement` | 6425 | the building ghost while placing |
| `paintLinePlacement` | 6445 | a wall line: every tile green (new), grey (already walled) or red (blocked), with the count and cost by its end |
| `placeButtons` | 6469 | touch placement: a ✓ (build) and ✗ (cancel) button under the ghost; their screen spots are kept for hit tests |
| `paintPlaceButtons` | 6476 | the Place/Cancel buttons on the ghost |
| `render` | 6488 | draw the whole frame |
| `drawMini` | 6554 | draw the minimap |

## SCREEN 3 · Selecting and giving orders

`src/js/ui/03-selecting.js` · lines 6579 to 6782

Turns taps into selections and orders (tap a unit, box select, double tap for all of a kind).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `selUnits` | 6584 | ---------------- selection and orders ---------------- |
| `select` | 6586 | change the selection |
| `addMarker` | 6588 | show where you tapped |
| `issue` | 6590 | give the selected units an order at a spot |
| `canRally` | 6606 | can this building have a rally point? |
| `setRallyFor` | 6608 | set a rally point from a tap |
| `contextCommand` | 6614 | the right order for what you tapped (gather, attack, repair...) |
| `selectSameKind` | 6620 | select all units of this kind on screen |
| `placeAt` | 6625 | move the building ghost |
| `nearestSite` | 6631 | nearest free village landing (trading post) |
| `tryPlace` | 6640 | place the building if the spot is OK |
| `startPlace` | 6657 | start placing a building |
| `nearWallPiece` | 6683 | nearest wall piece (for gates) |
| `findSpot` | 6689 | a good free spot for a building |
| `clearRallyTap` | 6700 | cancel a pending rally tap |
| `handleTap` | 6702 | what one tap does |
| `boxSelect` | 6752 | select everything inside a dragged box |
| `idleVillagers` | 6763 | list idle villagers |
| `cycleIdle` | 6766 | jump to the next idle villager |
| `selectArmy` | 6771 | select all soldiers |
| `selectNavy` | 6777 | every warship (fishing boats and trade ships keep working) |

## SCREEN 4 · Touch, mouse and keys

`src/js/ui/04-touch-mouse-keys.js` · lines 6783 to 6913

Finger drag to scroll, pinch to zoom, hold-drag to box select, mouse wheel, keyboard keys.

**Things you can tweak**

- The pinch zoom limit is also here (0.38, 2.6): keep it the same as setZoom().

**Functions**

| Name | Line | What it does |
|---|---|---|
| `pos` | 6790 | ---------------- pointer input ---------------- |
| `endPointer` | 6855 | finger or mouse lifted: tap, drag or box |
| `miniGo` | 6879 | tap the minimap to move the camera |

## SCREEN 5 · Action panel

`src/js/ui/05-action-panel.js` · lines 6914 to 7150

The panel at the bottom: build tabs, train buttons, stance, bell, repair, demolish.

**Things you can tweak**

- STANCES: the stance names and order.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `costHTML` | 6923 | cost shown with icons |
| `costTitle` | 6928 | cost as text |
| `cmdBtn` | 6930 | make one panel button |
| `lockBtn` | 6934 | a button for something a later age brings: greyed out, tapping it says which age |
| `ageBtn` | 6939 | the Town Centre's age-up button: the next age and its cost, or the work under way (tap to call it off) |
| `describeOrder` | 6946 | what a unit is doing, as text |
| `bldNote` | 6969 | help line for a selected building |
| `pName` | 6983 | name line in the panel |
| `buildPanel` | 6985 | build the bottom panel for the selection |
| `structKey` | 7077 | panel layout key (rebuild only when it changes) |
| `updatePanel` | 7084 | refresh numbers on the panel |
| `stanceOfSel` | 7100 | stance of the selected soldiers |
| `cycleStance` | 7102 | Stance button |
| `cycleFormation` | 7110 | Formation button |
| `stopSel` | 7112 | Stop button |

## SCREEN 6 · Top bar, game flow and saves

`src/js/ui/06-hud-saves.js` · lines 7151 to 7287

Resource bar, messages, pause, win/lose screens, autosave and the 3 save slots.

**Things you can tweak**

- SAVE_KEY / SLOTS_KEY: where saves are kept on the phone.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `hintText` | 7160 | the hint line at the top |
| `updateHud` | 7169 | refresh the top bar |
| `showOv` | 7186 | ---------------- game flow ---------------- |
| `startGame` | 7191 | start a skirmish |
| `enterGame` | 7200 | shared by a new game and a resumed one: rebuild the view state around G |
| `syncSpeedButtons` | 7208 | show which game speed is on |
| `lsGet` | 7213 | storage can be missing (private windows, previews): the game still runs, it just can't resume |
| `lsSet` | 7215 | save to the phone's storage |
| `lsDel` | 7217 | delete from the phone's storage |
| `saveSettings` | 7221 | save settings |
| `slotMetas` | 7228 | what is in the 3 save slots |
| `slotPick` | 7230 | which slot a new game uses |
| `slotWrite` | 7232 | write a save slot |
| `slotRead` | 7234 | read a save slot |
| `slotDel` | 7236 | delete a save slot |
| `slotNewest` | 7238 | most recent save |
| `slotLine` | 7240 | save slot label text |
| `saveGame` | 7244 | save the current game |
| `openSlot` | 7251 | a mission save opens its own page, which loads it |
| `continueGame` | 7258 | load a saved game |
| `quitToMenu` | 7267 | save and go to the menu |
| `discardGame` | 7269 | leave without keeping anything from this game: every slot it wrote goes back to what it held before |
| `confirmBox` | 7277 | a yes/no box over whatever is on screen |

## SCREEN 7 · Menus and encyclopedia

`src/js/ui/07-menus-encyclopedia.js` · lines 7288 to 7692

Home screen, Skirmish setup, Campaign and Battles lists, mission briefings, Encyclopedia text, Settings.

**Things you can tweak**

- BUILD: the version shown in Settings.
- ENCY_UNITS / ENCY_BLDS / ENCY_CIVS / ENCY_GUIDE: encyclopedia text.
- CAMPAIGNS / MISSIONS: mission lists, briefings and which are unlocked.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `showMenu` | 7304 | show a menu screen |
| `fitMenuText` | 7318 |  |
| `delAsk` | 7336 | two-tap Delete on the home screen |
| `refreshHome` | 7342 | update the home screen |
| `renderSlots` | 7351 | Load game screen |
| `setVerNote` | 7359 | version, updates and exit (the installed app has no browser bar to reload or close it) |
| `checkForUpdate` | 7361 | Settings > Check for updates |
| `showUpdateReady` | 7375 | bar saying a new version is ready |
| `exitApp` | 7383 | Exit button |
| `toastMenu` | 7389 | pop-up message on the menu |
| `syncMenuSegs` | 7394 | highlight the chosen Skirmish options |
| `portraitImg` | 7557 | hero portrait picture |
| `renderCampaign` | 7559 | Campaign screen |
| `showBrief` | 7574 | mission briefing screen |
| `renderHeroes` | 7588 | Encyclopedia heroes tab |
| `paintMenuArt` | 7601 | menu background art |
| `renderEncy` | 7608 | Encyclopedia screen |
| `renderEncyList` | 7613 | Encyclopedia list for the chosen tab |
| `togglePause` | 7688 | pause or resume |

## SCREEN 8 · Sound

`src/js/ui/08-sound.js` · lines 7693 to 7949

All sounds and music are made by code (SFX).

**Things you can tweak**

- master.gain.value (0.22): overall volume.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `unlock` | 7706 | start the sound system after the first tap (phones need a tap first) |
| `note` | 7720 | play one music note |
| `noiseAt` | 7731 | drum and splash noise |
| `play` | 7777 | play a named sound effect |
| `schedule` | 7801 | keep the music playing ahead of time |
| `menuTheme` | 7830 | the menus: the asli melody slowed right down on a soft triangle, a gambus pluck under it, the sea washing in every two bars and a gong every four |
| `setMood` | 7845 | switch music between calm and battle |
| `apply` | 7847 | fade to the new music mood |
| `sfxForMsg` | 7852 | which sound goes with which game message |
| `sfxTick` | 7907 | play sounds for what happened this frame |
| `endGame` | 7919 | game over: show the result |

## SCREEN 9 · Main loop

`src/js/ui/09-main-loop.js` · lines 7950 to 7990

Starts the game and keeps it ticking: 30 rule steps a second, drawing every frame.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `frame` | 7955 | ---------------- main loop ---------------- |

## EXTRA 1 · Calm map look and new maps

`src/js/extras/01-maps.js` · lines 7991 to 8519

Add-on: the quieter ground painting and the newer skirmish maps (Highlands, Deep Jungle, Mangrove Delta...).

**Things you can tweak**

- NEWMAPS entries: each new map's layout.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `paint` | 8026 | paint the calm ground look |
| `tree` | 8073 | paint a regional tree (palm, broadleaf...) |
| `plant` | 8093 | biome plants, same palette and outline as the game's trees |
| `wildSprite` | 8177 | ---------- sprites (game pixel style: 2x bake, auto outline) ---------- |
| `foodSprite` | 8195 | durian and wild banana pictures |
| `treeFor` | 8207 | which tree type grows at a spot |
| `fields` | 8217 | ---------- the three maps: terrain fields worked out from the seed only ---------- |
| `lookOf` | 8234 | which ground look a map uses |
| `clearStarts` | 8250 | clear space around the start bases |
| `linkStarts` | 8255 | make sure both bases can reach each other |
| `genHighlands` | 8264 | make the Highlands map |
| `genJungle` | 8291 | make the Deep Jungle map |
| `genDelta` | 8307 | make the Mangrove Delta map |

## EXTRA 2 · Animals and kerbau

`src/js/extras/02-animals-kerbau.js` · lines 8520 to 9010

Add-on: fruit groves, hunt animals (kancil, boar, seladang) and kerbau herding, fattening and ploughing.

**Things you can tweak**

- KB: cap 6 kerbau each, perGran 3 per granary, fat0 200 -> fatMax 400 food over fatTime 240 s, plough 1.3 (= 30% faster farm), buy 75 gold.
- NK.durian / NK.pisang: food in the new fruit trees.
- UD.seladang atk: how hard it fights back.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `bananaSprite` | 8548 | ---------- art ---------- |
| `berryArt` | 8565 | banana grove or mango tree picture |
| `kerbauSprite` | 8568 | kerbau picture: standing, grazing (head down) or ploughing (yoke and plough) |
| `haySprite` | 8612 | hay pile at the granary |
| `syahbandarSprite` | 8618 | Syahbandar Port (Melaka, Kingdom Age on): the lore hall, same size and footing as the port |
| `homeFor` | 8660 | where an owned kerbau should stand (granary, Town Centre or farm) |
| `sendHome` | 8673 | walk a kerbau to its spot |
| `kbSide` | 8737 | the quietest side of a building for kerbau spots |
| `slotIndex` | 8754 | which standing spot a kerbau gets (by arrival time) |
| `slotPoint` | 8764 | map position of a standing spot |
| `kbTick` | 8779 | kerbau each tick: claim, fatten, plough, follow |

## EXTRA 3 · Smarter AI

`src/js/extras/03-ai-plus.js` · lines 9011 to 9058

Add-on: the computer runs trade ships, claims wild kerbau, and Melaka's AI ploughs with them.

**Things you can tweak**

- AIP.traders: trade ships per difficulty (2/3/4).
- AIP.claimEvery (8 s), AIP.claimR (26 tiles): how often and how far it looks for kerbau.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `aiPlus` | 9028 | the AI's extra jobs: trade ships, claim kerbau, plough |

## EXTRA 4 · Groups, facing and taps

`src/js/extras/04-groups-facing-taps.js` · lines 9059 to 9305

group tabs 1-4 and Make group, the Face button, soldiers facing their move direction, one-tap orders with two-finger deselect (or double-tap orders).

**Things you can tweak**

- TAP_MODE: 'single' (one tap orders) or 'double'; players switch it in Settings > Orders on touch (saved as seak-tapmode).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `aimable` | 9081 |  |
| `startAim` | 9086 |  |
| `setTapMode` | 9100 |  |
| `twoFingerTap` | 9101 |  |
| `faceSoldiers` | 9127 | the Face button: press where the soldiers should stand, drag to face, let go |
| `toggleFace` | 9128 |  |
| `faceAim` | 9133 |  |
| `faceIcon` | 9142 | pixel icon: a turning arrow around the spot where the soldiers stand |
| `aimMove` | 9175 |  |
| `aimDir` | 9176 |  |
| `aimEnd` | 9177 |  |
| `paintAim` | 9189 |  |
| `groupUnits` | 9221 |  |
| `soldiersSel` | 9222 |  |
| `grpPanelButtons` | 9223 |  |
| `saveGroup` | 9229 |  |
| `makeGroup` | 9236 |  |
| `pickGroup` | 9241 |  |
| `updateGroupBar` | 9264 |  |
| `closeGrpMenu` | 9278 |  |
| `openGrpMenu` | 9279 |  |

## EXTRA 5 · Compact screen

`src/js/extras/05-compact-hud.js` · lines 9306 to 9430

a bigger play area: no hint strip (small clock, tips pop up then fade), slim one-row panel, icon-only command buttons, smaller foldable minimap.

**Things you can tweak**

- the CSS sizes at the top (minimap 84x63) and how long a tip stays (5 s).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `nameOf` | 9378 |  |
| `boot` | 9392 |  |
| `compactRest` | 9415 | the parts every page gets: the minimap fold button and group tabs that appear once a group exists |

## EXTRA 6 · Base footprints, wading, wet ports, house drop-off

`src/js/extras/06-footprint-wading.js` · lines 9431 to 9478

buildings stand on their base only (the roof hangs over the tiles behind), land units wade through shallow water in Skirmish, a Port's deck may sit on shallow water, Ayutthaya paddy farmers drop rice at their paired house, and the panel button tidy-ups (centred icons, red Demolish, one-row queue).

**Things you can tweak**

- FOOT: how many tile rows each building really stands on.
- WADE / PORTWET: switch wading and ports-on-shallows off. Missions keep their own water rules (no wading).
- HOUSEDROP: Ayutthaya farmers drop rice at their house.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `wadeOn` | 9446 | wading is for Skirmish; campaign missions and battles (they have setupObj) keep their own water rules |

## EXTRA 7 · Fire Arrows research

`src/js/extras/07-fire-arrows.js` · lines 9479 to 9545

Panah Api (lore/siege.md): from Age 2 the Barracks can research Fire Arrows once. Archers then do extra damage to buildings and set them alight more often. Torches on melee hits stay automatic.

**Things you can tweak**

- FIRE_ARROWS.cost / time / age: price, research seconds and the age it opens in.
- FIRE_ARROWS.bld: extra damage per arrow on a building; FIRE_ARROWS.chance: chance an arrow lights it (20% before).
- FIRE_ARROWS.aiGold: gold the computer keeps spare before it researches.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `fireArrowBtn` | 9539 | the Barracks button: research, progress, or done |

## EXTRA 8 · Khmer

`src/js/extras/08-khmer.js` · lines 9546 to 11883

the fourth civ (civ id 4, column 3 of the per-civ tables). Groundwork: every per-civ table gets a Khmer column. Until Khmer's own roster lands, a missing Khmer value copies Melaka's, so nothing breaks.

**Things you can tweak**

- KHMER: Khmer's own values; anything set here wins over the Melaka copy.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `barayPlots` | 9578 | the 8 plots (top-left tile of a 2 x 2 farm): 3 above, 3 below, 1 at each end |
| `barayPlotOf` | 9583 | which plot of Baray b this farm stands on (-1: none) |
| `plotFarm` | 9588 | the farm standing on a plot, if any |
| `weave` | 9613 |  |
| `sacks` | 9614 |  |
| `crates` | 9615 |  |
| `banner` | 9616 |  |
| `melakaBuilding` | 9618 |  |
| `neutralSite` | 9668 | Neutral map sites. Pangkalan can only be built on a landing next to a settlement. |
| `brick` | 9696 |  |
| `meru` | 9698 | meru: stacked black thatch tiers, each narrower than the one below |
| `surya` | 9700 | sun of Majapahit (Surya Majapahit) emblem |
| `mjBanner` | 9701 |  |
| `majapahitBuilding` | 9703 |  |
| `ijukRoof` | 9760 | black ijuk gable roof with a thick dark edge |
| `majapahitBase` | 9762 |  |
| `hull` | 9810 | Hull with an upswept bow and stern. x0..x1 is the deck length, y the deck line. |
| `tanja` | 9818 | Tanja sail: slanted four-sided sail between two spars, the classic Nusantara rig. |
| `fan` | 9826 | Junk-style battened fan sail (the green sails of the great Jong). |
| `sq` | 9834 | Square sail with a darker belly edge (European-influenced late ships). |
| `mast` | 9835 |  |
| `flag` | 9836 |  |
| `oars` | 9837 | OARPH (0-3) set while a moving ship is drawn: every oar takes the same stroke together: mid, steep, mid, flat |
| `crew` | 9842 |  |
| `flames` | 9843 |  |
| `navalSprite` | 9856 |  |
| `drawCivUnit` | 9961 |  |
| `civUnitSprite` | 10047 |  |
| `elephantSprite` | 10052 | Chang Suek: Ayutthaya war elephant with a mahout and a spearman in a gilded howdah. 28x26 logical. |
| `drawKhmerUnit` | 10088 |  |
| `khmerUnitSprite` | 10132 |  |
| `ballistaElephantSprite` | 10137 | Ballista Elephant: elephant with a large double-bow crossbow on its back, crewed by two. 28x26 logical. |
| `khmerCanoeSprite` | 10163 | River war canoe from the Bayon naval relief: long, low, many paddlers, a carved prow. 32x18 logical. |
| `junk` | 10191 | Battened junk sail: a tall rectangle with battens and a rounded top-front corner. |
| `prow` | 10196 | Tall curving prow (Thai and Khmer barges). |
| `eye` | 10198 | Painted bow eye, the mark of Vietnamese boats. |
| `pavilion` | 10200 | Pavilion with a tiered pointed roof. |
| `mainlandShip` | 10205 |  |
| `civTeam` | 10336 |  |
| `thaiRoof` | 10342 | Thai roof: steep layered gable with chofa horns at the ridge ends |
| `vietRoof` | 10348 | Vietnamese roof: low tiled hip roof with upturned corners |
| `prasat` | 10355 | Khmer prasat tower: stepped sandstone tower with a lotus-bud top |
| `mainlandBuilding` | 10360 |  |
| `pier` | 10461 |  |
| `rack` | 10462 |  |
| `mainlandBase` | 10464 |  |
| `kmHash` | 10552 | deterministic hash for pit/texture placement |
| `kmLaterite` | 10554 | laterite blocks: rusty orange-brown, staggered courses, dark pits |
| `kmSand` | 10569 | sandstone: smooth grey-tan ashlar |
| `kmCoping` | 10579 | sandstone coping / cornice band |
| `kmPrasat` | 10581 | corncob prasat tower: a body with a false door, then stacked tiers tapering to a lotus bud |
| `kmFace` | 10605 | carved Bayon face: crown, brows, closed eyes, broad nose, calm smile. s = 1 small (7x9) or 2 large (11x13) |
| `kmNaga` | 10627 | naga balustrade: a stone serpent body on little posts, ending in a fanned multi-headed hood |
| `kmBanner` | 10637 | blue team banner with a gold border and a small gold lotus |
| `kmTileRoof` | 10639 | steep tile roof with ribbed tile channels and upswept gold gable horns |
| `kmBuilding` | 10650 |  |
| `cartBallistaSprite` | 10768 |  |
| `kmHash` | 10816 | deterministic hash for pit/texture placement |
| `kmLaterite` | 10818 | laterite blocks: rusty orange-brown, staggered courses, dark pits |
| `kmSand` | 10833 | sandstone: smooth grey-tan ashlar |
| `kmCoping` | 10843 | sandstone coping / cornice band |
| `kmPrasat` | 10845 | corncob prasat tower: a body with a false door, then stacked tiers tapering to a lotus bud |
| `kmFace` | 10869 | carved Bayon face: crown, brows, closed eyes, broad nose, calm smile. s = 1 small (7x9) or 2 large (11x13) |
| `kmNaga` | 10891 | naga balustrade: a stone serpent body on little posts, ending in a fanned multi-headed hood |
| `kmBanner` | 10901 | blue team banner with a gold border and a small gold lotus |
| `kmTileRoof` | 10903 | steep tile roof with ribbed tile channels and upswept gold gable horns |
| `kmBuilding` | 10914 |  |
| `bxPaddy` | 11035 | rice paddy shared by both: water, bunds, rows of rice that grow with the level |
| `bxSpears` | 11047 | a rack of spears (tassel colour per civ) |
| `kmBuildingX` | 11049 |  |
| `building` | 11102 |  |
| `kmUnit` | 11235 |  |
| `kmuPerson` | 11243 |  |
| `kmuDoubleBow` | 11371 | Each bow is an arc with its tips bent back; the string runs to the nock (drawn) or straight across (shot). |
| `kmuCrew` | 11387 | small seated/standing figure: head at y, body below |
| `kmuElephant` | 11395 |  |
| `kmuCart` | 11438 |  |
| `guardUnit` | 11475 |  |
| `gduPerson` | 11480 |  |
| `kmaPerson` | 11584 | Khmer soldiers through the four ages (draft, art thread 2026-11-08). Load after lore/scenes/units-khmer.js. Built by gen.py from kmuPerson in... |
| `kmAgeUnit` | 11724 |  |
| `kmShipFor` | 11752 |  |
| `baraySprite` | 11772 |  |
| `barayBasket` | 11799 | a basket of rice in logical pixels of the Baray art |

## EXTRA 9 · The computer's Ayutthaya households

`src/js/extras/09-ai-households.js` · lines 11884 to 11958

Add-on: when the computer plays Ayutthaya it builds each house touching a paddy (and each paddy touching a house) and keeps one farmer on every paired paddy, so its houses pay household food like yours. Skipped in campaign missions and battles (g.M set). Drafted and tested by the Game demos thread (Ayutthaya AI went from 12 wins, 23 losses to 25 wins, 10 losses over 72 matches).

**Things you can tweak**

- AYH.want: households the computer aims for by difficulty (2/4/6; the game's own cap is HOUSEHOLD.max).
- AYH.every (6 s) and AYH.farmWood (120): how often it checks, and the wood it needs before adding a paddy.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `spotBeside` | 11906 | a free spot for `kind` touching building `o`, nearest the town centre |
| `tend` | 11935 |  |

## EXTRA 10 · Computer-player fixes

`src/js/extras/10-ai-fixes.js` · lines 11959 to 12063

Add-on from the overnight computer-vs-computer test of v0.9.49 (Game demos thread): - Big Islands: a loaded galley left idle lands its troops again, and the port builds galleys first when it is short. - Economy: now and then one villager moves from the fullest stock to the emptiest (no more wood piles and no food). - Ages: when the next age is due and unaffordable, it stops training past a home guard until it can pay. - Trade ships with no water route to the trading post give up (the player gets a message too).

**Things you can tweak**

- AIFIX.every, rich, poor: how often it checks and when one stock counts as too full or too empty.
- AIFIX.farms (4), AIFIX.tradeStuck (25 s), AIFIX.ageArmy (4).
- AIFIX.ageAt copies the AT table in aiTick (age times by difficulty): keep the two in step.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `aiFix` | 11987 |  |

## EXTRA 11 · Rowing oars

`src/js/extras/11-oar-animation.js   (drafted by the demos thread, added in v0.9.53)` · lines 12064 to 12085

ships under way (u.moving) swing their oars in a slow ripple; a ship at rest keeps the still picture. How: oars() in the ship-art files reads window.OARPH. While a moving ship's picture is built, this chapter sets OARPH to the stroke frame (0-3) and adds it to the sprite cache key, so each ship is drawn once per frame, then reused.

**Things you can tweak**

- OARANIM.fps: strokes per second (frames must stay 4 unless oars() changes).

