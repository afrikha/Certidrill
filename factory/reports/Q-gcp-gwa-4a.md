# Q-gcp-gwa-4a — QUESTIONS gcp-gwa, domain security (4.1.1–4.1.6)

## Result
- 48 files in `content/gcp-gwa/questions/security/`, prefix `gcpgwa-4a-`, 8 for each objective from 4.1.1 to 4.1.6.
- Types: single 43, multi 5 (one each in 4.1.2 to 4.1.6, "Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all_or_nothing). Difficulty: 15 easy, 23 medium, 10 hard. Correct single options: a 11, b 11, c 11, d 10.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-4a-` → 0 problem(s). `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-4a-` → 0 problems, 0 warnings.
- English only, `status: draft`.

## Duplicate check
The existing stems in `questions/users/` (1a/1b) already cover these decisions: the password strength report, Enforce at next sign-in, the exceptions to the password policy (hash/GCDS, admin reset), "only a super admin resets an admin's password", the user self-recovery switch, group settings overriding OU settings for recovery, and a custom role for a provisioning account. None of these is repeated here. The 4.1.2 questions test different decisions: the super admin recovery switch (on and off), users with 2SV can recover only by email, the hijack response, bulk recovery info by CSV, cases where SSO or Password Sync applies, admin backup codes, and an OU override of length.

## Sources fetched (2026-12-01, knowledge.workspace.google.com)
Deploy 2-Step Verification; Set up password recovery for users; Allow super administrators to recover their password; Recover an account protected by 2-Step Verification (URL slug); Enforce and monitor password requirements for users; Allow users to skip passwords at sign-in; Protect your business with Context-Aware Access (URL slug); Customize service settings using configuration groups; Prebuilt administrator roles; Create, edit, and delete custom admin roles; Assign specific admin roles; Make a user an admin (not cited).

## Doubts and choices
- **Reference titles**: two of them come from the URL slug because the fetch didn't return the heading: "Recover an account protected by 2-Step Verification" and "Protect your business with Context-Aware Access". Older material calls the CAA page "About Context-Aware Access", so check these two titles.
- **"Security questions" (4.1.2)**: none of the fetched pages mentions an admin setting for security questions, so no question uses them. The questions use recovery phone/email and verification codes (super admin recovery) and admin-generated backup verification codes instead.
- **CAA Monitor mode**: none of the pages I fetched mentions it (it comes from chapter 41 and the earlier CAA FAQ fetch). It appears only as a distractor (`caa-saml-recheck` a, `caa-backup-tool` c). The CAA page also mentions a "Warn" mode that I didn't use.
- **Skip passwords (passkeys)**: the page doesn't state the launch stage or the editions for the setting itself. The two questions (`passkey-skip-passwords`, `passkey-facts`) use Enterprise Standard to stay on the safe side. If the setting turns out not to be GA, drop them.
- **`2sv-method-find-sms-users`**: the page suggests the Login audit `login_verification` event with challenge method `idv_preregistered_phone`. The option paraphrases this as "challenge method is a pre-registered phone".
- **`rec-bulk-recovery-info`**: the CSV columns "Recovery Email" / "Recovery Phone" come from the CSV template used in batch 1a (Recovery Email is confirmed there). I didn't re-fetch the Recovery Phone column name.
- **`role-vault-custom`**: the exclusion of Vault from Services Admin is verified. The "Google Vault privileges" category in custom roles comes from general knowledge, because the custom-role page links to the privilege definitions page, which I didn't fetch.
- **`grp-2sv-child-ou-wins`**: this relies on the configuration groups page statement that a 2SV policy on a child OU always takes precedence over a configuration group setting. It contradicts the general rule that groups override OUs, so it's a good hard question, but recheck the wording if the page changes.
- **`2sv-method-check-keys-now`**: "real-time status in the user's security settings" and "report data can lag up to 48 hours" are both from the Deploy 2SV page. The claim that the security health page gives no real-time per-user detail is my inference.
- 4.1.7 (session control) wasn't part of this batch. `caa-not-session` uses session control only as the correct non-CAA answer.
