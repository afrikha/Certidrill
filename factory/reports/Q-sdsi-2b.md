# Q-sdsi-2b — questions 2.1.3 and 2.2.1 (2026-12-22)

- 42 questions, prefix `sdsi-2b-`: 2.1.3 = 21, 2.2.1 = 21. Types: single 31, multi 7, dragdrop 3, ordering 1. Difficulty: 11 / 21 / 10. Exhibits: 18.
- Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-2b-` → 0 problem(s). The correct answer is the longest option in 5 of 31 `single` questions, and spread over the four positions (7 or 8 each).
- `shuffle: false` on `paths-around-gateway` (numbered paths).
- No other SDSI batch was in `content/sdsi/questions/` when this one was written: the comparison with 2a, 2c and 2d remains to be done.

## Sources

Read on 2026-12-22 with `curl` and searched for the point, not read in full: NIST SP 800-46, 53, 111, 122, 167, 83, 204, 204A, 204B, 207A, 233 (PDF), OWASP cheat sheets and API Security Top 10, MITRE ATT&CK, Kubernetes, Duo, Microsoft Purview. Four `www.cisco.com` pages (Secure Access DLP policy, Endpoint DLP, Secure Endpoint, Secure Workload data sheet) were read with WebFetch, which returns extracts, each alone in its message. The two Secure Access pages were cut at 100,000 characters. No access was refused.

## Doubts

1. **`agent-missing-inventory`**: the Duo page describes the check of security agents (antimalware products of a list), not of a DLP agent. The stem says that the company's access service can check which software runs.
2. **`laptop-in-hotel`**: the Cisco page confirms one-click isolation; that the management connection stays open is written in the option, not quoted from the page.
3. **`encrypted-before-upload`**: the prevention of child processes of Office programs is documented in M1040; the sequence of events is invented.
4. **`diagnosis-hosted-database`**: the behavior of file encryption (decryption for each authorized query) is in the stem. The answer is generic, without a product.
5. **`connection-rules-only`, `proxy-blast-radius`**: they follow SP 800-233, sections 5 and 6. The deciding fact is in the stem (one instance; no HTTP rule, least memory).
6. **`identification-methods`**: that a file hash finds identical copies only is a property of hashes. Exact data match and fingerprints are documented on Microsoft pages.
7. **`connected-app-export`**: the control is documented in T1528 (administrators block user consent). The log is invented.
8. All logs, counts and companies are invented; the sums of the exhibits were recomputed.

Not used: endpoint DLP without a connection, mutual authentication in Cilium, delay of SaaS DLP, "end-to-end encryption", effect of a policy change on open connections.

## Chapter to complete / correct

- **Chapter 23**, table "Where DLP acts", row "**Endpoint DLP** | Copy to USB, printing, clipboard, network shares, on or off the network": add that pasting into a web form is a separate action from uploading a file. Source: https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about.
- **Chapter 23**, "**Introduce the action in steps**: monitor, tune, warn the user and ask for a reason, then block.": add that a block with an override and a recorded reason can be the final state. Source: https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp.
- **Chapter 23**, "**Describe the data precisely.**": the word fingerprint covers two methods there. Separate exact data match (values of a table) from the document fingerprint (text of a template), and add labels. Sources: https://learn.microsoft.com/en-us/purview/sit-learn-about-exact-data-match-based-sits and https://learn.microsoft.com/en-us/purview/sit-document-fingerprinting.
- **Chapter 23**: nothing on applications that a user connects to the SaaS tenant (copy from cloud to cloud, no gateway, no laptop), on fictitious data for tests, or on application control for servers with fixed programs. Sources: https://attack.mitre.org/techniques/T1528/, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final (SA-3(2), PM-25), https://csrc.nist.gov/pubs/sp/800/167/final.
- **Chapter 24**, "**Service identity** | The service `cart`, proved by its certificate, may call `POST /charges` on `payment`": add that each service needs its own identity, because common platforms give one identity per namespace by default. Source: https://csrc.nist.gov/pubs/sp/800/204/a/final (SM-DR18).
- **Chapter 24**, "Root in the company's own key infrastructure, restricted signing keys": add a separate intermediate certificate for each domain. Source: same document (SM-DR12).
- **Chapter 24**, "Highly available and distributed control plane": add one control plane per cluster, with a central layer for the common policies. Source: https://csrc.nist.gov/pubs/sp/800/207/a/final (section 2).
