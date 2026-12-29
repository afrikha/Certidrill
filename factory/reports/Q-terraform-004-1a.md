# Q-terraform-004-1a — report (2026-12-28)

37 questions, domain `iac`, English only: 1.1.1 = 13, 1.1.2 = 12, 1.1.3 = 12. Types: 28 single (4 of them true/false), 9 multi. Difficulty 1/2/3: 11 / 19 / 7. Validator: 0 problem. `dups.py` (0.45): 0 close pair; no other batch was in the bank at that time, so later batches must compare with this one.

## Run with Terraform 1.12.2 (`tf/Q-terraform-004-1a`, AWS variables of the environment unset)
- Applied with `local`, `random`, `tls`, `time`, `terraform_data`: second apply without change; `count` 3 to 4 after a manual deletion (`2 to add`); blocks moved to other files (no changes); creation order by reference; parallel creation; destroy order across two providers; partial failure then a plan with only the missing object; similar objects created by hand with an empty state (`3 to add`); reverted file with the real object unchanged; one state for three providers.
- `validate` only: the `aws_instance`, Google Cloud + Cloudflare and AWS + GitHub exhibits, with stub declarations. `provider = google` on `aws_instance`: error "The provider hashicorp/google does not support resource type "aws_instance"".
- All HCL exhibits pass `fmt -check`.

## Not run
- No plan or apply with aws, google, cloudflare, github or kubernetes. The three questions with an `aws_instance` count or servers created by hand, and the two cross-platform order questions, rest on the same behavior observed with `local` and `random`, plus the documentation (and `terraform graph` for the two cross-platform pairs).
- "The program doesn't stay active after apply" and "Git isn't required" follow from the runs (no Git in the scratch directory) and the workflow page; no page says it in these words.
- Reference pages were read through WebFetch (summaries, not raw text). Titles were taken from the HTML `<title>`. No site refused access. No sample question opened.

## Doubts
- `what-to-commit` (1.1.2) is close to the lock file and state objectives (2.1.1, 6.x): watch for a duplicate in later batches.
- `servers-created-by-hand` touches import (7.x), but asks only what a plan proposes.
- The intro, use-cases, core-workflow, plugin and tutorial pages have no v1.12.x address in the references; the content used is general.

## Deviations
- None.
