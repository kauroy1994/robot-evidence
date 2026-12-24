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
