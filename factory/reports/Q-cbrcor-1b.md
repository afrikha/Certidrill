# Q-cbrcor-1b — 50 questions, domain `fundamentals` (2026-12-22)

- `1.3.1`: 26, `1.4.1`: 24. Types: single 37, multi 8, dragdrop 3, ordering 2 (the mix of the task adds up to 49: one more single). Difficulty: 12 easy, 24 medium, 14 hard. 17 questions with an exhibit.
- `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-1b-`: 50 files, 0 problem(s). `content:validate`: 0 problem, 0 warning.
- The correct answer is the longest option (ties included) in 8 of 37 single questions; positions a 9, b 9, c 10, d 9.

## Sources

- Read in full text: CISA/FBI/MS-ISAC DDoS guide (March 2024) and CISA incident response playbook (PDF, converted to text); Windows events 4624, 4732, 4672, 4688; Microsoft Learn compliance pages (PCI DSS, SOX, SOC 1, 2, 3, FedRAMP, GDPR, GDPR breach notification, ISO/IEC 27001, HIPAA); Amazon S3 website permissions and access log format.
- Read through a WebFetch summary, not as full text: ATT&CK pages, sudoers(5), CISA CM0106 (web shells), Cisco DDoS page, NIST pages, PCI SSC, FedRAMP and FERPA pages.
- Refused: `dodcio.defense.gov` (403). Not worked around: CMMC is not used.
- The `sha256sum -c` and `find` layout of the web shell question was reproduced with test files. The `sudo` and `tcpdump -q` lines follow the documented or usual format and were not produced by a run.

## Points to know

- Orders of steps: both ordering questions give the company's rules in the stem, so the answer doesn't depend on a published sequence.
- The playbook of CISA (2021) follows SP 800-61 Rev. 2. The questions use only its actions (evidence, containment, eradication, phone instead of email), not its phases.
- FedRAMP: the questions test its purpose and the fact that an agency still authorizes its own use. No class, level or process.
- `cbrcor-1b-gdpr-72-hours` gives the moment when the company became aware, because the interpretation of this moment is a legal question.
- `cbrcor-1b-ferpa-university` tests FERPA under "Data Privacy": Cisco doesn't name this law.
- `cbrcor-1b-nist-controls-agency` says "most likely": other organizations can use SP 800-53 voluntarily.
- The Microsoft Learn page on ISO/IEC 27001 still has "2013" in its title. The questions use the 2022 edition only in a certificate extract.

## Chapter to complete / correct

No error found. Suggested additions, because questions test these points and the chapters don't cover them:

- `11-playbooks`, "Applying a playbook: unauthorized elevation of privilege": after "This is a **refused** attempt", add the other refusal reasons ("command not allowed", "3 incorrect password attempts") and that a line without a reason is a command that ran. Source: https://man7.org/linux/man-pages/man5/sudoers.5.html
- Same section, step 5 "Eradicate": name the setuid file left by an intruder as a persistence example. Source: https://attack.mitre.org/techniques/T1548/001/
- `11-playbooks`, "Applying a playbook: website defacement": an altered DNS record is only named in step 1; one sentence could say that the action then takes place in the DNS zone. Internal defacement often comes after other objectives were reached, so the scope is wider than one server. Source: https://attack.mitre.org/techniques/T1491/001/
- `12-compliance-cyber-insurance`, bullet "**FedRAMP** offers standardized, reusable security assessments of cloud services": add that the agency still authorizes its own use. Source: https://learn.microsoft.com/en-us/compliance/regulatory/offering-fedramp
- Same chapter, PCI DSS bullet: add that the attestation of a cloud provider doesn't make its customer compliant. Source: https://learn.microsoft.com/en-us/compliance/regulatory/offering-pci-dss
- Same chapter, "Other data privacy laws": FERPA (education records) could be named as an example. Source: https://studentprivacy.ed.gov/ferpa

The chapter 11 additions add length to a chapter that is already too long.
