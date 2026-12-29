# QZ-gh-200-42-runners — quiz report, chapter 42 (2026-12-28)

10 questions, `gh200-qz-42-01` to `-10`: 4.2.1 (01, 08), 4.2.2 (02, 06), 4.2.3 (04, 07), 4.2.4 (10), 4.2.5 (05), 4.2.6 (03, 09). 7 `single`, 3 `multi` (07, 09, 10). English only.

## Checks
- `check-quiz.ts gh-200 42-runners`: 0 problems, 0 warnings. Its first run stopped because a file of `content/cisa/questions/` disappeared while it was reading (another task at work); the next one was complete.
- The two `yaml` blocks were parsed. Nothing was run on GitHub, on a runner or in Azure.
- All the reference pages were read through the article API of docs.github.com (rule 2 of the 2027B addendum), and the titles compared with the pages.
- Stems compared with the bank and the other quizzes by TF-IDF, then by meaning. The options were reread without the stem by the author only; no independent blind test. Easiest to guess: 03 and 06.

## Closest mock-exam questions, kept on purpose
- 01 / `gh200-4a-jobs-running-at-this-moment`, `gh200-4a-questions-for-the-performance-metrics`: similar pages in the options, but the usage metrics are the answer.
- 02 / `gh200-4b-twenty-days-in-the-workshop`: a short stop keeps the registration; twenty days don't.
- 04 / `gh200-4b-proxy-ignored-by-the-service`, `gh200-3a-proxy-set-in-a-step`: content of `no_proxy`, against the place where the variable is set.
- 06 / `gh200-4b-job-sent-to-a-machine-that-stops`: there `--ephemeral` is the answer, here it is already used and isn't enough.
- 08 / `gh200-4a-forty-jobs-for-one-larger-runner`: two limits to combine, with a calculation.
- 10 / `gh200-4b-group-and-label-together`, `gh200-4b-runners-that-match-three-labels`: labels, group access, visibility and status together.

An idea on the **Included Software** links of two logs was dropped: `gh200-2a-tools-of-the-runner-image` already asks it. The same for a versioned label instead of `windows-latest` (`gh200-1b-image-latest-moved`).

## Deduced from the documentation, not quoted
- 04: the page says that runners don't support IP addresses and ranges in `no_proxy`; its example is a GitHub Enterprise Server address. The use for an internal server called by an action is ours. Some tools started by a `run` step may accept ranges: the stem therefore names an action.
- 05: the page on the tool cache belongs to GitHub Enterprise Server; the mechanism is that of the runner, and the chapter teaches it. The idea of filling it in a machine image is ours.
- 06: the page says that your automation must wipe the machine after an ephemeral job; the virtual machine on the server is our example.
- 08: the limits page gives separate lines for standard and larger runners; it is read as two separate counts.
- 09: the page says that each job with `snapshot` creates its own image or version, and that all the steps must be in one job to get a single version. The content of each version is deduced. The order in which the two versions become ready isn't documented: no statement depends on it.

## Chapter 42 and mock exam
- No error found in the mock-exam questions of 4.2.
- Chapter, table of runners: larger runners are said to be charged "per minute". The concept page now says that their cost can draw from the included usage of GitHub Team and Enterprise Cloud, and that use in public repositories is billed too. To complete; no question depends on it.
- Chapter, section on scaling: a scale set can now have several labels (Actions Runner Controller 0.14.0) and be targeted by them, not only by its name. Newer than the outline; no question depends on it.
- Contradiction in the documentation: "10 IPs per enterprise and organization" on the limits page, 10 pools with a static range on the larger runner pages. The chapter follows the second; no question on this number.
- The known contradiction on a job queued for 24 hours ("fails" or "cancelled") is still there; avoided.
