# QZ-gcp-pcse-11-cloud-identity — notes

`content/gcp-pcse/quizzes/11-cloud-identity.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.1.1 (q1, q6, q10), 1.1.2 (q4), 1.1.3 (q5, q8), 1.1.4 (q3, q9), 1.1.5 (q2, q7). Types: 8 single, 2 multi (q8 choose two, q10 choose three), both in positions 6–10.
Decisions not used by the 32 mock-exam questions of 1.1.x: GCDS one-way overwrite, workforce pool level, `users.undelete`, legacy SSO profile → SSO profiles for super admins, GCDS suspension limit, group-over-OU SSO assignment with group order, `principalSet://…/attribute.` binding, leaver's service account key, group Manager vs Owner, two GCDS instances for two trusted forests.

## Chapter (or mock exam) vs current Google docs (fix in the chapter, not done here)

- **Super admins and SSO** (section super-admin). "Super administrator SSO" (Workspace Help) says SSO for super admins is supported **only with the legacy SSO profile**, and "Migrating from legacy SSO to SSO profiles" says SSO profiles don't accept assertions about super admins. The chapter says super admins "can still use IdP-initiated SSO" and should get post-SSO verification, without saying that this applies only to the legacy profile. Its next sentence ("to disable it, use SSO profiles") is right. The paragraph should be reworded to match. q4 tests the documented behaviour.
- **Mock question `gcppcse-1a-sso-super-admin-none`**. Its answer is a dedicated OU with the SSO profile None, given as the way to block IdP-initiated sign-in for super admins. With SSO profiles, super admin assertions are already refused. The real risk is a legacy profile that is still enabled, because the legacy ACS URL accepts super admin assertions. The question should be checked.
- **GCDS limits** (sections gcds-sso and user-lifecycle). "Use limits with GCDS" separates deletion limits (users, OUs, groups, members, contacts, calendar resources) from a **separate suspension limit for users** ("Do not synchronize if suspensions exceed"). Both can be a number or a percentage. The chapter's table only mentions deletion limits, and its lifecycle section suspends leavers. It should name the suspension limit.
- Confirmed: GCDS is one-way and never changes LDAP data. A group SSO assignment always overrides an OU assignment, group order sets priority, and there is no per-user assignment. A deleted user can be restored for 20 days, by a super administrator only. Workforce pools are organization-level, with `google.subject` of at most 127 bytes and `attribute.costcenter/…` principal sets. Trusted forests can share one account, and multi-instance GCDS needs exclusion rules, admin protection and ignoring out-of-scope group members. Group managers can do everything owners can, except delete the group, make owners, or change owners.

## Not verified on a fetched page

- q3: the Help Center gives the 20-day window and the super admin requirement for the Admin console. The `users.undelete` reference page gives no time limit, and I took it as the same window.
- q7: the SAML mapping expression `assertion.attributes.costcenter[0]`. The fetched workforce page shows only OIDC-style expressions and the `attribute.costcenter/1234` principal set, so the SAML list syntax was not seen on a fetched page.
- q9: the Groups Admin admin role scope ("all groups") is common knowledge and was not fetched in this task.
- The WebFetch hourly limit was hit once; the work waited and resumed.
