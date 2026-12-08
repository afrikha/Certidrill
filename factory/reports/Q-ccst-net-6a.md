# Q-ccst-net-6a: report

## Result

- 44 questions in English and French in `content/ccst-net/questions/security/`, prefix `ccstnet-6a-`, all `status: draft`.
- Objectives: 6.1.1 (22), 6.2.1 (22).
- Types: 32 single, 7 multi (6 "Choose two.", 1 "Choose three."), 3 dragdrop, 2 ordering. No NOTE sentence.
- Difficulty: 15 easy, 22 medium, 7 hard.
- 13 questions have an exhibit: firewall rule tables, technician's notes, a certificate summary and a received email.
- Validation: `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-6a-` gives `0 problem(s)`, and `npm run content:validate -- --cert ccst-net --prefix ccstnet-6a-` gives `0 problem(s), 0 warning(s)`.

## Sources fetched on 2026-12-08 and used as references

- What Is a Firewall? - Cisco: firewall types, NGFW features.
- Configure IP Access Lists - Cisco: entries checked in order until a match, implicit deny, inbound and outbound lists.
- NIST SP 800-41r1, Guidelines on Firewalls and Firewall Policy: state table, deny by default, ingress and egress filtering, stateless packet filters, incoming ping often blocked. Read from the PDF text.
- Windows Firewall and Windows Firewall Rules (Microsoft Learn):
  - default block inbound and allow outbound;
  - Domain, Private and Public profiles, with Public as the default for unidentified networks;
  - explicit block rules win over allow rules;
  - dismissing the prompt creates block rules.
- RFC 1035: UDP is the recommended transport for standard queries, and TCP is needed for zone transfers.
- Compare TACACS + and RADIUS - Cisco: TCP vs UDP, what each protocol encrypts, AAA separation, command authorization.
- FIPS 199 (CIA definitions); NIST SP 800-30r1 (threat and vulnerability definitions); NIST SP 800-83r1 (virus, worm and Trojan horse).
- What Is Malware? - Cisco (ransomware, spyware); What Is Phishing? - Cisco (spear phishing, vishing, warning signs, reporting).
- CISA pages:
  - Understanding Denial-of-Service Attacks (DDoS, botnet);
  - More than a Password (MFA factors; FIDO/WebAuthn as the only widely available phishing-resistant MFA);
  - Reducing Spam (filters; replying or unsubscribing confirms the address).
- NIST SP 800-63B-4, section 3.1.1.2:
  - at least 15 characters for a password used alone;
  - checks against a blocklist;
  - no other composition rules, no periodic forced change, a change required on evidence of compromise;
  - no hints visible to an unauthenticated person.
- Microsoft Learn pages:
  - Active Directory Domain Services overview: complete copy of the domain directory on every DC, replication, a single username and password;
  - What is Active Directory Certificate Services in Windows Server? (CAs; confidentiality, integrity and authentication through certificates);
  - What Is Encryption? - Cisco (symmetric vs asymmetric, public and private keys).

## Doubts and points to check

1. **Exhibit layouts.** No vendor command output is used. The rule tables, the technician's notes, the certificate summary and the email are generic plain descriptions, like the existing `ccstnet-1b-pro-*` firewall exhibits. None of them claims to be the screen of a product.
2. **`ccstnet-6a-cert-self-signed`.** The fetched pages cover CAs and certificates, but none says in so many words that a self-signed certificate triggers a browser warning. That is standard PKI behaviour and also appears in chapter 61. The reference is the AD CS overview.
3. **`ccstnet-6a-cia-integrity-hash`.** FIPS 199 defines integrity. "Comparing a downloaded image's hash with the published value detects changes" is not quoted from any fetched page; it is standard practice.
4. **`ccstnet-6a-aaa-accounting-changes` and `ccstnet-6a-aaa-order-admin-session`.** These say that accounting records the commands an administrator enters. The Cisco TACACS+/RADIUS page I fetched does not state command accounting explicitly; chapter 61 does. TACACS+ TCP 49 is not used in any question, because the fetched page does not give it.
5. **`ccstnet-6a-mfa-phishing-resistant`, option b explanation.** The statement that a user on a fake page can still approve a push request is my reasoning. CISA only recommends number matching against push bombardment.
6. **NIST SP 800-41 Rev. 1 dates from 2009.** I did not check whether a newer revision exists. The facts used from it (state table, deny by default, egress filtering) are basic and still current.
7. **French terms follow chapter 61.** None were checked against Microsoft's French pages:
   - Windows Firewall terms: « Pare-feu Windows », « profil Domaine / Privé / Public »;
   - security terms: « traçabilité (accounting) », « harponnage (spear phishing) », « rançongiciel », « logiciel espion »;
   - networking terms: « table d'états », « filtrage en sortie (egress filtering) »;
   - « firmware » is kept in English.
8. **Possible overlap with other batches.** `ccstnet-6a-fw-ping-blocked-host-up` ("a failed ping through a firewall does not prove a host is down") may overlap with a diagnostics batch (5.x) being written at the same time. The existing `1b-pro-*` questions test port and service pairs. In 6a, the only question that hinges on a port is `fw-dns-tcp-only` (UDP vs TCP 53), and the decision it tests is the protocol in a rule, not the port number. I avoided WPA and Wi-Fi security, which belong to 6.3.1 and batch 6b.
