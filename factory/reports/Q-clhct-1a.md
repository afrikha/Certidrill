# Q-clhct-1a: 49 questions, CLHCT domain `config` (1.1.1, 1.2.1)

Date: 2026-12-23. Files: `content/clhct/questions/config/clhct-1a-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 1.1.1 | 23 | Order of the agreement with Entra ID, metadata values, More or Less secure, test from the wrong side, claim name, AD FS claim rule, activation, just-in-time (connector, limits, group claim, `externalId`), routing rules, Default rule, one provider per sign-in, both certificates, deactivation, self recovery, Single Logout, Windows authentication in AD FS, OpenID Connect values |
| 1.2.1 | 26 | Connector: settings, dry-run figures, expected deletions, second domain, two addresses, expressions, attributes not synchronized or removed, group objects, address change, move between domains, proxy account, report level, licenses, pictures, rooms, removal of a connector. Entra ID: tenant URL, assignment, wizard report, OpenID Connect after SAML, room with a user's address, pause, change from the connector |

- Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 24 medium, 13 hard. Exhibits: 15.
- Answers of the single questions: a 8, b 9, c 9, d 10. The right answer is the only longest option in 11 of 36.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-1a-` → `49 files, 0 problem(s)`.
- Figures of `dir-read-dry-run`: 640 - 612 = 28 to add, 655 - 612 = 43 unmatched, below the threshold of 50.
- Exhibits are simplified tables written for the questions, not screens or logs of the products.
- Compared with CLCOR 1.4 and 5.8. The `clcor-5e-` questions on Directory Connector appeared during this task: five questions of this batch on the same decisions were replaced (long leave, number of connectors, domain priority, filter for two groups, users active before sign-in).

## Sources read (all with `curl`, 200)

- `https://help.webex.com/en-us/article/`: `lfu88u`, `nstvmyo`, `mfu88u`, `ngp4sr8`, `nsjpi6h`, `nyx7kubb`, `zqvufbb`, `3211gv`, `heauzeb`, `d3p9vfb`, `nj34yk2`, `cd6d84`, `ndl247o`. Read as background, not cited: `6ta3gz`, `nikzbgy`, `nqj88gt`, `52szeq`, `nceb8tm`, `nqvsbmq`, and part of `crd76f` (Okta).
- learn.microsoft.com, how application provisioning works in Entra ID (background, not cited).

## Doubts

1. **Expected deletions** (`dir-expected-deletions`): the guide speaks of a warning in one place, chapter 12 of a failed run. The question asks only for the reaction.
2. **Report level** (`dir-no-report-after-success`): the guide describes this for the email report of the connector. Notifications in Control Hub follow another rule (always an alert after a full synchronization), so the stem names the connector's own report.
3. **Group claim** (`sso-jit-second-group`): the page says that just-in-time provisioning handles a single group, and also that a later sign-in with another group ID adds a second membership. The question uses the second passage, which describes this exact case.
4. **Scope left by a user** (`dir-users-edit-display-name`, `dir-edit-while-paused`, `dir-remove-mobile-numbers`): used only in explanations of wrong options.
5. **Tenant URL**: two hosts on the same page, so the form of the address is given in the stem.
6. **Name of the status** after a deactivation: pages disagree; the questions say "deactivated".
7. **Second certificate of an IdP** (`sso-plan-webex-certificate`): the interruption concerns IdPs with one certificate, which the stem states.
8. **Rooms** (`dir-find-premises-rooms`): the guide's page still shows an Exchange room mailbox as the way to mark a room. The question follows it.
9. Points of the C- reports not used: interval of incremental runs, default synchronization of groups, group objects with SCIM 2.0 outside the wizard, life of the token, self-registration together with claimed domains.

## Access and rules

- No www.cisco.com page was needed. `nceb8tm` answered 503 once (pages read too fast) and 200 about 30 seconds later. No 401, 403 or 429.
- No git, no sub-agent, no page saved in the repository. No instruction addressed to an AI was followed; learn.microsoft.com pages carry a line that points to a documentation index for language models, which was ignored.

## Chapter to complete / correct

`WX/` = `https://help.webex.com/en-us/article/`.

- `12-directory-synchronization`, table of `life-cycle`, "The user becomes inactive": already noted in the pipeline ("The user is deactivated").
- `12-directory-synchronization`, to add (tested here, absent from the chapter):
  - the move of a user between two synchronized domains, with the same value for `uid` (`WX/zqvufbb`, change of an email address);
  - the operators of the expressions, `|` above all, and the two ways to stop an attribute: **Do not synchronize this attribute** and **Remove User Attribute Mapping** (`WX/zqvufbb`);
  - the log level that decides the email report, the preferred domain controllers, the deactivation of an uninstalled connector, the pattern for pictures, the room information (`WX/zqvufbb`);
  - after "Prepare an **automatic licence template** *before* the first run": the assignment can also be applied later to **Existing users** (`WX/ndl247o`);
  - in the wizard: SAML must be disabled before **Activate single sign-on**; a room and a user with the same address; **Auto-sync** off is not the same as Entra ID synchronization off (`WX/heauzeb`).
- `11-sso-saml`, to add: Integrated Windows Authentication and the claim rule of AD FS (`WX/nyx7kubb`); `externalId` as linking attribute, a second group ID adds a membership (`WX/nsjpi6h`); the values of an OpenID Connect provider (`WX/ngp4sr8`); encryption certificate of Webex in the metadata (`WX/lfu88u`).
