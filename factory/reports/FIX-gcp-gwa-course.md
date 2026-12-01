# FIX-gcp-gwa-course — correction pass, gcp-gwa course chapters (2026-12-01)

Scope: `content/gcp-gwa/course/chapters/*.en.md` (English only, no `.fr.md`). Section markers, objectives, ids and `course.yaml` (status draft) untouched. `factory/profiles/gcp-gwa.md`: no trap found outdated, not changed.
Checks: `npm run -s content:validate -- --cert gcp-gwa` → 629 files, 0 problem(s), 0 warning(s); course 27 chapters, 166 sections, 136/136 objectives, 0 problem(s). `npx tsx factory/check-cert.ts gcp-gwa` → 0 course problems. `npx tsx factory/check-quiz.ts gcp-gwa` → 26 quizzes, 0 problem(s), 0 warning(s).

## Pages fetched this pass (WebFetch, 2026-12-01)
check-the-status-of-a-google-workspace-service; user-reports-accounts; view-your-users-last-sign-in; retain-drive-files-with-vault; compare-mobile-management-features; support.google.com/chrome/a/answer/6177431; use-the-security-dashboard; create-and-manage-trust-rules-for-drive-sharing; allow-free-busy-google-calendar-room-booking; set-storage-limits-for-your-users (2 parts); restore-a-users-permanently-deleted-email; protect-your-business-with-context-aware-access. Other fixes rely on page content that the Q/QZ/FIX-bank agents fetched and quoted today (cited per line below); not refetched (shared fetch budget).

