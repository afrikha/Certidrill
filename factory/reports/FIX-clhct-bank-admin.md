# FIX-clhct-bank-admin: correction of the bank, CLHCT domain `admin`

Date: 2026-12-23. The 68 questions `clhct-4a-*` (29) and `clhct-4b-*` (39) were read and compared with the pages they cite. 11 changed. Ids, objectives, types, difficulty and `draft` are unchanged.

`WX/` = `https://help.webex.com/en-us/article/`.

## Changed files (`content/clhct/questions/admin/`)

- `clhct-4a-user-claim-eligible`: the FAQ says that a user can't be claimed "from a domain that is verified by another organization". With one shared domain, this sentence could also exclude the two right accounts. The user of North Shop now has an address in `example.org`, a second verified domain, so the two right accounts are in a domain that nobody else has verified. `WX/nceb8tm`
- `clhct-4a-user-csv-new-address-column` (point to review in the Q- report): the stem asked to keep "the same users, with their present data", which no page says word for word. The requirement is now "not delete these users and add new ones", the terms of the CSV reference. The explanation adds the new sign-in and the devices to assign again. `WX/afv3q8`, `WX/nsi3kgb`
- `clhct-4a-user-csv-automatic-licenses`: import behavior changed to **Add services only**, which Cisco recommends with an automatic assignment. As `FALSE` is ignored with this behavior, option b is now the value `AUTO`, which doesn't exist in the file. `WX/nlkiw8e`, `WX/nceb8tm`
- `clhct-4a-org-two-approved-bots`: explanation, removed a detail on how a bot is removed from a space, not on the page. `WX/bbtwoj`
- `clhct-4b-ai-call-summary-missing`: explanation, "direct calls" removed from the documented call flows (the page doesn't list them; the exhibit shows one with a summary). `WX/9dofjcb`
- `clhct-4b-ai-keep-summary-only`: stem limited to internal meetings, because the content after a meeting exists only for these. `WX/9dofjcb`
- `clhct-4b-mig-pickup-groups`: explanation, the script is a Python script and only the file of the pickup groups is named (the page writes `CallPark.csv`, not "call park groups"). `WX/d2lemv`
- `clhct-4b-mig-firmware-csv-row`: stem, the columns that aren't shown (Device Type and others) are said to be correct. `WX/n19c71`
- `clhct-4b-site-administrator-access`: explanation, an administrator account of a site in Site Administration also uses a license. `WX/dyg3lz`
- `clhct-4b-site-one-identity`: stem, same email address on both sites (Site Administration allows different ones, which would give two identities); explanation of option c aligned with the page. `WX/dyg3lz`, `WX/dowv6t`
- `clhct-4b-site-rename-old-meeting`: explanation based on the rule of the stem, because the page also says that "meeting addresses" are updated by the renaming. `WX/nazx7by`

## Checked, no change

- Doubts of Q-clhct-4a: 2 (preservation is a separate setting, given in the exhibit, `WX/7eedy0`), 3 (the nested group has no assignment, `WX/ndl247o`), 4 (time to live, given in the exhibit, `WX/cd6d84`), 5 and 6 (nothing depends on them).
- Doubts of Q-clhct-4b: 1 and 2 (the 9800 series runs PhoneOS and needs no conversion, V04 for the 7841, `WX/nqijxlv`, `WX/n19c71`), 3 (90 days, `WX/nazx7by`), 5 (both limitations are still on the page, `WX/9dofjcb`), 7 (no unavailable option used).
- Figures recomputed: licenses 10, 50 and 130; 2 March + 90 days = 31 May; 584 of 600 transfers; shared line groups 14, 16 and 17; last use against 1 December 2025.
- Close pairs: no two questions of the domain ask for the same decision with the same facts. `org-claim-refused-two-organizations` (domain) and `user-claim-eligible` (users) give consistent results.
- All the reference titles are identical to the title of the page. No retired product is a right answer; Site Administration appears only as the old mode of a site.
- The right answer is the longest option (ties included) in 11 of 49 `single` questions. Positions: a 12, b 13, c 12, d 12.

## Checks

- `CERT=clhct npx tsx factory/validate.ts --prefix clhct-4a-`: 29 files, 0 problem. `--prefix clhct-4b-`: 39 files, 0 problem.
- `npm run -s content:validate -- --cert clhct`: 682 questions, 0 problem, 0 warning. The command still reports one problem outside this task: the quiz `71-portals-macros` doesn't exist yet.

## Not confirmed / left as is

- `clhct-4a-user-csv-new-address-column`: no page says in one sentence that the user keeps the old data after a change of the primary address. The question no longer says it.
- `clhct-4b-ai-admin-assistant-requests`: the two right requests are close to examples on the page, and the page says read-only for devices and workspaces. That the assistant doesn't assign a license or create a template comes from the list of its functions, not from an explicit sentence. `WX/cp79g9`
- The exhibits are summaries written for the questions, not Control Hub screens.

## Priority for the human review

- `clhct-4b-site-update-sso-conflict`, `clhct-4b-site-update-unlinked-user`, `clhct-4b-site-one-identity`, `clhct-4b-site-administrator-access`: they rest on the pages about Site Administration. `WX/dowv6t` is dated October 2025, but still announces the end of Site Administration for December 2023. The rules are still published; review the four questions if Cisco withdraws these pages.
- `clhct-4b-ai-admin-assistant-requests`: see above, the functions of the assistant change often.
- `clhct-4a-user-claim-eligible`: the exhibit is new, to be read once.

## Chapter to complete / correct

Only what the Q- and QZ- reports don't say:

- `41-user-management`, section `csv`: with automatic licenses, Cisco recommends the import behavior **Add services only**, with empty service columns. https://help.webex.com/en-us/article/nlkiw8e
- `42-organization-sites`, section `site-management-mode`: in Site Administration, an administrator account uses a license; in Control Hub, only hosting needs one. https://help.webex.com/en-us/article/dyg3lz

## Access and rules

- `help.webex.com` only, with `curl`, all pages answered 200. No www.cisco.com page was needed. No refusal. No instruction addressed to an AI was seen.
- No git, no sub-agent, no page saved in the repository.
