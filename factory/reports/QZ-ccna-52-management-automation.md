# QZ-ccna-52-management-automation — report

Quiz: `content/ccna/quizzes/52-management-automation.yaml`. It has 10 questions: 5.3.1 ×4 and 5.5.1 ×6. Formats are 8 single, 1 dragdrop and 1 multi. Positions 6–10 use dragdrop and multi. Check: `npx tsx factory/check-quiz.ts ccna 52-management-automation` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-07/08)

- docs.ansible.com:
  - "cisco.ios.ios_command module" covers the parameters: `commands` (including a dict with `command`/`prompt`/`answer`), `wait_for`, `match` any/all (default all), `retries` (default 9) and `interval` (default 1). It also covers the return values `stdout`, `stdout_lines` and `failed_conditions`, and the fact that configuration mode is not supported.
  - "cisco.ios.ios_config module" covers:
    - `before`/`after`, pushed only "if a change needs to be made";
    - `match` line/strict/exact/none (exact: "command lines must be an equal match");
    - `replace` line/block;
    - `save_when` (modified: changed since the last save; changed: the task made a change; default never);
    - `backup`;
    - the return values `commands` and `updates`;
    - the ACL example with `before: no ip access-list extended test` and `match: exact`.
  - "IOS Platform Options" covers `ansible.netcommon.network_cli`, `ansible_network_os: cisco.ios.ios`, become with `enable`, the deprecation of `local`, and Vault.
  - "Basic Concepts" says that a play maps managed nodes to tasks.
- cisco.com white paper, "Solutions - Automate Network Infrastructure using Network as Code". It covers:
  - Git as the single source of truth for tools such as Ansible or Terraform;
  - declarative vs imperative;
  - idempotency;
  - drift;
  - pre-change and post-change validation;
  - rollback.
- Meraki docs, "Meraki Cloud Architecture": user data does not flow through the cloud; a device keeps its last configuration when offline; configuration can be prepared before the devices are online.

## Doubts and unverified points

- **Q10 (`match: exact`).** The docs say only that exact requires "an equal match". That the module then pushes the whole set of lines is my reading of the netcommon diff logic; the correct answer does not depend on it. That IOS XE shows sequence numbers in the running configuration of a named extended ACL follows the documentation example but was not checked in a command reference.
- **Q4.** The `clear counters` confirmation prompt text is taken from the `ios_command` documentation example.
- **Q5.** The idempotency of a nightly declarative run is stated generally; no specific tool is named.
- **Q1** describes a vendor-hosted dashboard without naming Meraki in the stem. The explanation names Meraki.

## Chapter issues (not edited)

- None found against the pages fetched. The chapter's parameter tables match the module pages (defaults for `match`, `replace`, `save_when`, `backup`, `retries` and `interval`).
- The chapter says that modules are "the unit of work". The Basic Concepts page says that modules are the code that Ansible copies to and runs on each managed node. For network modules, they run on the control node through `network_cli`. This difference is not a problem for CCNA.

## Mock-exam overlap

All 40 mock-exam questions for 5.3.1 and 5.5.1 were read. The quiz uses other decisions:
- a vendor-hosted dashboard identified as cloud-based;
- the play;
- Ansible in Git with a pipeline as IaC (the opposite of the mock-exam script-on-a-laptop item);
- `prompt`/`answer` in `ios_command`;
- idempotent re-runs;
- `stdout` vs `stdout_lines` vs `updates`;
- what turns automation into IaC;
- `match: any` making a check pass;
- `save_when: modified` vs `changed`;
- `match: exact` with `before` to remove a manual ACL entry.
