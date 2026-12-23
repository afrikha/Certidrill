# QZ-enna-21-enterprise-agents — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/21-enterprise-agents.yaml`: 10 questions on 2.1.1 (7 single, 1 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: c a d b c c d; the right option is the only longest in 2 of 7.

## Sources

Pages of `docs.thousandeyes.com` read with curl: Enterprise Agents, management, utilization, clusters, firewall, proxy, CA certificates, Docker, Kubernetes, Cisco switches, Cisco routers, supported switching platforms, Meraki MX, operating system upgrades, BrowserBot, time synchronization. No refusal, no `www.cisco.com` page needed. The pages carry a pointer for AI tools: ignored.

## Doubts

- 06: the page gives 2 CPUs, 2 GB and 20 GB for an agent with BrowserBot. That they are added to the needs of an application on the same server is stated in the stem as the choice of the company.
- 08: the Enterprise Agents page says that Docker on Windows and Mac "is not currently supported"; the Docker page limits this to production deployments. The question is about production sites.
- 09: the order comes from the upgrade page (pull, stop, rm, run); the reason for downloading first is in the stem (short interruption).
- 10: invented configuration, built with the commands of the ThousandEyes page for switches.
- No question on the release for BrowserBot on Catalyst, on BrowserBot on Ubuntu, or on the utilization shown for a cluster (two pages differ).

## Chapter to complete / correct

- Nothing found wrong in chapter 21.
- Chapter 21, section "Verify and troubleshoot", could say that each queue is independent: "high utilization in the Browser queue will not affect utilization in the other three queues" (https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/managing/enterprise-agent-utilization). The table of the test types of each queue is there too.
