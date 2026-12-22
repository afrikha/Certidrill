# Q-cbrcor-2b: questions, CBRCOR domain `techniques` (2026-12-22)

51 questions, prefix `cbrcor-2b-`: 2.6.1 = 13 (`pat-`), 2.7.1 = 13 (`svc-`), 2.8.1 = 13 (`seg-`), 2.9.1 = 12 (`net-`). Types: single 36, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 25 medium, 13 hard. Exhibits in 20. Correct letters of the single questions: a 9, b 10, c 9, d 8. The correct answer is the longest option in 6 of 36 single questions, and tied for the longest in 6 more. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-2b-` gives 0 problem; `content:validate` gives no warning.

## Sources read

- NIST: SP 800-40 Rev. 4 (sections 2 and 3), SP 800-41 Rev. 1 (2.1, 4.1), SP 800-123 (4.2.1), SP 800-53 Rev. 5 (CM-7, SC-7), SP 800-82 Rev. 3 (segmentation, DMZ, patches), SP 800-215 (3, 5.1). The PDFs were read in part; the landing pages are cited.
- CISA: KEV catalog, BOD 26-04, microsegmentation Part One. PCI SSC: scoping and segmentation guidance (December 2016, text of PCI DSS v3.2).
- Microsoft Learn: SMB versions, services guidelines, `Get-Service`. man7: `systemctl`, `ss`.
- Cisco, one WebFetch per message: Harden IOS Devices, and the Catalyst 9300 chapters on ARP inspection, DHCP snooping, IPv4 ACLs (17.15) and private VLANs (17.14). They were read through extracts returned by the tool, not in full. The 17.15 address first tried for DHCP snooping, in the security guide, does not exist: the chapter is in the IP Addressing Services guide.
- No site refused access.

## Choices and doubts

- `svc-spooler-by-role`: the Microsoft page is written for Windows Server 2016 with Desktop Experience, so the stem names this version.
- `pat-already-exploited`: BOD 26-04 is cited for the compromise check only. No question depends on a deadline.
- `seg-pci-out-of-scope`: the guidance dates from PCI DSS v3.2. The rules tested (same VLAN, connection, influence on security) were not compared with the text of v4.0.1.
- `seg-private-vlan-gateway`: the Cisco page says that hosts can communicate at Layer 3 and that router lists go on the primary VLAN interface. The exact list (subnet to itself) is a deduction.
- `net-static-printer-arp`: the log uses the layout of chapter 24.
- `svc-branch-router`, `svc-cdp-toward-provider`: the guide is titled for IOS, not IOS XE.
- `svc-socket-starts-again`: the `systemctl status` extract is shortened. The unit `report` and the services MsgQueue, InvoiceSync, StockFeed and `metricd` are invented.
- Worksheets (triage, versions, deadlines, violations, SMB audit) are composed for the questions, not the output of a product.
- Close to other batches, with a different decision: `cbrcor-2a-ga-rule-order` (reorder firewall rules; `net-acl-line-order` reads what a list permits) and `cbrcor-1c-effect-of-each-measure` (risk responses; `pat-match-scenario` uses the patching scenarios).

## Chapter to complete / correct

No contradiction found with chapters 23 and 24. Points tested, or worth adding, that are missing or incomplete:

- `23-hardening-patching-services`, section `patching-decision`, after "because a patch that waits for a reboot protects nothing.": add "Keep monitoring too: a server restored from an older backup loses the patch, and a scan without credentials generally reports fewer vulnerabilities than exist." (https://csrc.nist.gov/pubs/sp/800/40/r4/final; `pat-back-after-restore`, `pat-scan-without-login`)
- `23-hardening-patching-services`, section `disabling-safely`, step 2, "`systemctl list-dependencies --reverse <unit>` on Linux": add "(only the units loaded in memory, so the list can be incomplete)". (https://man7.org/linux/man-pages/man1/systemctl.1.html; not tested)
- `23-hardening-patching-services`, section `disabling-safely`, after the table of `systemctl` commands: add "A stopped service can start again if another unit, such as a socket, triggers it: stop and disable that unit too." (same page; `svc-socket-starts-again`)
- `23-hardening-patching-services`, section `services-to-disable`, "SMBv1 should go, but SMBv2 and SMBv3 should stay enabled on a file server.": add "They share the same stack: disabling SMBv2 also disables SMBv3." (https://learn.microsoft.com/en-us/windows-server/storage/file-server/troubleshoot/detect-enable-and-disable-smbv1-v2-v3; `svc-smb1-last-client`)
- `24-segmentation-network-controls`, section `applying-segmentation`, after "ports of the same community VLAN can talk to each other.": add "The isolation is at Layer 2 only: the gateway can still route between two isolated hosts, unless an access list on the primary VLAN interface denies it." (https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/vlan/b_1714_vlan_9300_cg/configuring_private_vlans.html; `seg-private-vlan-gateway`)
- `24-segmentation-network-controls`, section `access-layer-controls`, after "DAI and IP Source Guard depend on DHCP snooping.": add "The bindings are lost when the switch restarts, unless the DHCP snooping database agent saves them to a file." (https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip/b_1715_ip_9300_cg/configuring_dhcp.html; `net-bindings-after-reload`)
