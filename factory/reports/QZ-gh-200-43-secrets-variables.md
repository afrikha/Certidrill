# QZ-gh-200-43-secrets-variables — report (2026-12-28)

10 questions, `gh200-qz-43-01` to `-10`: 8 single, 2 multi (positions 7 and 9). Difficulty 1, 1, 2, 2, 2, then 3. Objectives: 4.3.1 (4), 4.3.2 (3), 4.3.3 (3). `check-quiz.ts`: 0 problem, 0 warning. The YAML blocks of the stems were parsed. No workflow and no REST request was run on GitHub.

## Deduced from the documentation, not quoted
- `43-03`: names are case insensitive and stored in uppercase; that writing `Api_Key` replaces `API_KEY` follows from it.
- `43-04`: an undefined variable gives an empty string (documented). That the text `false` counts as true follows from the list of falsy values.
- `43-06`: no body field is marked as required for `PATCH` on an organization variable; that the value stays the same when it is left out is the usual meaning of `PATCH`. The 409 on `.../repositories` is documented for variables.
- `43-07`: that `inherit` keeps the caller's names, so that `deploy-token` is empty, follows from the naming rules and from the example of the syntax page.
- `43-08`: the table of contexts allows `secrets` in the outputs of a job and `needs` in the `if` of a job. The design that combines them is ours; no page shows it.
- `43-10`: the page gives the two moments of reading. That a workflow called with `inherit` receives the values read when the run was queued (option d) is deduced.

## Closest mock-exam questions, kept on purpose
- `43-07` / `gh200-4c-secret-unknown-to-the-called-workflow`, `gh200-4c-inherit-toward-an-unrelated-organization`: here `inherit` works, but the two names can't match because of the hyphen.
- `43-08` / `gh200-1b-ctx-secret-in-if`, `gh200-1b-ctx-job-if-no-env`: their right answers (variable tested in the steps, configuration variable) are wrong options here, because of the runner and of the settings.
- `43-09` / `gh200-4c-token-refused-at-organization-level`, `gh200-4c-wrong-key-for-a-production-secret`: a complete migration, whose own trap is the old repository copies that take precedence.
- `43-10` / `gh200-4c-secrets-replaced-during-an-approval`: same rule on the moment of reading; there a prediction, here a correction to choose.
- `43-06` / `gh200-4c-conflict-when-adding-a-public-repository`: `PATCH` is wrong for a secret and right for a variable.

## Left out on purpose
- Environment secrets in reusable workflows, environment variables in a job-level `if` or `runs-on`, and what GitHub answers to a value encrypted with another key (contradictions and unverified points of `C-gh-200-4.md`).

## Chapter 43 and mock exam
- No error found in the mock-exam questions of the chapter.
- Chapter, section on the REST API: the 409 is given for `.../secrets/{name}/repositories`. The page documents it for the requests that add or remove **one** repository of a secret, not for the one that replaces the list; for variables, it is documented for both. A more precise sentence would help.
