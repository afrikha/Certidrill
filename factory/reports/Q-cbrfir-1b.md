# Q-cbrfir-1b — 41 questions, objectives 1.4.1 (19) and 1.5.1 (22)

Types: 30 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 10 easy, 21 medium, 10 hard. 23 questions have an exhibit, above the "about a third" of the task, because recognizing an encoding or reading a rule needs the artefact.
`CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-1b-`: 41 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Checks

- Rules, hexadecimal strings and modifier conflicts of the exhibits were run with yara-python 4.5.4 and yara-x on harmless test data. The two tools gave the same results. Command-line output (`-s`, `-r`, `-t`, `-i`, scan of a process ID) was checked with YARA 4.5.0.
- Encoded values, sizes and hex dumps are computed by script; every encoded string decodes to harmless text (`example.com`, `192.0.2.44`, `Get-Date`).
- No page of www.cisco.com was needed. Pages read: YARA and YARA-X documentation, RFC 4648, RFC 3986, RFC 1952, RFC 8118, PNG specification, OWASP, Microsoft Learn, NIST SP 800-83 (2005), SP 800-86, FIPS 180-4, ATT&CK.

## Doubts

- **Polymorphic / metamorphic** (`same-code-new-encryption`, `rewritten-code-body`): options describe the mechanism only. The distinction comes from the 2005 edition of SP 800-83, withdrawn in 2013; the reference title says so.
- **YARA documentation**: the "stable" pages still show version 4.4.0. The page titles are cited without the version number.
- **`purpose-family-rule`, `write-rule-steps`**: no single page gives the full workflow for writing a rule. The order rests on the dependencies between the steps, YARA documentation and SP 800-86 (working copies, hashes).
- **`packed-section-table`**: the entropy threshold is not a published limit; the question combines four indications and the explanation says that legitimate software is packed too.
- **`double-percent-encoding`** and **`packed-section-table`** are close to 4.2.1 (web server logs) and 1.6.3 (UPX). Writers of these objectives should avoid the same decision.

## Chapter to complete / correct

Chapters `14-encoding-obfuscation` and `15-yara-rules` appeared while this batch was being written. They were read afterwards: no contradiction with the questions, nothing to correct. Points tested here and not taught there (all optional additions):

- `14-encoding-obfuscation`, section `base64-hex`: a PNG file gives `iVBORw0KGgo` (https://www.w3.org/TR/png-3/ and https://www.rfc-editor.org/rfc/rfc4648); Base64 with a custom alphabet (https://attack.mitre.org/techniques/T1132/002/); double percent-encoding, `%252e` then `%2e` then `.` (https://community.owasp.org/Double_Encoding).
- `15-yara-rules`, section `conditions`: `@a[1]` (offset) and `!a[1]` (length); a module value is undefined for another file type, so `pe.number_of_sections != 5` is false for a PDF document (https://yara.readthedocs.io/en/stable/writingrules.html).
- `15-yara-rules`, section `role-of-yara`: the sentence "most rules work unchanged" could name one difference, the `{` that must be escaped in regular expressions (https://virustotal.github.io/yara-x/docs/writing_rules/differences-with-yara/).
