# QZ-wlsd-23-licensing-architectures — quiz report (2026-12-23)

`content/wlsd/quizzes/23-licensing-architectures.yaml`: 10 questions, objective 2.2.1. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 23-licensing-architectures` → 0 problem, 0 warning. The right answer is the longest option in 1 of 7 `single` questions. All counts recomputed.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- Cisco Wireless Ordering Guide: one licence per access point that connects, none to start the controller, unified licences for Wi-Fi 7, 17.15.2, SD-Access with Advantage.
- Cisco Wireless Licensing Feature Matrix: levels on site and in the cloud.
- How Smart Licensing Using Policy Works: topologies, unenforced licences, report and acknowledgment, active device of a high-availability pair.
- Networking Subscription data sheet (read, not cited): two levels in one subscription.
- Campus Gateway Deployment Guide and Subscription Feature Tier Update (documentation.meraki.com, `curl`).

## Doubts

- Levels (`05`, `06`, `07`, `08`, `10`): the matrix changes. Reread it before publishing.
- "One level per controller" is given in the stem (`07`, `10`); the FAQ writes it for the DNA licences only. `10` also gives the rule "each station has its own level" of the dashboard.
- `04`: the ordering guide doesn't name monitor mode. The stem quotes the rule "each access point that connects".
- `08`, t2: the ordering guide says that unified licensing starts with 17.15.2; it doesn't describe what happens on 17.12. The question only asks which element to correct.
- `08`, t5: no duration or effect of the missing licences is asked. No model of controller is named, because the 9800-L has a performance licence.
- `09`: the page describes the exchange of files for this topology; the five steps are its detail. "Carry" is the step of the course.

## Neighbors in the bank

- `08` combines in one matching the flaws that `wlsd-2b-lic-release-holds-back`, `wlsd-2b-lic-seventy-more-access-points` and `wlsd-2b-lic-fabric-shopping-list` test separately. `09` and `wlsd-2b-lic-closed-network-objection`: the bank asks whether it is possible, the quiz asks for the procedure.

## Chapter to complete / correct

- `23-licensing-architectures`, section `architectures`, sentence "If a subscription ends, the documentation describes a grace period, then the loss of configuration and monitoring in the dashboard": could add that, on site, the end of the subscription also stops access to software releases and updates. Source: https://www.cisco.com/c/en/us/products/collateral/networking/software/networking-subscription-ds.html
- The additions listed in the report Q-wlsd-2b remain valid. No error found.

## Access and rules

- Each www.cisco.com WebFetch made for this chapter was alone in its message. No refusal.
- No instruction addressed to an AI seen. No git command, no sub-agent. Pages kept in the private scratch folder only.
