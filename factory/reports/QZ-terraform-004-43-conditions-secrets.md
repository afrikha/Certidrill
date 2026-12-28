# QZ-terraform-004-43-conditions-secrets — report (2026-12-28)

10 questions: 4.3.1 = 4, 4.3.2 = 4, 4.3.3 = 2; 8 single, 2 multi. `check-quiz.ts`: 0 problem, 0 warning.

## Observed with Terraform 1.12.2 (own directory, no credential)
- 02, 03, 05, 06, 07: `plan`, `apply`, `validate` or `output` with `random`, `local` and `terraform_data`. In 07, a provisioner stood in for the write-only argument.
- 09: failed `check` (exit code 0), postcondition and output precondition (exit code 1), `plan -detailed-exitcode` after an apply with a failing check (0). Run with `terraform_data` instead of `aws_instance`; the AWS form was only validated.
- 10: `terraform test` with `mock_provider "aws"` and `mock_provider "vault"` (no call to AWS or Vault): changing `password_wo_version` alone plans an update of the database only. A second run of `ephemeral "random_password"` generated another password.

## Documentation only
- 04 and 08: end of a Vault lease, dynamic AWS key, static KV secret, content of the state after a Vault data source. The blocks of 08 pass `validate`.
- 10: the values really received by RDS and Vault.

## Doubts
- 06: the validate page says that validations run "before generating a plan", the variable block page "while it creates a plan". The answer rests on the observed messages, which fit both.
- 07: the ephemeral block page and the output block page allow ephemeral outputs in child modules only; the error messages were observed.
- 10: the pages fetched don't say in so many words that an ephemeral password is different at each run (observed).
- Registry pages of the Vault provider are empty for WebFetch (JavaScript): not used as references. Pages were read as WebFetch summaries.
- The `aws` and `vault` providers came from the existing cache of `tf/c004-1`, read only, to avoid a large download.

## Chapter and bank
- No error found in the chapter or in the mock-exam questions of these objectives.
