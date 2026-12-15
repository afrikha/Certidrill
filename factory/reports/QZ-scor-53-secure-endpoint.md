# QZ-scor-53-secure-endpoint — quiz report (2026-12-15)

File: `content/scor/quizzes/53-secure-endpoint.yaml`, 10 questions `scor-qz-53-01` to `scor-qz-53-10`, English only, `status: draft`.

| # | Objective | Type | Difficulty | Tested decision |
| --- | --- | --- | --- | --- |
| 1 | 5.5.1 | single | 1 | Connector Protection (password to stop or uninstall the connector) |
| 2 | 5.6.1 | single | 1 | Device flow correlation risk levels (Zbot P2P C2 = high) |
| 3 | 5.5.1 | single | 2 | Custom Detections - Android behavior (user warned, uninstalls) |
| 4 | 5.5.1 | multi (2 of 5) | 2 | Isolation options Allow DNS and Allow DHCP |
| 5 | 5.6.1 | single | 2 | Behavioral Protection event with an empty Action section (Audit mode) |
| 6 | 5.5.1 | dragdrop | 3 | Script Control, Exploit Prevention, Script Protection, Malicious Activity Protection modes |
| 7 | 5.6.1 | ordering | 3 | Potential Dropper Infection: Inbox → Device Trajectory → File Trajectory → Simple Custom Detection |
| 8 | 5.6.1 | single | 3 | No DFC events for laptops behind a tunneling VPN client |
| 9 | 5.5.1 | single | 3 | Path exclusion hides files from Simple Custom Detections |
| 10 | 5.5.1 | multi (2 of 5) | 3 | Cache TTLs after adding and then removing a Blocked Applications entry |

Both chapter objectives are tested (5.5.1 ×6, 5.6.1 ×4). Positions 6–10 use dragdrop, ordering and multi. `npx tsx factory/check-quiz.ts scor 53-secure-endpoint` gives 0 problem(s), 0 warning(s), both before and after the candidate reread.

## Source

All facts were checked on the Secure Endpoint User Guide PDF. It was fetched on 2026-12-15 from docs.amp.cisco.com (740 pages, generated 2026-09-07) and converted to text. Every question cites it. There are no command-output exhibits. Q5 and Q10 give a policy summary and a timeline as plain prose lists.

## Overlap with the mock exam

I read all 46 bank questions for 5.5.1 and 5.6.1 (`scor-5c-se-*`, `scor-5c-ev-*`). The quiz tests decisions those questions do not cover:

- Connector Protection;
- DFC risk levels;
- Android custom detections;
- Allow DNS and Allow DHCP;
- a Behavioral Protection event in Audit mode;
- the engine-mode matching;
- the dropper investigation order;
- DFC with VPN;
- exclusions versus Simple Custom Detections;
- removing an entry from a blocked list while it is still cached.

Q10 statement a relies on the same cache fact as `scor-5c-se-cache-clean-blocked`: a clean disposition cached before the blocked-list entry is still used. Here it is one part of a different decision (explaining an incident in which an entry was added and then removed), not the cache.db remedy.

## Doubts and inferences

- **Q10, TTL start.** The guide does not say in so many words that the Application Blocking TTL counts from the connector's lookup and not from the console change. Its examples show it, though: "added 5 minutes after it was cached, will not take effect for another 55 minutes", and an entry stays blocked "for the next hour even if the administrator removes it". Statement e is wrong on that basis.
- **Q8, DFC and VPN.** The guide only says that device flow correlation "is incompatible with applications that do network tunneling, like VPN". It does not describe the symptom. "No DFC event while the tunnel is up" is inferred from that sentence. The distractors are ruled out by the stem: the same policy raises events in the office, and the list was attached weeks ago.
- **Q2, detection names.** The PDF text has doubtful spacing in the names (as C-scor-6 already noted), so the detections are described in prose. Only the threat families (ZeroAccess, Zbot) are named.
- **Q6, Script Control.** The guide's table (parent Office processes, child processes, blocked DLLs) cannot be read reliably after conversion. The target therefore says "an Office application … a set of blocked DLLs" and names no specific DLL.
- **Terminate and Quarantine.** The guide only says that it terminates the parent process. Whether it also quarantines the file is not stated. No answer depends on it: it appears only as a distractor (Q4 e, Q8 b).
- The Files conviction-mode default value is still unconfirmed (as logged in Runs). No question uses it.

## Chapter 53: possible additions (not errors)

- The guide adds three points on isolation that the chapter does not have:
  - Allow DNS automatically adds the DNS server from the endpoint's network settings.
  - With Allow DNS or Allow DHCP turned off, those servers must be added to the IP isolation allow list by hand.
  - With "Allow isolation when endpoint is using a proxy", a proxy listed in the isolation allow list largely cancels the isolation.
- Removing a child group that inherits its policy makes it revert to the organization's default policy (guide, Groups). The chapter covers only the deletion of the parent.
- A Threat exclusion also stops true-positive detections of that threat name, without an event. The chapter could state this next to its exclusions trap.
- No statement of the chapter was found to be wrong for the facts this quiz uses. No mock-exam question read for this task was found to be wrong.
