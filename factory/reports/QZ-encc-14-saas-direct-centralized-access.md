# QZ-encc-14-saas-direct-centralized-access

10 questions, `content/encc/quizzes/14-saas-direct-centralized-access.yaml`. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Objectives: 1.3.1 = 5, 1.3.3 = 5. The right answer is the longest option in 2 of 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources

- Microsoft 365 network connectivity principles (Microsoft Learn), read with curl on 2026-12-22. It is the main source of both objectives.
- NAT DIA trackers (www.cisco.com, 26.x), read with one WebFetch alone in its message. Used in 14-07 only.

## Doubts

- 14-06, 14-09 and 14-10: the round-trip times are invented and given in the exhibits. The stems state that the provider returns the entry point nearest to the resolver, so the answers are sums of the values shown.
- 14-02, 14-03, 14-05 and 14-08: address translation and capacity are general network reasoning on the values given. The Microsoft page is a reference for the models, and has no example with these figures.
- 14-10 combines two ideas that the bank tests separately (resolver near the exit, proxy bypass). Here the decision is which pair reaches a target in milliseconds.

## Chapter to complete / correct

- Chapter 14, on VPN split tunneling: for this case Microsoft gives the published IP ranges of the Optimize category, whereas for the rest it asks for the domains first (already in Q-encc-1b). No quiz question depends on it. https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-network-connectivity-principles
- Chapter 14, on local DNS: state that the resolver must be near the exit. A local resolver with a distant exit makes the path worse (already in Q-encc-1b, used in 14-06 and 14-10). Microsoft's wording: "Ensure that DNS name resolution occurs close to the network egress". Same URL.

## Access notes

- No refusal, and no rule slip on this chapter.
