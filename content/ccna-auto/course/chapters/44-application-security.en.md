Automation code holds the keys to the network: controller passwords, API tokens, device credentials, configurations and inventories. The exam asks you to recognize how an application leaks them (secrets in code, data sent or stored in clear, careless logging) and what protects them, then to describe the top OWASP threats, above all cross-site scripting (XSS), SQL injection and cross-site request forgery (CSRF): what each attack does, which code is vulnerable and which control stops it.

<!-- section: secret-protection | objectives: 4.8.1 -->
## Protecting secrets

A **secret** is any value that grants access: passwords, API keys, OAuth access and refresh tokens, Catalyst Center or Meraki credentials, SSH private keys, TLS private keys, SNMP community strings, database connection strings.

| Mistake | Why it is dangerous | Better practice |
| --- | --- | --- |
| Hard-coding the token in the script | Everyone who reads, copies or forks the code gets it | Read it at run time from an environment variable, a secrets manager or a protected file |
| Committing a `.env` or credentials file to Git | Git keeps every version: deleting the file in a later commit leaves the secret in the history, on every clone and in the remote | List such files in `.gitignore`; if a secret was pushed, **revoke and rotate it**, then clean the history |
| Baking credentials into a Docker image (`ENV`, `ARG`, a copied file) | Every user of the image can read them; build arguments appear in `docker history` | Pass them at run time (`-e`, `--env-file`, mounted secrets); during a build, use `RUN --mount=type=secret` |
| Printing or logging the token or the full request headers | Logs are copied, shipped and kept for a long time | Log the event, not the secret; mask values |
| One shared admin account for every script | A leak gives full rights everywhere and cannot be traced | Least privilege: one account or token per application, with only the rights it needs |
| Tokens that never expire | A stolen token works forever | Short-lived tokens, regular rotation, revocation |

Where secrets should live:

