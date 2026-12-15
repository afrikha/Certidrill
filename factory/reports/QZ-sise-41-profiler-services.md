# QZ-sise-41-profiler-services

File: `content/sise/quizzes/41-profiler-services.yaml`. 10 questions, objective 4.1.1. Formats: single 7, ordering 1 (Q6), multi 1 (Q7), dragdrop 1 (Q9). Difficulty: 1,1,2,2,2, then 3 for Q6-Q10. English only, all draft.

Check: `npx tsx factory/check-quiz.ts sise 41-profiler-services` gives 0 problems and 0 warnings (run twice, before and after the reread).

## What each question tests (not in the mock exam)

The 26 bank questions for 4.1.1 (`sise-4a-*`) cover: AI Proposals prerequisites, Cisco First vs Admin First, sibling children with higher certainty, the certainty total of a single policy, chatty endpoints, policies that cannot be deleted, EndPoints dictionary attributes, an admin exception action, the feed firewall rule (PAN, TCP 8443), the offline feed order, OUI-only download, feed statements, FirstTimeProfiled, creating a matching identity group, the group hierarchy, the Advantage license, the logical profile rule and statements, MFC operators and rule priority, NMAP OS low certainty, a disabled parent, policy system types, enabling profiling on PSNs, editing probes from the primary PAN, and duplicating policies before an upgrade. The quiz avoids those decisions:

1. Endpoint that matches no policy goes to the Unknown endpoint identity group.
2. Default Minimum Certainty Factor (10).
3. PSNs behind a load balancer: a node group, used as a profiling cluster for exchanging attributes and ownership.
4. Associated CoA Type per policy (Port Bounce) overriding a global Reauth. The global value is not No CoA, so the per-policy value applies (table 59 of the guide).
5. Predefined NMAP scan actions cannot be edited, and a policy takes only one scan action, so the answer is a custom action with Scan Custom Ports.
6. Order: edit the PSN from the primary PAN, check Enable Profiling Services, open the Profiling Configuration tab, set the DHCP probe, Save. The secondary-PAN trap of the bank is not reused.
7. Effects of Update Now: all endpoints are reprofiled and some authorizations can change. Distractors: the CoA type changed in a Cisco policy is kept, static assignments are not reassigned, and only Undo Latest disables the feed.
8. Endpoint Attribute Filter allowed list: an attribute becomes allowed only through a profiler condition and a policy that use it.
9. Dragdrop with four endpoints: minimum certainty, parent not matched (Unknown), and a disabled child policy.
10. Admin First does not help when the admin policy misses its minimum or its parent does not match. The fix is to lower the minimum of the admin policy whose parent matched.

## Sources (fetched 2026-12-15, www.cisco.com)

- Cisco ISE Administrator Guide 3.5, Asset Visibility chapter (the only reference). WebFetch truncates the page before the profiling sections: the first two windows (0-200,000 characters) did not reach them. The facts were therefore checked on the full page, downloaded with curl from the same www.cisco.com URL and converted to text. Passages used: profiling service per node (General Settings, Enable Profiling Services, Profiling Configuration tab, primary Administration node only); Setup CoA / Endpoint Attribute Filter / Probe Data Publisher; Change of Authorization configuration for each profiling policy (table 59); Global Setting to Filter Endpoint Attributes (allowed list); Policy Service Nodes in Cluster; the profiling policy settings table (Minimum Certainty Factor default 10, valid range 1 to 65535, Policy Enabled); Profiling policy classification priority; Predefined Endpoint Profiling Policies (parent first); Default Endpoint Identity Groups; Statically Profiled Endpoints; Profiling Network Scan Actions and Create a New Network Scan Action; NMAP Custom Ports Scan; Configure Profiler Feed Service (Update Now, CoA type kept); Undo Feed Updates.

## Doubts and unverified points

- Child certainty and parent rules: the guide says that a parent policy "passes on rules and conditions" to its children, but it does not say whether the parent's certainty values count in the child's total. In Q9, the minimum of Exr-Reader (40) and the rule values are chosen so that every answer is the same whichever way the totals are counted. Q10 gives the total of each policy directly in the exhibit. Note: the bank question `sise-4a-cf-sibling-debug` shows a debug line "EndpointPolicy:Vend-Camera for:70" (the parent's 20 plus the child's 50). That debug layout and the summing were not seen on a fetched Cisco page; check them on review.
- Equality with the minimum: the guide says the total "must exceed" the minimum. No answer in the quiz depends on a total equal to the minimum.
- Exhibits Q9 and Q10 are summary tables, not ISE screens or outputs. Q10 uses invented policy names (Vendor-Device, Vendor-Camera) for Cisco-provided policies, and the stem says so. The attribute names MAC:OUI, DHCP:dhcp-class-identifier and SNMP:sysDescr appear in the guide (OUI attribute of the MAC dictionary, allowed attributes table).
- Q3: the guide recommends clusters (node groups) for PSNs behind a load balancer. It also says that without a node group all nodes are assumed to be in one cluster, so the stem asks for Cisco's recommended design, not for a mandatory step. The chapter's statement about the 3.5 Endpoint Owner Directory (ownership changes only after a RADIUS authentication on another PSN) was not found in the Asset Visibility chapter and is not used.
- Q8: the kiosk attribute is left unnamed on purpose. The DHCP attributes that Cisco-provided policies already use, such as dhcp-class-identifier, are on the allowed list, so they could not be used for this scenario.
- Logged contradictions were avoided. No answer depends on the RADIUS probe default, or on whether feed updates overwrite Administrator Modified policies: Q7 relies only on the explicit statement that a changed CoA type is kept.
- Chapter 41: nothing wrong was found for the points used. Its table says "Enable Profiling Service", while the guide's procedure says "Enable Profiling Services" (the quiz uses the guide's label).
