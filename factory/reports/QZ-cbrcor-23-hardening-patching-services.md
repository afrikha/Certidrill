# QZ-cbrcor-23-hardening-patching-services: quiz of chapter 23 (objectives 2.5.1, 2.6.1, 2.7.1)

10 questions: 6 single, 2 multi (7, 8), 1 ordering (9), 1 dragdrop (10). Difficulty 1, 1, 1, 2, 2, then 3. 2.5.1: questions 1, 4, 7. 2.6.1: 3, 6, 10. 2.7.1: 2, 5, 8, 9. The correct answer is the longest option in 0 of 6 single questions.
Check: `npx tsx factory/check-quiz.ts cbrcor 23-hardening-patching-services`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 36 questions `cbrcor-2a-ha-*`, `cbrcor-2b-pat-*` and `cbrcor-2b-svc-*` were read first. Nearest pairs, with the difference:

- 04 and `ha-cis-level`: here the STIG profile is the answer, and the former Level 3 is the trap.
- 06 and `pat-deadline-report`: here a mean and a median hide one late asset, and a clean scan doesn't exclude a compromise.
- 07 and `svc-match-treatment` / `ha-record-deviation`: here two exhibits are combined (image of origin, expired deviation).
- 08 and `svc-linux-web-server`: here the trap is the measurement (scanner traffic, quarterly use, local dependent), not the list of open ports.
- 10 and `pat-match-scenario`, `pat-canary-failure`, `pat-already-exploited`: here five assets with the same flaw need five different actions. The names of the scenarios aren't asked.

## Sources read

- NIST, landing pages with WebFetch: SP 800-40 Rev. 4, 800-53 Rev. 5, 800-70 Rev. 5, 800-86, 800-123. Facts read in the text of the PDFs (parts only): 800-40 (risk responses, 3.3, 3.5, 3.6), 800-70 (2.4.3, 4.3, 4.4), 800-123 (4.2.1), 800-86 (5.2.1.3).
- CIS Benchmarks FAQ, CISA BOD 26-04 (no question on a deadline), man7 `systemctl`.
- Cisco: "Harden IOS Devices" (first part of the page), "Configure SSH on Routers".
- `transport input none` on a vty line: read only in a search extract of the Cisco Terminal Services command reference. The two addresses tried in the IOS XE book answer 404. The keyword is a distractor in question 9.

## Doubts

- 05: that disabling the service makes its connections and processes disappear is a deduction. SP 800-86 asks to collect volatile data early and names connections and processes.
- 07: "the service comes from the image" is a deduction from the pattern and from the fact in the stem (no software added later).
- 08, 09, 10: the worksheets, the seven-day rule and the versions 8.4, 8.6 and 8.6.1 are invented. The order in 09 rests on the three rules of the stem.
- 10: every exposed gateway needs a search for intrusion. The explanation says it; the question asks for the next action, and only GW-D has nothing else to do before.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.

## Chapter to complete / correct

No contradiction between the chapter and the quiz. All points are in `23-hardening-patching-services`.

- Section `services-to-disable`, code block "line vty 0 4 / transport input ssh" and sentence "`transport input ssh` excludes Telnet.": add "Apply it to all the vty lines of the device, not only 0 to 4, or the other lines keep their own setting." Source: https://www.cisco.com/c/en/us/support/docs/security-vpn/secure-shell-ssh/4145-ssh.html
- Section `services-to-disable`, sentence "Here `no vstack` disables Smart Install": add that a network which uses Smart Install only for zero-touch deployment disables it after the installation. Source: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- Section `disabling-safely`, step 3 "**Measure real use** before cutting.": add "Cover the whole business cycle (a quarterly transfer doesn't appear in 30 days), and set aside the connections of your own scanner." Deduction, no source; tested by question 8.
- Section `disabling-safely`, sentence "During an incident, disabling may destroy evidence, so collect the running processes and connections first.": supported by https://csrc.nist.gov/pubs/sp/800/86/final (5.2.1.3), which puts network connections before processes.
- The additions proposed in `factory/reports/Q-cbrcor-2a.md` and `Q-cbrcor-2b.md` for this chapter remain valid.
