# QZ-ccst-it-31-resource-access — report

File: `content/ccst-it/quizzes/31-resource-access.yaml`, 10 questions, en + fr. `npx tsx factory/check-quiz.ts ccst-it 31-resource-access`: 0 problem(s), 0 warning(s), run after writing and again after the candidate reread.

## Plan

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.1.2 | 1 | single | Authenticator one-time code works with no connectivity (push, SMS and voice do not) |
| 2 | 3.1.1 | 1 | single | Organization with only cloud services: create the account in the Entra admin center |
| 3 | 3.1.3 | 1 | single | Mac Connect to Server: `smb://server/share` (not UNC, nfs://, http://) |
| 4 | 3.1.4 | 2 | single | Plain `gpupdate` applies only changed settings (vs /force, /sync, gpresult) |
| 5 | 3.1.5 | 2 | single | Ticket note after a reset: record the identity check, never the password |
| 6 | 3.1.1 | 3 | dragdrop | Where to change membership: synced group → ADUC, cloud group → Entra, distribution list → Exchange admin center, IAM group → AWS console |
| 7 | 3.1.2 | 3 | multi | No phones + shared PCs: FIDO2 key and hardware OATH token (WHfB is bound to the device) |
| 8 | 3.1.3 | 3 | ordering | Failed mapping from home: network/VPN → name resolution → credentials → permissions |
| 9 | 3.1.6 | 3 | multi | Membership already in the token (no sign-out needed); another membership (Interns, explicit Deny Write) is the cause |
| 10 | 3.1.7 | 3 | dragdrop | Effective access: most restrictive over the network, NTFS only in a local (Remote Desktop) session |

I read the 35 mock-exam questions on 3.1.1–3.1.7 first. The quiz avoids their decisions. The mock exam already covers the root user, domain controllers, IAM group facts, MFA fatigue, TAP for a new phone, number matching, phishing-resistant methods, net use /persistent, Explorer mapping steps, Mountpoint for S3, cloud drive options, the gpupdate options, adgpupdate, gpresult, unlocking vs resetting, verifying the caller, hybrid resets, distribution vs security groups, token refresh after sign-out, VPN refresh, share Read + NTFS Modify, the Security tab and NAS guest access. Q9 and Q10 come close to the token and most-restrictive topics, but in both the decisive point is different: in Q9 the user must *not* sign out again, and the cause is a Deny entry that comes from another membership. Q10 also tests the local session and the reverse share/NTFS combinations.

## Verified (fetched 2026-12-08)

- Entra OATH tokens page: Authenticator generates codes when set up for push, "a backup even if their device doesn't have connectivity". **Hardware OATH tokens are still labelled "(preview)" in Entra.** For that reason, Q7 does not depend on Entra: "the company's identity provider supports every method listed".
- Entra authentication overview: the method table, and the list of phishing-resistant methods (WHfB, FIDO2 security keys…).
- TAP page: the TAP is time-limited, for onboarding and recovery (used only to rule TAP out as a Q7 option; TAP is not in the quiz).
- Apple: "Servers and shared computers you can connect to on Mac" (`smb://DNSname/sharename`, `nfs://`, `http://` for WebDAV) and "Connect your Mac to shared computers and servers".
- gpupdate page: without /force, only changed settings are applied; /sync acts on the next foreground processing.
- Entra "Learn about groups…": "Groups synced from on-premises Active Directory can only be managed on-premises"; distribution lists and mail-enabled security groups can be managed only in the Exchange admin center or the Microsoft 365 admin center.
- Entra create users page (User Administrator; Entra ID > Users > New user > Create new user). Entra reset password page (temporary password, change at next sign-in).
- whoami page; AWS IAM user groups page.
- "Order of ACEs in a DACL" (learn.microsoft.com/windows/win32): explicit access-denied ACEs come before access-allowed ACEs. This supports Q9, where both entries are explicit on the same folder.
- "Share and NTFS Permissions on a File Server" (previous-versions, Windows Server 2008 R2): the more restrictive permission applies. Share permissions "do not restrict access to any local user, or to any terminal server user". Its "public folder" example pairs share Change with NTFS Modify. **This page is not cited**: its path is not accepted by `lib/vendors.ts`, and it is an old page. Q10 cites only the "Access Denied… SMB file share" page, which says that both share and NTFS permissions must grant the access. No accepted current page found states the local/Remote Desktop rule (Q10 t3) → FIX-ccst-it-bank / orchestrator: accept this path, or find a current page.

## Unverified / doubts

- The French UI labels « Nouvel utilisateur > Créer un utilisateur » (Q2 explanation), « Utilisateurs et groupes locaux », « Console de gestion des stratégies de groupe » and « Bureau à distance » were not checked on fr-fr pages. The share permission « Modifier » (Change) follows the existing mock questions.
- That a distribution group does not appear in `whoami /groups` (Q9 exhibit and the explanation of option c) follows from "distribution groups are not security-enabled". No fetched page states it in so many words.
- Q8: the order follows the chapter (network/VPN, name resolution, credentials, permissions). I left out the chapter's "exact path" step: in SMB, authentication happens before the share is looked up, so the chapter's order "path, then credentials" is debatable. A FIX pass on the course could reword that sentence in chapter 31 ("check in order … the exact path, the credentials …").

## Chapter / mock exam

- Chapter 31, MFA table: it does not say that hardware OATH tokens in Entra are still in preview. Worth a word in the FIX course pass.
- No error found in the mock-exam questions that I read.
