# QZ-ccna-41-management-access — end-of-chapter quiz, CCNA, chapter 41 (2026-12-08)

## Output
- `content/ccna/quizzes/41-management-access.yaml`: 10 questions, English only. 4.1.1 ×6 (2, 4, 5, 6, 7, 9), 4.2.1 ×4 (1, 3, 8, 10).
- Types: single 7, multi 2 (6: choose two; 10: choose three), ordering 1 (7). Difficulty 1,1,2,2,2,3,3,3,3,3.
- Check: `npx tsx factory/check-quiz.ts ccna 41-management-access` → 0 problem(s), 0 warning(s).

## Decisions tested (kept apart from the 53 `ccna-4a-*` mock questions)
SCP/SFTP ride on SSH; router as AAA client; device as SCP client needs no `ip scp server enable`; console `login` → `login local`; default list without a fallback method; AI proposal missing a local user and `authorization exec <list>` on the VTY lines; failover sequence through authentication and EXEC authorization (ordering); SFTP client source interface not accepted by the server; EXEC authorization list without `local` refuses the session while authentication succeeds locally; SCP server for a pulling archive server (three fixes combined).

## Sources fetched (WebFetch, 2026-12-08)
Catalyst 9300 IOS XE 17.15 Security guide: Configuring Authentication, Configuring Authorization, Configuring TACACS+, Configuring RADIUS, Configuring SSH File Transfer Protocol, Controlling Switch Access with Passwords and Privilege Levels; 17.17 System Management guide: Secure Copy, Managing Configuration Files; tech note "Configure SSH on Routers".

## Doubts and unverified facts
- RADIUS default ports: no question depends on them (as instructed).
- Q4 (`login local`): no fetched Cisco page defines `login local` or plain `login` precisely; the SSH tech note only says to configure the lines to use the local user database (`login local`) or AAA. Standard IOS behaviour.
- Q5: the authentication page says the next method is tried only on error and that `none` makes login succeed when all methods error; it does not state in words that a list ending in an unreachable group fails. The authorization page states it for authorization ("will fail if ... there is no response"). Inference.
- Q3: the Secure Copy page covers only the server side (`ip scp server enable` "enables SCP server-side functionality"); that the device needs nothing more to act as an SCP client is inferred, not stated.
- Q7: the order "authentication then EXEC authorization, each list walked left to right" follows the two pages; the exact internal sequence is not printed as such. The TACACS+ page does not state the order of servers in a group, so the question uses a one-server group.
- Q8: `show ip interface brief | include Vlan` lines are written in the usual format, not copied from a fetched page.
- Q4 distractor `exec-timeout`: described as closing idle sessions; not on a fetched page (not the answer).

## Chapter check
- No error found. The RADIUS port line (1812/1813, older 1645/1646) is consistent with the instruction to avoid depending on IOS XE defaults.
- The chapter's statement that RADIUS has "no per-command authorization" was not found on the fetched Cisco pages (the 17.15 Authorization page lists RADIUS among methods without restricting the `commands` type); no quiz answer depends on it.
