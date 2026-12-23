Topic 1.2 asks you to describe the classic weaknesses attackers use (software bugs, weak or hardcoded passwords, missing encryption, buffer overflow, path traversal, cross-site scripting and request forgery, SQL injection), to place them in the OWASP Top 10, and to identify and prioritize them with CVE identifiers and CVSS scores. Topic 1.3, new in v2.0, applies the same thinking to applications built on large language models: prompt injection, system prompt leakage, vector and embedding weaknesses and the AI supply chain. Exam items describe a flaw or a symptom and ask for its name, its OWASP category, the control that fixes it, or how to read a CVSS vector. Attacks are described so you can recognize and prevent them; no exploit code is given.

<!-- section: vulnerability-basics | objectives: 1.2.1 -->
## Vulnerabilities, exploits and the weaknesses behind them

A **vulnerability** is a weakness in software, configuration or design; an **exploit** is the technique or code that takes advantage of it; a **zero-day** is a vulnerability exploited before the vendor has published a fix. Patching removes the vulnerability; an IPS signature or a configuration workaround blocks the exploit while the patch is pending.

| Weakness in topic 1.2 | What it is | Control |
| --- | --- | --- |
| Software bugs | Programming errors, some of them security-relevant (memory errors, missing checks, logic flaws) | Secure development, code review and testing, timely patching driven by vendor advisories |
| Weak passwords | Short, common or reused passwords that fall to guessing, spraying or stuffing | Password policy, checks against breached passwords, MFA |
| Hardcoded passwords | Credentials written into code, firmware or scripts; anyone who reads the code has them, and they cannot be changed without a new release | Secrets in a vault, rotated; OWASP maps "Use of Hard-coded Credentials" to A07:2025 |
| Default credentials | Factory accounts left unchanged | OWASP: "Do not ship or deploy with any default credentials, particularly for admin users." |
| Missing encryption ciphers | Data sent in cleartext (Telnet, HTTP, SNMPv1 and v2c) or protected with weak or deprecated algorithms | TLS 1.2 or later with forward secrecy, SSH, SNMPv3 `authPriv`; remove legacy ciphers |

Cisco's Next Generation Cryptography guidance classifies algorithms: **Avoid** DES, RC4, MD5 and 768- or 1024-bit DH, RSA and DSA; **Legacy** (phase out) 3DES, SHA-1 and HMAC-MD5; **Acceptable** AES-CBC, AES-GCM, HMAC-SHA-1, 2048- and 3072-bit DH, RSA and DSA, 256-bit ECDH and ECDSA; **Next Generation** AES-GCM with 256-bit keys, SHA-256, SHA-384, SHA-512, HMAC-SHA-256, 384-bit ECDH and ECDSA.

> **Exam trap.** "Missing encryption" is a vulnerability even when nobody is attacking yet: a device managed over Telnet or SNMPv2c exposes its credentials to anyone who can capture the traffic. The fix is a protocol change (SSH, SNMPv3 with privacy), not a stronger password.

<!-- section: code-flaws | objectives: 1.2.1 -->
## Buffer overflow, path traversal, injection, XSS and CSRF

| Flaw | Mechanism | How you recognize it | Prevention |
| --- | --- | --- | --- |
| Buffer overflow | The program writes more data into a fixed-size memory buffer than it holds, overwriting adjacent memory such as a function's return address; the result is a crash (denial of service) or code execution | Crashes of a service on long or malformed input; IPS signatures for oversized fields | Bounds checking, memory-safe languages, compiler and OS protections (stack canaries such as the Microsoft `/GS` security cookie, which terminates the process when the cookie changes), patching |
| Path traversal | File-name input contains `../` sequences or an absolute path and reaches files outside the web root; also called directory traversal, dot-dot-slash, directory climbing, backtracking | Requests for system or configuration files through a download or include parameter, often URL-encoded | Avoid user input in file system calls, use IDs instead of file names, allow-list valid values, normalize the path before use, chroot jails |
| SQL injection | Untrusted input is concatenated into an SQL statement and changes its structure | Database errors returned to the browser, unexpected records, SQL keywords in parameters | Parameterized queries; allow-lists for table and column names; manual escaping is error-prone and strongly discouraged; least-privilege database accounts |
| Cross-site scripting (XSS) | Untrusted data is placed in a page so that the victim's browser treats it as code (stored, reflected or DOM-based) | Script content stored in comments or profile fields, or reflected in a URL parameter | Context-specific output encoding, framework auto-escaping, a maintained HTML sanitizer; Content Security Policy as defense in depth |
| Cross-site request forgery (CSRF) | A malicious page makes the victim's authenticated browser send an unwanted state-changing request to a trusted site | State changes without user intent, requests without a valid token | Synchronizer token pattern, signed double-submit cookie, custom request headers, Fetch Metadata; `SameSite` cookies as defense in depth; no state changes on `GET` |

