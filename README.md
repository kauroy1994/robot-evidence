# A Knowledge Representation Framework for Secure and Robust Control and Recovery in Physical AI

**Kaushik Roy and Ashraf Abdul-Muumin** · MIND Lab, The University of Alabama

[Interactive companion](https://kauroy1994.github.io/robot-evidence/) · [Framework](https://kauroy1994.github.io/robot-evidence/#control) · [Joint state explorer](https://kauroy1994.github.io/robot-evidence/#joint) · [Experiments](https://kauroy1994.github.io/robot-evidence/#study1) · [Unitree H2](https://kauroy1994.github.io/robot-evidence/#pilot)

## Research problem

A robot acts under assumptions about its surroundings. When one fails, the robot must determine whether a recovery applies and whether it may invoke it. A planner, monitor and controller can each hold a different view of the same execution.

Knowledge graphs can express procedures and observations. Provenance records identify sources. Agent interfaces deliver information, and local policies restrict actions. These capabilities leave an information requirement unresolved. **Which distinctions must survive translation and exchange for the receiver to recover the same action decisions as it could from the full history?**

The distinction matters twice. Two executions can look identical to a receiver even though only one qualifies for review. Conversely, two executions can agree on all available actions today and diverge after the same evidence arrives. The second problem persists even if every present decision was preserved.

## Framework

1. **Represent the request.** Each attempt uses a procedure version and tests an assumption. A procedure identifies the planned operation and its fallback. An edit can change the proposed tool without granting permission to use it.
2. **Validate before counting.** The receiver checks authenticated report fields, scope, issuer and model permission. It then forms sets of acquisition IDs supporting or violating the assumption. A repeated delivery adds no ID. An uncertain reading adds neither sign. Definite evidence on both sides blocks both branches.
3. **Separate review and clearance.** A branch must satisfy corroboration, the procedure relation and local authority. The controller retains a separate veto. A correct review decision does not establish physical safety.

[Definitions, assumptions and proof sketches](ANALYSIS.md) cover decision equivalence, finite-population errors, overlapping additions and retractions.

## What the results establish

| Question | Result under the stated assumptions |
|---|---|
| How much state preserves both branches? | Four special states and each nonempty single-sign set below its own threshold. With four IDs and both thresholds at two the minimum is 12 states, requiring four bits for an index. |
| Can a controller repair missing context? | In 14,336 assignments, default substitution gave 768 false reviews. The independently varied controller bit left 384 incorrect clearances. |
| Which missing fields force errors? | With acquisition IDs removed, a rule allowing zero false admissions can retain 98 of 128 eligible inputs. With attempt, procedure version or issuer permission removed individually, it retains none. |
| When do counts fail? | At threshold four, summing local counts falsely admitted 395 of 4,096 pairs. Taking the maximum missed 1,070. The exact merge agreed with union on every pair. |
| Does completion imply admissibility? | On duplicate evidence, counting reports completed 180 insertions while selecting all 180 motions prematurely. The reference obtained corroboration before selecting the same successful responses. |

These are exact counts on specified finite populations and comparisons on stored simulated trajectories. They are not estimates of deployment error rates.

## Reproduction map

Use Node.js 18 or newer. No packages, API keys or network calls are needed to run the enumerations. To explore offline, keep the scripts and stylesheet beside [index.html](index.html) and open it in a browser. The optional robot photograph is loaded from Unitree.

```bash
node control.js
node enumeration.js
node sensitivity.js
node joint.js
node verify.cjs
```

| Paper result | Reproduction and interpretation |
|---|---|
| Figure 1 and Table 1 | [Framework](https://kauroy1994.github.io/robot-evidence/#control) and [formats](https://kauroy1994.github.io/robot-evidence/#views). Conceptual mappings, not tests of deployed protocols. |
| Figures 2–4 | Insertion schematic, [graph views](https://kauroy1994.github.io/robot-evidence/#views) and [evidence lab](https://kauroy1994.github.io/robot-evidence/#lab) in index.html. |
| Figures 5–6 and Proposition 1 | [History comparisons](https://kauroy1994.github.io/robot-evidence/#preservation) and [verify.cjs](verify.cjs) compare future-answer vectors with exact summary states for all thresholds 1–6 on six IDs. |
| Joint corollary · Appendix C.4 | [joint.js](joint.js) enumerates both signs, all 16 threshold pairs and all 256 × 256 history–addition pairs per setting. [Run it in the browser](https://kauroy1994.github.io/robot-evidence/#joint). |
| Table 2 · Study 1 | [control.js](control.js) enumerates 14,336 assignments. Default substitution gives 768 false reviews and 384 incorrect clearances. |
| Table 3 · Study 2 | [enumeration.js](enumeration.js) groups 21,952 assignments. M minimizes total errors. W minimizes missed eligible cases at zero false admissions. |
| Tables 4–5 · Study 3 and Proposition 2 | [sensitivity.js](sensitivity.js) enumerates 16 copy settings and 4,096 ordered subset pairs per merge threshold. [verify.cjs](verify.cjs) independently evaluates Appendix D’s multiplicity recurrence and closed-form overlap counts. |
| Table 6 · H2 | [Intervention explorer](https://kauroy1994.github.io/robot-evidence/#pilot). The 16 motion summaries and 36 replay cells in [pilot.js](pilot.js) are public aggregates. Run `node pilot.js` to emit JSON. |
| Reader Appendix D · slot alphabet | [enumeration.js](enumeration.js) defines seven slot states, copy flags and local checks. Empty-slot masks remain distinct assignments. |
| Reader Appendix E · policy, controller and contact tables | The replay uses six policies on six report conditions. See [scoring and paired inference](ANALYSIS.md#simulation-and-replay). [Matrix](https://kauroy1994.github.io/robot-evidence/#matrix) and [refresh sensitivity](https://kauroy1994.github.io/robot-evidence/#refresh) display the aggregate findings. |

The verifier exits with an error on mismatch. Study 1 and 2 include numerical regression checks. The general formulas for Study 3 are evaluated separately from exhaustive enumeration. Finite tests supplement the proofs. The public repository does not include the private simulation code or row-level archive.

## Scope and failure boundaries

The receiver trusts its local policy, authentic bindings and stable acquisition identifiers. A malicious or faulty source can suppress a report, and multiple observations may share a calibration error. The framework characterizes decisions on the available validated record. It does not establish authentication, cross-receiver agreement or sensor accuracy. Retractions and policy changes can require the original assertions. See [counterexamples](ANALYSIS.md#when-the-assumptions-change).

## Unitree H2 simulation

The pilot panel displays aggregate MuJoCo 3.3.7 results. Its schematic illustrates the response and does not replay recorded joint motion. Thirty matched seeds × three lateral offsets × two loads × four responses give 720 trajectories. Success requires 10–17 mm depth and at most 2 mm radial error at every sample in the final 100 ms.

| Disturbance | Insert only | Realign | Brace | Both |
|---|---:|---:|---:|---:|
| Neither | 30/30 | 30/30 | 30/30 | 30/30 |
| Lateral | 0/60 | 60/60 | 0/60 | 60/60 |
| Axial | 0/30 | 0/30 | 30/30 | 30/30 |
| Both | 0/60 | 0/60 | 0/60 | 60/60 |

Six rules × six report conditions × 180 matched states yield 6,480 offline selections or holds. Select **Duplicate observation** to see how 180 successful insertions can conceal 180 premature decisions. Select **Stale attempt** to compare 30/180 successes without attempt binding with 180/180 after a guaranteed refresh.

The fixed-base model uses three shoulder joints and wrist tools. The selector receives advance load notice. Reports share a simulated estimate. No hardware validation, latency measurement or independent sensing is implied. The public repository contains aggregate results and the interactive viewer. It excludes private simulation files.

### Refresh sensitivity

Conditional on the same stationary state and correct replacements, d timely pairs give d completions and 180 − d holds. Waiting beats the stale baseline at 31 timely pairs. In the duplicate condition it can only tie the 180 completions from counting copies. Every premature selection is avoided by waiting or holding. This is an analytical comparison with no new trials.

## Independent checks on the three enumerations

Count assignments before projecting reports. Both values of a copy flag on an empty slot yield the same message but remain distinct assignments.

**Study 1.** Each of six mismatches is hidden in 32 of 64 visibility patterns. With all three review checks passing, two controller settings and two branches give 6 × 32 × 2 × 2 = 768 false reviews under default filling. Requiring every field retains one pattern per branch and controller setting, missing 256 − 4 = 252 eligible reviews.

**Study 2.** Without observation IDs, the direct rule falsely admits one qualifying violation copied once. Each remaining slot permits five states and two copy settings after excluding admissible support and violation. There are three choices of violation slot, giving 3 × 10² = 300 false admissions. Two uncopied violations leave one slot with ten settings, giving 3 × 10 = 30 eligible assignments indistinguishable from ineligible ones. Ignoring contrary support admits two violations and one support in 3 × 8 = 24 assignments.

**Study 3.** A union of size i gives C(6,i) × 3ⁱ ordered pairs because every included observation can belong to the first robot, the second or both. Summing for i below four gives 694 ineligible pairs. Each robot has 42 subsets below threshold, so taking the maximum misses 42² − 694 = 1,070 eligible pairs. Of twelve possible memberships, fewer than four are occupied in 1 + 12 + 66 + 220 = 299 pairs. All have union size below four. Adding counts falsely admits the other 694 − 299 = 395 ineligible pairs.
