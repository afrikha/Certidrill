AUTOCOR topic 3.5 asks you to **describe the process to obtain and deploy CA-signed TLS certificates**. An automation solution is a web of HTTPS connections: scripts call RESTCONF on IOS XE devices and the Catalyst Center API, GitLab runners talk to the GitLab server, collectors and sources of truth expose web front-ends. Each server needs a certificate that its clients can verify, and each client needs to trust the CA that signed it. The exam checks the order of the steps, what goes into a CSR, where the private key lives, how ACME automates the process, and what to change when a client refuses a certificate. Commands come from the Cisco documentation (IOS XE PKI, Catalyst Center security guide), RFC 8555 and the Python, Requests and GitLab documentation.

<!-- section: why-ca-signed | objectives: 3.5.1 -->
## Why CA-signed certificates

A TLS client checks three things in the server's certificate: it **chains** to a CA certificate in the client's trust store, it is **valid now** (not expired, not yet valid, not revoked if the client checks revocation), and the **name** the client connected to appears in it (in the Subject Alternative Name list). A chain is the server (leaf) certificate, signed by an intermediate (issuing) CA, signed by a root CA that the client trusts.

| Certificate | Signed by | Client side | Typical use |
| --- | --- | --- | --- |
| Self-signed | Its own key | Every client must trust this one certificate, or skip verification | Lab, first boot |
| Private (enterprise) CA | The organization's issuing CA | Clients trust the organization's root once; all servers it signs are trusted | Devices, internal tools, management networks |
| Public CA | A CA in browser and OS trust stores | Nothing to distribute | Internet-facing services, domains you control |

IOS XE shows why this matters: if no CA trustpoint is configured, enabling the HTTPS server creates a **self-signed** certificate, persistent if the device has a hostname and a domain name (trustpoint `TP-self-signed-<number>`), temporary otherwise. A Python client then fails verification, and the tempting fix, `verify=False`, makes Requests accept any certificate, ignore hostname mismatches and expired certificates, which leaves the connection open to man-in-the-middle attacks. The right fix is a CA-signed certificate on the device and the CA certificate on the client.

> **Exam trap.** Encryption is not authentication. With `verify=False` the traffic is still encrypted, but the client no longer knows whether it is talking to R1 or to an interceptor that now receives the RESTCONF credentials.

<!-- section: csr-process | objectives: 3.5.1 -->
## The process: key pair, CSR, signature, installation

Whatever the platform, the manual process has the same order:

1. **Generate a key pair on the server** (or on the system that will hold the key). The private key never leaves it.
2. **Create a certificate signing request (CSR)**: a PKCS #10 structure with the public key, the subject (CN), the Subject Alternative Names, the requested key usages, signed with the private key to prove possession.
3. **Submit the CSR to the CA**, which checks that the requester controls the names (enterprise registration process, or ACME challenges for a public CA).
4. **Receive the signed certificate and the chain** (intermediate CA certificates, root CA certificate).
5. **Install** the certificate, its chain and the private key in the service, and point the service at them.
6. **Distribute trust**: the clients must trust the root CA (public CA roots are already in their stores).
7. **Monitor expiry and renew** before the end of validity, with a new CSR (ideally a new key).

Cisco's Catalyst Center security best practices guide shows the OpenSSL version of steps 1–4 for a server certificate. The same commands apply to any Linux-hosted automation server:

```bash
openssl genrsa -out csr.key 4096
openssl req -config openssl.cnf -new -key csr.key -out server-cert.csr
openssl req -text -noout -verify -in server-cert.csr
cat certificate.pem subCA.pem rootCA.pem > server-cert-chain.pem
```

```text
[req]
req_extensions = v3_req
distinguished_name = req_distinguished_name
default_bits = 4096
default_md = sha256
prompt = no

[req_distinguished_name]
O = Example Corp
CN = automation.example.com

[v3_req]
basicConstraints = CA:FALSE
keyUsage = digitalSignature, keyEncipherment
extendedKeyUsage = serverAuth
subjectAltName = @alt_names

[alt_names]
DNS.1 = automation.example.com
DNS.2 = gitlab.example.com
```

| CSR element | Rule |
| --- | --- |
| `subjectAltName` | Every name clients use must be listed; clients match the name against the SAN entries |
| `extendedKeyUsage = serverAuth` | Mandatory for a TLS server certificate (Catalyst Center also needs `clientAuth` only for pxGrid with Cisco ISE) |
| `keyUsage = digitalSignature, keyEncipherment` | Catalyst Center requires `digitalSignature` |
| Key size | 4096 in Cisco's sample, 2048 if the CA requires it |
| Chain file | Server certificate first, then the issuing CA, then the root, in chain order |

