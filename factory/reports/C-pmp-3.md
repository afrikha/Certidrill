# C-pmp-3 — course chapters 23, 24, 25, 26 (PMP), 2026-12-28

English only. `check-cert.ts`: 0 problem in the four chapters; `dups.py`: the bank is still empty, so no stem to compare. pmi.org and www.gao.gov were not opened; no question or preparation site was opened. All worked examples were recalculated by script (network, leveling, crashing, earned value, expected values, Pareto).

## Contradictions between sources, and what the chapters say
- **Management reserve**: Praxis gives contingency to the manager and the management reserve to the sponsor. The NASA earned value handbook lets the project manager budget and use the management reserve for execution risks, outside the measurement baseline. Chapter 24 follows Praxis and tells the reader to follow the stem. A question must state who controls the reserve.
- **ETC**: money still to spend for NASA, estimated duration for Praxis. Chapter 24 uses the first meaning and warns the reader. A question must define the letters.
- **EAC**: Praxis gives only BAC / CPI; NASA gives actual cost + estimate of the remaining work. A question must state the assumption.
- **Accepting an opportunity**: Praxis says "reject"; the chapter uses "accept", the word of its worked example.

## Points without a page that supports each detail (question writers: find a reference or drop the point)
- Ch. 23: triangular mean as an alternative (the Praxis simulation page mentions the distribution, its formula is an image); burnup chart reading (the Scrum Guide only names burn-ups); meaning of each burn chart pattern; negative float; lead (lag and lead are in the NASA schedule handbook).
- Ch. 24: EAC formulas for a one-off deviation and with CPI x SPI; SPI returning to 1 at the end (follows from the definitions); 0/100 and 50/50 rules; reading of the four CPI/SPI cases; table of causes; agile budget = team cost x sprints.
- Ch. 25: "escalate" as a fifth response (NASA NPR 8000.4C supports raising a decision to the next level, not the label); secondary risk; fallback plan; workaround; active and passive acceptance (Praxis: partly); issue log steps (PM2 lists an Issue Log, content not read; Praxis `control` supports escalation above tolerance).
- Ch. 26: four families of quality cost; cost of a defect growing with time; correction / corrective / preventive action; five whys (the NASA earned value handbook describes asking "why" repeatedly, without the name); control limits versus specification limits. Praxis `control` only names control charts and cause-and-effect diagrams. The profile already lists quality as a weak spot.

## Doubts
- The probability-impact example multiplies a probability by a 1 to 5 scale. Praxis uses numerical impact values on a non-linear scale. Questions should give the scale.
- Assurance: Praxis makes it the sponsor's responsibility, independent of the team. The chapter only opposes process and product and doesn't say who performs it.
- The NASA schedule handbook read is the version indexed under 20110012668; a newer one may exist. It isn't cited in the chapters.

## Deviations
- Chapter 23 has about 2,370 words by `wc`, table marks included, slightly above the 2,200 of the brief.
- `course.yaml` was not touched (not our file).

## References opened, for `course.yaml`
23-schedule | Critical path analysis | https://www.praxisframework.org/en/library/critical-path-analysis
23-schedule | Schedule compression | https://www.praxisframework.org/en/library/schedule-compression
23-schedule | Resource limited scheduling | https://www.praxisframework.org/en/library/resource-limited-scheduling
23-schedule | The Kanban Guide (May 2025) | https://kanbanguides.org/the-kanban-guide/2025.5/
24-cost-earned-value | Budgeting and cost control | https://www.praxisframework.org/en/knowledge/budgeting-and-cost-control
24-cost-earned-value | Earned value management | https://www.praxisframework.org/en/library/earned-value-management
24-cost-earned-value | Earned Value Management (EVM) Implementation Handbook | https://ntrs.nasa.gov/citations/20180001499
24-cost-earned-value | Control | https://www.praxisframework.org/en/knowledge/control
25-risk-issues | Risk management | https://www.praxisframework.org/en/knowledge/risk-management
25-risk-issues | Risk responses | https://www.praxisframework.org/en/library/risk-responses
25-risk-issues | Probability-impact assessment | https://www.praxisframework.org/en/library/probability-impact-assessment
25-risk-issues | Decision trees | https://www.praxisframework.org/en/library/decision-trees
26-quality-change | Change control | https://www.praxisframework.org/en/knowledge/change-control
26-quality-change | Configuration management | https://www.praxisframework.org/en/knowledge/configuration-management
26-quality-change | Pareto principle | https://www.praxisframework.org/en/library/pareto-principle
26-quality-change | NASA Systems Engineering Handbook | https://ntrs.nasa.gov/citations/20170001761
