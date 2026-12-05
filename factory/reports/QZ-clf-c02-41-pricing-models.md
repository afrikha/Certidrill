# QZ-clf-c02-41-pricing-models

Quiz: `content/clf-c02/quizzes/41-pricing-models.yaml` (10 questions, `clfc02-qz-41-01` to `-10`). Check: `npx tsx factory/check-quiz.ts clf-c02 41-pricing-models` → 0 problem(s), 0 warning(s).

Objectives: 4.1.1 (Q1), 4.1.2 (Q2, Q9), 4.1.7 (Q3), 4.1.6 (Q4), 4.1.3 (Q5, Q10), 4.1.4 (Q6, Q7), 4.1.5 (Q8). Multi: Q8, Q10.

Pages fetched (2026-12-05): Spot interruption notices, EC2 instance store, EBS pricing, S3 pricing, Dedicated Instances, Reserved Instance Marketplace, Savings Plans FAQ, Capacity Reservation pricing and billing, How Reserved Instance discounts are applied, Billing "Reserved Instances", Billing "RI and Savings Plans discount sharing", S3 storage classes.

## Chapter issues (not edited)

- **EBS billing exception.** The EBS pricing page says volume storage is charged per GB provisioned per month until released "for most volume types", with exceptions **gp3a and io2a, which bill for the data you store**. The chapter's trap ("EBS bills the provisioned size: an empty 500 GB volume costs the same as a full one") is now too absolute; it should name the volume types (gp3, io2...) or mention the exception. Q3 specifies a gp3 volume for this reason. Mock questions that say "EBS bills provisioned GB" without a volume type should be re-checked.
- **Capacity Reservations and zonal RIs.** The Capacity Reservation billing page says Savings Plans and regional RI discounts apply to Capacity Reservations, and **zonal RI discounts do not**. The chapter says "combine with Savings Plans or regional RIs", which is correct; adding "not zonal RIs" would close a trap.
- **Zonal RI capacity stays with the purchasing account** (chapter, 4.1.5 section): not found on the two Billing pages fetched (ri-behavior, ri-turn-off). Not used in the quiz; unverified.
- **Default state of discount sharing** ("shared by default", chapter key points): the ri-turn-off page does not state a default. Not used in the quiz; unverified.
- **RI Marketplace conditions** (chapter only says Standard RIs can be sold): the page adds 30 days active, at least one month remaining, a US-address bank, a 12 % service fee, and no sale of RIs bought with a volume discount. Optional enrichment.
- Instance store data loss on stop/terminate (chapter) is on the linked "data persistence" page, not on the instance store page fetched; Q2 does not use it.

## Doubts

- Q8 option d explanation (unused RI hours are not converted into a credit) is common knowledge but not stated on the fetched pages.
- Savings Plans resale: the Savings Plans FAQ does not address selling; Q6 therefore has no Savings Plans option.
- French: "On-Demand Capacity Reservation(s)" and "Savings Plans" kept in English as in the chapter and mock questions; "instances réservées standard/convertibles" per glossary.
