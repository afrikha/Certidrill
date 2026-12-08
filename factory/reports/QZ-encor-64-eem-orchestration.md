# QZ-encor-64-eem-orchestration — report

Quiz: `content/encor/quizzes/64-eem-orchestration.yaml`, 10 questions (6.6.1: 6, 6.7.1: 4; 6 single, 2 multi, 1 dragdrop at positions 6, 9 and 10; difficulty 1,1,2,2,2,3,3,3,3,3). `npx tsx factory/check-quiz.ts encor 64-eem-orchestration` gives 0 problem(s), 0 warning(s), after the reread as well.

## Against the mock exam (46 questions on 6.6.1 and 6.7.1)

The quiz avoids the decisions the bank already tests. EEM questions here cover Tcl policy registration, `$_syslog_msg`, `event manager session cli username` (the bank's authorization question has `authorization bypass` as its answer, so this is the opposite decision), SNMP exit criteria, a `sync yes` applet with a conditional `_exit_status`, and a regexp/`$_cli_result` debugging question. Orchestration questions cover Ansible idempotence, the Salt top file, where each tool's code runs, and the connection direction behind a firewall that allows only outbound traffic. Q9 has the same correct tools as encor-6c-multi-orch-pull-agents (Puppet agent) and encor-6c-orch-salt-ports, but the decision is different: who opens the connection, and Salt passes even though it pushes jobs.

## Sources (all fetched 2026-12-08)

EEM command reference e1 (event manager applet/policy/directory user/run/session cli username/environment, event cli `_exit_status`), e2 (event snmp entry/exit criteria, examples without `entry-type` or `exit-comb`), a2 (track read/set, syslog), the IOS XE 17.x guide "Writing EEM Policies Using the Cisco IOS CLI" (`$_syslog_msg` example, regexp syntax), tech note 216091 (regexp `match match1` example, high-CPU SNMP applet, `$_regexp_result` in the CDP applet). Also the Ansible glossary and "How Network Automation is Different", Salt "The Top File", "Opening the Firewall up for Salt", "Salt overview" and "Salt Proxy Minion", Puppet "Agent-server HTTPS communications" and "Catalog compilation", and Bolt Documentation.

## Doubts and inferences

- Q7 uses the CPU OID and `get-type next` from Cisco's high-CPU example but leaves out its `ratelimit 300` keyword, which the e2 command reference does not document. Re-arming through `exit-op`/`exit-val` follows the e2 usage guidelines. Writing `exit-op le exit-val 50` without `exit-comb` follows the e2 IPSLAping1 example, but the default `exit-comb` value is stated nowhere.
- Q8: nowhere does Cisco show `$_cli_msg` matched by a `regexp` action with no match variables, or a `set _exit_status` inside an `if`. Each piece is documented on its own (regexp syntax with optional match variables, `$_regexp_result eq "1"` in tech note 216091, `_exit_status` 0/1 in e1). Note: this applet would also block `reload cancel`; the stem avoids that case.
- Q10: an empty `$_cli_result` after `term length 0` is inferred from the rule that `$_cli_result` holds the output of the last `cli command`. It is not shown on a fetched page.
- Q6 and Q9: Ansible Linux modules run on the managed node is inferred from "Unlike most Ansible modules, network modules do not run on the managed nodes." Salt minions opening the connections is inferred from "accessible on the master only" and "No firewall configuration needs to be done on Salt minions"; no fetched page says it directly.
- No question uses Chef. No Chef product is a correct answer or a distractor.

## Chapter 64 (for FIX-course)

- The orchestration table and key points still give Chef Infra Server as Chef's central component, with pull through it. docs.chef.io says Chef Infra Server reached end of life on 2026-11-30, and it documents an Agentless mode of Chef Infra Client and YAML/JSON recipes. The trap "Chef recipes are not YAML" and the row "Chef: Agent, pull" are out of date (already logged in cisco3-pipeline.md).
- The `event cli` example writes `R1(config-applet)# set 2.0 _exit_status 1`; the action form is `action 2.0 set _exit_status 1`.
- The chapter gives `event snmp` without exit criteria and never says that, without them, monitoring is re-enabled at once (the applet triggers at every poll while the value stays past the threshold). It is worth a line.
- `$_regexp_result` and the `match`/`submatch` variables of `regexp` are not explained; tech note 216091 uses them.
