# Chapter map

Every chapter of the game: where it sits in `index.html`, what it does, the numbers that are safe to tweak, and every function in it with a one-line note. Made by `python3 tools/chapter_map.py`.

**How to use it:** find the chapter, open its file in `src/` (or jump to the line in `index.html`) and look for the `CHAPTER` box at the top. Functions have a `//` note just above them.

**After changing a number:** if you edited `index.html`, run `python3 tools/build.py split`. If you edited a file in `src/`, run `python3 tools/build.py`. Then open `index.html` in a browser to test.

| Chapter | File | Lines in index.html |
|---|---|---|
| [SIM 1 · Basics](#sim-1--basics) | `src/js/sim/01-core.js` | 619 to 687 |
| [SIM 2 · Units, civs and buildings](#sim-2--units-civs-and-buildings) | `src/js/sim/02-units-buildings.js` | 688 to 846 |
| [SIM 3 · Ages, resources, AI difficulty, maps](#sim-3--ages-resources-ai-difficulty-maps) | `src/js/sim/03-ages-resources-ai-maps.js` | 847 to 975 |
| [SIM 4 · Starting a game](#sim-4--starting-a-game) | `src/js/sim/04-game-setup.js` | 976 to 1423 |
| [SIM 5 · Units, costs and ages](#sim-5--units-costs-and-ages) | `src/js/sim/05-entities-ages.js` | 1424 to 1651 |
| [SIM 6 · Finding the way](#sim-6--finding-the-way) | `src/js/sim/06-paths-and-searching.js` | 1652 to 1833 |
| [SIM 7 · Orders](#sim-7--orders) | `src/js/sim/07-orders.js` | 1834 to 2191 |
| [SIM 8 · Building and training](#sim-8--building-and-training) | `src/js/sim/08-building-training.js` | 2192 to 2406 |
| [SIM 9 · Every tick: buildings, soldiers, fire](#sim-9--every-tick-buildings-soldiers-fire) | `src/js/sim/09-every-tick.js` | 2407 to 2889 |
| [SIM 10 · Gathering, repairing, damage](#sim-10--gathering-repairing-damage) | `src/js/sim/10-gather-repair-damage.js` | 2890 to 3233 |
| [SIM 11 · What you tapped, and the enemy AI](#sim-11--what-you-tapped-and-the-enemy-ai) | `src/js/sim/11-enemy-ai.js` | 3234 to 3518 |
| [ART 1 · Drawing basics](#art-1--drawing-basics) | `src/js/art/01-core.js` | 3519 to 3588 |
| [ART 2 · People](#art-2--people) | `src/js/art/02-people.js` | 3589 to 3801 |
| [ART 3 · Nature](#art-3--nature) | `src/js/art/03-nature.js` | 3802 to 3848 |
| [ART 4 · Ships](#art-4--ships) | `src/js/art/04-ships.js` | 3849 to 4024 |
| [ART 5 · Melaka and Majapahit buildings](#art-5--melaka-and-majapahit-buildings) | `src/js/art/05-melaka-majapahit-buildings.js` | 4025 to 4352 |
| [ART 6 · Ayutthaya](#art-6--ayutthaya) | `src/js/art/06-ayutthaya.js` | 4353 to 5263 |
| [ART 7 · Soldiers through the ages](#art-7--soldiers-through-the-ages) | `src/js/art/07-age-looks.js` | 5264 to 5608 |
| [ART 8 · Shared buildings and walls](#art-8--shared-buildings-and-walls) | `src/js/art/08-shared-buildings.js` | 5609 to 5830 |
| [ART 9 · Icons](#art-9--icons) | `src/js/art/09-icons.js` | 5831 to 5874 |
| [ART 10 · Ground](#art-10--ground) | `src/js/art/10-terrain.js` | 5875 to 5966 |
| [SCREEN 1 · Screen, camera, fog](#screen-1--screen-camera-fog) | `src/js/ui/01-screen-camera-fog.js` | 5967 to 6087 |
| [SCREEN 2 · Drawing the battlefield](#screen-2--drawing-the-battlefield) | `src/js/ui/02-drawing.js` | 6088 to 6602 |
| [SCREEN 3 · Selecting and giving orders](#screen-3--selecting-and-giving-orders) | `src/js/ui/03-selecting.js` | 6603 to 6806 |
| [SCREEN 4 · Touch, mouse and keys](#screen-4--touch-mouse-and-keys) | `src/js/ui/04-touch-mouse-keys.js` | 6807 to 6937 |
| [SCREEN 5 · Action panel](#screen-5--action-panel) | `src/js/ui/05-action-panel.js` | 6938 to 7175 |
| [SCREEN 6 · Top bar, game flow and saves](#screen-6--top-bar-game-flow-and-saves) | `src/js/ui/06-hud-saves.js` | 7176 to 7312 |
| [SCREEN 7 · Menus and encyclopedia](#screen-7--menus-and-encyclopedia) | `src/js/ui/07-menus-encyclopedia.js` | 7313 to 7731 |
| [SCREEN 8 · Sound](#screen-8--sound) | `src/js/ui/08-sound.js` | 7732 to 7988 |
| [SCREEN 9 · Main loop](#screen-9--main-loop) | `src/js/ui/09-main-loop.js` | 7989 to 8029 |
| [EXTRA 1 · Calm map look and new maps](#extra-1--calm-map-look-and-new-maps) | `src/js/extras/01-maps.js` | 8030 to 8558 |
| [EXTRA 2 · Animals and kerbau](#extra-2--animals-and-kerbau) | `src/js/extras/02-animals-kerbau.js` | 8559 to 9049 |
| [EXTRA 3 · Smarter AI](#extra-3--smarter-ai) | `src/js/extras/03-ai-plus.js` | 9050 to 9097 |
| [EXTRA 4 · Groups, facing and taps](#extra-4--groups-facing-and-taps) | `src/js/extras/04-groups-facing-taps.js` | 9098 to 9348 |
| [EXTRA 5 · Compact screen](#extra-5--compact-screen) | `src/js/extras/05-compact-hud.js` | 9349 to 9473 |
| [EXTRA 6 · Base footprints, wading, wet ports, house drop-off](#extra-6--base-footprints-wading-wet-ports-house-drop-off) | `src/js/extras/06-footprint-wading.js` | 9474 to 9521 |
| [EXTRA 7 · Fire Arrows research](#extra-7--fire-arrows-research) | `src/js/extras/07-fire-arrows.js` | 9522 to 9588 |
| [EXTRA 8 · Khmer](#extra-8--khmer) | `src/js/extras/08-khmer.js` | 9589 to 11926 |
| [EXTRA 9 · The computer's Ayutthaya households](#extra-9--the-computers-ayutthaya-households) | `src/js/extras/09-ai-households.js` | 11927 to 12001 |
| [EXTRA 10 · Computer-player fixes](#extra-10--computer-player-fixes) | `src/js/extras/10-ai-fixes.js` | 12002 to 12106 |
| [EXTRA 11 · Rowing oars](#extra-11--rowing-oars) | `src/js/extras/11-oar-animation.js   (drafted by the demos thread, added in v0.9.53)` | 12107 to 12128 |
| Styles | `src/css/game.css` | inside `<style>` |
| Page layout (menus, HUD) | `src/index.html` | outside the script and styles |

## SIM 1 · Basics

`src/js/sim/01-core.js` · lines 619 to 687

Map size, tile types, saving helpers and random numbers. Everything in the SIM chapters is the game rules only: no drawing, so it can run in tests.

**Things you can tweak**

- W, H: map size in tiles (96 x 72). Missions change it in their own build.
- MAXPOP: population cap (100).
- STEP: the game ticks 30 times a second. Leave it.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `snapEnc` | 643 | Sets, Maps and typed arrays survive JSON as tagged objects |
| `snapDec` | 650 | turn saved data back into Sets, Maps and arrays |
| `mulberry32` | 659 | the seeded random number maker (same seed = same map) |
| `hash2` | 670 | a fixed pseudo-random number for a tile |
| `vnoise` | 677 | smooth noise for map shapes |
| `fbm` | 684 | layered noise for natural-looking coasts and woods |

## SIM 2 · Units, civs and buildings

`src/js/sim/02-units-buildings.js` · lines 688 to 846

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
| `CV` | 739 | which civ a team plays (0 Melaka, 1 Majapahit, 3 Ayutthaya) |
| `CI` | 744 | which column of a [Melaka, Majapahit, Ayutthaya, Khmer] table to read |
| `civOk` | 746 | can this civ use this unit or building? |
| `civEntry` | 784 | the civ's name entry for a unit or building |
| `civRole` | 786 | the English role name ("Spearman") |
| `civName` | 788 | the local name ("Tombak Warrior") |
| `shortName` | 790 | the short button label |
| `enName` | 806 | the English name, when the local name differs from it |
| `btnName` | 808 | button text: local name with (English) under it |
| `fullName` | 810 | "Local name (English)" |

## SIM 3 · Ages, resources, AI difficulty, maps

`src/js/sim/03-ages-resources-ai-maps.js` · lines 847 to 975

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
| `lineKind` | 901 | which archer-line unit a civ gets in an age |
| `ageFits` | 903 | is this unit allowed in this age? |
| `costWords` | 905 | cost as words ("50 food, 20 gold") |
| `rectOfTiles` | 956 | a rectangle from tile corners |
| `rectDist` | 958 | distance from a point to a rectangle |

## SIM 4 · Starting a game

`src/js/sim/04-game-setup.js` · lines 976 to 1423

The Game class begins here. Makes the map (genMap, rivers, islands), thins trees (openWoods), places villages, bases and resources (populate), and saves/loads (snapshot).

**Things you can tweak**

- populate(): what each side starts with and where resources go.
- openWoods(): how many trees get cleared. Missions turn it off.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `init` | 985 | ======================= setup ======================= |
| `openWoods` | 1022 | thin the woods so nothing gets trapped: no one-tile squeezes between trees, and no little clearings walled in by trees (a kerbau or deer could spawn in one... |
| `reserveRoute` | 1074 | keep a road clear of trees |
| `inb` | 1096 | is this tile inside the map? |
| `computeRegions` | 1098 | land masses: every land tile gets the number of the island (or river bank) it sits on |
| `regionAt` | 1116 | which island or river bank a point is on |
| `coastNear` | 1118 | a dry tile on the shore near (x, y), at least 5 tiles out: where a base's port road goes |
| `snapshot` | 1132 | Everything that can't be rebuilt goes into a plain JSON object. Lookup tables (byId, the spatial hash, path scratch, claims) and short-lived effects are... |
| `genMap` | 1159 | make the land, water and cliffs for a skirmish map |
| `genRiverlands` | 1224 | Riverlands: four rivers that meet in the middle; sandy fords are the only dry crossings |
| `genIslands` | 1248 | Big Islands: four large islands, one for each side and two to fight over, with deep channels between |
| `landConnected` | 1259 | can you walk from A to B? |
| `isLand` | 1274 | is the tile land? |
| `isWater` | 1276 | is the tile water? |
| `freeTile` | 1278 | is the tile empty land? |
| `addNode` | 1281 | put a tree, bush, gold or fish on the map |
| `removeNode` | 1290 | remove a used-up resource |
| `populate` | 1297 | place bases, villagers, resources and villages at the start |
| `addVillage` | 1390 | place a neutral Orang Laut village with its landing |
| `siteAt` | 1422 | the free village landing whose corner is at (tx, ty), if any |

## SIM 5 · Units, costs and ages

`src/js/sim/05-entities-ages.js` · lines 1424 to 1651

Adding units and buildings, working out prices (costOf), what a building can train, and climbing the ages.

**Things you can tweak**

- costOf(): where civ discounts are applied.
- applyAge(): what happens when an age finishes.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `addUnit` | 1433 | ======================= entities ======================= |
| `unitName` | 1452 | a unit's civ name |
| `costOf` | 1454 | price of a unit or building after civ discounts (MEL_LEVY, TEAMMOD) |
| `trainable` | 1462 | what a building can train for this team (unique units and ships belong to one civ) |
| `lockedTrain` | 1464 | what this building will train in a later age (shown greyed out with the age it needs) |
| `countOf` | 1469 | how many of a kind a team has |
| `canAfford` | 1476 | enough resources? |
| `pay` | 1478 | take the cost |
| `refund` | 1480 | give the cost back |
| `teamAge` | 1483 | ======================= ages ======================= |
| `ageText` | 1485 | what the next age still needs, as text |
| `ageNeedMet` | 1491 | are the next age's needed buildings built? |
| `startAge` | 1498 | begin researching the next age |
| `cancelAge` | 1509 | stop an age-up and refund it |
| `ageTick` | 1515 | count down age research |
| `applyAge` | 1522 | finish an age-up: Town Centre hp, unit looks, unlocks |
| `morphUnit` | 1535 | swap a unit for another kind in place, keeping its share of health |
| `armForAge` | 1542 | foot soldiers get mail in the Age of Commerce and more in the Golden Age; light ranged units turn elite in the Golden Age |
| `addBuilding` | 1551 | add a building to the map |
| `evict` | 1568 | push units off a new building's tiles |
| `setGateLock` | 1579 | an own gate: open lets your own people through and stops enemies, closed stops everyone |
| `walkable` | 1586 | can a unit stand on this tile? |
| `nearestFree` | 1594 | the closest empty tile |
| `unitNear` | 1611 | is another unit close to this spot? |
| `openSpot` | 1616 | centre of the nearest walkable tile nobody is standing on |
| `findSpawn` | 1632 | spawn tile next to a building, preferring the side facing 'toward' (and tiles nobody stands on) |

## SIM 6 · Finding the way

`src/js/sim/06-paths-and-searching.js` · lines 1652 to 1833

A* pathfinding, straight-line checks, and quick searches like "nearest enemy" or "units near here".

**Things you can tweak**

- Mostly leave alone. nearestEnemy() decides what idle soldiers notice.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `findPath` | 1660 | ======================= pathfinding ======================= |
| `los` | 1707 | straight line clear between two points? |
| `smooth` | 1720 | straighten a path so units don't zig-zag |
| `pathToRect` | 1731 | path to within `reach` of a rectangle (continuous coords) |
| `pathToPoint` | 1749 | find a path to a spot |
| `setPath` | 1764 | give a unit its new path |
| `stepMove` | 1769 | move a unit along its path for one tick |
| `rebuildHash` | 1790 | ======================= spatial queries ======================= |
| `unitsNear` | 1799 | all units within a radius (fast grid lookup) |
| `isVisible` | 1808 | is this spot out of the fog? |
| `nearestEnemy` | 1810 | the closest enemy a unit can see |

## SIM 7 · Orders

`src/js/sim/07-orders.js` · lines 1834 to 2191

What happens when you tap: gather, attack, board a ship, land, shelter in the Town Centre (town bell), trade, move in formation.

**Things you can tweak**

- BD.towncentre.garrison / BD.tower.garrison (chapter 2): how many villagers shelter.
- groupMove(): spacing of formations.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `idleOrder` | 1843 | ======================= orders ======================= |
| `gatherInfo` | 1845 | what a target gives and how fast, if it can be gathered |
| `orderGather` | 1852 | send a villager to gather |
| `orderAttack` | 1862 | send a unit to attack |
| `orderBoard` | 1867 | send a unit onto a ship |
| `roomIn` | 1869 | garrison: villagers shelter in a Town Centre (15) or tower (5); each one inside adds an arrow |
| `orderGarrison` | 1871 | send a villager to shelter in a building |
| `doGarrison` | 1873 | walk to the shelter and go inside |
| `shelterFor` | 1891 | nearest building with room to shelter |
| `ringBell` | 1897 | the town bell: every villager runs for the nearest shelter with room; All clear sends them back to work |
| `ungarrison` | 1913 | let sheltered villagers out |
| `allClear` | 1927 | end the town bell: everyone back to work |
| `orderLand` | 1935 | send a loaded ship to a beach |
| `shoreTile` | 1937 | the water tile next to a beach nearest (x, y), leaning towards (bx, by) |
| `waterReach` | 1952 | every water tile a ship can sail to from where it is |
| `doBoard` | 1966 | a land unit climbs aboard once it reaches the galley |
| `doLand` | 1987 | a galley sails to the beach nearest (x, y) and puts its troops ashore |
| `launchRaft` | 2018 | a Port pushes a burning raft out at the nearest enemy ship |
| `orderTrade` | 2032 | start a trade ship's route |
| `orderBuild` | 2034 | send a villager to build |
| `orderMove` | 2036 | plain move |
| `orderAMove` | 2038 | attack-move (fight anything on the way) |
| `command` | 2041 | group order from the player (or the AI). ids -> units owned by `team` |
| `groupMove` | 2139 | move a group in formation |

## SIM 8 · Building and training

`src/js/sim/08-building-training.js` · lines 2192 to 2406

Where a building may go, laying walls in lines, the build queue, population, and drop-off points.

**Things you can tweak**

- WALL_MAX (chapter 2) limits a wall drag.
- popCap(): MAXPOP from chapter 1.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `canPlace` | 2201 | ======================= building / training ======================= |
| `underPortArt` | 2225 | a port's hall stands up above its deck: nothing may be built where the hall's art goes, and a port's hall can't cover another building |
| `canFloat` | 2238 | Ayutthaya raft house moored out on the river: the whole 2x2 on water, its edge against the bank (a bamboo gangway), and open water on the river side so... |
| `houseKind` | 2253 | an Ayutthaya house set down on the water floats as a raft house; one built on land always stays a house (Iylia, 2026-11-08) |
| `waterSide` | 2255 | how many open water tiles ring a footprint |
| `wallPieceAt` | 2264 | the team's own palisade or wall (or any wall piece, gates included, unless plain) on a tile |
| `lineTiles` | 2270 | tiles of a wall line from (ax, ay) to (bx, by), stepping one axis at a time so there are no diagonal gaps |
| `placeLine` | 2281 | lay a palisade or wall line; own wall tiles on the way are kept, blocked tiles are skipped. returns {ok, n, why} |
| `placeBuilding` | 2303 | returns {ok, b, why} |
| `queueUnit` | 2323 | add a unit to a building's training queue |
| `cancelQueue` | 2337 | remove one from the queue and refund it |
| `popOf` | 2344 | how many people a team has |
| `popCap` | 2346 | housing limit |
| `dropOffs` | 2348 | buildings that take a resource |
| `nearestDrop` | 2353 | nearest drop-off for a resource |
| `nearestNode` | 2359 | nearest resource of a type; one with a free gathering slot wins over a full one |
| `freeSameKind` | 2383 | nearest other resource of the same kind as `like` (tree -> tree, farm -> own farm) with a free slot |
| `gatherCap` | 2394 | how many villagers (or boats) may work one resource at once |
| `claimsOf` | 2396 | how many villagers are on a resource |
| `countClaims` | 2398 | recount villagers per resource |
| `setRally` | 2403 | set where new units walk to |

## SIM 9 · Every tick: buildings, soldiers, fire

`src/js/sim/09-every-tick.js` · lines 2407 to 2889

Runs 30 times a second: buildings train and heal, soldiers pick fights by stance, healers heal, ships shoot, buildings burn.

**Things you can tweak**

- guardOrder(): how far Defensive soldiers chase (r: 11 tiles).
- fireOn(): who sets buildings alight and how often (archers 20% from Age 2).
- BURN (chapter 2) for fire strength.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `update` | 2417 | ======================= per-tick update ======================= |
| `doFishHouse` | 2435 | fishing from a raft house's deck: no walking to a drop-off, the catch goes straight into the store |
| `households` | 2452 | household while its paddy is worked, and a raft house while its woman fishes from the deck |
| `housePairs` | 2460 | one paddy per house: pair each finished land house with the nearest unused paddy touching it (farm id -> house) |
| `householdTick` | 2476 | Ayutthaya households pay food |
| `updateBuilding` | 2486 | one tick for a building: build, train, shoot, heal |
| `finishBuilding` | 2547 | a building is finished |
| `updateUnit` | 2569 | one tick for a unit: cooldowns, then its current order |
| `doIdle` | 2613 | what an idle unit does (look for enemies by stance) |
| `guardOrder` | 2639 | stances: 'agg' chases whatever it sees, 'def' (default) chases up to 11 tiles from its post then walks back, 'hold' never moves |
| `orderReturn` | 2641 | walk back to the post; a soldier hit on the way fights back instead of ignoring it |
| `breach` | 2643 | a land soldier whose way is walled off attacks the enemy wall piece that is most in the way to (gx, gy) |
| `doAMove` | 2654 | attack-move step |
| `doAttack` | 2670 | chase and hit a target |
| `doWander` | 2722 | animals wander |
| `doFlee` | 2734 | animals run from hunters |
| `doTrade` | 2746 | trade ship: sail to the Trading Post, load goods, sail home to the nearest Port and get paid by distance |
| `canHeal` | 2770 | healing: allies on land, hurt, and out of combat for HEAL_CALM seconds |
| `healOne` | 2772 | heal one unit |
| `healStep` | 2774 | idle healer: heal what's in reach, or walk over to the worst-hurt ally it can see |
| `doHeal` | 2798 | healer walks to and heals a target |
| `shipShot` | 2807 | a ship's main weapon: arrows (fire arrows from tier 1), boarding, or cannon (tier 2) |
| `secShot` | 2821 | secondary weapon (galley archers, flagship arrows) on its own reload |
| `fireOn` | 2834 | fire on buildings (lore/siege.md, Iylia 2026-10-25), all of it automatic: foot soldiers carry obor torches, gunners throw gunpowder fire pots (two fires at... |
| `ignite` | 2842 | set a building or wooden ship burning; stacks up to BURN.max |
| `updateBurning` | 2850 | burning buildings and ships lose hp |
| `explode` | 2877 | fire ship: burns everything hostile around it and sinks itself |

## SIM 10 · Gathering, repairing, damage

`src/js/sim/10-gather-repair-damage.js` · lines 2890 to 3233

Villagers gathering and carrying, repairing and demolishing, building, units pushing apart, and the damage formula. Also fog of war and the win/lose check.

**Things you can tweak**

- damage(): the damage formula (attack + bonus - armour).
- doRepair(): repair cost and speed.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `doGather` | 2899 | villager gathers, carries the load to a drop-off, and goes back |
| `workSpot` | 2999 | where a gatherer stands while working: inside a farm, or hugging the side of a node it walked up to |
| `doRepair` | 3029 | repair: a full fix takes 1.5x the build time for one villager (more help, faster) and costs half the building's price in wood (at least 25), paid as the... |
| `canDemolish` | 3051 | knock down your own building: nothing comes back. The Town Centre can't be (losing it loses the game) |
| `demolish` | 3053 | take down your own building |
| `doBuild` | 3062 | villager builds |
| `separate` | 3086 | push units apart so they don't stack |
| `nudge` | 3108 | small push for one unit |
| `gunFx` | 3114 | gunpowder at the muzzle: a flash, then thick pale smoke billowing forward and drifting up |
| `damage` | 3120 | the damage formula: attack + bonus - armour |
| `onKilled` | 3159 | something died: score, loot, messages |
| `msg` | 3183 | show a short message |
| `cleanup` | 3186 | remove the dead |
| `updateFx` | 3199 | age out effects |
| `updateFog` | 3213 | recompute what each side can see |
| `checkEnd` | 3229 | win or lose? |

## SIM 11 · What you tapped, and the enemy AI

`src/js/sim/11-enemy-ai.js` · lines 3234 to 3518

pick() finds what is under your finger. aiTick() is the computer player: it gathers, builds, trains, ages up, attacks and retreats.

**Things you can tweak**

- DIFF (chapter 3) is the safest place to change the AI.
- aiRetreat(): when a beaten attack falls back.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `pick` | 3243 | ======================= picking ======================= |
| `aiTick` | 3269 | ======================= enemy AI (Majapahit) ======================= |
| `aiFerry` | 3427 | Big Islands: board a wave onto the galleys, sail them over and land it by the enemy base; anyone already ashore over there marches on the nearest enemy... |
| `aiRetreat` | 3470 | an attack that has clearly failed comes home: under a third left, or still fighting after 3 minutes |
| `aiBuild` | 3481 | AI places a building near its Town Centre |
| `aiBuildShore` | 3494 | AI places a port on the coast |
| `aiBuildNear` | 3504 | AI places a drop-off near resources |

## ART 1 · Drawing basics

`src/js/art/01-core.js` · lines 3519 to 3588

All art is drawn by code, pixel by pixel, then cached as pictures. Team colours and the sprite helper live here.

**Things you can tweak**

- TEAMC: each team's colours. SKIN, HAIR, STEEL, WOOD: shared colours.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `cv` | 3541 | make a blank drawing canvas |
| `sprite` | 3543 | draw a picture once with the pixel painter P, then reuse the cached copy |
| `outlineCanvas` | 3554 | add the dark outline around a sprite |
| `whiteOf` | 3568 | a white copy of a sprite (flash when hit) |
| `disc` | 3575 | paint a filled pixel circle |
| `planks` | 3577 | paint a wooden plank wall |
| `roofGable` | 3579 | paint a sloped gable roof |
| `posts` | 3587 | paint wooden stilts or posts |

## ART 2 · People

`src/js/art/02-people.js` · lines 3589 to 3801

Villagers and soldiers: bodies, legs, weapons and the walk cycle.

**Things you can tweak**

- GOLD, LUK, LEGS: shared colours and leg poses.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `drawUnit` | 3609 | paint a Melaka/Majapahit person: body, clothes, weapon and pose |
| `unitAge` | 3737 | the team's age picks the look (AGEART, below); neutral and pre-age callers get the Kingdom Age roster |
| `unitSprite` | 3739 | the picture for a unit, with its age look |
| `civUnitSprite` | 3741 | the picture for a unit by civ (Ayutthaya has its own art) |
| `deerSprite` | 3747 | deer picture |
| `carcassSprite` | 3757 | hunted animal carcass picture |
| `hull` | 3766 | hull with upswept bow and stern; x0..x1 is the deck length, y the deck line |
| `tanja` | 3773 | tanja: slanted four-sided sail between two spars, the classic Nusantara rig |
| `boatSprite` | 3781 | fishing boat picture |

## ART 3 · Nature

`src/js/art/03-nature.js` · lines 3802 to 3848

Trees, bushes, gold, fish and deer.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `treeSprite` | 3807 | ------------------------------ nature ------------------------------ |
| `bushSprite` | 3833 | berry bush picture |
| `goldSprite` | 3841 | gold deposit picture |

## ART 4 · Ships

`src/js/art/04-ships.js` · lines 3849 to 4024

Every civ's ships, sails and hulls (NAVAL).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `hull` | 3869 | Hull with an upswept bow and stern. x0..x1 is the deck length, y the deck line. |
| `tanja` | 3877 | Tanja sail: slanted four-sided sail between two spars, the classic Nusantara rig. |
| `fan` | 3885 | Junk-style battened fan sail (the green sails of the great Jong). |
| `sq` | 3893 | Square sail with a darker belly edge (European-influenced late ships). |
| `mast` | 3895 | paint a ship mast |
| `flag` | 3897 | paint a small flag |
| `oars` | 3899 | paint a row of oars |
| `crew` | 3905 | paint a crewman on deck |
| `flames` | 3907 | paint flames |
| `navalSprite` | 3921 | a ship picture by kind and civ |

## ART 5 · Melaka and Majapahit buildings

`src/js/art/05-melaka-majapahit-buildings.js` · lines 4025 to 4352

Town Centres, houses, barracks and other buildings for the first two civs (CIVB).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `weave` | 4039 | paint woven bamboo walls |
| `sacks` | 4041 | paint grain sacks |
| `crates` | 4043 | paint trade crates |
| `banner` | 4045 | paint a Melaka banner |
| `melakaBuilding` | 4048 | a Melaka building picture |
| `neutralSite` | 4098 | Neutral map sites. Pangkalan can only be built on a landing next to a settlement. |
| `brick` | 4126 | paint red brick courses |
| `meru` | 4128 | meru: stacked black thatch tiers, each narrower than the one below |
| `surya` | 4130 | sun of Majapahit (Surya Majapahit) emblem |
| `mjBanner` | 4132 | paint a Majapahit banner |
| `majapahitBuilding` | 4135 | a Majapahit building picture |
| `ijukRoof` | 4192 | black ijuk gable roof with a thick dark edge |
| `majapahitBase` | 4195 | Majapahit Town Centre and palace base |
| `pier` | 4237 | pier() and rack() from buildings-mainland.js, used by the Majapahit port and barracks |
| `rack` | 4239 | paint a drying rack |
| `drawHealer` | 4249 | paint a healer (Tabib, Acaraki, Mo) |
| `healerSprite` | 4296 | healer picture |
| `herbBed` | 4304 | paint a herb bed |
| `healerBuilding` | 4307 | healer building picture (Rumah Tabib, Patirthan) |

## ART 6 · Ayutthaya

`src/js/art/06-ayutthaya.js` · lines 4353 to 5263

All Ayutthaya art: people, elephants, buildings and boats (AYART).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `ayUnit` | 4377 | an Ayutthaya unit picture |
| `ayuPerson` | 4385 | paint an Ayutthaya person |
| `ayuElephant` | 4503 | ---------- Chang Suek: war elephant, 32x32, facing right ---------- |
| `ayuCannon` | 4574 | ---------- bronze cannon on a field carriage, 26x18, with a purple pennant ---------- |
| `ayRoofTri` | 4614 | steep roof triangle seen from the gable end: tile courses, a coloured rim along both slopes |
| `ayChofa` | 4622 | chofa: slender gold hook rising from the gable apex |
| `ayHangHong` | 4624 | hang hong: small upturned gold curls at the lower ends of the gable boards |
| `ayGable` | 4626 | Thai gable: tiled triangle, dark gable face framed by gold pan lom boards, chofa on top, hang hong at the foot |
| `ayEave` | 4644 | eave skirt: a lower roof tier spreading out under a gable |
| `ayWhite` | 4652 | white-washed brick: lime plaster with faint courses and weathering |
| `ayLeaf` | 4658 | bai sema merlon: a leaf shape with a point on top |
| `ayBanner` | 4663 | purple thong banner with a little white elephant |
| `ayTeak` | 4669 | teak panel wall (fa pakon): framed panels |
| `ayHouse` | 4675 | small Ruean Thai, used by the house and the raft house |
| `ayBuilding` | 4695 | an Ayutthaya building picture |
| `hull` | 4836 | Hull with an upswept bow and stern. x0..x1 is the deck length, y the deck line. |
| `tanja` | 4844 | Tanja sail: slanted four-sided sail between two spars, the classic Nusantara rig. |
| `fan` | 4852 | Junk-style battened fan sail (the green sails of the great Jong). |
| `sq` | 4860 | Square sail with a darker belly edge (European-influenced late ships). |
| `mast` | 4862 | paint a ship mast |
| `flag` | 4864 | paint a small flag |
| `oars` | 4866 | paint a row of oars |
| `crew` | 4872 | paint a crewman on deck |
| `flames` | 4874 | paint flames |
| `navalSprite` | 4888 | a ship picture by kind and civ |
| `junk` | 5007 | Battened junk sail: a tall rectangle with battens and a rounded top-front corner. |
| `prow` | 5012 | Tall curving prow (Thai and Khmer barges). |
| `eye` | 5014 | Painted bow eye, the mark of Vietnamese boats. |
| `pavilion` | 5016 | Pavilion with a tiered pointed roof. |
| `mainlandShip` | 5022 | a Khmer/Dai Viet ship picture (battle demos) |
| `womanSprite` | 5141 | Phrai Ying: a village woman of Ayutthaya. Short hair (as European visitors noted of Siamese women), a sabai cloth across the chest, an ankle-length pha sin,... |
| `aySpears` | 5179 | rack of spears with red tassels |
| `ayShield` | 5181 | small purple round shield with a gold boss |
| `ayBuildingX` | 5183 | Ayutthaya barracks, port, granary, teak store and farm pictures |
| `unit` | 5251 | an Ayutthaya unit picture (falls back to the shared art) |
| `building` | 5259 | Ayutthaya building picture (shared entry point) |
| `ship` | 5261 | Ayutthaya ship picture (shared entry point) |

## ART 7 · Soldiers through the ages

`src/js/art/07-age-looks.js` · lines 5264 to 5608

How soldiers' dress changes each age (AGEART), plus guns and armour (XU).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `hexRGB` | 5280 | Melaka age progression mockups. Runs in the game page after art.js (and heroes-art.js). melAge(kind, age, anim, f): keris / tombak / archer drawn with the... |
| `recolor` | 5282 | swap colours on a finished picture |
| `melAge` | 5290 | Melaka soldier picture for a given age |
| `melGunner` | 5316 | Melaka gunner picture |
| `melMeriam` | 5340 | Melaka bronze cannon picture |
| `xuFlash` | 5370 | muzzle flash pointing right, x = first pixel past the muzzle, y = bore centre |
| `xuSmoke` | 5373 | a few puffs drifting up from (x, y) |
| `xUnit` | 5379 | extra unit pictures (guns, armour) |
| `mpAge` | 5496 | ---------- Majapahit: the game's Majapahit drawing, a kere (mail coat) from age 2, a bronze helmet in age 3 ---------- |
| `helmet` | 5515 | paint a bronze helmet |
| `mpMusket` | 5520 | the Bedil Kraton (Golden Age): the bedil gunner in a kere with a gold belt |
| `lightAge` | 5530 | ---------- light ranged units: levy cloth in age 1, a gold sash and band in age 4, never mail ---------- |
| `canvasRecolor` | 5541 | copy a picture with colours swapped |
| `ayAge` | 5549 | Ayutthaya soldier picture for a given age |
| `unit` | 5568 | pick the right age look for any civ's soldier |
| `shipSprite` | 5593 | the picture for a ship on the map |
| `raftSprite` | 5595 | rakit api: a bamboo raft heaped with dry fronds and husks, already alight |
| `shipAnchor` | 5607 | where a ship picture sits on its tile |

## ART 8 · Shared buildings and walls

`src/js/art/08-shared-buildings.js` · lines 5609 to 5830

Walls, gates, farms, ports and other buildings every civ shares, and wall styles by age.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `wallSprite` | 5617 | one wall tile. mask: 1 N, 2 E, 4 S, 8 W neighbours of the same side; open: a gate with friends close by. Palisade: sharpened logs. Melaka Kubu: planked... |
| `sawahSprite` | 5743 | Sawah: stepped rice terraces with water between the rows, earth bunds and a dangau hut (lore/scenes/bld-extra.js, fitted to 3 tiles) |
| `buildingSprite` | 5767 | the picture for a building |
| `civBuildingSprite` | 5769 | the picture for a building by civ |

## ART 9 · Icons

`src/js/art/09-icons.js` · lines 5831 to 5874

Small pictures for buttons, and marks on the ground.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `iconSprite` | 5836 | ------------------------------ icons & decals ------------------------------ |
| `rubbleSprite` | 5865 | rubble left by a destroyed building |

## ART 10 · Ground

`src/js/art/10-terrain.js` · lines 5875 to 5966

Grass, sand, water and cliffs (PAL is the ground palette).

**Things you can tweak**

- PAL: ground colours.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `buildTerrain` | 5888 | paint the whole ground map once at the start |
| `buildMiniBase` | 5959 | paint the minimap ground |

## SCREEN 1 · Screen, camera, fog

`src/js/ui/01-screen-camera-fog.js` · lines 5967 to 6087

Everything the player sees and touches starts here: the canvas, the camera, the fog of war and the build list.

**Things you can tweak**

- setZoom(): zoom limits, clamp(z, 0.38, 2.6). 0.38 = furthest out.
- clampCam(): how far past the map edge you can pan (0.3 and 0.35 of the screen).
- BUILD_ORDER, ECO_BLD: the order of build buttons and which tab they sit in.
- FORMS: formation types.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `clamp` | 6001 | ---------------- helpers ---------------- |
| `s2w` | 6003 | screen point to map point |
| `w2s` | 6005 | map point to screen point |
| `fmtTime` | 6007 | seconds as m:ss |
| `dataURL` | 6010 | picture as an image link (cached) |
| `fitIcon` | 6015 | shrink a sprite into an icon |
| `unitIcon` | 6024 | button icon for a unit |
| `bldIcon` | 6026 | button icon for a building |
| `resIcon` | 6032 | icon for food, wood or gold |
| `nodeIcon` | 6034 | icon for a resource on the map |
| `toast` | 6039 | pop-up message on screen |
| `resize` | 6047 | ---------------- view and camera ---------------- |
| `clampCam` | 6055 | the camera may run a little past each edge, so the corners can be brought out from under the HUD |
| `setZoom` | 6061 | zoom the camera, kept between 0.38 (far) and 2.6 (close) |
| `centerOn` | 6068 | move the camera to a tile |
| `inView` | 6070 | is this on screen? |
| `initFog` | 6073 | ---------------- fog ---------------- |
| `refreshFog` | 6078 | repaint the fog layer |

## SCREEN 2 · Drawing the battlefield

`src/js/ui/02-drawing.js` · lines 6088 to 6602

Draws ground, buildings, units, health bars, fire, arrows and the minimap every frame, sorted so nearer things cover farther ones.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `ell` | 6094 | ---------------- drawing ---------------- |
| `shadow` | 6096 | soft shadow under a unit |
| `hpBar` | 6098 | health bar |
| `isSel` | 6103 | is this selected? |
| `toolFor` | 6106 | which tool a villager holds for its job |
| `paintUnit` | 6113 | draw one unit |
| `torchFor` | 6161 | foot soldiers burn buildings with an obor (torch) rather than hacking at them with their weapons (lore/siege.md) |
| `paintTorch` | 6167 | draw the obor torch pose |
| `paintNode` | 6184 | draw a resource |
| `buildWallGrid` | 6208 | map of where wall pieces are |
| `wallMask` | 6214 | which neighbours a wall piece joins |
| `raftSide` | 6221 | which way a raft house leans to the water |
| `paintRaftHouse` | 6228 | draw a raft house |
| `paintFisher` | 6255 | draw the woman fishing from a raft house |
| `paintJetty` | 6269 | a trading post's jetty: plank walk and posts running out over the water below its landing |
| `paintBuilding` | 6281 |  |
| `paintFx` | 6312 | draw effects (corpses, sparks) |
| `paintTop` | 6330 | draw top-layer effects (gun flashes) |
| `drawArrow` | 6374 | draw arrows and bullets in flight |
| `jobTarget` | 6403 | where a unit is headed for its job (gather / build / hunt target), if anywhere |
| `targetRing` | 6409 | ring around a target |
| `paintJobs` | 6415 | dashed trail from selected workers to their job |
| `paintMarkers` | 6430 | tap markers on the ground |
| `paintPlacement` | 6449 | the building ghost while placing |
| `paintLinePlacement` | 6469 | a wall line: every tile green (new), grey (already walled) or red (blocked), with the count and cost by its end |
| `placeButtons` | 6493 | touch placement: a ✓ (build) and ✗ (cancel) button under the ghost; their screen spots are kept for hit tests |
| `paintPlaceButtons` | 6500 | the Place/Cancel buttons on the ghost |
| `render` | 6512 | draw the whole frame |
| `drawMini` | 6578 | draw the minimap |

## SCREEN 3 · Selecting and giving orders

`src/js/ui/03-selecting.js` · lines 6603 to 6806

Turns taps into selections and orders (tap a unit, box select, double tap for all of a kind).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `selUnits` | 6608 | ---------------- selection and orders ---------------- |
| `select` | 6610 | change the selection |
| `addMarker` | 6612 | show where you tapped |
| `issue` | 6614 | give the selected units an order at a spot |
| `canRally` | 6630 | can this building have a rally point? |
| `setRallyFor` | 6632 | set a rally point from a tap |
| `contextCommand` | 6638 | the right order for what you tapped (gather, attack, repair...) |
| `selectSameKind` | 6644 | select all units of this kind on screen |
| `placeAt` | 6649 | move the building ghost |
| `nearestSite` | 6655 | nearest free village landing (trading post) |
| `tryPlace` | 6664 | place the building if the spot is OK |
| `startPlace` | 6681 | start placing a building |
| `nearWallPiece` | 6707 | nearest wall piece (for gates) |
| `findSpot` | 6713 | a good free spot for a building |
| `clearRallyTap` | 6724 | cancel a pending rally tap |
| `handleTap` | 6726 | what one tap does |
| `boxSelect` | 6776 | select everything inside a dragged box |
| `idleVillagers` | 6787 | list idle villagers |
| `cycleIdle` | 6790 | jump to the next idle villager |
| `selectArmy` | 6795 | select all soldiers |
| `selectNavy` | 6801 | every warship (fishing boats and trade ships keep working) |

## SCREEN 4 · Touch, mouse and keys

`src/js/ui/04-touch-mouse-keys.js` · lines 6807 to 6937

Finger drag to scroll, pinch to zoom, hold-drag to box select, mouse wheel, keyboard keys.

**Things you can tweak**

- The pinch zoom limit is also here (0.38, 2.6): keep it the same as setZoom().

**Functions**

| Name | Line | What it does |
|---|---|---|
| `pos` | 6814 | ---------------- pointer input ---------------- |
| `endPointer` | 6879 | finger or mouse lifted: tap, drag or box |
| `miniGo` | 6903 | tap the minimap to move the camera |

## SCREEN 5 · Action panel

`src/js/ui/05-action-panel.js` · lines 6938 to 7175

The panel at the bottom: build tabs, train buttons, stance, bell, repair, demolish.

**Things you can tweak**

- STANCES: the stance names and order.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `costHTML` | 6947 | cost shown with icons |
| `costTitle` | 6952 | cost as text |
| `cmdBtn` | 6954 | make one panel button |
| `lockBtn` | 6958 | a button for something a later age brings: greyed out, tapping it says which age |
| `ageBtn` | 6963 | the Town Centre's age-up button: the next age and its cost, or the work under way (tap to call it off) |
| `describeOrder` | 6970 | what a unit is doing, as text |
| `bldNote` | 6993 | help line for a selected building |
| `pName` | 7007 | name line in the panel |
| `buildPanel` | 7009 | build the bottom panel for the selection |
| `structKey` | 7101 | panel layout key (rebuild only when it changes) |
| `updatePanel` | 7108 | refresh numbers on the panel |
| `stanceOfSel` | 7124 | stance of the selected soldiers |
| `cycleStance` | 7126 | Stance button |
| `cycleFormation` | 7134 | Formation button |
| `stopSel` | 7136 | Stop button |

## SCREEN 6 · Top bar, game flow and saves

`src/js/ui/06-hud-saves.js` · lines 7176 to 7312

Resource bar, messages, pause, win/lose screens, autosave and the 3 save slots.

**Things you can tweak**

- SAVE_KEY / SLOTS_KEY: where saves are kept on the phone.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `hintText` | 7185 | the hint line at the top |
| `updateHud` | 7194 | refresh the top bar |
| `showOv` | 7211 | ---------------- game flow ---------------- |
| `startGame` | 7216 | start a skirmish |
| `enterGame` | 7225 | shared by a new game and a resumed one: rebuild the view state around G |
| `syncSpeedButtons` | 7233 | show which game speed is on |
| `lsGet` | 7238 | storage can be missing (private windows, previews): the game still runs, it just can't resume |
| `lsSet` | 7240 | save to the phone's storage |
| `lsDel` | 7242 | delete from the phone's storage |
| `saveSettings` | 7246 | save settings |
| `slotMetas` | 7253 | what is in the 3 save slots |
| `slotPick` | 7255 | which slot a new game uses |
| `slotWrite` | 7257 | write a save slot |
| `slotRead` | 7259 | read a save slot |
| `slotDel` | 7261 | delete a save slot |
| `slotNewest` | 7263 | most recent save |
| `slotLine` | 7265 | save slot label text |
| `saveGame` | 7269 | save the current game |
| `openSlot` | 7276 | a mission save opens its own page, which loads it |
| `continueGame` | 7283 | load a saved game |
| `quitToMenu` | 7292 | save and go to the menu |
| `discardGame` | 7294 | leave without keeping anything from this game: every slot it wrote goes back to what it held before |
| `confirmBox` | 7302 | a yes/no box over whatever is on screen |

## SCREEN 7 · Menus and encyclopedia

`src/js/ui/07-menus-encyclopedia.js` · lines 7313 to 7731

Home screen, Skirmish setup, Campaign and Battles lists, mission briefings, Encyclopedia text, Settings.

**Things you can tweak**

- BUILD: the version shown in Settings.
- ENCY_UNITS / ENCY_BLDS / ENCY_CIVS / ENCY_GUIDE: encyclopedia text.
- CAMPAIGNS / MISSIONS: mission lists, briefings and which are unlocked.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `showMenu` | 7329 | show a menu screen |
| `fitMenuText` | 7343 |  |
| `delAsk` | 7361 | two-tap Delete on the home screen |
| `refreshHome` | 7367 | update the home screen |
| `renderSlots` | 7376 | Load game screen |
| `setVerNote` | 7384 | version, updates and exit (the installed app has no browser bar to reload or close it) |
| `syncInstall` | 7390 |  |
| `installApp` | 7397 |  |
| `checkForUpdate` | 7399 | Settings > Check for updates |
| `showUpdateReady` | 7413 | bar saying a new version is ready |
| `exitApp` | 7421 | Exit button |
| `toastMenu` | 7427 | pop-up message on the menu |
| `syncMenuSegs` | 7432 | highlight the chosen Skirmish options |
| `portraitImg` | 7595 | hero portrait picture |
| `renderCampaign` | 7597 | Campaign screen |
| `showBrief` | 7612 | mission briefing screen |
| `renderHeroes` | 7626 | Encyclopedia heroes tab |
| `paintMenuArt` | 7639 | menu background art |
| `renderEncy` | 7646 | Encyclopedia screen |
| `renderEncyList` | 7651 | Encyclopedia list for the chosen tab |
| `togglePause` | 7727 | pause or resume |

## SCREEN 8 · Sound

`src/js/ui/08-sound.js` · lines 7732 to 7988

All sounds and music are made by code (SFX).

**Things you can tweak**

- master.gain.value (0.22): overall volume.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `unlock` | 7745 | start the sound system after the first tap (phones need a tap first) |
| `note` | 7759 | play one music note |
| `noiseAt` | 7770 | drum and splash noise |
| `play` | 7816 | play a named sound effect |
| `schedule` | 7840 | keep the music playing ahead of time |
| `menuTheme` | 7869 | the menus: the asli melody slowed right down on a soft triangle, a gambus pluck under it, the sea washing in every two bars and a gong every four |
| `setMood` | 7884 | switch music between calm and battle |
| `apply` | 7886 | fade to the new music mood |
| `sfxForMsg` | 7891 | which sound goes with which game message |
| `sfxTick` | 7946 | play sounds for what happened this frame |
| `endGame` | 7958 | game over: show the result |

## SCREEN 9 · Main loop

`src/js/ui/09-main-loop.js` · lines 7989 to 8029

Starts the game and keeps it ticking: 30 rule steps a second, drawing every frame.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `frame` | 7994 | ---------------- main loop ---------------- |

## EXTRA 1 · Calm map look and new maps

`src/js/extras/01-maps.js` · lines 8030 to 8558

Add-on: the quieter ground painting and the newer skirmish maps (Highlands, Deep Jungle, Mangrove Delta...).

**Things you can tweak**

- NEWMAPS entries: each new map's layout.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `paint` | 8065 | paint the calm ground look |
| `tree` | 8112 | paint a regional tree (palm, broadleaf...) |
| `plant` | 8132 | biome plants, same palette and outline as the game's trees |
| `wildSprite` | 8216 | ---------- sprites (game pixel style: 2x bake, auto outline) ---------- |
| `foodSprite` | 8234 | durian and wild banana pictures |
| `treeFor` | 8246 | which tree type grows at a spot |
| `fields` | 8256 | ---------- the three maps: terrain fields worked out from the seed only ---------- |
| `lookOf` | 8273 | which ground look a map uses |
| `clearStarts` | 8289 | clear space around the start bases |
| `linkStarts` | 8294 | make sure both bases can reach each other |
| `genHighlands` | 8303 | make the Highlands map |
| `genJungle` | 8330 | make the Deep Jungle map |
| `genDelta` | 8346 | make the Mangrove Delta map |

## EXTRA 2 · Animals and kerbau

`src/js/extras/02-animals-kerbau.js` · lines 8559 to 9049

Add-on: fruit groves, hunt animals (kancil, boar, seladang) and kerbau herding, fattening and ploughing.

**Things you can tweak**

- KB: cap 6 kerbau each, perGran 3 per granary, fat0 200 -> fatMax 400 food over fatTime 240 s, plough 1.3 (= 30% faster farm), buy 75 gold.
- NK.durian / NK.pisang: food in the new fruit trees.
- UD.seladang atk: how hard it fights back.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `bananaSprite` | 8587 | ---------- art ---------- |
| `berryArt` | 8604 | banana grove or mango tree picture |
| `kerbauSprite` | 8607 | kerbau picture: standing, grazing (head down) or ploughing (yoke and plough) |
| `haySprite` | 8651 | hay pile at the granary |
| `syahbandarSprite` | 8657 | Syahbandar Port (Melaka, Kingdom Age on): the lore hall, same size and footing as the port |
| `homeFor` | 8699 | where an owned kerbau should stand (granary, Town Centre or farm) |
| `sendHome` | 8712 | walk a kerbau to its spot |
| `kbSide` | 8776 | the quietest side of a building for kerbau spots |
| `slotIndex` | 8793 | which standing spot a kerbau gets (by arrival time) |
| `slotPoint` | 8803 | map position of a standing spot |
| `kbTick` | 8818 | kerbau each tick: claim, fatten, plough, follow |

## EXTRA 3 · Smarter AI

`src/js/extras/03-ai-plus.js` · lines 9050 to 9097

Add-on: the computer runs trade ships, claims wild kerbau, and Melaka's AI ploughs with them.

**Things you can tweak**

- AIP.traders: trade ships per difficulty (2/3/4).
- AIP.claimEvery (8 s), AIP.claimR (26 tiles): how often and how far it looks for kerbau.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `aiPlus` | 9067 | the AI's extra jobs: trade ships, claim kerbau, plough |

## EXTRA 4 · Groups, facing and taps

`src/js/extras/04-groups-facing-taps.js` · lines 9098 to 9348

group tabs 1-4 and Make group, the Face button, soldiers facing their move direction, one-tap orders with two-finger deselect (or double-tap orders).

**Things you can tweak**

- TAP_MODE: 'single' (one tap orders) or 'double'; players switch it in Settings > Orders on touch (saved as seak-tapmode).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `aimable` | 9120 |  |
| `startAim` | 9125 |  |
| `setTapMode` | 9139 |  |
| `twoFingerTap` | 9140 |  |
| `faceSoldiers` | 9166 | the Face button: press where the soldiers should stand, drag to face, let go |
| `toggleFace` | 9167 |  |
| `faceAim` | 9172 |  |
| `faceIcon` | 9181 | pixel icon: a turning arrow around the spot where the soldiers stand |
| `aimMove` | 9214 |  |
| `aimDir` | 9215 |  |
| `aimEnd` | 9216 |  |
| `paintAim` | 9228 |  |
| `groupUnits` | 9260 |  |
| `soldiersSel` | 9261 |  |
| `grpPanelButtons` | 9262 |  |
| `saveGroup` | 9271 |  |
| `makeGroup` | 9278 |  |
| `pickGroup` | 9283 |  |
| `updateGroupBar` | 9306 |  |
| `closeGrpMenu` | 9320 |  |
| `openGrpMenu` | 9321 |  |

## EXTRA 5 · Compact screen

`src/js/extras/05-compact-hud.js` · lines 9349 to 9473

a bigger play area: no hint strip (small clock, tips pop up then fade), slim one-row panel, icon-only command buttons, smaller foldable minimap.

**Things you can tweak**

- the CSS sizes at the top (minimap 84x63) and how long a tip stays (5 s).

**Functions**

| Name | Line | What it does |
|---|---|---|
| `nameOf` | 9421 |  |
| `boot` | 9435 |  |
| `compactRest` | 9458 | the parts every page gets: the minimap fold button and group tabs that appear once a group exists |

## EXTRA 6 · Base footprints, wading, wet ports, house drop-off

`src/js/extras/06-footprint-wading.js` · lines 9474 to 9521

buildings stand on their base only (the roof hangs over the tiles behind), land units wade through shallow water in Skirmish, a Port's deck may sit on shallow water, Ayutthaya paddy farmers drop rice at their paired house, and the panel button tidy-ups (centred icons, red Demolish, one-row queue).

**Things you can tweak**

- FOOT: how many tile rows each building really stands on.
- WADE / PORTWET: switch wading and ports-on-shallows off. Missions keep their own water rules (no wading).
- HOUSEDROP: Ayutthaya farmers drop rice at their house.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `wadeOn` | 9489 | wading is for Skirmish; campaign missions and battles (they have setupObj) keep their own water rules |

## EXTRA 7 · Fire Arrows research

`src/js/extras/07-fire-arrows.js` · lines 9522 to 9588

Panah Api (lore/siege.md): from Age 2 the Barracks can research Fire Arrows once. Archers then do extra damage to buildings and set them alight more often. Torches on melee hits stay automatic.

**Things you can tweak**

- FIRE_ARROWS.cost / time / age: price, research seconds and the age it opens in.
- FIRE_ARROWS.bld: extra damage per arrow on a building; FIRE_ARROWS.chance: chance an arrow lights it (20% before).
- FIRE_ARROWS.aiGold: gold the computer keeps spare before it researches.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `fireArrowBtn` | 9582 | the Barracks button: research, progress, or done |

## EXTRA 8 · Khmer

`src/js/extras/08-khmer.js` · lines 9589 to 11926

the fourth civ (civ id 4, column 3 of the per-civ tables). Groundwork: every per-civ table gets a Khmer column. Until Khmer's own roster lands, a missing Khmer value copies Melaka's, so nothing breaks.

**Things you can tweak**

- KHMER: Khmer's own values; anything set here wins over the Melaka copy.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `barayPlots` | 9621 | the 8 plots (top-left tile of a 2 x 2 farm): 3 above, 3 below, 1 at each end |
| `barayPlotOf` | 9626 | which plot of Baray b this farm stands on (-1: none) |
| `plotFarm` | 9631 | the farm standing on a plot, if any |
| `weave` | 9656 |  |
| `sacks` | 9657 |  |
| `crates` | 9658 |  |
| `banner` | 9659 |  |
| `melakaBuilding` | 9661 |  |
| `neutralSite` | 9711 | Neutral map sites. Pangkalan can only be built on a landing next to a settlement. |
| `brick` | 9739 |  |
| `meru` | 9741 | meru: stacked black thatch tiers, each narrower than the one below |
| `surya` | 9743 | sun of Majapahit (Surya Majapahit) emblem |
| `mjBanner` | 9744 |  |
| `majapahitBuilding` | 9746 |  |
| `ijukRoof` | 9803 | black ijuk gable roof with a thick dark edge |
| `majapahitBase` | 9805 |  |
| `hull` | 9853 | Hull with an upswept bow and stern. x0..x1 is the deck length, y the deck line. |
| `tanja` | 9861 | Tanja sail: slanted four-sided sail between two spars, the classic Nusantara rig. |
| `fan` | 9869 | Junk-style battened fan sail (the green sails of the great Jong). |
| `sq` | 9877 | Square sail with a darker belly edge (European-influenced late ships). |
| `mast` | 9878 |  |
| `flag` | 9879 |  |
| `oars` | 9880 | OARPH (0-3) set while a moving ship is drawn: every oar takes the same stroke together: mid, steep, mid, flat |
| `crew` | 9885 |  |
| `flames` | 9886 |  |
| `navalSprite` | 9899 |  |
| `drawCivUnit` | 10004 |  |
| `civUnitSprite` | 10090 |  |
| `elephantSprite` | 10095 | Chang Suek: Ayutthaya war elephant with a mahout and a spearman in a gilded howdah. 28x26 logical. |
| `drawKhmerUnit` | 10131 |  |
| `khmerUnitSprite` | 10175 |  |
| `ballistaElephantSprite` | 10180 | Ballista Elephant: elephant with a large double-bow crossbow on its back, crewed by two. 28x26 logical. |
| `khmerCanoeSprite` | 10206 | River war canoe from the Bayon naval relief: long, low, many paddlers, a carved prow. 32x18 logical. |
| `junk` | 10234 | Battened junk sail: a tall rectangle with battens and a rounded top-front corner. |
| `prow` | 10239 | Tall curving prow (Thai and Khmer barges). |
| `eye` | 10241 | Painted bow eye, the mark of Vietnamese boats. |
| `pavilion` | 10243 | Pavilion with a tiered pointed roof. |
| `mainlandShip` | 10248 |  |
| `civTeam` | 10379 |  |
| `thaiRoof` | 10385 | Thai roof: steep layered gable with chofa horns at the ridge ends |
| `vietRoof` | 10391 | Vietnamese roof: low tiled hip roof with upturned corners |
| `prasat` | 10398 | Khmer prasat tower: stepped sandstone tower with a lotus-bud top |
| `mainlandBuilding` | 10403 |  |
| `pier` | 10504 |  |
| `rack` | 10505 |  |
| `mainlandBase` | 10507 |  |
| `kmHash` | 10595 | deterministic hash for pit/texture placement |
| `kmLaterite` | 10597 | laterite blocks: rusty orange-brown, staggered courses, dark pits |
| `kmSand` | 10612 | sandstone: smooth grey-tan ashlar |
| `kmCoping` | 10622 | sandstone coping / cornice band |
| `kmPrasat` | 10624 | corncob prasat tower: a body with a false door, then stacked tiers tapering to a lotus bud |
| `kmFace` | 10648 | carved Bayon face: crown, brows, closed eyes, broad nose, calm smile. s = 1 small (7x9) or 2 large (11x13) |
| `kmNaga` | 10670 | naga balustrade: a stone serpent body on little posts, ending in a fanned multi-headed hood |
| `kmBanner` | 10680 | blue team banner with a gold border and a small gold lotus |
| `kmTileRoof` | 10682 | steep tile roof with ribbed tile channels and upswept gold gable horns |
| `kmBuilding` | 10693 |  |
| `cartBallistaSprite` | 10811 |  |
| `kmHash` | 10859 | deterministic hash for pit/texture placement |
| `kmLaterite` | 10861 | laterite blocks: rusty orange-brown, staggered courses, dark pits |
| `kmSand` | 10876 | sandstone: smooth grey-tan ashlar |
| `kmCoping` | 10886 | sandstone coping / cornice band |
| `kmPrasat` | 10888 | corncob prasat tower: a body with a false door, then stacked tiers tapering to a lotus bud |
| `kmFace` | 10912 | carved Bayon face: crown, brows, closed eyes, broad nose, calm smile. s = 1 small (7x9) or 2 large (11x13) |
| `kmNaga` | 10934 | naga balustrade: a stone serpent body on little posts, ending in a fanned multi-headed hood |
| `kmBanner` | 10944 | blue team banner with a gold border and a small gold lotus |
| `kmTileRoof` | 10946 | steep tile roof with ribbed tile channels and upswept gold gable horns |
| `kmBuilding` | 10957 |  |
| `bxPaddy` | 11078 | rice paddy shared by both: water, bunds, rows of rice that grow with the level |
| `bxSpears` | 11090 | a rack of spears (tassel colour per civ) |
| `kmBuildingX` | 11092 |  |
| `building` | 11145 |  |
| `kmUnit` | 11278 |  |
| `kmuPerson` | 11286 |  |
| `kmuDoubleBow` | 11414 | Each bow is an arc with its tips bent back; the string runs to the nock (drawn) or straight across (shot). |
| `kmuCrew` | 11430 | small seated/standing figure: head at y, body below |
| `kmuElephant` | 11438 |  |
| `kmuCart` | 11481 |  |
| `guardUnit` | 11518 |  |
| `gduPerson` | 11523 |  |
| `kmaPerson` | 11627 | Khmer soldiers through the four ages (draft, art thread 2026-11-08). Load after lore/scenes/units-khmer.js. Built by gen.py from kmuPerson in... |
| `kmAgeUnit` | 11767 |  |
| `kmShipFor` | 11795 |  |
| `baraySprite` | 11815 |  |
| `barayBasket` | 11842 | a basket of rice in logical pixels of the Baray art |

## EXTRA 9 · The computer's Ayutthaya households

`src/js/extras/09-ai-households.js` · lines 11927 to 12001

Add-on: when the computer plays Ayutthaya it builds each house touching a paddy (and each paddy touching a house) and keeps one farmer on every paired paddy, so its houses pay household food like yours. Skipped in campaign missions and battles (g.M set). Drafted and tested by the Game demos thread (Ayutthaya AI went from 12 wins, 23 losses to 25 wins, 10 losses over 72 matches).

**Things you can tweak**

- AYH.want: households the computer aims for by difficulty (2/4/6; the game's own cap is HOUSEHOLD.max).
- AYH.every (6 s) and AYH.farmWood (120): how often it checks, and the wood it needs before adding a paddy.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `spotBeside` | 11949 | a free spot for `kind` touching building `o`, nearest the town centre |
| `tend` | 11978 |  |

## EXTRA 10 · Computer-player fixes

`src/js/extras/10-ai-fixes.js` · lines 12002 to 12106

Add-on from the overnight computer-vs-computer test of v0.9.49 (Game demos thread): - Big Islands: a loaded galley left idle lands its troops again, and the port builds galleys first when it is short. - Economy: now and then one villager moves from the fullest stock to the emptiest (no more wood piles and no food). - Ages: when the next age is due and unaffordable, it stops training past a home guard until it can pay. - Trade ships with no water route to the trading post give up (the player gets a message too).

**Things you can tweak**

- AIFIX.every, rich, poor: how often it checks and when one stock counts as too full or too empty.
- AIFIX.farms (4), AIFIX.tradeStuck (25 s), AIFIX.ageArmy (4).
- AIFIX.ageAt copies the AT table in aiTick (age times by difficulty): keep the two in step.

**Functions**

| Name | Line | What it does |
|---|---|---|
| `aiFix` | 12030 |  |

## EXTRA 11 · Rowing oars

`src/js/extras/11-oar-animation.js   (drafted by the demos thread, added in v0.9.53)` · lines 12107 to 12128

ships under way (u.moving) swing their oars in a slow ripple; a ship at rest keeps the still picture. How: oars() in the ship-art files reads window.OARPH. While a moving ship's picture is built, this chapter sets OARPH to the stroke frame (0-3) and adds it to the sprite cache key, so each ship is drawn once per frame, then reused.

**Things you can tweak**

- OARANIM.fps: strokes per second (frames must stay 4 unless oars() changes).