## Changes per chapter
- **11** Directory Sync: non-admin users and groups only, fixed one-hour full sync, alone or with inbound SCIM (QZ-11).
- **12** Archive editions (Education includes AU; Enterprise with AU subscription; others through the delete flow), license assigned manually after unarchive, "Data Studio (Looker Studio)" wording, hold lift up to 48 h (QZ-12); removed unverified "Apps Reports > Accounts shows trends".
- **14** Settings not combined across configuration groups; 2SV on a child OU beats a group; dynamic group needs the Security label to be a configuration group (QZ-14, quiz q9).
- **15** Free/busy booking setting + path, super admins book everything, broader permission applies, address (country/region required, no map navigation), Description admin-only, generated name uses building name (QZ-15; fetched free/busy page).
- **21** Simple vs advanced content match; address list checks recipient (outbound) / sender (inbound); child OU can disable inherited compliance; Modify-message limits (bypass spam inbound only, add recipients 100); 50 MB Enterprise Plus outbound unlock (aligned with bank fix); archive scanning limits; quarantine set up by super admin; Groups quarantine wording neutral (Google's page is self-contradictory); custom quarantine deletion rules (QZ-21).
- **22** Inbound gateway options (auto-detect IP, tagging regex/score, disable Gmail spam evaluation, no DMARC enforcement); Data import limits (Workspace 1,000, individual 1, Gmail API), no account creation; removed unverified "authorization expires after 24 h"; delegation limits reduced to the documented one; relationships immediately active again (QZ-22).
- **23** Trust rules: owner scope, unmanaged accounts at allowed domain, domain-verified Workspace condition, 24/48 h, two-way wording per page; transfer: litigation hold, suspend recommended, 36 h failure, single file via investigation tool; removed unverified "Photos" and visitor PIN (QZ-23; fetched trust rules page).
- **24** Templates editions as on the page; group storage limit needs filtering group + 24–48 h; removed unverified shared-drive-not-counted claim; Drive for desktop off: web still works, mirrored files stay; offline labels current; label privilege named neutrally (bank note), required fields not enforced, settings locked when used (QZ-24).
- **25** Sentence: no separate booking-rules feature (gwa note 2.3.2).
- **26** Meet service status uses access groups, Chat configuration groups; Meet OFF still lets Business/Enterprise users join (bank fix); history off applies to new messages only (QZ-26).
- **27** Classroom also listed under Workspace apps (QZ-27).
- **31** Sites follow Sites rules by default (Drive rules cover Meet, not Sites); OU rule with "Include items from shared drives" only extends; Count for Gmail/Groups only; multi-party approval UI-only, 15-day expiry; AU editions; manual license after unarchive (Q-3a, QZ-31; fetched retain-drive page).
- **32** Chat DLP skips linked content; conversation scopes instead of "external" condition; Gmail rule conflict order (QZ-32).
- **33** Ethical-wall and contractor designs rewritten (scope "everyone except" / allow model) so they no longer contradict Block-wins; default rules can't be scoped (Research, Interns, Finance rows); limits reduced to the documented 200/2,000/500; removed visitor PIN and the outside-senders Gmail claim (Q-3b, QZ-33, gwa note; fetched trust page).
- **34** Data regions edition lists (Frontline Starter/Plus), data processing and status report editions, specific-users export and own bucket wording, phishing-alert caveat (QZ-34, Q-3b).
- **41** SAML password-policy known issue; expiry pop-up stops after 3 closes; CAA covers licensed users only, not service-account API access; Monitor mode removed (not on the CAA page); Storage Admin and Mobile Admin details; Chrome mobile session note; "security questions" sentence (gwa note 4.1.2) (QZ-41; fetched CAA page).
- **42** Login log → User log events; dashboard Authentication panel = email DKIM/SPF; edition gaps; 30/180-day retention; View Report only; security health edition caveats; activity rule limits (QZ-42; fetched dashboard page).
- **43** Android app management works with basic management (contradiction with ch51 removed); Specific Google data access level; high-risk scopes for Gmail/Drive/Docs/Chat; additional services use access groups + Service Settings; removed unverified HIPAA row; admin install needs super admin, up to 24 h (Q-4c, QZ-43, gwa note; fetched compare page).
- **51** Device management rules and hijacking protection under basic; inventory by serial-number CSV (IMEI/bulk claims removed), unlisted devices; Device approvals page; Windows wipe (QZ-51, Q-5a, gwa note; fetched compare page).
- **52** "Allow install" and "pin to browser toolbar" removed (not on Google's pages; bank aligned); Block no longer claims removal; force-installed keep installing with Web Store off; macOS per-user enrollment; group over OU (QZ-52, FIX-bank).
- **61** SAML log lag from both pages; Apps outage alert; reporting rules → activity rules.
- **62** Login challenge super admin only; ELS 15,000 entries, group search limit; forwarding internal-only option; Calendar Interop versions and room booking; FreeBusyURL row rewritten without the unverified "on-premises only" claim (QZ-62, Q-6a).
- **63** Offline option labels; Fusion Tables; Gmail restore details (25 days, exclusions, can't stop) now from the fetched page; removed unverified anonymous-joining row (QZ-63, gwa note).
- **64** Reporting map: Apps reports vs User reports; Accounts report columns (no last sign-in, no admin status); last sign-in = Users list column (lag up to 3 days); BigQuery under Data integrations with editions; over-quota effects from the storage-limits page (Gmail "impacted", Education exempt; the "mail bounces" claim removed); group storage limits; device approvals/alerts editions (Q-6b, QZ-64, gwa notes ch64 and ch63-65).
- **65** Outage alerts: RSS fastest, system-defined Apps outage alert rule on the Rules page (alert center and/or email) replaces the wrong "not an alert center alert" trap; now consistent with bank `gcpgwa-6b-status-outage-alert` (QZ-65, gwa note).

## Not confirmed / left for a human
- Field type "Text" for classification labels (ch24, ch33): confirmed by C-3, not on the page QZ-33 fetched; kept.
- Gemini app conversations under Vault (ch27, ch31): from the Vault pages C-4 fetched; not on the Privacy Hub page; kept.
- Labels privilege name: "Manage Labels" vs "Manage Classification Labels" differ between Google pages; ch24 names both, ch33 keeps "Manage Labels".
- Trust rules two-way wording: the page says "2 rules—one for sharing and one for receiving" and that two-way rules include both triggers; written as such, not as "one rule suffices".
- Activity rules "Monitor" status (ch42) kept: not re-checked this pass.
- Bank question `gcpgwa-2b-11` assumes Business Starter has no custom templates; the templates page lists "Business" generically (bank scope, not changed).
- Chapters over 2,200 words (wc, tables included): 22, 23, 27, 31, 33, 62, 63 (2,500–2,670).
