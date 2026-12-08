# QZ-ccna-53-snmp-syslog — report

Quiz: `content/ccna/quizzes/53-snmp-syslog.yaml`. It has 10 questions: 5.4.1 ×5 and 5.6.1 ×5. Formats are 7 single, 2 multi and 1 dragdrop. Positions 6–10 use multi and dragdrop. Check: `npx tsx factory/check-quiz.ts ccna 53-snmp-syslog` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-07/08)

- Network Management Configuration Guide, Cisco IOS XE 17.17.x (Catalyst 9300), "Configuring Simple Network Management Protocol". It covers:
  - roles and operations (get-bulk only in SNMPv2 or later);
  - informs (acknowledged, resent, kept in memory) vs traps;
  - informs not supported in SNMPv1;
  - the default version 1 when no version keyword is given;
  - noAuthNoPriv, authNoPriv and authPriv;
  - RO and RW communities with an ACL;
  - `show snmp user` (users are not in the running configuration);
  - the remote engine ID needed for informs;
  - no informs at auth or priv for a remote host without an associated user.
- System Management Configuration Guide, Cisco IOS XE 17.17.x (Catalyst 9300), "Configuring System Message Logs". It covers the message format and the defaults: console and monitor at debugging, server at informational, facility local7, buffer of 102,400 bytes. It also covers `logging history` (warnings by default, the SNMP history table), `service timestamps log uptime/datetime` and `service sequence-numbers`.
- RFC 5424: facility codes (local0–local7 = 16–23), severities 0–7, PRI = facility × 8 + severity.

## Doubts and unverified points

- **Q2.** The fetched Cisco page does not contain the severity table. Level 7 = Debug comes from RFC 5424; the `debugging` keyword comes from the chapter and the Cisco page's defaults ("debugging messages and numerically lower levels").
- **Q4 and Q10.** The `service timestamps debug` keyword and the `3w2d` uptime format are not on the fetched page, which shows only the `log` variants. Both are standard IOS behaviour.
- **Q6.** The meaning of "Dead timer expired" (no hello received within the dead interval) is CCNA OSPF knowledge; no OSPF page was fetched in this run. Option a infers that the interface stayed up from the reason text, as opposed to "Interface down or detached".
- **Q7.** The `%DHCP_SNOOPING-4-DHCP_SNOOPING_RATE_LIMIT_EXCEEDED` and `%PORT_SECURITY-2-PSECURE_VIOLATION` severities come from the chapter. They were not checked on a system message guide.
- **Q8.** The SNMPv3 inform needs the NMS engine ID and a user associated with the remote host; the stem states that both are configured. That `snmp-server host` sends traps when neither `traps` nor `informs` is given is not used by any answer.
- **Q9.** That a group with a `write` view lets its users set objects in that view comes from the chapter. The fetched page does not describe the default when no write view is given.
- The SNMP page names Cisco Prime Infrastructure as an example manager. Prime Infrastructure is retired, so the quiz names no product as the NMS.

## Chapter issues (not edited)

- The fetched SNMP page does not describe `snmp-server view`. The chapter's syntax `snmp-server view NOC-VIEW iso included` is the usual form; it was not re-verified on a command reference page.
- The chapter says that a leading `*` on a timestamp means the clock is not synchronized to an authoritative source. The fetched logging page shows asterisks in its examples but does not explain them. This point is unverified, and no quiz question uses it.

## Mock-exam overlap

All 37 mock-exam questions for 5.4.1 and 5.6.1 were read. The quiz uses other decisions:
- the MIB as a term;
- the debug severity;
- get-next for SNMPv1 walks (the mock exam uses get-bulk with v2c);
- uptime vs datetime timestamps;
- the `auth` group keyword for authNoPriv;
- reading "Dead timer expired" together with trap-level filtering;
- per-destination levels across console, buffer and server;
- `informs version 3 priv`;
- a leftover v2c community after an SNMPv3 migration;
- a combined facility, level and timestamp fix, with `logging history` and `debug` timestamps as distractors.
