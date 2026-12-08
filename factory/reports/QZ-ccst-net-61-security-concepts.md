# QZ-ccst-net-61-security-concepts — report

Quiz: `content/ccst-net/quizzes/61-security-concepts.yaml`, 10 questions in English and French. `npx tsx factory/check-quiz.ts ccst-net 61-security-concepts` gives 0 problems and 0 warnings, both before and after the reread.

## Layout

| Pos. | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 6.2.1 | 1 | single | An SMS broadcast with a link is smishing (not vishing, spear phishing or a worm) |
| 2 | 6.1.1 | 1 | single | Denying UDP 123 blocks NTP |
| 3 | 6.2.1 | 2 | single | Full-disk AES encryption: symmetric, and it protects confidentiality |
| 4 | 6.2.1 | 2 | single | Ransomware also encrypted the backups on a mapped NAS share, so keep offline, tested backups |
| 5 | 6.2.1 | 2 | single | AD DS is the identity store behind domain, Wi-Fi and VPN sign-in (through NPS RADIUS), so disable the AD account |
| 6 | 6.1.1 | 3 | multi (2 of 5) | RADIUS server behind a stateful firewall: permit UDP 1812 and UDP 1813 from WLC to server (no return rule, not TCP, not TACACS+ 49) |
| 7 | 6.2.1 | 3 | dragdrop | Which key signs, which verifies, and which encrypts for a recipient |
| 8 | 6.1.1 | 3 | ordering | Build a first-match rule order: kiosk deny, admin SSH permit, SSH deny for everyone, permit all TCP |
| 9 | 6.1.1 | 3 | single | An assistant recommends a Telnet permit rule: it would work, but it breaks a no-cleartext-password policy, so use SSH, which is already permitted |
| 10 | 6.1.1 | 3 | dragdrop | Which rule, or the state table, decides each inbound packet. Includes a shadowed partner rule and a reply to an outbound connection |

None of these repeats a mock-exam decision. I read all 44 mock questions for 6.1.1 and 6.2.1 and avoided their scenarios. In particular:
- I did not reuse the self-signed certificate exhibit.
- For asymmetric keys, the mock asks which key decrypts. Q7 asks about signatures.
- The mock rule-evaluation questions use different rule sets. Q10 uses a shadowed rule and the state table.

## Sources fetched

- RFC 2865 (UDP port 1812; RADIUS runs over UDP).
- RFC 2866 (UDP port 1813; the client sends accounting requests).
- RFC 5905 (NTP: UDP datagrams, port 123).
- Cisco "What Is Phishing?" (written "SMiShing", random broadcast texts).
- Cisco "What Is Encryption?" (symmetric uses the same key; AES is symmetric; public key encrypts and private key decrypts).
- FIPS 186-5 PDF, section 3, Explanation (private key signs, public key verifies).
- CISA #StopRansomware Guide (offline encrypted backups; ransomware deletes or encrypts accessible backups).
- Microsoft Learn NPS overview (NPS checks credentials against AD DS user accounts for wireless and VPN).
- NIST SP 800-41r1:
  - deny by default;
  - a stateful firewall first checks the state table;
  - UDP replies are matched by state.
- Cisco "Configure IP Access Lists" (entries are checked in order; implicit deny).
- Cisco Catalyst 9300 IOS XE 17.15 "Configuring Secure Shell" (SSH gives more security than Telnet through strong encryption).

## Unverified or weakly sourced facts

- **Q9, Telnet sends the password in readable form.** The Cisco SSH page only says that SSH is more secure than Telnet because it encrypts; it does not say outright that Telnet is cleartext. The profile and the chapter both treat Telnet as cleartext.
- **Port numbers not checked on a fetched page:** SSH on TCP 22 and Telnet on TCP 23 (Q9), and TACACS+ on TCP 49 (a Q6 distractor explanation). The Q2 distractor explanations (DNS 53, DHCP 67/68, TFTP 69) come from the chapter's port table.
- **Q5, a disabled AD account can no longer authenticate through NPS.** This is standard AD behaviour. The NPS page says NPS uses the AD DS user accounts, but it does not say anything specific about disabled accounts.
- **Standard knowledge, not from a fetched page:**
  - Q4: RAID 1 mirrors changes at once, including files the ransomware encrypted.
  - Q5: WPA2-Enterprise has no network-wide pre-shared key.
- **Q6, "standard RADIUS ports" means 1812/1813.** I left the legacy ports 1645/1646 out on purpose, and no option uses them.

## Exhibits

- Q9 and Q10 show firewall rule lists as plain text tables, in the same layout as the mock-exam exhibits.
- These are rule listings, not device command output, and they do not copy any vendor's `show` format.
- There is no command-output exhibit in the quiz.

## Chapter remarks (for FIX-ccst-net-course; I did not edit the chapter)

- The chapter says asymmetric cryptography is used for "digital signatures" but never says which key signs and which verifies. Q7 relies on FIPS 186-5 for that. Suggestion: add one sentence ("sign with the private key, verify with the matching public key") and cite FIPS 186-5.
- The chapter says symmetric encryption is used for "bulk data". Neither fetched page says this directly:
  - The Cisco encryption page does not mention speed or bulk use.
  - The RFC 8446 introduction talks about "traffic keys" without calling them symmetric.

  No question depends on the claim. The course FIX could cite a page that says it explicitly.
- Cisco writes "SMiShing"; the chapter writes "smishing". Both are fine.
- I found nothing wrong or out of date in the mock-exam questions I read.
