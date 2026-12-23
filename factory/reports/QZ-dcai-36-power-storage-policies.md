# QZ-dcai-36-power-storage-policies — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/36-power-storage-policies.yaml`: 3.2.2 (1, 3, 5, 6, 9) and 3.2.3 (2, 4, 7, 8, 10; question 10 also uses 3.2.2). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct option is the longest in 0 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Intersight Help Center (Chromium, text of the shadow DOM): server policies, chassis policies, Power Groups, Servers (operate and configure).
- www.cisco.com through WebFetch, one call per message, read as extracts: X9508 installation guide (overview), technical note 223066 (read, not cited), X210c M8 servicing chapter (twice).
- No site refused access. No page contained instructions for an AI.
- Recomputed by script: 3 TiB and 4 TiB in MiB, the wrong conversions of question 4, Grid with four and six power supplies with and without 15 %, the four RAID capacities, the 10 % buffer of question 9 (12,700 → 13,970 W).

## Doubts

1. Exhibits are invented from documented fields. They are tables, not screens. Nothing was tested in Intersight.
2. Question 7: the servicing chapter gives the rule (no hot plug, node powered off, import prompt, automatic rebuild) in separate places. The order follows from these statements; the last check of the rebuild is good practice. The complete Cisco procedure also decommissions the node; the action "power off" does not mention it.
3. Question 9: "All members configured, but budget below the total minimum" is the documented meaning of *Insufficient Power*. The PDU limit and the values are invented.
4. Question 5 uses the C245 M8 in standalone mode: the support table lists exactly Power Restore and the package limit for M8 C-Series servers. The profiling of M8 nodes, a listed doubt, is not used.
5. Question 10: the storage controller of the node is not named. On a Tri-Mode M1 24G controller, Always Write Back is not supported at all, so the setting would have to change too.

## Chapter to complete / correct

`36-power-storage-policies`
- Section `chassis-power`, after the table of modes ("Grid (3+3) | 3 × 2,800 = 8,400 W"): add the chassis with four power supplies: Grid 2+2 gives 5,600 W, and 6,440 W with Extended Power Capacity; the upper power entry module feeds supplies 1–3, the lower one 4–6. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x9508/install/b-ucs-x9508-install/m-ucsx-9508-chassis-overview.html
- Section `chassis-power`, sentence "A chassis with a fixed Power Allocation cannot join a **Power Group** in the interface. Choose one method: a limit for one chassis, or a shared budget for several.": add the state *Insufficient Power* (budget below the minimum requirements of the members, typical after new hardware) and the 10 % buffer on the chassis minimum. https://intersight.com/help/saas/configure/power_groups
- Section `storage-choices`, sentence "The boot mode is UEFI. M.2 drives cannot be replaced while the node runs.": add that after the replacement of one drive, the rebuild starts when the user accepts the prompt to import the configuration; after the replacement of both, the volume must be created and the system reinstalled. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x210c-m8/install/b-x210c-m8-install/m-servicing-the-compute-node.html
- Section `server-power`, table row "**Power Restore** | … | All": add that Power Restore is the only setting for C-Series servers before M8 (plus the package limit on M8), as the support table of the page says. https://intersight.com/help/saas/resources/server_policies

No mock-exam question found wrong. No git command, no sub-agent.
