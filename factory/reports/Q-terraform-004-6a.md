# Q-terraform-004-6a — report (2026-12-28)

37 questions, domain `state`, English only: 6.1.1 = 19, 6.1.2 = 18. Types: 28 single (4 of them true/false), 9 multi. Difficulty 1/2/3: 11 / 19 / 7. Validator: 0 problem. `dups.py` (0.45): the close pairs that involve this batch were read; none tests the same decision with the same answer.

## Run with Terraform 1.12.2 (`tf/Q-terraform-004-6a`, AWS variables of the environment unset)
- HCL exhibits: `fmt -check` clean; `local` and `s3` blocks accepted by `validate` (`s3` never initialized).
- Local backend: files present after `init`, `plan`, first apply, later applies, `state mv` and `destroy`; content of the backup; `path`; `path` with a second workspace; `-chdir`; child module; `TF_DATA_DIR`; plan after restoring the backup; project moved to another directory with only the code, the lock file and the state; password readable in the state.
- Lock, with an apply held at the approval prompt: `plan`, `apply`, `destroy`, `state mv`, `state rm` fail; `state list`, `state show`, `show`, `output`, `state pull`, `validate` work. `-lock-timeout`, `-lock=false`, refused approval, killed process, other workspace, two copies of the directory. The lock message of the exhibit was observed; only the `Who` value was changed.
- Remote lock: a small state server written for the test, on 127.0.0.1, used with the `http` backend. Process killed (lock left behind), `force-unlock` (without ID, refused, confirmed, `-force`), active run unlocked (both applies end normally), two applies without a lock (two objects created, only one in the state).

## Not run (documentation only)
- `s3`, `azurerm`, `gcs` backends: opt-in locking, `.tflock`, permissions of the role, DynamoDB deprecation, native locking.
- That `force-unlock` refuses a wrong ID: the test server doesn't compare IDs. The explanation only says that the ID is required and why.
- `two-applies-without-lock`: run with `random` and `local`, not with a virtual machine.

## Doubts
- `killed-local-process` and `apply-in-another-workspace` rest on observation plus a general sentence of the documentation (lock through system APIs; people can work in different workspaces concurrently). The pages don't describe these cases explicitly. Observed on Linux only.
- `command-that-writes-the-file`: no page says explicitly that `plan` creates no state file; observed.
- `state list` and `output` during an apply: no page lists the commands that skip the lock; observed with the local backend, and `http` receives no lock request from them.
- `numbered-backup-files` (6.1.1) touches `state mv`: batch 6b (6.2.1) should not test the backup of the `state` commands again.

## Deviations
- None. Pages downloaded one by one and read as text; titles from the HTML `<title>`. No site refused access; no sample question opened.
