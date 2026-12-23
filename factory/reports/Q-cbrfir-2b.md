# Q-cbrfir-2b — 45 questions, objectives 2.3.2 (13), 2.3.3 (12), 2.4.1 (20)

Prefixes `log-` (2.3.2), `net-` (2.3.3), `code-` (2.4.1). Types: 32 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 23 medium, 11 hard. Correct letters of the singles: a 8, b 8, c 7, d 9. 33 questions have an exhibit, above the "about a third" of the task: reading a log or naming a type of code needs the artefact.

`CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-2b-`: 45 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Checks

- Pages read on 2026-12-22: the references of the questions, all HTTP 200. The only www.cisco.com page is the Secure Network Analytics 7.5.3 PDF, fetched once with WebFetch and read from the copy that WebFetch saved.
- Computed or run: Base64 strings (they decode to `https://files.example.org/` or to a truncated file header), DNS message lengths (55 bytes), UTC conversion of the NAT question, day counts, Python bytecode listing (output of `dis`, Python 3.13).
- Code extracts are incomplete: the action that would do harm is replaced by a bracketed note. The two complete scripts are harmless (four commands that read information; a log retention job).

## Doubts

- Exhibit layouts: Windows events are condensed from the field names of the Microsoft pages. The two Secure Network Analytics events, the proxy summary, the NAT log, the resolver log and the call list are analyst's notes, not a product's output. The lines of `sshd` and `useradd` in `log-ssh-iocs` follow the usual format from general knowledge.
- `log-aws-service-call`: CloudFormation is an example. The page gives the general rule (`invokedBy`, DNS name in `sourceIPAddress`), not this record.
- `net-dga-names` uses names in the reserved top-level domain `.example` (RFC 2606), because generated names must be different domains.
- Language clues without an accepted page: ASP.NET, PHP, browser JavaScript, VBA details, .NET intermediate language (general knowledge). The Microsoft page "Auto Macros" (`/en-us/office/vba/`) was read but is not an accepted path, so `code-word-macro` cites ATT&CK only.
- Close to other batches: `net-dga-names` and `cbrfir-3d-feed-unknown-domains` (activity here, choice of the indicator there); `code-aspx-shell` and `cbrfir-2a-pr-web-server-shell` (type of code here, next step there). A question on 4625 sub statuses was replaced because `cbrfir-3a-log-4625-substatus` already tests them.
- `log-cloud-key-order` does not mention revoking the key, as the review notes ask.

## Chapter to complete / correct

No contradiction between the questions and chapters 23 and 24. Tested here and missing there (optional additions):

- `23-process-log-network-iocs`, section `host-logs`, row "Type 9 (NewCredentials) | Local identity unchanged, **other** credentials used for outbound connections": add "The fields TargetOutboundUserName and TargetOutboundDomainName name them; search the other servers for type 3 logons of that account." (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624)
- Same section: add "In event 4732, MemberName is often a dash for a local group: identify the member by MemberSid." (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4732)
- Same chapter, section `cloud-logs`, after "check which field holds the original client": add "An AWS Application Load Balancer appends the client address to `X-Forwarded-For` by default, so with one trusted proxy the last value is reliable and the first ones may be forged." (https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html)
- Same section: add "`invokedBy` and a service name in `sourceIPAddress` mean that an AWS service made the call for the identity." (https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-user-identity.html)
- Same section, row "Google Cloud audit logs | Admin Activity, always written": add "System Event too; Policy Denied cannot be disabled but can be excluded from storage". (https://docs.cloud.google.com/logging/docs/audit)
- Same chapter, section `network-anomalies`: add "If malicious traffic is already present while the profile is built, it becomes part of the normal profile." (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf, section 2.3.2)
- Same chapter, section `dns`: add "Many nonexistent random domains from one host suggest a domain generation algorithm; in a tunnel, the parent domain stays the same." (https://attack.mitre.org/techniques/T1568/002/)
- `24-code-snippets`, section `script-host`: add HTML smuggling, a file assembled in the browser from a Blob, with no separate download in the proxy log. (https://attack.mitre.org/techniques/T1027/006/)
- `24-code-snippets`, section `language-clues`: add "`LOAD_FAST`, `LOAD_GLOBAL` and `RETURN_VALUE` are Python bytecode, not assembly." (https://docs.python.org/3/library/dis.html)
