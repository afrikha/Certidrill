# Q-encor-5d — questions, encor, objectives 5.4.1 to 5.4.4

56 standalone questions in `content/encor/questions/security/`, prefix `encor-5d-`, English only (`{ en: … }`, no `fr` key), all `status: draft`.

- Per objective: 14 each. 5.4.1 threat defense (`td-`), 5.4.2 endpoint security (`ep-`), 5.4.3 next-generation firewall (`ngfw-`), 5.4.4 TrustSec (`ts-`) and MACsec (`mac-`).
- Types: single 41, multi 9 ("(Choose two.)", no scoring NOTE), dragdrop 4 (one per objective), ordering 2 (5.4.3 firewall mode change, 5.4.4 TrustSec packet flow).
- Difficulty: 14 easy, 28 medium, 14 hard. Per objective: 5.4.1 and 5.4.2 are 4/7/3, 5.4.3 and 5.4.4 are 3/7/4.
- Correct option of the singles: a 11, b 11, c 9, d 10. After a length pass, the correct option is the only longest one in 15 of 50 single and multi questions. The remaining cases are mostly command or policy names whose length cannot change, such as `macsec network-link` and Balanced Security and Connectivity.
- 18 questions have an exhibit. Configuration exhibits use syntax from the fetched guides: `cts role-based ...`, `ip access-list role-based` with the `config-rb-acl` prompt, `cts sxp connection peer ...` and `mka ...`. The other exhibits are technician or design notes, and two are firewall rule lists written as notes rather than as a GUI layout. No `show` output was used.
- Check: `CERT=encor npx tsx factory/validate.ts --prefix encor-5d-` gives 56 files, 0 problem(s). `npm run -s content:validate -- --cert encor --prefix encor-5d-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)

Exam facts come from `factory/profiles/encor.md`, `factory/sources/cisco/350-401-v1.2.txt` and `factory/reports/R-cisco-6.md`. They were not fetched again. Chapter `54-security-design.en.md` was read, and the questions agree with it.

- Catalyst 9300 TrustSec guides:
  - 17.15 Cisco TrustSec Overview
  - 17.15 Configuring Security Group Tag Mapping (binding priority order)
  - 17.15 Configuring SGT Inline Tagging
  - 17.16 Configuring SGT Exchange Protocol (TCP port 64999, speaker and listener, `password default | none`, `mode local | peer`)
  - 17.17 Configuring Security Group ACL Policies
- Catalyst 9300 Security Configuration Guide 17.16, Configuring MACsec Encryption
- Secure Firewall Management Center device guides:
  - 7.2 Access Control Rules
  - 7.4 Inline Sets and Passive Interfaces
  - 7.6 Intrusion Prevention Overview
- Security Cloud Control:
  - Transparent or Routed Firewall Mode
  - Cloud-Delivered Firewall Management Center overview (fetched but not cited)
- ISE administrator guides:
  - 3.3 Compliance
  - 3.4 Threat Containment
- cisco.com product and topic pages: NGFW vs traditional firewall, EDR explained, MFA, Cisco Umbrella, Secure Endpoint, Secure Client, Cisco XDR, Cisco Duo (not cited, too thin), Secure Network Analytics At-a-Glance
- Secure Malware Analytics appliance guide 2.20.2, Introduction
- talosintelligence.com About page

## Doubts and choices

- **Umbrella and DNS.** The Umbrella product page says it blocks malicious activity "before a connection is ever established", but it never says "DNS". The DNS-layer wording in `td-umbrella-branch` rests on Cisco search excerpts and on the course chapter. The text stays close to the product page.
- **pxGrid and ANC (`td-anc-quarantine`).** The ISE 3.4 Threat Containment page confirms that an ANC quarantine is enforced with a CoA. That the Management Center requests the action over pxGrid comes only from search excerpts of an ISE 3.2 + FMC 7.2.4 tech note and of the ISE pxGrid chapter. So does the claim that the Management Center does not configure the switch itself.
- **ISE posture states.** The fetched part of the ISE 3.3 Compliance chapter has two relevant quotes. First, a failed mandatory requirement moves the user to Non-Compliant. Second, a client that cannot remediate has its session quarantined. "Limited access to remediation resources" and the definition of Unknown come from search excerpts of the same guide. `ep-noncompliant-access` does not depend on the definition of Unknown.
- **Secure Endpoint isolation off network (`ep-isolate-remote`).** The product page confirms "one-click isolation of an infected host". That the agent enforces the isolation away from the corporate network is my inference.
- **SXP password mismatch (`ts-sxp-speaker`, option d).** The guide documents `password default | none`. That a peer with `none` cannot connect to a peer that uses the default password is an inference from the authentication description and from the search excerpt "both peers need the same password".
- **Binding priority.** The 17.15 mapping page lists VLAN, CLI, SXP, IP_ARP, LOCAL, INTERNAL from lowest to highest. It also says "1 to 7" and does not list L3IF. `ts-binding-priority` only relies on VLAN being lowest and LOCAL ranking above VLAN and CLI.
- **MACsec defaults.**
  - The 17.16 page contradicts itself on whether must-secure or should-secure is the default. No question asks for the default; `mac-must-secure` relies only on the two definitions.
  - Key server priority (which value wins) was not verified, so no question uses it.
  - "CAK configured as a pre-shared key" in `mac-dd-mka-terms` is standard MKA, but the page only states it implicitly (the PSK key chain).
- **Key chain prompt.** The 17.16 page shows `config-key-chain` for every line under the key chain, while the chapter uses `config-keychain`/`config-keychain-key`. To avoid the conflict, `mac-network-link` shows only the interface lines.
- **Firewall default action name.** "Block all traffic" is written as a plain note in the two rule-list exhibits. The page says the default action "trusts or blocks all traffic", and no answer depends on the exact label.
- **Overlap with encor-1b (SD-Access).** `encor-1b-sda-sgt-propagation-two` and `encor-1b-sda-sgt-counters` already cover SGT transport to a data center and the counters output. The TrustSec questions here therefore test other decisions: SXP roles, VLAN enforcement, policy direction, binding priority, monitor mode and the packet-flow order. No `show cts role-based counters` exhibit is used.
- **Thin product pages.** Several product pages are marketing pages (Umbrella, XDR, Secure Client, Secure Endpoint). Questions on them test only the role of each product, as stated on the page.
