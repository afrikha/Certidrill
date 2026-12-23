# QZ-enna-11-agent-types-placement — end-of-chapter quiz (2026-12-22)

`content/enna/quizzes/11-agent-types-placement.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Objectives: 1.1.1 = 4, 1.2.1 = 6. Single answers: c a b d a c; the right option is never the longest.

## Sources

`docs.thousandeyes.com` only, read with curl: Global Vantage Points, Cloud Agents, Enterprise Agents, Endpoint Agents, What Is BrowserBot?, Getting Started with Cloud and Enterprise Agents, Network Tests, Working with Enterprise Agent Clusters, Installing CA Certificates on Enterprise Agents. No refusal. No `www.cisco.com` page was needed. The pages carry a pointer to `llms.txt` and `.md` versions for AI tools: ignored.

## Doubts

- 08, 09 and 10 rest on elimination from the topology in the stem. The page cited confirms the placement rules, not the reasoning. All figures are invented.
- 05: the title "Total time" and the network metrics are documented metrics; the table isn't a copy of a screen.
- 04: the cluster page says that the tests of an unreachable member stay assigned to it, and also that the tests of a "deleted or overloaded" member are redistributed. The question uses the unreachable case only.
- No question depends on the correspondence of the agent names of topic 1.1.

## Chapter to complete / correct

- Chapter 11, sentence "A cluster isn't a high-availability mechanism: if a member becomes unreachable, its tests stay assigned to it." Correct. To complete: removing the member from the cluster forces the redistribution (used in an explanation of 04). Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/managing/working-with-enterprise-agent-clusters
- Nothing else beyond the points already listed in Q-enna-1a.
