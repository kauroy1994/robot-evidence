# A Knowledge Representation Framework for Secure and Robust Control and Recovery in Physical AI

[Explore the framework](https://kauroy1994.github.io/robot-evidence/#control) · [H2 pilot](https://kauroy1994.github.io/robot-evidence/#pilot)

The receiver checks what a report describes, which attempt it belongs to, how many observations support it and who can authorize motion. The interactive examples run locally in the browser. Open index.html to use the companion.

## Exact enumerations

Run `node control.js`, `node enumeration.js` and `node sensitivity.js` for the three studies on context loss, evidence and authority, and overlapping observations. Counts apply to the specified finite populations.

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

## Independent checks on the three enumerations

Count assignments before projecting reports. Both values of a copy flag on an empty slot yield the same message but remain distinct assignments.

**Study 1.** Each of six mismatches is hidden in 32 of 64 visibility patterns. With all three review checks passing, two controller settings and two branches give 6 × 32 × 2 × 2 = 768 false reviews under default filling. Requiring every field retains one pattern per branch and controller setting, missing 256 − 4 = 252 eligible reviews.

**Study 2.** Without observation IDs, the direct rule falsely admits one qualifying violation copied once. Each remaining slot permits five states and two copy settings after excluding admissible support and violation. There are three choices of violation slot, giving 3 × 10² = 300 false admissions. Two uncopied violations leave one slot with ten settings, giving 3 × 10 = 30 eligible assignments indistinguishable from ineligible ones. Ignoring contrary support admits two violations and one support in 3 × 8 = 24 assignments.

**Study 3.** A union of size i gives C(6,i) × 3ⁱ ordered pairs because every included observation can belong to the first robot, the second or both. Summing for i below four gives 694 ineligible pairs. Each robot has 42 subsets below threshold, so taking the maximum misses 42² − 694 = 1,070 eligible pairs. Of twelve possible memberships, fewer than four are occupied in 1 + 12 + 66 + 220 = 299 pairs. All have union size below four. Adding counts falsely admits the other 694 − 299 = 395 ineligible pairs.
