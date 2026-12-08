# FIX-ccst-cyber-bank-principles — correction pass, `content/ccst-cyber/questions/principles/` (en + fr)

Scope: 52 files (`ccstcyber-1a-*`, the only batch in this domain). I read all of them in full, both languages. Ids, objectives, types, difficulty and `status: draft` are unchanged.
Check: `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-1a-` → 52 files, 0 problem(s), 0 warning(s).

## Changed files
- `ccstcyber-1a-password-min-length.yaml` (en + fr). This applies the settled rule: no answer may depend on 8 vs 15. The item is rewritten so that it no longer asks for a minimum length. A portal rejects long passphrases (exhibit: 16-character maximum, no spaces), and the answer is to accept at least 64 characters with spaces allowed. The distractors are composition rules, truncation and lowering the minimum. I checked SP 800-63B-4 §3.1.1.2, items 2, 3, 5 and 9 (the PDF text was extracted locally). The 64-character and space recommendations are the same in the older revision, so the answer does not depend on the version. I removed `shuffle: false` because the options are no longer in numeric order. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf
- Reference titles changed to the full page title: "Compare TACACS + and RADIUS - Cisco". Source: https://www.cisco.com/c/en/us/support/docs/security-vpn/remote-authentication-dial-user-service-radius/13838-10.html
  - `ccstcyber-1a-aaa-accounting-dispute.yaml`
  - `ccstcyber-1a-aaa-log-denied.yaml`
  - `ccstcyber-1a-aaa-statements.yaml`
  - `ccstcyber-1a-dd-aaa-functions.yaml`
  - `ccstcyber-1a-radius-statements.yaml`
  - `ccstcyber-1a-tacacs-command-authz.yaml`
- Reference titles changed to the full page title: "Examine how the RADIUS Works - Cisco". Source: https://www.cisco.com/c/en/us/support/docs/security-vpn/remote-authentication-dial-user-service-radius/12433-32.html
  - `ccstcyber-1a-order-8021x-radius-flow.yaml`
  - `ccstcyber-1a-radius-client-nas.yaml`
  - `ccstcyber-1a-radius-statements.yaml`
- `ccstcyber-1a-encrypted-file-web-protocols.yaml` (en + fr): the FTP explanation called SFTP an "encrypted form" of FTP. It now says that SFTP (over SSH) and FTPS (FTP over TLS) are secure replacements. Source: RFC 8446 (already cited) and general protocol facts; the answer is unchanged.
- `ccstcyber-1a-mail-client-implicit-tls.yaml` (en + fr): the port 443 explanation wrongly said that the services belong to the mail client. It now says they are the provider's services. Source: https://www.rfc-editor.org/rfc/rfc8314

## Checked, no change needed
- Cisco "Compare TACACS + and RADIUS" confirms: RADIUS uses UDP and TACACS+ uses TCP; RADIUS encrypts only the password; TACACS+ separates AAA; RADIUS cannot control which commands run on a router, and it cannot do command accounting. This supports the tacacs, radius-statements and AAA items.
- Cisco "Examine how the RADIUS Works" confirms: the NAS is the RADIUS client; RADIUS runs over UDP and uses 1812 (RFC 2865); the shared secret is never sent; RADIUS replies are Accept, Reject or Challenge; authentication and authorization are coupled.
- Cisco "Next Generation Cryptography" (https://sec.cloudapps.cisco.com/security/center/resources/next_generation_cryptography, title "Next Generation Cryptography") confirms the replace-des, weak-algorithms-avoid and cert-rsa-1024-weak items:
  - avoid: DES, RC4, MD5, RSA-1024;
  - legacy: 3DES and SHA-1 (SHA-1 is "NOT adequately secure");
  - acceptable: RSA-2048 and RSA-3072;
  - next generation: AES-GCM and SHA-384.
- The title "The Coordinated Vulnerability Disclosure (CVD) Program | CISA" is confirmed.
- Settled rules: no item in this domain uses CVSS, NIST SP 800-61, PSI, ATT&CK tactics or technique IDs, smoke/water detectors or Nmap (checked with grep).
- `ss -tln` and `ss -tan` column layouts were checked locally. The IOS line `snmp-server community … RO` is the standard syntax.
- Near-duplicates: there is only one batch in this domain. Close pairs test different decisions:
  - botnet-beacon (identify C2) and ddos-syn-recv (why blocking one address fails);
  - data-rest-stolen-laptop, bitlocker-signed-in-exfil and risk-reduce-impact;
  - mfa-push-fatigue and vishing-helpdesk-call.

## Not confirmed / left as is
- Batch doubt 2: some references are only loosely related, and I found no better page on an accepted host. These are kept:
  - hacktivist → CSRC "threat";
  - gray hat and ethics scope → CISA CVD;
  - asymmetric key → CSRC "PKI";
  - control types → CSRC "defense-in-depth".
- Batch doubt 3, facts from established knowledge (not refetched, used only in explanations):
  - a hidden SSID is visible to anyone who captures Wi-Fi traffic;
  - TLS 1.0 and 1.1 are deprecated (RFC 8996);
  - pharming defined through DNS poisoning;
  - the OpenSSH "Failed password … ssh2" log line format.
- Batch doubt 4 (ransom payment): no agency's advice is cited. The explanation only says that paying guarantees nothing.
- Batch doubt 5 (RADIUS accounting port): no question asks for it. The Cisco page says accounting usually uses 1646, though 1813 is also used.
- `password-nist-practices` names SP 800-63B-4, and its answers are the same under the older revision:
  - the blocklist is a SHALL in both;
  - password managers/paste are a SHALL in Rev. 4 and a SHOULD before;
  - the wrong options (periodic change, composition rules, security questions) are discouraged in both.
- I did not refetch the other CISA, CSRC and RFC titles, which the batch agent had fetched. They follow the page-title format.
