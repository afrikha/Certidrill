# Q-gcp-cdl-6a — report

33 questions (`gcpcdl-6a-*`, `content/gcp-cdl/questions/operations/`): 6.1.1 ×7, 6.1.2 ×7, 6.1.3 ×7, 6.1.4 ×6, 6.1.5 ×6; single 26, multi 7 (all "Choose two.", 5 options, no scoring NOTE since `blueprint.scoring.multi` is all_or_nothing); difficulty 13 / 15 / 5. EN + FR. Validators: `factory/validate.ts` 0 problem(s); `content:validate` 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-01)
- WAF cost optimization pillar (CapEx/OpEx), "Align cloud spending with business value" (TCO = provisioning + management + indirect costs; managed services lower TCO), "Foster a culture of cost awareness" (accountability, labeling policy, standardized budgeting).
- "What is Cloud FinOps?" (definition, lean central cross-functional teams, principles incl. accountability and blamelessness), "Cost Management" page (tools free; FinOps team structure, RACI).
- Budgets (alerts-only budgets do not cap; actual vs forecasted threshold rules; defaults 50/90/100 % actual), Spend cap budgets page, Billing reports (group by label, forecast), Billing export to BigQuery, FinOps hub.
- About resource hierarchy, Using resource hierarchy for access control (effective allow policy, inherited access not removable by child), Organization Policy overview (what vs who; resource locations), Labels overview.
- Spot VMs (up to 91 %, no SLA, preemptible any time), Cloud Quotas overview, Capping your API usage (lower requests-per-day quota), Consumption options for AI Hypercomputer, GKE flex-start page (DWS), CUD overview (1 or 3 years, non-cancelable).

## Doubts
- **People / process / technology**: no fetched Google page uses this exact three-way framing (FinOps page and Cost Management page map onto it; course chapter 61 uses it). Questions `ppt-*` rely on that mapping; the 4th option "Pricing" is a weak distractor by design.
- **Spend cap budgets**: the page carries no launch stage, so no question uses them as an answer; `budget-alerts-only` says "alerts-only budget" behavior. Course chapter 61 presents spend caps as a standard tool: check their stage.
- **Inform / optimize / operate** (course 6.1.3 table) is FinOps Foundation wording not found on the Google pages fetched; not tested.
- **DWS**: GKE flex-start (node-by-node) is Preview, flex-start with queued provisioning GA; `dws-purpose` tests only the concept. Overlap avoided with `gcpcdl-1b-dws-training-block` and `gcpcdl-3c-hyper-calendar-mode` (different decision).
- **Reference titles** of "Foster a culture of cost awareness" assumed to carry the same "| Cloud Architecture Center | Google Cloud Documentation" suffix as the sibling pages (the fetch returned the H1 only). Cost Management page now says "Data Studio (formerly Looker Studio)": the course chapter 61 still says Looker Studio.
- **French terms not checked on Google's French docs**: « règle d'administration » (organization policy), « stratégie d'autorisation », « libellé », « nœud d'organisation », « règle de seuil », « dépenses prévues ». They follow course chapter 61.
- **Shared scratch dir**: `/tmp/gen` is used concurrently by other factory agents; my first generator files there were overwritten (and I may have overwritten another agent's `/tmp/gen/emit.py`, `refs.py` and `q1.py` before moving to `/tmp/q6a`). No content file outside my prefix was written.