If the CA returns a PKCS #7 bundle in DER format, `openssl pkcs7 -in server-cert-chain.p7b -inform DER -out server-cert-chain.pem -print_certs` converts it to a PEM chain. On Catalyst Center the chain and the key are imported in **System > Settings > Certificates > System Certificates** (Import Certificate, PEM Chain option).

> **Exam trap.** The CA never needs the private key: you send the CSR, which holds only the public key. A process that sends the private key to the CA, or generates the key on a shared workstation and mails it around, is the wrong answer.

<!-- section: iosxe-trustpoint | objectives: 3.5.1 -->
## Deploying a CA-signed certificate on IOS XE

On IOS XE a **trustpoint** groups a CA certificate, the device's identity certificate and the key pair that goes with it. Cisco's PKI procedure, with terminal (copy and paste) enrollment:

```text
R1(config)# crypto key generate rsa general-keys modulus 2048 label R1-HTTPS exportable
R1(config)# crypto pki trustpoint EXAMPLE-CA
R1(ca-trustpoint)# enrollment terminal pem
R1(ca-trustpoint)# subject-name cn=r1.example.com
R1(ca-trustpoint)# subject-alt-name r1.example.com
R1(ca-trustpoint)# revocation-check none
R1(ca-trustpoint)# rsakeypair R1-HTTPS
R1(ca-trustpoint)# hash sha256
R1(ca-trustpoint)# exit
R1(config)# crypto pki enroll EXAMPLE-CA
R1(config)# crypto pki authenticate EXAMPLE-CA
R1(config)# crypto pki import EXAMPLE-CA certificate
R1(config)# ip http secure-server
R1(config)# ip http secure-trustpoint EXAMPLE-CA
```

| Command | Role |
| --- | --- |
| `crypto key generate rsa ... label R1-HTTPS` | Key pair with a label; Cisco recommends 2048 bits or more and a label per key |
| `enrollment terminal pem` | The CSR is displayed on the terminal as PEM text, and the certificates are pasted in PEM |
| `subject-name`, `subject-alt-name` | Subject and SAN list of the CSR (`subject-alt-name` from IOS XE 17.9.1) |
| `revocation-check none` | No revocation check (a lab choice; production uses CRL or OCSP) |
| `rsakeypair R1-HTTPS` | Binds the trustpoint to the key pair |
| `crypto pki enroll` | Generates the CSR to submit to the CA |
| `crypto pki authenticate` | Imports the **CA certificate** (check its fingerprint) |
| `crypto pki import ... certificate` | Imports the **identity certificate** returned by the CA |
| `ip http secure-trustpoint` | The HTTPS server, which also serves RESTCONF, presents this trustpoint's certificate |

A trustpoint holds a single CA certificate: with a chain, authenticate each root or intermediate on its own trustpoint, and authenticate the CA that signed the identity certificate on the trustpoint where you import it. The import fails with "You must authenticate the Certificate Authority" if that step was skipped. Verify with `show crypto pki certificates EXAMPLE-CA`, `show crypto pki trustpoints EXAMPLE-CA` and `show ip http server secure status`, whose `HTTP secure server trustpoint` line names the trustpoint configured for the HTTPS server; `CRYPTO_PKI` messages in `show logging` reveal validity-date or CRL problems.

> **Exam tip.** Learn the order by what each step needs: the key pair before the trustpoint can request anything, the CSR before the CA can sign, the CA certificate before the identity certificate can be imported, and the imported certificate before `ip http secure-trustpoint` serves it.

<!-- section: acme | objectives: 3.5.1 -->
## Automating issuance and renewal with ACME

The **Automatic Certificate Management Environment** (ACME, RFC 8555) automates steps 2–7 between an ACME client on the server and an ACME CA. Every request is signed with the client's **account key**, which is separate from the certificate's key.

1. The client reads the CA's **directory** (`newNonce`, `newAccount`, `newOrder`, `revokeCert`, `keyChange`) and creates an **account**.
2. It submits an **order** for the identifiers (DNS names) it wants.
3. For each identifier, the CA returns an **authorization** with **challenges**; the client prepares the response to one of them, then sends a POST request to the challenge URL to ask the CA to validate it.
4. When all authorizations are valid, the order is `ready`: the client **finalizes** it by sending a PKCS #10 CSR (base64url-encoded DER) that contains exactly the names of the order.
5. The CA issues the certificate; the client **downloads** it as `application/pem-certificate-chain` (end-entity certificate first, then the certificates that certify it).

Order states: `pending` → `ready` (all authorizations valid) → `processing` (after finalize) → `valid` (certificate issued), or `invalid` on error, failed or expired authorization.

