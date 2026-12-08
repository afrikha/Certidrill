# QZ-ccna-cyber-45-artifacts-regex — report

Quiz written: `content/ccna-cyber/quizzes/45-artifacts-regex.yaml`, 10 questions (`ccnacyber-qz-45-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 45-artifacts-regex` → 0 problem(s), 0 warning(s) (run twice, after the candidate reread).

## Plan

| # | Objective | Type | Diff. | Decision tested |
|---|---|---|---|---|
| 1 | 4.9.5 | single | 1 | Algorithm from digest length (40 hex = SHA-1) |
| 2 | 4.9.6 | single | 1 | Userinfo before `@`: the real host |
| 3 | 4.9.2 | single | 2 | Constant server port, changing ephemeral client ports, fixed interval = beaconing |
| 4 | 4.9.1 | single | 2 | Sensor outside an explicit proxy sees the proxy address; the proxy access log gives the client |
| 5 | 4.9.3 | single | 2 | Linux user crontab persistence: `*/10` minute step, runs as the crontab owner, hidden folder in /tmp |
| 6 | 4.9.6 | single | 3 | Percent-encoded `..%2F` traversal missed by a `\.\./` rule on undecoded logs |
| 7 | 4.9.5 | single | 3 | Genuine binary copied to Temp: same hash = same content; the threat is the Excel → PowerShell chain |
| 8 | 4.9.4 | multi (2 of 5) | 3 | `IsDebuggerPresent` + `Sleep(1200000)` longer than the 180 s analysis: a clean verdict clears nothing |
| 9 | 4.10.1 | multi (2 of 5) | 3 | Regex for server port 80 only (`:80\s`, `-> [0-9.]+:80\b`) versus `:80`, `80 bytes`, `\.80:80` |
| 10 | 4.10.1 | dragdrop (reuse) | 3 | Two patterns on five links: optional port group, `\?` vs `$` alternation, userinfo hiding a bare IP |

Every regex match in 9 and 10 was checked with Python `re.search` (case-sensitive) in a scratch script.

## Overlap with the mock exam

All 44 mock questions of 4.9.1–4.9.6 and 4.10.1 were read. Avoided: DHCP lease, IPv4-mapped, reputation lookup, netstat, both-dynamic ports, client-process link, svchost fields, Userinit, IFEO, process-tree ordering, A/W suffix, hollowing, API dragdrop, SHA-1/SHA-256 conversion, utilman = cmd hash, empty-file hash, registered domain, CONNECT tunnel, Host header, and every regex mock decision (dot, caret, `?`, `\b`, `+`, `$`, IPv4 shape, lazy, alternation precedence, group repetition of `../`, hex case, etc.).
Note: question 4 uses a web proxy, not PAT, because quiz `33-attribution-evidence` (question 6) already traces a PAT address through the firewall translation log.

## Sources fetched (2026-12-08)

RFC 3986 (userinfo, §7.6 semantic attacks, percent-encoding), RFC 6335 (dynamic ports 49152–65535), RFC 3022 (NAPT, read but not cited), RFC 9110 (proxy definition), RFC 6234 (SHA digest sizes), crontab(5) on man7.org (field order, step values, commands run as the crontab owner), Microsoft Learn IsDebuggerPresent and Sleep (milliseconds), MITRE ATT&CK T1036.005 and T1497.003 (T1497.003 read but not cited; no question depends on a technique ID or tactic name), OWASP Path Traversal (`owasp.org/www-community/...` now redirects to `community.owasp.org/attacks/Path_Traversal`, which is the URL cited), Python `re` documentation.

## Doubts and unverified facts

- MD5 = 128 bits and SHA-512 = 512 bits: SHA-512 is from RFC 6234; the MD5 size (RFC 1321) was not fetched this time. It is used only in the explanation of a wrong option in question 1.
- Question 4: the statement that an explicit-proxy client sends no DNS query (the proxy resolves names) is general HTTP proxy behaviour, not quoted from the fetched RFC 9110 section; the main reason given (the URL is a bare IP) does not depend on it.
- Question 6: real IDS engines (for example Snort's HTTP normalization) decode URIs before matching; the stem therefore states that the rule runs on the logged, undecoded request field.
- Question 8: the sandbox report layout is a simplified, invented exhibit (not a specific product's format).
- Question 3 is marked difficulty 2; question 6 is the easiest of positions 6–10 (one decoding step) and is placed first among them.

## Chapter remarks (not edited)

- The chapter says `grep -E` "does not support `\d`". Recent GNU grep versions treat `\d` in ERE as an undefined escape (it matches `d`, with a "stray \" warning in newer versions). The advice is right; the behaviour could not be checked on an accepted host (www.gnu.org only allows `/software/bash/` and `/software/diffutils/`), so no question depends on it.
- The chapter cites ATT&CK technique IDs (T1547.001, T1055.001) in prose; per the task settlement, no quiz question depends on them.
