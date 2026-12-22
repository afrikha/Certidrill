# Q-cbrcor-4d — questions 4.9.1 and 4.10.1 (2026-12-22)

34 questions in `content/cbrcor/questions/automation/`, prefix `cbrcor-4d-`: 17 for 4.9.1 (`au-*`), 17 for 4.10.1 (`sh-*`).
Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 8 easy, 17 medium, 9 hard.
The correct answer is the longest option in 4 of 25 single questions.
Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-4d-` → 34 files, 0 problem(s).

## Sources read

- RFC 7617, RFC 6750, RFC 9110 (401, 403, 407, redirects).
- Cisco XDR "Authentication", Meraki "Authorization", Secure Endpoint "Authentication" (developer.cisco.com).
- Splunk HTTP Event Collector (format events, error codes), Splunk SOAR (On-premises) REST API reference 8.5.0.
- OWASP REST Security and Secrets Management cheat sheets; requests documentation (Quickstart, Advanced Usage).
- man7.org: bash(1), cp(1), find(1), chmod(1), crontab(5), environ(7), proc_pid_environ(5), sha256sum(1), and extracts of ls, sort, sed, du, mkdir. mv(1) and path_resolution(7): the relevant parts only.
- www.cisco.com was not needed.

## Exhibits

- Run on a small test tree with Bash: `cd -`, redirections, `find -newermt`, quoting, `mv` to a missing directory, `cp` with `*` and `/.`, `source`, temporary assignment, `PATH` order, `/proc/<PID>/environ`, `set -u`, `${VAR:?}`, missing `x` on a directory, `sort -o`.
- Not run: `sh-cron-environment` (its message format was seen on other commands), `chmod g+r/g+w/o+r` distractors, and `sh-guard-unset` with `rm` (tested with `echo` instead).
- HTTP exchanges with `example.com` / `example.net` and their logs are invented. The XDR identity facts in `au-creator-lost-rights` are invented from the documented rule on lost privileges.

## Doubts

- `au-custom-keyword`: the HEC page lists 401 for `Invalid authorization`, but doesn't say that a wrong keyword gives this code. The answer rests on the documented header, not on the code.
- `au-redirect-drops-header`: RFC 9110 only tells clients to consider removing `Authorization`; Meraki and requests document that clients do it. The exhibit shows the missing header.
- `https://developer.cisco.com/docs/cisco-xdr/api-clients/` answers 404: nothing depends on it.
- Similar themes exist in `content/ccna-auto` (redirect to another host, `set -u`, navigation), with other situations.

## Chapter to complete / correct

- No error found in `43-data-formats-bash` or `44-rest-apis` for these objectives.
- `44-rest-apis`, section `authentication`, could add four facts that the questions use: 407 and `Proxy-Authorization` (RFC 9110); a client may drop `Authorization` on a redirect to another host (https://developer.cisco.com/meraki/api-v1/authorization/); an XDR token loses scopes when the user behind the client loses rights (https://developer.cisco.com/docs/cisco-xdr/authentication/); rotation with two valid keys.
- `43-data-formats-bash` could add: `*` leaves out names that begin with a dot, `mv` to a missing directory renames the file, `x` is needed on a directory, `find -newermt`, `/proc/<PID>/environ`.
