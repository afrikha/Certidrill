# QZ-sise-43-coa-endpoint-identity — end-of-chapter quiz, SISE chapter 43-coa-endpoint-identity

File: `content/sise/quizzes/43-coa-endpoint-identity.yaml`, 10 questions `sise-qz-43-01` to `sise-qz-43-10`, English only, `status: draft`.

- Objectives: 4.3.1 ×7 (Q1, Q3, Q4, Q5, Q7, Q8, Q9), 4.4.1 ×3 (Q2, Q6, Q10).
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Types: single ×6 (1-5, 7), multi ×3 (6 "Choose three.", 9 and 10 "Choose two."), dragdrop ×1 (8). Positions 6-10 use multi and dragdrop. No ordering: the ordered processes of the chapter (profiler CoA on a new printer, ANC through pxGrid) are already ordering questions in the mock bank, and the ANC configuration order is inconsistent in the ISE guide (Q-sise-4b report).
- Exhibits: Q4 (`aaa server radius dynamic-author` configuration, in the prompt style of the 17.15 Configuring RADIUS page and of the chapter) and Q10 (ISE settings and endpoints as a field list, not command output). No `show` output exhibit.
- Check: `npx tsx factory/check-quiz.ts sise 43-coa-endpoint-identity` gives 1 quiz file, 0 problem(s), 0 warning(s), run again after the candidate reread.

## Sources (fetched 2026-12-15)

- ISE 3.5 Administrator Guide, Asset Visibility: WebFetch truncates the HTML page before the profiling part, so the chapter PDF (`b_ISE_admin_asset_visibility.pdf`, fetched with WebFetch, text extracted with pdftotext) was read: profiler CoA use cases, exemptions and table 50, endpoint settings (Static Assignment, Static Group Assignment), exception actions, endpoint identity groups (system groups, matching group under Profiled, deletion rule).
- ISE 3.5 Administrator Guide, Maintain and Monitor (HTML title checked, body read in the PDF): ANC, endpoint purge settings and conditions, "ANC Operations Fail when IP Address or MAC Address is not Found", Cisco ISE Active RADIUS Sessions and Change Authorization for RADIUS Sessions, RADIUS Live Sessions fields.
- ISE 3.5 Administrator Guide, Threat Containment (HTML title checked, body read in the PDF): network device profile CoA template (codes and ports context for Q1).
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Change of Authorization Support (chapter PDF: session identification, Invalid Attribute Value, Session Context Not Found, Disconnect-ACK after removal, bounce and disable host port) and Configuring RADIUS (WebFetch: `client`, `server-key`, `port`, `auth-type`, `authentication command bounce-port ignore`).
- RFC 5176 (codes 40-45, silent discard of requests from untrusted sources, Error-Cause values).

## How the quiz avoids the mock exam

All 50 `sise-4b-*` questions (4.3.1 and 4.4.1) were read. New decisions: RFC 5176 codes 43/45 (Q1), place and deletion rule of a matching identity group (Q2), Session reauthentication for a DACL-only change on a port shared with a phone (Q3), missing `client` for a second PSN (Q4), stale session after a reload without Accounting Stop (Q5), ElapsedDays for contractors, MessageCode 5400 and IsRandomMAC with InactivityDays combined (Q6), ANC assignment failing because the session holds no IP address (Q7), CoA and Disconnect responses by session identification case, including Invalid Attribute Value (Q8), Live Sessions termination semantics against an assistant's runbook (Q9), and a CoA triggered when the static flag is set on a dynamic endpoint (Q10).
Facts that also appear in the bank, used only as distractors or as one element of a combination: no CoA when static assignment is already true (Q10 b, c), wireless Packet-of-Disconnect and no CoA after Accounting Stop (Q10 d, e), external administrator ANC error (Q7 a), port shutdown to block a host (Q9 a; the mock asks for the option, Q9 checks a runbook).

## Doubts and choices

- **Q5 cause of the failure.** The guide says only that some devices send no Accounting Stop after a reload, that two sessions then appear, and to choose the most recent session. Why the CoA on the stale entry fails (its identifiers no longer designate a session on SW1, giving a NAK) is inferred from the 17.15 session identification rules; the stem gives the failure as a fact and the answer rests on the guide's instruction.
- **Q7.** The error message and its cause (no IP address in the active session) are quoted from the guide. That an assignment by MAC address then succeeds is inferred from the guide's "IP address or MAC address" lookup rule; the stem states that the session holds the MAC address.
- **Q10.** The CoA for CAM1 and CAM3 rests on the use-case line "the endpoint identity group changes when the static assignment flag is set to true for a dynamic endpoint" (group used in an authorization policy). The guide also says no CoA is issued when "the static assignment is already true" (CAM2). The CoA type follows the global setting, as every policy uses Global Settings; a wireless endpoint gets a Packet-of-Disconnect instead of Port Bounce (exemption list and table 50).
- **Q6.** Combining IsRandomMAC with InactivityDays in one rule is not shown in a Cisco example; the 3.5 patch 5 default rules combine IsRandomMAC and MessageCode with ElapsedDays, so conditions can be combined. Operators are described in prose ("equal to", "greater than"), not as GUI strings. The patch 5 default rules themselves are not used (profile: no patch-only features).
- **Q4.** RFC 5176 says requests from untrusted sources are silently discarded; the 17.15 page says only that `client` names the clients from which the device accepts requests. The timeout is therefore deduced from the RFC, as in the chapter and `sise-4b-coa-nak-session-not-found`. `ignore server-key` was not used as a distractor: whether it lets an unlisted client in is not documented.
- **Q3 and Q9.** Live Sessions options follow the guide's list. "Session reauthentication with last" and "with rerun" were left out (the ISE guide and the 17.15 guide disagree on IOS support, pipeline note). The menu path is written Operations > RADIUS > Live Sessions (RADIUS Live Sessions page); the CoA procedure in the same chapter says Operations > RADIUS Livelog, then Show Live Session.
- **Q8.** "Framed-IP-Address" stands for the 17.15 page's "Plain IP Address (IETF attribute #8)", which is RADIUS attribute 8, Framed-IP-Address.

## Chapter remarks (not edited)

- The chapter says the profiler sends CoA "when an endpoint is deleted from the Endpoints page". The guide's use-case list adds "and the endpoint is disconnected or removed from the network", which conflicts with the exemption for disconnected endpoints, while the Endpoint Delete exception action says a CoA is issued when the endpoint is deleted or reassigned to the Unknown profile from the edit page. No question depends on it; FIX-sise-course could quote the exception action wording.
- The chapter's profiler CoA list does not say that setting the static flag on a dynamic endpoint whose group changes triggers a CoA (guide use case); it only lists the static exemption. Q10 can be reasoned from the chapter's "when the endpoint's identity group changes and that group is used in an authorization policy" plus the exemption, but FIX-sise-course could add the guide's sentence.
- The chapter does not say that an ANC operation fails when the active session has no IP address (Q7); it teaches that ANC assigns a policy "to the endpoint's MAC or IP address". Q7 is answerable from that and the error text, but FIX-sise-course could add the troubleshooting line.
- The chapter does not mention the guide's instructions to choose the most recent Live Sessions entry after a reload without Accounting Stop (Q5), nor that Session reauthentication must not be used to restrict access (Q9). Both are in the Maintain and Monitor chapter; FIX-sise-course could add them to the CoA section.
- The guide's purge table says "Cisco ISE can remove over 5,000 endpoints every 3 minutes", next to the 50,000-per-run note that the chapter teaches; no question uses the rate.