- **environment variables** set by the CI system, the container runtime or the shell (simple, but visible to the process and its children);
- a **secrets manager** or vault (HashiCorp Vault, a cloud provider's secret store): central storage, access control, audit logs, rotation, dynamic short-lived credentials;
- **Ansible Vault** for encrypted variables in playbooks; the CI system's protected secret variables for pipelines.

Secret-scanning tools in the pipeline and in the Git server detect keys before or after they are pushed.

```python
import os
import requests

# Bad: token = "hard-coded-token-value"  (in the code, in Git, in every copy)
token = os.environ["WEBEX_TOKEN"]
headers = {"Authorization": f"Bearer {token}"}
resp = requests.get("https://webexapis.com/v1/rooms", headers=headers, timeout=10)
```

> **Exam trap.** Removing a password from the latest commit does not remove it from the repository: the history still has it. The required action after a leak is to revoke or rotate the credential.

<!-- section: encryption | objectives: 4.8.1 -->
## Encryption in transport and in storage

**In transport (in transit).** Data crossing a network is protected with TLS (HTTPS) or SSH. TLS gives confidentiality (encryption), integrity and server authentication through the server's certificate. For automation: REST APIs over HTTPS (TCP 443), RESTCONF over HTTPS, NETCONF over SSH (TCP 830), device CLI over SSH, never Telnet or plain HTTP for credentials.

`requests` verifies the server certificate by default (`verify=True`). `verify=False` keeps the encryption but accepts any certificate, so a man-in-the-middle can present its own certificate and read the traffic, including the credentials.

```python
requests.get(url, headers=headers, timeout=10)                       # certificate verified
requests.get(url, headers=headers, timeout=10, verify="/etc/ssl/certs/corp-ca.pem")   # private CA
requests.get(url, headers=headers, timeout=10, verify=False)         # lab only: no server authentication
```

**In storage (at rest).** Data on disks, in databases, backups and configuration archives is encrypted so that a stolen disk, backup or database dump is unreadable without the key. The key must be stored apart from the data (a key management system or vault), with restricted access and rotation.

| Technique | Reversible | Key | Use |
| --- | --- | --- | --- |
| Symmetric encryption (AES) | Yes, with the same key | One shared secret key | Bulk data: files, disks, databases, the data inside a TLS session |
| Asymmetric encryption (RSA, elliptic curve) | Yes, with the other key of the pair | Public key and private key | Key exchange, digital signatures, certificates |
| Hashing (SHA-256) | No (one-way) | None | Integrity checks, fingerprints |
| Password hashing (Argon2id, scrypt, bcrypt, PBKDF2) | No; slow by design, with a unique salt per password | None | Storing user passwords: the application compares hashes |
| Encoding (Base64) | Yes, by anyone | None | Representing bytes as text; **no** protection |

> **Exam trap.** Base64 is encoding, not encryption: the HTTP Basic authentication header `Authorization: Basic Y2lzY286Y2lzY28=` decodes to `cisco:cisco`. Basic authentication is safe only inside TLS. Likewise, passwords are stored hashed with a salt, never encrypted with a key the application could use to recover them, and never with fast or broken hashes such as MD5.

> **Exam tip.** "In transit" calls for TLS, HTTPS or SSH; "at rest" calls for disk, file or database encryption with managed keys. A question that encrypts the database but sends the API traffic over HTTP has only solved half the problem.

<!-- section: data-handling | objectives: 4.8.1 -->
## Handling data safely

| Principle | What it means for an application |
| --- | --- |
| Classify the data | Know which data is sensitive: personal data (names, emails, location of clients), credentials, device configurations that contain secrets, payment data; regulations such as GDPR, HIPAA or PCI DSS may apply |
| Collect and keep only what is needed | Data minimization and retention limits: data you do not hold cannot leak |
| Validate all input | Treat everything from users, files and APIs as untrusted: check type, length, format and range on the server side, with an allowlist of accepted values where possible |
| Encode output for its context | Escape data for HTML, SQL, shell or the URL where it is used (see XSS and SQL injection below) |
| Least privilege | The application's database or API account has only the rights it needs; users see only their own records |
| Mask sensitive values | Redact passwords and keys in logs, error messages and exported configurations |
| Fail safely | Errors return a generic message to the client; stack traces, SQL errors and internal paths go to protected logs only |
| Protect logs and backups | They contain sensitive data too: restrict access, encrypt, apply retention |

> **Exam trap.** Client-side validation (JavaScript in the browser) improves the user experience but is not a security control: an attacker sends requests directly to the API. Validation that counts happens on the server.

<!-- section: owasp-top-ten | objectives: 4.10.1 -->
## The OWASP Top 10

The **OWASP Top 10** is the Open Worldwide Application Security Project's awareness list of the most critical web application security risks. The current edition is the **OWASP Top 10:2025**:

| Code | Category | Examples |
| --- | --- | --- |
| A01:2025 | Broken Access Control | A user reads another user's records by changing an ID in the URL; CSRF; server-side request forgery (SSRF) |
| A02:2025 | Security Misconfiguration | Default accounts left enabled, verbose errors, unneeded services, missing security headers |
| A03:2025 | Software Supply Chain Failures | Vulnerable or compromised libraries, images and build tools |
| A04:2025 | Cryptographic Failures | Sensitive data in clear text, weak algorithms, unsalted or weak password hashes |
| A05:2025 | Injection | SQL injection, command injection, cross-site scripting (XSS) |
| A06:2025 | Insecure Design | Missing security controls in the design itself |
| A07:2025 | Authentication Failures | Weak passwords allowed, credential stuffing, default or hard-coded credentials, improper certificate validation, broken session management |
| A08:2025 | Software or Data Integrity Failures | Unsigned updates, untrusted deserialization, unverified pipeline artifacts |
| A09:2025 | Security Logging and Alerting Failures | Attacks not logged, logs not monitored, no alert |
| A10:2025 | Mishandling of Exceptional Conditions | Errors that fail open, leak details or leave the application in an unsafe state |

The previous edition, the 2021 list, is still common in study material: it had Injection at A03, Identification and Authentication Failures at A07, Vulnerable and Outdated Components at A06 and SSRF as its own category A10. In both editions XSS belongs to the Injection category and CSRF is mapped to Broken Access Control.

> **Exam tip.** The exam topic names XSS, SQL injection and CSRF: know each one's mechanism, the vulnerable pattern and the defence, more than the rank numbers.

<!-- section: xss-sqli-csrf | objectives: 4.10.1 -->
## XSS, SQL injection and CSRF

**SQL injection.** The application builds a SQL statement by concatenating user input, so the input can change the statement's structure.

```python
# Vulnerable: input "x' OR '1'='1" returns every row
query = f"SELECT * FROM devices WHERE hostname = '{hostname}'"
cursor.execute(query)

# Safe: parameterized query, the driver sends the value as data, never as SQL
cursor.execute("SELECT * FROM devices WHERE hostname = ?", (hostname,))
```

Defences: parameterized queries (prepared statements) or an ORM first; server-side allowlist validation; escaping only where a dynamic query cannot be avoided; a database account with least privilege so that an injection cannot drop tables.

**Cross-site scripting (XSS).** The application includes untrusted data in a web page without encoding it, so an attacker's JavaScript runs in the victim's browser **in the context of the trusted site**: it can steal session cookies, act as the user or change the page.

| XSS type | Where the script comes from |
| --- | --- |
| Stored (persistent) | Saved by the application (a comment, a device description) and served to every viewer |
| Reflected | Sent in the request (a crafted link's parameter) and echoed back in the response |
| DOM-based | Inserted by the page's own JavaScript from a source such as the URL fragment, without the server |

Defences: context-aware **output encoding** (`<` becomes `&lt;` in HTML), template engines that escape by default, input validation, HTML sanitization where rich text is allowed, a Content Security Policy (CSP) header, and `HttpOnly` cookies so scripts cannot read the session cookie.

**Cross-site request forgery (CSRF).** The victim is logged in to a site that uses a session cookie. A page of the attacker makes the victim's browser send a request to that site; the browser attaches the cookie automatically, and the site performs a state-changing action (change the password, delete a device, transfer money) as if the user had asked.

Defences: an unpredictable anti-CSRF token (synchronizer token, or signed double-submit cookie) that the server checks on every state-changing request; verifying the `Origin` header and Fetch Metadata (`Sec-Fetch-Site`); custom request headers for APIs; the `SameSite` cookie attribute as defence in depth; and never changing state with `GET`. An API authenticated with a bearer token in the `Authorization` header is not exposed in the same way, because the browser does not add that header by itself.

| Attack | What is abused | Who executes the malicious action | Main defence |
| --- | --- | --- | --- |
| SQL injection | Input concatenated into a query | The database server | Parameterized queries |
| XSS | Input placed in a page without encoding (the user trusts the site) | The victim's browser runs the attacker's script | Output encoding, CSP |
| CSRF | Cookies sent automatically (the site trusts the user's browser) | The victim's browser sends a forged request | Anti-CSRF token, `SameSite`, origin checks |

> **Exam trap.** XSS and CSRF both involve the victim's browser, but XSS **injects a script** into the trusted site, while CSRF **forges a request** from another site and injects nothing. HTTPS stops neither, and an XSS flaw can defeat every CSRF defence because the script runs on the site itself.

<!-- section: key-points -->
## Key points

- Secrets never in code, Git, images or logs: environment variables, vaults, CI secret stores, Ansible Vault; least privilege, short-lived tokens, rotation; a leaked secret is revoked and rotated.
- In transit: TLS/HTTPS, SSH, keep certificate verification on (`verify=False` removes server authentication). At rest: encrypt disks, databases and backups, keys stored apart.
- Symmetric for bulk data, asymmetric for key exchange and signatures, hashes for integrity, salted slow hashes for passwords; Base64 is not encryption.
- Data handling: classify, minimize, validate input on the server, encode output, mask logs, generic error messages.
- OWASP Top 10:2025: A01 Broken Access Control (includes CSRF, SSRF), A05 Injection (includes SQL injection and XSS).
- SQL injection: parameterized queries. XSS: output encoding, CSP, `HttpOnly`. CSRF: anti-CSRF tokens, origin checks, `SameSite`, no state change on `GET`.
