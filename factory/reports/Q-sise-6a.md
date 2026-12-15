# Q-sise-6a — 23 questions, SISE 6.1.1 (compliance), English only

Date: 2026-12-15. Files: `content/sise/questions/compliance/sise-6a-*.yaml` (23), all `status: draft`, objective `"6.1.1"`, written for Cisco ISE 3.5.

Check: `CERT=sise npx tsx factory/validate.ts --prefix sise-6a-` → 23 files, 0 problem(s); `npm run -s content:validate -- --cert sise --prefix sise-6a-` → 0 problems, 0 warnings.

Mix: single 16, multi 4, dragdrop 2, ordering 1 (the task asked for about 17 singles; one single was dropped to keep 23 questions and 4 multi). Difficulty 6 / 11 / 6. Exhibits in 7 questions (ISE settings excerpts, authorization rules, an authorization profile, two dACLs). There is no `show` or Live Log output.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, Compliance chapter. The HTML is cut off by WebFetch, so the chapter PDF (same URL, `.pdf`) was read with pdftotext. Its text mentions 3.4 patch 4 to 3.5 upgrades.
- ISE 3.5 Administrator Guide, Secure Access chapter (PDF of `b_ISE_admin_secure_wired_access`, HTML title checked): MDM polling, default attribute values, one MDM server per device.
- Tech note 210523, "Compare ISE Posture Redirection Flow to ISE Posture Redirectionless Flow" (written for ISE 2.2): discovery probes, the 8905/8443 ports, Call Home List, stage 2. It backs only concepts that the 3.5 guide also describes (Discovery Host, Call Home List, client provisioning without redirection).

## Decisions and doubts

1. **Patch-only features left out**: sessionless posture, posture mTLS (port 8249), continuous reassessment, extended posture lease, and Min/Max grace settings, as the C-sise-6 report advises. The Visibility requirement type is also left out.
2. **Default Posture Status**: `sise-6a-default-posture-status-ipad` relies on the guide's statement that iPads and Android devices "assume the Default Posture Status". The guide does not show how `Session:PostureStatus` reads for them at authorization time, so the question assumes it equals the default.
3. **Port 8905**: the guide uses it for agent, web agent and wizard installation and says the agent probes it. `sise-6a-preposture-dacl-8905` says the portal page is reached but installation and posture never complete, to stay within those statements. The dACL lines are standard ACE syntax and are not copied from a Cisco page.
4. **Unknown status without a policy**: the guide says it "may" be Unknown. No question relies on that case. `sise-6a-unknown-status-meaning` tests the documented case (a policy matches, no report yet).
5. **Redirect required**: `sise-6a-unknown-rule-redirect` rests on the guide's rule that the client provisioning URL is mandatory in the authorization result for the agent to pop up. To rule out the redirectionless path, the stem excludes a Discovery Host, a Call Home List and any earlier posture.
6. **The `Non_Compliant_Devices` definition misprint** (C-sise-5 doubt 9) and the posture cache maximum (200 vs 30 days) are not used.
7. **Possible overlap with sise-6b-** (6.2/6.3, written in parallel): `sise-6a-pra-remediate` (PRA enforcement types), `sise-6a-grace-temporal` (grace period), `sise-6a-audit-requirement` (requirement types) and `sise-6a-temporal-compliance-module` sit at the boundary with 6.2/6.3. Reviewers should check that no 6b question tests the same decision with the same answer.
8. The guide's posture redirect ACL example (`permit tcp any host <ISE-PSN-IP> eq 8443/8905/8249` in a redirect ACL) conflicts with switch redirect ACL semantics, as already noted for chapters 52/62. No question uses a redirect ACL.
