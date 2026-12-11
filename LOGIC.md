# Starlink aim page – logic and evidence

Living document. Each rule says where the number comes from.
Labels: **MEASURED** (academic/field data), **OFFICIAL** (Starlink/FCC), **USER** (entered by the user), **MY CHOICE** (my assumption – not Starlink's).
Last updated: 2026-12-10. Sources marked *snippet* were not read in full.

## 1. Inputs
| Input | Label | Notes |
|---|---|---|
| Location | USER | Map click or search |
| Satellite orbits | MEASURED | TLE file from CelesTrak (`starlink.tle`), [DTC] satellites excluded |
| Dish model / field of view | OFFICIAL | Mini and Standard 110°; High Performance 140° (Starlink spec sheets, *snippet*). Which product "High Performance" means is unresolved |
| Obstacles per direction (N..NW) | USER | Top angle above horizon; empty = clear |
| Tilt and direction | USER / tested | Candidates: flat, 75/60/45/30° × 8 directions |

## 2. Calculation
1. Propagate all satellites (satellite.js) for 24 h in 10-minute steps (144 steps).
2. A satellite counts at a step if: elevation ≥ `MINEL` (25°), inside the dish field of view (angle to dish axis ≤ fov/2), and above the obstacle angle of its direction.
3. Per step count → "at least 1" %, "at least 2" %, fewest, average, moments with none.
4. Mounting ranking: number of usable satellite passes (not yet changed to time with ≥ 2).

## 3. Rules and their status
| Rule | Label | Evidence / status |
|---|---|---|
| A dish uses one satellite at a time | MEASURED | Tanveer et al., CoNEXT 2023 (arXiv 2307.00402) |
| Reassignment every 15 s at :12/:27/:42/:57 | MEASURED | Tanveer 2023; Aalborg 2026 (arXiv 2601.08439); IEEE 11012871 (*snippet*). Not an official spec |
| Per-switch cost: latency spike ~140 ms before / ~75 ms after the boundary | MEASURED | Aalborg 2026 (read in part) |
| Per-switch loss ~0.12 probes (0.08%) | MEASURED, weak | One hobbyist Mini test, 1 h (dev.classmethod.jp); figures from snippet |
| Obstruction causes outages of seconds | MEASURED | Speidel, Univ. Auckland, APNIC blog 2023: 1.45% ping failure, bursts up to 6 s; Tanveer 2023; Zhao 2026 |
| Dish favours south at mid/high north latitudes | MEASURED | Speidel 2023; Tanveer 2023 (northward skew) |
| `MINEL` = 25° | MY CHOICE | Older FCC filings use 25°. Lower values (10°/20°/5° ≥62°N) reported by press 2026; FCC grant text not read. Starlink guidance cited elsewhere: clear view above 20° |
| "At least 1 / at least 2 in view" thresholds | MY CHOICE | No source states a required satellite count |
| Many satellites in view ≠ better service | UNVERIFIED | Only one satellite serves at a time |
| 10-minute sampling | MY CHOICE | Misses gaps < 10 min. Test (1-min steps, 24 h): gaps seen only at Reykjavik with 110° dish (1–2 min) |
| Result is NOT Starlink availability, speed or guarantee | Rule | Shown on the page |

## 4. Satellite counts (for context)
- FCC Gen1: 4,408 satellites; Gen2 grant Dec 2022: 7,500 more (FCC-22-91, *snippet*).
- In orbit 2026: about 10,900–11,100 (third-party trackers, not primary).
- In view per 15 s slot: 35–44 average (Tanveer 2023, one site).
- Satellites needed for continuous coverage: **not published**.

## 5. My test results (model, not Starlink data)
- 24 h at 1-min steps, 4 places × 3 obstacle cases × 3 setups: always ≥ 1 in view at Copenhagen, Singapore, Sydney. Reykjavik, 110° dish: gaps of 1–2 min; 140° none.
- 3 h at 1-min does not reproduce the full-day result.
- Scripts: session `files\gap_check.js`, `model_compare.js`, `model_counts.js`.

## 6. Open items
- Read the FCC elevation grant text; decide `MINEL`.
- Rank mountings by time with ≥ 2 in view.
- Short-gap refinement (1-min steps near worst moments).
- Open full texts for snippet-only sources; try APNIC 56 slides (Speidel, "Starlink – insights after one year") – not retrieved.
- Confirm which product "High Performance" is.
- Real-phone test of the compass aid.
