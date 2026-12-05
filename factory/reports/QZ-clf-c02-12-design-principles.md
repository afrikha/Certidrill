# QZ-clf-c02-12-design-principles — report

File: `content/clf-c02/quizzes/12-design-principles.yaml` (10 questions; 1.2.1 ×3, 1.2.2 ×3, 1.2.3 ×4; positions 6 and 9 are `multi`).
Check: `npx tsx factory/check-quiz.ts clf-c02 12-design-principles` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

- General design principles; The pillars of the framework; Definitions
- Design principles pages of reliability (rel-dp), performance efficiency (perf-dp), security (sec-design), operational excellence (oe-design-principles), cost optimization (cost-dp)
- Design principles for sustainability in the cloud (sus-design-principles)
- AWS Cloud Adoption Framework (aws.amazon.com/cloud-adoption-framework/) for the CAF distractors of Q8

## Chapter out of date against current AWS documentation (to fix in `12-design-principles.en.md` / `.fr.md`)

1. **Sustainability design principles changed.** The current page lists six: Understand your impact; Establish sustainability goals; Maximize utilization; Anticipate and adopt new, more efficient hardware and software offerings; **Align computational approach to problem complexity**; **Minimize the footprint of data and its processing**. The chapter still lists "Use managed services" and "Reduce the downstream impact of your cloud workloads", which are no longer sustainability principles. Q9 tests the current list.
2. **Operational excellence now has eight design principles.** The current page adds **Organize teams around business outcomes** and **Use managed services** (the latter moved here), and names the observability one "Implement observability for actionable insights". The chapter lists six.
3. The other pillar lists in the chapter (security 7, reliability 5, performance efficiency 5, cost optimization 5) match the current pages.

No mock-exam question of 1.2.x uses the outdated principle names (grep for "downstream impact", "use managed services" in `content/clf-c02/questions/` found nothing).

## Doubts

- Q10 (stop guessing capacity → reliability) relies on the stated goal "prevent failures"; the same practice also appears in the general design principles and touches performance efficiency and cost optimization, as the chapter's exam trap warns. The stem states the goal explicitly to keep a single answer.
- The "The pillars of the framework" page only lists the six pillar names; one-line pillar focuses in the chapter were not re-checked against each pillar page.
