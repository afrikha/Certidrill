# Q-clhct-4a — 29 questions, CLHCT domain `admin` (4.1.1, 4.1.2)

Date: 2026-12-23. Files: `content/clhct/questions/admin/clhct-4a-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 4.1.1 | 14 (`user-`) | Side effect of a CSV import, empty service columns, the identifier column of the file, accounts that can be claimed, retraction of a claim, claim before a site update, choice of a method, alternative address, effects of a deletion, license of a deleted synchronized user, leaving a group, nested group, status Fraud, emails that can't be suppressed |
| 4.1.2 | 15 (`org-`) | Order of domain and user claims, failed verification in the cache, domain verified twice, service provider, effects of a claim, first domain, levels of settings, idle timeout, integration for one team, approved bots, Force Reset, region of a space, country at creation, choice of a setting, self-registration |

- Types: single 21, multi 5, dragdrop 2, ordering 1. Difficulty: 7 easy, 15 medium, 7 hard. Exhibits: 11.
- Answers of the single questions: a 5, b 6, c 5, d 5. The right answer is the longest option (ties included) in 3 of 21.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-4a-` → `29 files, 0 problem(s)`.
- Compared with the stems of `clhct-1a-`, `clhct-2a-`, `clcor-5d-`, `clcor-5e-` and `clcor-5f-`: other decisions. No `clhct-4b-` or `clhct-6a-` file existed yet: `user-claim-before-site-update` is close to 4.1.3 (site conversion), and `org-idle-timeout-scope` is close to chapter 61.

## Sources read

`help.webex.com` only, whole pages with `curl` (`https://help.webex.com/en-us/article/<id>`): `nj34yk2`, `v71ztb`, `nlkiw8e`, `afv3q8`, `ndl247o`, `nikzbgy`, `nceb8tm`, `nqj88gt`, `nsi3kgb`, `nfiu0ed`, `0qse04`, `7eedy0`, `0l5ajfb`, `WBX000028461`, `cd6d84`, `WBX9000036960`, `n5uf91x`, `nl4m0jo`, `d2xpgm`, `igy96e`, `bbtwoj`, `oybc4fb`. Read, not used: `2tc9yx`, `2j42yk`, `nigu6hc`, `nk1ktdo`, `9dmqgv`, `nzq0ztab`, `np3c1rm`, `n0qp3oeb`, `npf3a8e`.

## Doubts

1. **`user-csv-new-address-column`**: `afv3q8` says that a changed **User ID/Email** makes a new user without the old data. That a change of the primary address keeps the same user comes from the title and purpose of `nsi3kgb` and from chapter 41; no sentence on the spaces was found.
2. **`user-leaves-a-group`**: the preservation of licenses is a separate setting, so the exhibit states it. `n5uf91x` and `7eedy0` agree on the templates.
3. **`user-licenses-nested-group`**: the nested group has no assignment of its own, because `ndl247o` is unclear when it has one (doubt of C-clhct-5).
4. **`org-verification-still-fails`**: `cd6d84` says that the DNS server caches the error for the time to live. The exhibit gives this time.
5. **Pro Pack**: access to an integration for some users and the list of allowed bots need it. The questions neither ask nor say this.
6. **Pages in disagreement, no question**: `n5uf91x` says that distribution groups can be synchronized, `7eedy0` says that they aren't. The points listed in the doubts of C-clhct-5 (name of the status after a deactivation, license of a pending user, external hosts, old content of a claimed user) aren't used either.
7. The exhibits are summaries written for the questions, not Control Hub screens.

## Access

- No refusal. `www.cisco.com` was not needed: no fetch there. No instruction addressed to an AI was seen. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found. These tested points are missing (`WX/` = `https://help.webex.com/en-us/article/`):

- **41-user-management**, section `csv`: "Never change the User ID/Email column to give a user a new address: the import creates a new user, without the old data." `WX/afv3q8`
- **41**, section `before-adding`: "The setting doesn't stop the emails to people who change from a free to a paid account." `WX/nqj88gt`
- **41**, section `before-adding` or `modify`: "When a user leaves a group, the licenses are kept or removed according to the preservation setting; the settings template of the group is always lost." `WX/7eedy0`
- **41**, section `claiming`: the last condition of a retraction could say how to meet it: "release the domain, retract the claim, then claim the domain again." `WX/nceb8tm`
- **41**, section `status-removal`: "Disabling Directory Connector doesn't shorten the wait before the final deletion." `WX/nikzbgy`
- **42-organization-sites**, section `org-security`, row on the idle timeout: "An action in another browser tab doesn't reset the timer." `WX/nl4m0jo`
- **42**, section `org-security`: "A space created inside a team belongs to the organization of the person who created the team. A space moved into a team later keeps its owner." `WX/oybc4fb`
- **42**, section `org-security`: "Choose the country where most of the users work, even if the business address is elsewhere." `WX/oybc4fb`