XSS and CSRF are opposites: XSS abuses the user's trust in a site (the site serves the attacker's script), CSRF abuses the site's trust in the user's browser (the request carries the user's cookies). OWASP notes that XSS can defeat every CSRF mitigation, so a site needs both defenses.

> **Exam trap.** Input validation helps, but it is not the primary fix for injection or XSS. OWASP's primary defenses keep data separate from code: parameterized queries for SQL, output encoding for HTML. An option that offers only "validate input" or "escape special characters" is the weaker answer when parameterization or encoding is offered.

<!-- section: owasp-top-10 | objectives: 1.2.1 -->
## The OWASP Top 10

The OWASP Top 10 ranks the most critical web application security risks. The current edition is **OWASP Top 10:2025**:

| ID | Category | Weaknesses of topic 1.2 mapped to it |
| --- | --- | --- |
| A01:2025 | Broken Access Control | Path traversal (CWE-22), CSRF (CWE-352), server-side request forgery (CWE-918) |
| A02:2025 | Security Misconfiguration | Unneeded features, default settings |
| A03:2025 | Software Supply Chain Failures | Vulnerable or compromised components and build pipelines |
| A04:2025 | Cryptographic Failures | Cleartext transmission (CWE-319), deprecated hashes such as MD5 or SHA1, weak password storage |
| A05:2025 | Injection | SQL injection (CWE-89), cross-site scripting (CWE-79) |
| A06:2025 | Insecure Design | Missing security controls in the design itself |
| A07:2025 | Authentication Failures | Hardcoded credentials (CWE-798), weak password requirements (CWE-521), default credentials, credential stuffing |
| A08:2025 | Software or Data Integrity Failures | Untrusted updates, data or code accepted without integrity checks |
| A09:2025 | Security Logging and Alerting Failures | Attacks not logged or not alerted on |
| A10:2025 | Mishandling of Exceptional Conditions | Errors and unusual conditions handled unsafely |

A04:2025 recommends encrypting all data in transit with TLS 1.2 or later and forward secrecy ciphers, HSTS for HTTPS, and storing passwords with adaptive, salted hashing functions with a work factor (Argon2, yescrypt, scrypt, PBKDF2-HMAC-SHA-512).

> **Exam trap.** In the 2025 list, XSS sits in A05 Injection and CSRF in A01 Broken Access Control. Older material shows the 2021 edition, with other numbers and names; recognize the categories by their content, not only by their number.

<!-- section: cve-cvss | objectives: 1.2.1 -->
## Identifying and prioritizing with CVE and CVSS

**CVE** gives one public identifier to one disclosed vulnerability, so that vendors, scanners and advisories talk about the same flaw. Identifiers are assigned by CVE Numbering Authorities (CNAs). Cisco is a CNA: its Product Security Incident Response Team (PSIRT) assigns CVE IDs to Cisco vulnerabilities only after confirming them, and publishes advisories. A CVE ID identifies; it does not score.

**CVSS** (Common Vulnerability Scoring System, maintained by FIRST) scores severity from 0.0 to 10.0:

| Rating | Score |
| --- | --- |
| None | 0.0 |
| Low | 0.1–3.9 |
| Medium | 4.0–6.9 |
| High | 7.0–8.9 |
| Critical | 9.0–10.0 |

CVSS v4.0 (first published November 2023) has four metric groups: **Base**, **Threat**, **Environmental** and **Supplemental**; a score is labeled by the groups used (CVSS-B, CVSS-BT, CVSS-BE, CVSS-BTE). Its Base metrics:

| Metric | Values | Meaning |
| --- | --- | --- |
| Attack Vector (AV) | N, A, L, P | Network, Adjacent, Local, Physical: the more remote, the higher the score |
| Attack Complexity (AC) | L, H | Security-enhancing mechanisms the attacker must defeat or evade |
| Attack Requirements (AT) | N, P | Deployment or execution conditions the attack needs (none or present) |
| Privileges Required (PR) | N, L, H | Privileges the attacker needs before the attack |
| User Interaction (UI) | N, P, A | None, Passive (limited, involuntary), Active (conscious action by the user) |
| VC, VI, VA | H, L, N | Confidentiality, integrity, availability impact on the vulnerable system |
| SC, SI, SA | H, L, N | Impact on subsequent systems (what v3.1 expressed with Scope) |

```text
CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N
CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:L/I:L/A:N
```

Both vectors describe a flaw reachable over the network, with low complexity and no user interaction, but needing high privileges, with low confidentiality and integrity impact. CVSS v3.1 has eight Base metrics (AV, AC, PR, UI, Scope, C, I, A; UI is None or Required) and Temporal and Environmental groups. The FIRST v4.0 User Guide lists the changes: the Temporal group was renamed Threat (Remediation Level and Report Confidence were retired), Scope was replaced by the vulnerable-system and subsequent-system impacts, the v3.1 AC definition was split into AC and AT, and UI gained granularity. Cisco's PSIRT uses CVSS v3.1 in its evaluation process and derives its Security Impact Rating from the Base score: Critical 9.0–10.0, High 7.0–8.9 and Medium 4.0–6.9 are published as security advisories; Low issues are typically published as a bug Release Note Enclosure, not as an advisory.

**Prioritization.** The Base score describes the flaw, not your risk. Cisco provides the Base score and encourages customers to compute the Environmental score from their own network. Combine:

| Input | What it adds |
| --- | --- |
| CVSS Base | Intrinsic severity |
| Threat metrics (v4.0 Exploit Maturity: Attacked, Proof-of-Concept, Unreported) | Whether exploitation is happening |
| CISA Known Exploited Vulnerabilities (KEV) catalog | Vulnerabilities exploited in the wild; CISA says organizations should use it as an input to their vulnerability management prioritization |
| FIRST EPSS | Probability (0–1) that a CVE will be exploited in the next 30 days |
| Environmental metrics and asset value | Is the system exposed, critical, already mitigated? |

> **Exam tip.** A Medium vulnerability that is in the KEV catalog and sits on an internet-facing device usually comes before a Critical one on an isolated lab system. Prioritize by exploitation and exposure, not by the Base score alone.

<!-- section: llm-vulnerabilities | objectives: 1.3.1 -->
## Vulnerabilities in AI and LLM applications

The OWASP Top 10 for LLM Applications is the reference list. Its 2025 edition names ten risks: Prompt Injection, Sensitive Information Disclosure, Supply Chain, Data and Model Poisoning, Improper Output Handling, Excessive Agency, System Prompt Leakage, Vector and Embedding Weaknesses, Misinformation and Unbounded Consumption. The 2026 edition changes the order, so learn the risks by name, not by number. Topic 1.3 names four of them.

**Prompt injection.** User prompts alter the model's behavior or output in unintended ways. **Direct** injection comes from the user's own input; **indirect** injection comes from external content the model reads (a web page, a file, an email), where hidden instructions are interpreted as if they were the user's. Instructions can also hide in images that accompany benign text. Jailbreaking is a form of prompt injection aimed at making the model ignore its safety protocols. OWASP mitigations: constrain model behavior, define and validate expected output formats, filter input and output, enforce least privilege for the model's tools and data, require human approval for high-risk actions, segregate and identify external content, test with adversarial simulations.

**System prompt leakage.** The system prompt that steers the model can be extracted. OWASP's key statement: "the system prompt should not be considered a secret, nor should it be used as a security control." Credentials, internal rules, filtering criteria and role structures must not live in it; authorization checks run deterministically outside the model.

**Vector and embedding weaknesses.** In retrieval-augmented generation (RAG), documents are stored as embeddings in a vector database and retrieved into the prompt. Risks: unauthorized access and data leakage, cross-tenant leaks in a shared vector database, embedding inversion (recovering source text from embeddings), and data poisoning (hidden text in a document that steers answers). Mitigations: permission-aware vector stores with data partitioned per user group, validation and source authentication of what enters the knowledge base, classification of combined data, and tamper-resistant logging of retrievals.

**Supply chain.** Third-party pre-trained models, datasets, fine-tuning adapters (LoRA) and packages can carry vulnerabilities, backdoors or poisoned data, and published models offer weak provenance. Mitigations: vet suppliers and sources, maintain signed SBOMs and AI BOMs, verify model integrity with signing and file hashes, red-team third-party models for your use case, track licenses, patch components.

| Symptom in the stem | Vulnerability |
| --- | --- |
| An assistant summarizing a web page starts following instructions written in that page | Indirect prompt injection |
| A user makes the chatbot reveal its hidden instructions, including an API key | System prompt leakage (the real flaw: a secret in the prompt) |
| A RAG assistant shows one customer's documents to another | Vector and embedding weakness (missing access control on retrieval) |
| A downloaded model behaves maliciously on a trigger phrase | Supply chain (vulnerable pre-trained model) |

> **Exam trap.** Guardrails and filters reduce prompt injection, but no prompt wording fixes it, because the model cannot reliably tell instructions from data. The durable controls are outside the model: least privilege for its tools, human approval of sensitive actions, and authorization enforced by the application.

<!-- section: key-points -->
## Key points

- Vulnerability (weakness), exploit (technique), zero-day (no fix yet). Hardcoded and default credentials map to A07:2025; cleartext and weak algorithms to A04:2025.
- Buffer overflow: bounds checks, memory-safe code, stack canaries; path traversal: no user input in file paths, allow-lists, normalization; SQL injection: parameterized queries; XSS: output encoding; CSRF: anti-CSRF tokens, `SameSite` as defense in depth.
- OWASP Top 10:2025: A01 Broken Access Control (path traversal, CSRF, SSRF), A05 Injection (SQL injection, XSS).
- CVE identifies, CVSS scores. CVSS v4.0 groups: Base, Threat, Environmental, Supplemental; ratings Low 0.1–3.9, Medium 4.0–6.9, High 7.0–8.9, Critical 9.0–10.0. Cisco's PSIRT uses CVSS v3.1 and maps the Base score to its Security Impact Rating.
- Prioritize with exploitation (KEV, EPSS, Exploit Maturity) and your environment, not the Base score alone.
- OWASP LLM Top 10 2025: prompt injection (direct, indirect), system prompt leakage (the prompt is not a secret or a control), vector and embedding weaknesses (RAG access control, poisoning, inversion), supply chain (provenance, AI BOM, integrity checks).
