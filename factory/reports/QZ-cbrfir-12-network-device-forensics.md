# QZ-cbrfir-12-network-device-forensics (2026-12-22)

10 questions, objective 1.2.1. Types: single 6, multi 2, dragdrop 1, ordering 1. `check-quiz.ts`: 0 problems, 0 warnings. The correct answer is the longest option in 0 of the 6 single questions.

| Position | Decision tested |
|---|---|
| 1 | configuration logger disabled by default |
| 2 | PSIRT for a suspected new vulnerability |
| 3 | boot from packages.conf: which files to verify |
| 4 | examiner's own `service internal`: record it, remove it |
| 5 | ASA in multiple context mode: system context |
| 6 | lines absent from the configuration log: applied with `copy` |
| 7 | findings matched with conclusions |
| 8 | NX-OS: guest shell and Docker, without disturbing traffic |
| 9 | timeline from four sources with a clock offset and a time zone |
| 10 | flow that leaves a router without having entered it |

## Sources read

IOS XE, ASA (v1.6) and NX-OS (v1.5) forensic procedures, IOS XE integrity assurance, telemetry-based integrity monitoring, IOS XE hardening guide, incident response escalation guidance, Configuration Change Notification and Logging (IOS XE 17.x), RFC 3227, ATT&CK T1601. All were read through WebFetch, which summarizes.

## Doubts and unverified facts

- Q3: the packages.conf lines follow the layout of the sample in the IOS XE procedure (CSR1000v). The ISR 4300 package file names and the `dir` line are composed by analogy.
- Q5: Cisco states that the commands are run from the system context; the reason given (image, memory and crash files belong to the whole firewall) is our explanation.
- Q6: the page also says that disabling the logger purges its entries. The stem excludes this case: enabled since the last reload, entries that cover the 290 days. NETCONF or RESTCONF changes are not an option and are not discussed.
- Q7: the conclusions are "best supported", as in the chapter's tables; they are not a Cisco classification.
- Q8: the Cisco procedure places core files (step four) before the guest shell and Docker checks (step five). The stem inverts this through its constraint: no disturbance of production traffic before 23:00.
- Q9: exhibits are the examiner's worksheet, not raw tool output. RFC 3227 supports recording drift and the time zone; the conversion is arithmetic (checked).
- Q10: the telemetry page advises investigating flows that are only seen leaving a device. It doesn't discuss forged source addresses: that conclusion is deduced from the two observation points given in the stem.

## Mock-exam questions

The 17 questions `cbrfir-1a-net-*` were read: no error found. Closest neighbors: `net-config-log-scope` (reads what the log contains; Q6 is about what it can't contain) and `net-flow-self-tamper` (source is the router's loopback, export of the router missing; Q10 has an inside source address and two trusted exporters).

## Chapter to complete / correct

Chapter `12-network-device-forensics`:

- Section `iosxe-procedure`: "If the device boots from `packages.conf`, list the packages in that file and verify **each** of them." Complete: "verify `packages.conf` itself and **each unique** package file that it lists (the same file often appears on several lines)." Tested in Q3. Source: https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/iosxe_forensic_guide.html
- Section `off-device`: "it is **disabled by default**, keeps 100 entries by default (1,000 at most), and records only complete commands typed in configuration mode, not those applied from a file with `copy`." Add: "Disabling the logger purges its entries, so a log that starts just after the incident is suspicious." Source for the purge: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/syst-mgmt/b-system-management/m_cm-config-logger-0.html (the second half of the sentence is a deduction)
- Section `boot-config-shell`: "The leading asterisk is also a clue: the device didn't consider its clock authoritative, so check this time stamp before you use it." Add how: "Note the difference between the device clock and UTC, and the time zone of each source, then convert every record to UTC." Tested in Q9. Source: https://www.rfc-editor.org/rfc/rfc3227
- Section `other-platforms`, after "Devices that host containers or a guest shell have **two** systems to examine: a clean NX-OS or IOS XE doesn't clear the hosted application." Add: "On NX-OS, review the installed packages and package history of the guest shell, then the Docker images, containers and networks. If the Docker service is stopped and there is no `dockerpart` file on bootflash, don't start it." Tested in part in Q8. Source: https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/nx-os_forensic_investigation.html
