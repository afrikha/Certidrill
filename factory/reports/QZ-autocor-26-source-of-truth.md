# QZ-autocor-26-source-of-truth — end-of-chapter quiz, chapter 26

Date: 2026-12-22. 10 questions, all objective 2.6.1, `status: draft`. Check: `npx tsx factory/check-quiz.ts autocor 26-source-of-truth` → 0 problem(s), 0 warning(s).

| # | Type | Difficulty | Decision tested |
| --- | --- | --- | --- |
| 01 | single | 1 | Name of the difference between intended and operational state |
| 02 | single | 1 | `cf_` prefix to filter on a custom field |
| 03 | single | 2 | Group name when `plurals` keeps its default |
| 04 | single | 2 | Config context, JSON custom field, tag or config template |
| 05 | single | 2 | Body template to match the format a receiver expects |
| 06 | ordering | 3 | Which contexts apply, and merge order by weight when the region has the highest one |
| 07 | dragdrop | 3 | Correct the device, Git, NetBox or the controller |
| 08 | multi | 3 | Hosts and variables produced by an `nb_inventory` file |
| 09 | single | 3 | Unread pages combined with `state: overridden` |
| 10 | multi | 3 | Loop caused by the write-back of the pipeline |

## Sources

Pages fetched today: NetBox (introduction, context data, config context model, custom fields, REST API overview, filtering, webhooks, webhook model, event rule), Ansible (`netbox.netbox.nb_inventory`, `cisco.ios.ios_vlans`), Catalyst Center API introduction. The code of the `netbox.netbox` 3.23.0 collection was read (not run) to confirm the group names, the address in `ansible_host`, the variable `config_context` and the single query string built from both filter lists.

## Doubts

- Question 08: a comment in an example of the `nb_inventory` page says that "the query_filters work as a logical OR". The plugin sends all filters in one query string, and the NetBox filtering page says that different parameters narrow the result while repeated values of one parameter are ORed (AND for fields such as tags). The question follows the filtering page; no option says that one matching filter is enough.
- Question 10: no NetBox server was available, so the loop was not reproduced. It follows from the log in the exhibit and from the event rule page ("Object updated"). The log is that of a fictional receiver, not a NetBox output.
- Question 09: `ios_vlans` was not run against a device. The removal of unlisted VLANs is shown by the `overridden` example of the module page.
- Not tested for lack of a running NetBox: the body template itself (question 05), written from the example on the webhooks page.

## Chapter and mock-exam questions

- Points already listed in `FIX-autocor-bank-iac-2.md` for this chapter (OR/AND for tags, `netbox_ip_address` without an interface, empty dictionary, token type in `nb_inventory`): no answer of the quiz depends on the wrong statements.
- Chapter, `nb_inventory` table, `plurals`: worth adding that the option also changes the accepted `group_by` keys (`sites` and `device_roles` when `true`, `site` and `role` when `false`). The plugin page says that the choices of `group_by` are changed by this option.
- Chapter, last section: the complete flow ends with a write-back to a device custom field, triggered by an event rule on NetBox changes. Worth a sentence on the loop this creates when the rule watches the same object type (question 10).
- No error found in the mock-exam questions of 2.6.1.
