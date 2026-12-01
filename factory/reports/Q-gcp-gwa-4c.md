# Q-gcp-gwa-4c — QUESTIONS gcp-gwa, domain security (2026-12-01)

## Output
- 29 files in `content/gcp-gwa/questions/security/`, prefix `gcpgwa-4c-`: 4.3.2 ×8, 4.3.3 ×7, 4.3.4 ×7, 4.3.5 ×7.
- Types: single 26, multi 3 ("Choose two.", 5 options, no scoring NOTE: multi is scored all_or_nothing). Difficulty: 9 easy / 14 medium / 6 hard (31/48/21 %). Correct single positions: a 7, b 6, c 7, d 6.
- English only. `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-4c-` → 29 files, 0 problem(s); `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-4c-` → 0 problem(s), 0 warning(s).
- Aligned with course chapter `43-apps-marketplace.en.md`. De-duplicated against existing stems: the `gcpgwa-1a-sso-*` questions already cover Google-as-IdP user access, Signed response and auto-provisioning, so 4.3.3 tests other decisions (catalog vs custom app, Issuer/Entity ID error, Name ID custom attribute, group membership, IdP certificate rotation, SP-initiated test, SP-supplied values). `gcpgwa-4b-mkt-*` (4.3.1, written in parallel) covers the allowlist; my 4.3.2 multi was renamed to a "contract-review" add-on to avoid echoing 4b's e-signature allowlist question.

## Sources fetched (all references point to these, knowledge.workspace.google.com)
Install Marketplace apps for your organization; Uninstall a Marketplace app for your organization; Manage data access for admin-installed Marketplace apps; Set whether users can install Marketplace apps; Manage mobile apps for your organization; Set up your own custom SAML app; SAML app error messages; Maintain SAML certificates; Turn on or off additional Google services (both parts); Manage your organization's YouTube settings; Control which apps access Google Workspace data; Manage a user's security settings.

## Doubts
- **Page title of API controls**: the current page is "Control which apps access Google Workspace data" (search results still show the older "Control which third-party & internal apps access…" title). The current title is used.
- **Basic vs advanced mobile management**: the mobile apps page says some app features (making Android apps managed, force install on certain editions) also work with basic management. The course chapter 43 says basic can't distribute apps; it should probably be softened. My questions state advanced management in the stem and don't test the basic limit.
- **Android "Available apps" setting** (`mob-android-available-apps`): the page names the setting "Available apps" under unmanaged app blocking; the exact option labels weren't shown, so the option is worded generically.
- **Services without individual control** (`svc-no-individual-control`): the page says these are turned on or off all at once (via a Change link); that the setting can be applied per OU is assumed, not read.
- **Off only covers work accounts** (`svc-off-personal-accounts`, hard): consistent with the page ("use with work accounts") and the course, but no fetched sentence says explicitly that signed-out or personal-account use isn't affected.
- **Search for apps label** (`saml-catalog-app`): the "Add app > Search for apps" path for catalog apps comes from the course and general knowledge; the fetched custom SAML page only confirms that the custom process is for apps not in the catalog.
- **app_not_enabled_for_user fix privilege**: the error page says turning the app on needs the Mobile Device Management admin privilege (odd but stated); not tested.
- **Sign-in-only setting and existing tokens** (`conn-signin-only`): the page doesn't say whether switching to "basic sign-in info only" revokes broader tokens already granted to unconfigured apps; the stem is framed as a forward policy.
