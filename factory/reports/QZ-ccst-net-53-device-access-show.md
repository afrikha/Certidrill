# QZ-ccst-net-53-device-access-show — report

File: `content/ccst-net/quizzes/53-device-access-show.yaml`, 10 questions in English and French. 5.4.1 is tested at positions 2, 4, 7 and 9; 5.5.1 at positions 1, 3, 5, 6, 8 and 10. Positions 6–10: dragdrop, ordering, multi, single, single. `npx tsx factory/check-quiz.ts ccst-net 53-device-access-show` gives 0 problem(s) and 0 warning(s), before and after the candidate reread.

## Pages fetched (2026-12-08)

- Catalyst 9300 17.15 command reference, Interface and Hardware Commands. Read in three offset fetches. It confirms the `show interfaces` example layout (`is down, line protocol is down (notconnect)`, Hardware/bia line, error counter lines), the `show inventory` example layout (NAME/DESCR, PID/VID/SN) and the privileged EXEC mode of both commands.
- Catalyst 9300 17.15 command reference, Using the Command-Line Interface: help system (`di?` returns dir, disable, disconnect), abbreviations, the three error messages, `| begin/include/exclude`.
- Catalyst 9300 17.15 Configuring Interface Characteristics: interface numbering (stack member 1–8; module 0 for downlink ports, 1 for uplink ports, e.g. TenGigabitEthernet1/1/1).
- Catalyst 9300 17.15 Configuring SNMP: the SNMP manager can be part of an NMS, polling, and traps when a port or module goes up or down.
- Catalyst 9300 17.15 Configuring Secure Shell. Cisco page "What Is a Virtual Private Network (VPN)?". Catalyst 9200 HIG Product Overview ("out-of-band management port"). Catalyst 9200 HIG Configuring the Switch. Catalyst 9300 17.15 Controlling Switch Access with Passwords and Privilege Levels. CDP command reference (`show cdp neighbors`, privileged EXEC, field definitions).

## Exhibits

- Q8 (`show interfaces`) and Q10 (`show inventory`) follow the layout of the Cisco examples I fetched. Only the interface number, the MAC address and one serial number were changed, and some lines were left out to keep the exhibits short. Q10 reuses Cisco's own example PID `C3850-NM-8-10G` for the uplink module of a 9300 stack. It is real, but a reader may find a C3850 PID in a 9300 surprising.
- The fetch tool removed the leading spaces of the counter lines in the `show interfaces` example. Their indentation in Q8 (5 spaces) is from standard IOS output, not from the page.
- I used no `show interfaces status` exhibit: the only example I found (Configuring Interface Characteristics) has no header line. The `show interfaces status` column list in the Q6 explanation comes from the chapter.

## Doubts and unverified points

- Q3 explanation of option `di ?`: I did not see on a fetched page that the switch answers with "% Ambiguous command" here. The page only defines the message ("not enough characters to recognize the command"). The explanation says "reports it as ambiguous".
- Q5: the page gives the syntax of `| begin` but no sentence defining it. "Starts the display at the first matching line" is standard IOS behaviour, also taught in the chapter.
- Q8: the err-disabled status is not used. The claim that an administratively shut port reads "administratively down" comes from the Status section of the same command reference.
- Q9: the VPN page says the traffic is encrypted "between the device and the network". That the Telnet session is cleartext beyond the VPN gateway is a deduction from this sentence and from Telnet being cleartext (chapter, SSH page: "more security than Telnet").
- **Possible mock-exam error (→ FIX-ccst-net-bank)**: `ccstnet-5b-m-user-exec-commands` says that the command references list `show inventory` in user EXEC as well as in privileged EXEC. My fetch of the 9300 17.15 Interface and Hardware Commands page gives "Command Modes: Privileged EXEC (#)" for `show inventory`. Please check before the bank is reviewed. No quiz question depends on this point.
- Chapter (→ FIX-ccst-net-course, minor): the chapter writes `% Ambiguous command`. The command reference shows the full form `% Ambiguous command: "show con"`. On the same page, the default history buffer is ten lines (the chapter does not mention it; no change needed). The SNMP page still names Cisco Prime Infrastructure as an example NMS. It is retired and is not used in the quiz.
- The French term « serveur de rebond (jump host) » comes from the chapter. The shared glossary lists "jump box" → « jumpbox » as unconfirmed. I did not settle this term myself.
