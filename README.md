# A Knowledge Representation Framework for Secure and Robust Control and Recovery in Physical AI

**Which distinctions must a receiver preserve to decide whether a recovery is justified, both now and after another agent shares evidence?**

[Interactive framework](https://kauroy1994.github.io/robot-evidence/#control) · [Compare histories](https://kauroy1994.github.io/robot-evidence/#preservation) · [H2 pilot](https://kauroy1994.github.io/robot-evidence/#pilot) · [Policy matrix](https://kauroy1994.github.io/robot-evidence/#matrix)

## Scientific claims

1. **A representation can lose a decision.** A report names an assertion. An acquisition identifies the event behind it. With two required violations, two copies of the same event and reports of two distinct events demand different decisions. Removing identity can leave the receiver with identical records. The receiver checks the issuer and scope before counting, then checks procedure, local approval and controller permission separately.
2. **A present answer can lose a future decision.** At threshold two, {E17} and {E18} both lead to a hold. Merging {E18} qualifies only the first. With fixed approval and arbitrary overlap, an exact recovery summary distinguishes every set below threshold until contrary support arrives. At threshold it retains a reached state. Support blocks recovery. For six IDs and threshold four there are 1 + 6 + 15 + 20 + 2 = 44 states, requiring six bits for an index. This excludes the dictionary and audit history.
3. **A successful motion can conceal a review error.** In the offline H2 replay, the count-reports rule completes all 180 duplicate cases prematurely. The same completion count can result from waiting for corroboration. Score decision quality and physical outcome separately.

## Reproduction map

Use Node.js 18 or newer. No packages, API keys or network calls are needed to run the enumerations. Open [index.html](index.html) locally for the interactive companion.

```bash
node control.js
node enumeration.js
node sensitivity.js
node verify.cjs
```

| Paper result | Reproduction and interpretation |
|---|---|
| Figure 1 and Table 1 | [Framework](https://kauroy1994.github.io/robot-evidence/#control) and [formats](https://kauroy1994.github.io/robot-evidence/#views). Conceptual mappings, not tests of deployed protocols. |
| Figures 2–4 | Insertion schematic, [graph views](https://kauroy1994.github.io/robot-evidence/#views) and [evidence lab](https://kauroy1994.github.io/robot-evidence/#lab) in index.html. |
| Figures 5–6 and Proposition 1 | [History comparisons](https://kauroy1994.github.io/robot-evidence/#preservation) and [verify.cjs](verify.cjs) compare future-answer vectors with exact summary states for all thresholds 1–6 on six IDs. |
| Table 2 · Study 1 | [control.js](control.js) enumerates 14,336 assignments. Default substitution gives 768 false reviews and 384 incorrect clearances. |
| Table 3 · Study 2 | [enumeration.js](enumeration.js) groups 21,952 assignments. M minimizes total errors. W minimizes missed eligible cases at zero false admissions. |
| Tables 4–5 · Study 3 and Proposition 2 | [sensitivity.js](sensitivity.js) enumerates 16 copy settings and 4,096 ordered subset pairs per merge threshold. [verify.cjs](verify.cjs) independently evaluates Appendix D’s multiplicity recurrence and closed-form overlap counts. |
| Table 6 · H2 | [Intervention explorer](https://kauroy1994.github.io/robot-evidence/#pilot). The 16 aggregate cells come from paired.csv via brace.py in the private experiment repository. |
| Reader Appendix D · slot alphabet | [enumeration.js](enumeration.js) defines seven slot states, copy flags and local checks. Empty-slot masks remain distinct assignments. |
| Reader Appendix E · policy, controller and contact tables | The private brace_analysis.py computes the profiles and paired bootstrap. The private report.cjs checks the raw rows and generates tables.tex and refresh.csv. Controller gains are fixed model inputs. [Matrix](https://kauroy1994.github.io/robot-evidence/#matrix) and [refresh sensitivity](https://kauroy1994.github.io/robot-evidence/#refresh) display the aggregate findings. |

The verifier exits with an error on mismatch. Study 1 and 2 include numerical regression checks. The general formulas for Study 3 are evaluated separately from exhaustive enumeration. Finite tests supplement the proofs. The public repository does not include the private simulation code or row-level archive.

## Assumptions and failure boundaries

The merge claim concerns one fixed recovery request, stable validation, attainable subsets, and additions of validated evidence. With k = 2, both {u,v} and {u,v,w} map to reached. Retracting u leaves only the second eligible. A change in trust or tolerance may likewise require earlier records. A receiver cannot establish authentication, sensor independence or the absence of suppressed reports from a summary alone.

With no support, passing local checks and all groupings feasible, m valid violation reports certify k acquisitions exactly when m > B(k − 1), where B limits reports per acquisition. A known copy cap provides a lower bound on cardinality. It does not identify overlap with future reports.

## Unitree H2 simulation

The pilot panel embeds aggregate MuJoCo 3.3.7 results. Its schematic illustrates the response and does not replay recorded joint motion. Thirty matched seeds × three lateral offsets × two loads × four responses give 720 trajectories. Each entry counts successful insertions during the final 100 ms (10–17 mm depth and at most 2 mm radial error).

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
