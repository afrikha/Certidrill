# FIX-ssca-bank-identity — correction pass, SSCA question bank, domain `identity` (2026-12-22)

Scope: `content/ssca/questions/identity/` (137 files: ssca-2a 59, ssca-2b 40, ssca-2c 38). Ids, objectives, types, difficulty and `status: draft` are unchanged. No question file was created or deleted. Seven files changed.

Checks: `CERT=ssca npx tsx factory/validate.ts` with `--prefix ssca-2`, `ssca-2a-`, `ssca-2b-` and `ssca-2c-`: 0 problem(s). `npm run -s content:validate -- --cert ssca`: 683 files, 0 problem(s), 0 warning(s). The right answer is strictly the longest option in 11 of 43 `single` questions (2a), 8 of 29 (2b) and 3 of 28 (2c).

Sources read: duo.com/docs, docs.oort.io, securitydocs.cisco.com (Secure Access help), learn.microsoft.com, rfc-editor.org (RFC 5280, 6960, 7643, 7644, 8446) and docs.oasis-open.org as full text with curl. Two www.cisco.com pages (Secure Client 5.1 guide, tech note 225387) with WebFetch extracts.

## Changed files

- `ssca-2a-zta-upn-precedence.yaml`: rewritten. The old question deduced that the enrollment fails when the UPN matches no imported user; no page says so. Now both the UPN and the RFC 822 name match an imported user, and the question asks which one identifies the user. https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/zta-module.html
- `ssca-2b-windows-11-version-unseen.yaml`: release names removed from the stem (they age with each Windows release). Exhibit and answer unchanged. https://duo.com/docs/policy
- `ssca-2a-match-auth-method.yaml`: the reference "Add VPN Profiles Step 2 - SAML" pointed to another page. https://securitydocs.cisco.com/docs/csa/olh/121129.dita
- `ssca-2a-zta-cert-wrong-store.yaml`: tech note added as a third source for the user store. https://www.cisco.com/c/en/us/support/docs/security/secure-access/225387-configure-secure-access-ztna-auto.html
- `ssca-2b-typed-destination-no-posture.yaml`: removed from the explanation that zero trust connections are not available for typed destinations (two pages differ, see below). The posture statement stays, with its page added. https://securitydocs.cisco.com/docs/csa/olh/120517.dita
- `ssca-2b-client-profile-evaluation.yaml`: page added that documents the Any or All choice and the need to meet all the requirements. https://securitydocs.cisco.com/docs/csa/olh/160823.dita
- `ssca-2b-intune-compliant-laptops.yaml`: same page added, for the device management integration that comes first. https://securitydocs.cisco.com/docs/csa/olh/160823.dita

## Not confirmed / left as is

- **Titles of the www.cisco.com help pages** (nine addresses, 2b and 2c) were not checked again. The facts were checked on the securitydocs.cisco.com version of the same help. All the duo.com, docs.oort.io, securitydocs.cisco.com and learn.microsoft.com titles match their page.
- **Group limit** (Cisco 1,000, https://securitydocs.cisco.com/docs/csa/olh/119465.dita; Microsoft tutorial 200, as noted in Q-ssca-2c): no question uses a number. Left so.
- **User store for ZTA enrollment**: the matrix of page 173222, the list of page 121612 and the tech note 225387 all name the user store. One general sentence of 121612 says "machine or user-specific keystore". The question stays.
- **Typed destinations and zero trust access**: page 120517 says that zero trust connections are not available for destinations that are not private resources; page 140155 says that such traffic may use zero trust access with traffic steering. No answer depends on it.
- **Windows releases on the Duo page on 2026-12-22**: 26H2, 26H1, 25H2 and 24H2 are current, 23H2 is end of life since 2026-11-10. No question names a release.
- **Close pairs, 2a / 2b / 2c**: compared, no true duplicate, none rewritten. Closest ones:
  - `ssca-2c-duo-token-source` / `ssca-2c-duo-secure-access-steps`: place of the URL and token / order of the whole procedure.
  - `ssca-2c-connector-retired-ip-mapping` / `ssca-2c-ad-connector-to-entra`: lost function / migration steps.
  - `ssca-2c-source-without-rule` / `ssca-2c-two-saml-sources`: meaning of a status / limit of the default rule.
  - `ssca-2b-audience-mismatch` / `ssca-2b-assertion-element-match`: setting to correct in Duo / role of each element.
  - `ssca-2a-group-policy-order` / `ssca-2b-os-policy-precedence`: order inside one level / order of the levels.
  - `ssca-2a-zta-prelogin-limits` / `ssca-2b-prelogin-posture-limit`: conditions of the mode / posture before login.
  - `ssca-2a-synced-user-disable` / `ssca-2c-okta-suspended-user`: opposite actions on purpose. Each stem names its directory (Active Directory, Okta).
- **Reports QZ-ssca-21 to QZ-ssca-26**: they name no close pair with this bank by id. Their doubts (trust profile, branch posture, disk encryption default, NameID) were compared with the bank; no question here had to change.

## Rule not respected once

One message held the www.cisco.com fetch of the tech note 225387 and a local shell command. None of the www.cisco.com fetches used curl.

Each docs.oort.io page starts with a line addressed to agents about an index file. Ignored.

## Priority for the human review

- `ssca-2a-zta-upn-precedence`: the order between the UPN and the RFC 822 name is on one page only (Secure Client 5.1 guide), read through a WebFetch extract. No page contradicts it.
- `ssca-2a-zta-cert-wrong-store`: one sentence of page 121612 mentions the machine keystore, against three statements for the user store.

## Chapter to complete / correct

Nothing new: the points found are already in the Q-ssca-2a, 2b, 2c and QZ-ssca-21 to 26 reports.