| Challenge | How control is proven | Requirement |
| --- | --- | --- |
| `http-01` | The client serves the key authorization at `http://<domain>/.well-known/acme-challenge/<token>` | The CA must reach TCP port 80 of the server |
| `dns-01` | The client publishes a TXT record at `_acme-challenge.<domain>` containing the base64url SHA-256 digest of the key authorization | Write access to the DNS zone (often through an API); no inbound connection to the server |
| `tls-alpn-01` (RFC 8737) | The server answers a TLS connection that offers the ALPN protocol `acme-tls/1` with a self-signed certificate carrying an `acmeIdentifier` extension | The CA must reach TCP port 443 |

Revocation is a signed request to `revokeCert`, accepted from the account that obtained the certificate, an account authorized for all its identifiers, or a request signed with the certificate's own private key.

GitLab's Linux package is a concrete example: with an `https://` `external_url` and no other certificate configured, Let's Encrypt integration is enabled by default; ports 80 and 443 must be reachable by the Let's Encrypt validation servers, and renewals are scheduled automatically. To use an enterprise CA instead, set `letsencrypt['enable'] = false`, place the full chain (server, intermediates, root, in order) and the key in `/etc/gitlab/ssl/<hostname>.crt` and `.key`, and run `sudo gitlab-ctl reconfigure`.

> **Exam trap.** `http-01` needs an inbound path from the CA on port 80, so it does not fit a server on an isolated management network. `dns-01` proves control through DNS only, so it suits hosts the CA cannot reach, provided the client can update the zone that holds the name.

<!-- section: client-trust | objectives: 3.5.1 -->
## Making clients trust the certificate

Deploying the server certificate is half the job; the clients of the automation solution must verify it.

```python
import os
import requests

CA_BUNDLE = "/etc/ssl/certs/example-root-ca.pem"

with requests.Session() as s:
    s.verify = CA_BUNDLE
    s.auth = (os.environ["RESTCONF_USER"], os.environ["RESTCONF_PASSWORD"])
    s.headers.update({"Accept": "application/yang-data+json"})
    r = s.get("https://r1.example.com/restconf/data/ietf-interfaces:interfaces",
              timeout=10)
    r.raise_for_status()
```

| Client | How to trust a private CA |
| --- | --- |
| Python Requests | `verify="/path/ca.pem"` (file or `c_rehash`-processed directory), `Session.verify`, or the `REQUESTS_CA_BUNDLE` environment variable (`CURL_CA_BUNDLE` as fallback); by default Requests uses the `certifi` bundle, which your file **replaces**: a script that also calls public sites needs both in one file |
| Python `ssl` | `ssl.create_default_context(cafile="/path/ca.pem")`: certificate verification required (`CERT_REQUIRED`) |
| GitLab server calling other HTTPS services | CA certificates in `/etc/gitlab/trusted-certs`, one certificate per file, then `gitlab-ctl reconfigure` |
| Mutual TLS (client certificate) | Requests `cert=("client.crt", "client.key")`; the key file must be unencrypted |

Troubleshooting from the error:

| Symptom | Cause | Fix |
| --- | --- | --- |
| `CERTIFICATE_VERIFY_FAILED`, unable to get local issuer | Client does not trust the root, or the server does not send the intermediate | Add the root to the client bundle; serve the full chain |
| Hostname mismatch | Name used by the client not in the SAN list | Connect with a listed name, or reissue with the right SAN |
| Certificate expired | Renewal missed | Renew (automate with ACME or a scheduled job) and monitor expiry dates |
| Works with another client, fails in Python | Requests trusts the `certifi` bundle, which does not hold your private root | Point `verify` (or `REQUESTS_CA_BUNDLE`) at a bundle that holds it |

> **Exam tip.** When a question offers "set `verify=False`" next to "add the issuing CA to the client's trust bundle", the second is the answer: it fixes trust without removing server authentication.

<!-- section: key-points -->
## Key points

- A client accepts a certificate that chains to a trusted root, is within its validity, and lists the connected name in its SAN.
- Order: key pair on the server → CSR (public key, subject, SAN, key usage) → CA validation and signature → install certificate, chain and key → distribute the root to clients → renew before expiry. The private key never goes to the CA.
- IOS XE: `crypto key generate rsa ... label`, `crypto pki trustpoint` with `enrollment terminal pem` and `rsakeypair`, `crypto pki enroll` (CSR), `crypto pki authenticate` (CA certificate), `crypto pki import ... certificate` (identity), `ip http secure-trustpoint`.
- ACME (RFC 8555): account, order, authorizations and challenges (`http-01` port 80, `dns-01` TXT `_acme-challenge`, `tls-alpn-01` port 443), finalize with a CSR, download the PEM chain; renewals run unattended.
- Clients: `verify` with a CA bundle (or `REQUESTS_CA_BUNDLE`), never `verify=False` outside a lab; serve the full chain to avoid verification failures.
