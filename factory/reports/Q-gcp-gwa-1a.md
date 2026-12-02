# Q-gcp-gwa-1a — QUESTIONS gcp-gwa, domain users (1.1.1–1.1.8)

## Result
- 45 files in `content/gcp-gwa/questions/users/`, prefix `gcpgwa-1a-`: 1.1.1–1.1.5 × 6, 1.1.6–1.1.8 × 5.
- Types: single 40, multi 5 ("Choose two.", no scoring NOTE: blueprint scores multi all_or_nothing). Difficulty: 14 easy / 22 medium / 9 hard.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-1a-` → 0 problem(s); `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-1a-` → 0 problems, 0 warnings.
- No earlier gcp-gwa questions existed, so there was nothing to check for duplicates.

## Sources fetched (2026-12-01)
Admin help (knowledge.workspace.google.com; support.google.com/a returns a 302 to it): migration product matrix, add/update users from CSV, About GCDS, Compare options for syncing directories, Get started with automated user provisioning, Setting up SSO, Super administrator SSO, Set up your own custom SAML app, email alias, Overview: changing a Directory user's name or email address, Delete or remove a user, Suspend a user temporarily, Archive former employee accounts. Architecture Center: Microsoft Entra ID user provisioning and single sign-on.

## Doubts and choices
- **Reference titles**: I used the on-page headings. Only three pages showed their full `<title>` ("… | User management | Google Workspace Help" pattern), so the other titles may lack that suffix. One heading differs from its search-result title: "Get started with automated user provisioning" (search: "About automated user provisioning"). The URL path is `/admin/users/advanced/about-automated-user-provisioning`.
- **Password reset question** (`attr-force-password`): I didn't fetch the "Reset a user's password" page. The question cites the CSV page, which documents the change-at-next-sign-in behavior. A better reference would be the reset page.
- **Data import vs Advanced data import**: the matrix places Data import "mainly" at 1–1,000 users and Advanced data import at 1,001+ (Microsoft cloud sources). I didn't write any question that depends on that size boundary, and I didn't use Advanced data import as an answer, because the matrix gives few details about it.
- **Inbound SCIM** (third option on the sync comparison page) was left out: I didn't verify its launch stage.
- **Directory Sync** (public beta) is the correct answer in two 1.1.6 questions. In both, the stem says the beta is accepted, as the profile allows for this objective.
- `idp-upn-replace`: the explanation says example.onmicrosoft.com can't be verified because Microsoft controls its DNS. I inferred this and didn't find it on a Google page.
- `create-csv-license-shortage`: the behavior ("added from the top row down until licenses run out") comes from the CSV page. The stem says automatic licensing is on, and the page only describes that case for the New Licenses column. Check the wording.
- The two Gmail-related claims, that suspended users can't receive new mail and that archived users stop receiving new email, come from the suspend and archive pages.
