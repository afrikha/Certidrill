Certificates bind a public key to an identity, so that a client can trust the server it encrypts to. They also blind the SOC: encrypted sessions hide payloads from IDS signatures, and attackers obtain valid certificates too. CCNA Cybersecurity items show a certificate's fields, a TLS handshake in Wireshark or a cipher suite name and ask which component is which, what crosses the network, which key does what, and what an analyst can still see.

<!-- section: symmetric-asymmetric | objectives: 2.10.1 -->
## Symmetric and asymmetric cryptography

| Property | Symmetric | Asymmetric (public key) |
| --- | --- | --- |
| Keys | One shared secret key | A key pair: a public key (shared) and a private key (never shared) |
| Speed | Fast: used for bulk data | Slow: used for small data (keys, signatures) |
| Examples | AES (128, 256), ChaCha20; 3DES and RC4 are obsolete | RSA, Diffie-Hellman, elliptic curve (ECDH, ECDSA, EdDSA) |
| Problem | Distributing the key securely; one key per pair of parties | Proving that a public key belongs to who claims it (solved by certificates) |

Which key for which goal:

| Goal | Operation |
| --- | --- |
| Confidentiality for the recipient | Encrypt with the **recipient's public key**; only the recipient's private key decrypts |
| Authenticity, integrity, non-repudiation | **Sign** a hash of the data with the **sender's private key**; anyone verifies with the sender's public key |
| Integrity only | Hash (SHA-256) or, with a shared key, HMAC |

Protocols combine both (**hybrid encryption**): asymmetric cryptography authenticates the server and establishes a shared secret; symmetric cryptography, much faster, encrypts the session.

> **Exam trap.** A digital signature uses the signer's **private** key, not the recipient's public key, and gives no confidentiality: the signed message is readable by anyone. Encrypting with your own private key proves origin, not secrecy.

<!-- section: pki-trust | objectives: 2.10.1 -->
## PKI, certificate authorities and revocation

A public key infrastructure (PKI) issues, distributes, validates and revokes certificates.

| Component | Role |
| --- | --- |
| Certificate authority (CA) | Verifies identity and signs certificates with its private key |
| Root CA | Self-signed; its certificate is in the clients' trust store; kept offline in enterprise PKIs |
| Intermediate (issuing) CA | Signed by the root; issues end-entity certificates, so the root key stays protected |
| Registration authority (RA) | Verifies requesters' identity for the CA; does not sign |
| End-entity (leaf) certificate | Server, user, device or code-signing certificate |
| Certificate revocation list (CRL) | Signed list of revoked serial numbers, downloaded periodically |
| Online Certificate Status Protocol (OCSP) | Real-time status query for one certificate (good, revoked, unknown); with OCSP stapling, the server attaches a signed OCSP response to the handshake |

To trust a server certificate, the client builds the **chain of trust** from the leaf through each intermediate to a root in its trust store, and checks each certificate: signature valid with the issuer's public key, current date within the validity period, not revoked, name matches (the Subject Alternative Name), key usage allows the purpose, and the issuer has `CA:TRUE` in Basic Constraints. An expired intermediate therefore breaks the path even when the leaf is valid: the server must send a renewed intermediate certificate (one renewed with the same name and key still verifies the existing leaf certificates).

Security impact for the SOC:

- **A valid certificate is not a trusted site.** Phishing and C2 domains use free, automatically issued domain-validated certificates; the padlock only proves that the connection reaches the holder of that domain's key.
- **Self-signed or untrusted certificates** produce browser warnings; users who click through them enable MITM.
- **A stolen private key** lets an attacker impersonate the server or sign malware; the certificate must be revoked and reissued.
- **Certificate Transparency** logs (RFC 6962) record publicly trusted certificates: monitoring them reveals certificates issued for look-alike domains.

<!-- section: certificates-visibility | objectives: 2.10.1 -->
## What crosses the network and what the analyst sees

In a TLS session the **certificate and its public key cross the network**; the **private key never does**. The session keys are never sent in clear either: they are derived on both sides from the key exchange.

| Item | Crosses the network? |
| --- | --- |
| Server certificate (with the public key) | Yes; in clear in TLS 1.2, encrypted in TLS 1.3 |
| Private key | Never |
| Pre-master secret | Only with RSA key transport, encrypted with the server's public key (TLS 1.2 and earlier) |
| Diffie-Hellman public values | Yes, in clear; useless without either side's private value |
| Session (symmetric) keys | Never; derived on both ends |

Visibility consequences:

| Situation | Effect |
| --- | --- |
| HTTPS without inspection | IDS payload signatures and URL filtering by full path fail; NetFlow, IP addresses, the SNI server name and (TLS 1.2) the certificate stay visible |
| TLS 1.3 | Certificate encrypted; only the ClientHello (SNI, offered suites) and ServerHello are readable |
| Encrypted Client Hello (ECH, RFC 9849) | Even the real server name is hidden |
| TLS inspection (decrypting proxy or NGFW) | The device terminates TLS and re-signs the site's certificate with an enterprise CA trusted by managed endpoints; full content becomes visible. Breaks applications that pin certificates; privacy-sensitive categories (health, banking) are usually excluded |

Useful Wireshark display filters: `tls.handshake.type == 1` (ClientHello), `tls.handshake.extensions_server_name` (SNI), `tls.handshake.ciphersuite`, `tls.handshake.certificate`.

> **Exam tip.** With forward-secret key exchange (ECDHE), holding the server's private key does **not** let a passive sensor decrypt captured traffic: decryption needs an inline TLS proxy, or session keys exported by an endpoint.

<!-- section: x509 | objectives: 2.11.2 -->
## X.509 certificates

X.509 version 3 (RFC 5280) is the certificate format of TLS, IPsec, S/MIME and code signing. Main fields, as `openssl x509 -noout -text` prints them:

```text
Certificate:
    Data:
        Version: 3 (0x2)
        Serial Number: 4a:1f:0c:9e:73:2b:55:01
        Signature Algorithm: sha256WithRSAEncryption
        Issuer: C = US, O = Example Corp, CN = Example Issuing CA 1
        Validity
            Not Before: Oct  1 00:00:00 2026 GMT
            Not After : Mar 31 23:59:59 2027 GMT
        Subject: CN = www.example.com
        Subject Public Key Info:
            Public Key Algorithm: id-ecPublicKey
                Public-Key: (256 bit)
        X509v3 extensions:
            X509v3 Key Usage: critical
                Digital Signature
            X509v3 Extended Key Usage:
                TLS Web Server Authentication
            X509v3 Basic Constraints: critical
                CA:FALSE
            X509v3 Subject Alternative Name:
                DNS:www.example.com, DNS:example.com
            X509v3 CRL Distribution Points:
                Full Name:
                  URI:http://pki.example.com/issuing-ca1.crl
            Authority Information Access:
                OCSP - URI:http://ocsp.example.com
```

| Field | Meaning |
| --- | --- |
| Version | 3 (encoded as 2) when extensions are present |
| Serial number | Unique per issuing CA; the value a CRL lists when revoked |
| Signature algorithm | How the CA signed the certificate (hash + public key algorithm) |
| Issuer | Distinguished name of the CA that signed it |
| Validity | Not Before and Not After dates |
| Subject | Distinguished name of the holder |
| Subject Public Key Info | The holder's public key and its algorithm (never the private key) |
| Subject Alternative Name (SAN) | DNS names and IP addresses the certificate is valid for; clients match the host name here |
| Key Usage, Extended Key Usage | Allowed purposes (digital signature, key encipherment; server authentication, client authentication, code signing, email protection) |
| Basic Constraints | `CA:TRUE` for a CA certificate, `CA:FALSE` for a leaf |
| CRL Distribution Points, Authority Information Access | Where to check revocation (CRL URL, OCSP responder) and download the issuer's certificate |

The CA's signature covers all these fields: changing any of them invalidates the certificate. A self-signed certificate has Issuer equal to Subject.

> **Exam trap.** The certificate contains the **public** key and is signed with the **issuer's** private key, not the subject's. And a certificate whose SAN does not list the host name is a name mismatch even if the CN looks right.

<!-- section: protocol-versions | objectives: 2.11.4 -->
## Protocol versions

| Version | Status |
| --- | --- |
| SSL 2.0 | Prohibited (RFC 6176) |
| SSL 3.0 | Deprecated (RFC 7568); vulnerable to POODLE |
| TLS 1.0, TLS 1.1 | Deprecated (RFC 8996, 2021) |
| TLS 1.2 (RFC 5246) | Acceptable with AEAD cipher suites and ephemeral key exchange |
| TLS 1.3 (RFC 9846, July 2026, which replaces RFC 8446) | Current; removes static RSA and static DH key exchange and all non-AEAD ciphers; always forward secret; handshake encrypted after the ServerHello |

The client offers its versions in the ClientHello and the server chooses. In a TLS 1.3 capture, the ClientHello's legacy version field reads TLS 1.2 (`0x0303`) for compatibility: the real offer is in the `supported_versions` extension (`0x0304` = TLS 1.3), and the ServerHello's `supported_versions` shows the version chosen. A **downgrade attack** forces both sides to an older, weaker version; TLS 1.3 includes protection against it. RFC 9846 also obsoletes RFC 5246 and RFC 8422 (the TLS 1.2 elliptic curve suites) and forbids negotiating TLS 1.0 and 1.1; an older document that cites RFC 8446 for TLS 1.3 describes the same protocol version.

> **Exam tip.** An alert for a server negotiating SSL 3.0, TLS 1.0 or TLS 1.1 is a configuration vulnerability (weak protocol), not proof of an attack. Read the version from `supported_versions`, not from the record header.

<!-- section: key-exchange | objectives: 2.11.3 -->
## Key exchange

The key exchange lets client and server agree on the session secret over an untrusted network.

| Method | How | Forward secrecy | Where |
| --- | --- | --- | --- |
| RSA key transport | Client encrypts a pre-master secret with the server's RSA public key | **No**: anyone with the server's private key can decrypt recorded sessions | TLS 1.2 and earlier; removed in TLS 1.3 |
| Static DH or ECDH (`TLS_DH_RSA_...`, `TLS_ECDH_ECDSA_...`: no E) | The server's DH value is fixed in its certificate | **No**: the server side is not ephemeral | TLS 1.2 and earlier; removed in TLS 1.3 |
| DHE (ephemeral Diffie-Hellman) | New DH values per session, signed by the server's key | Yes | TLS 1.2, TLS 1.3 |
| ECDHE (ephemeral elliptic curve DH) | Same, on elliptic curves (X25519, P-256); faster | Yes | TLS 1.2, TLS 1.3 (most common) |
| PSK | Pre-shared key or session resumption ticket | Only when combined with (EC)DHE | TLS 1.3 resumption, IoT |

**Perfect forward secrecy (PFS)**: compromise of the long-term private key does not expose past sessions, because each session's secret came from ephemeral values that were discarded. Diffie-Hellman alone does not authenticate the peer (an attacker in the middle could run two exchanges): the server signs its values with the private key of its certificate.

<!-- section: cipher-suites | objectives: 2.11.1 -->
## Cipher suites

A cipher suite names the algorithms of a TLS session. The client offers a list in the ClientHello; the server picks one and returns it in the ServerHello.

TLS 1.2 suite names carry four components:

```text
TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
    ECDHE        key exchange (ephemeral elliptic curve Diffie-Hellman)
    RSA          authentication (the certificate's key type)
    AES_256_GCM  bulk encryption (AES, 256-bit key, Galois/Counter Mode, AEAD)
    SHA384       hash for the pseudorandom function (MAC with older CBC suites)
```

TLS 1.3 suites name only the AEAD cipher and the hash, because key exchange (`supported_groups`, `key_share` extensions) and authentication (`signature_algorithms`) are negotiated separately. RFC 9846 defines `TLS_AES_128_GCM_SHA256`, `TLS_AES_256_GCM_SHA384`, `TLS_CHACHA20_POLY1305_SHA256`, `TLS_AES_128_CCM_SHA256` and `TLS_AES_128_CCM_8_SHA256`.

| Weak element in a suite name | Problem |
| --- | --- |
| `NULL` | No encryption |
| `anon` (`DH_anon`) | No authentication: trivial MITM |
| `RC4` | Broken stream cipher, prohibited in TLS (RFC 7465) |
| `DES`, `3DES` | Short key or 64-bit block |
| `MD5`, `SHA` (SHA-1) as MAC with `CBC` | Legacy constructions; prefer AEAD (GCM, CCM, ChaCha20-Poly1305) |
| `RSA` as the key exchange (`TLS_RSA_WITH_...`), or `DH`/`ECDH` without the E | No forward secrecy |

> **Exam trap.** In `TLS_ECDHE_RSA_WITH_...`, RSA is the **authentication** (signature) algorithm, not the key exchange: the key exchange is ECDHE and the suite is forward secret. In `TLS_RSA_WITH_AES_128_GCM_SHA256`, RSA does both, and there is no forward secrecy.

<!-- section: pkcs | objectives: 2.11.5 -->
## PKCS standards and certificate files

The Public-Key Cryptography Standards (PKCS), from RSA Laboratories, are now mostly published as RFCs.

| Standard | Defines | Seen as |
| --- | --- | --- |
| PKCS #1 (RFC 8017) | RSA cryptography: key format, encryption and signature schemes | `BEGIN RSA PRIVATE KEY` PEM files |
| PKCS #3 | Diffie-Hellman key agreement | DH parameters |
| PKCS #5 (RFC 8018) | Password-based cryptography (PBKDF2) | Deriving keys from passwords |
| PKCS #7 (RFC 2315; CMS, RFC 5652) | Signed and encrypted messages; certificate bundles | `.p7b`, `.p7c` files: certificates and chains, **no private key**; S/MIME |
| PKCS #8 (RFC 5208, RFC 5958) | Private key information syntax, optionally encrypted | `BEGIN PRIVATE KEY` or `BEGIN ENCRYPTED PRIVATE KEY` |
| PKCS #10 (RFC 2986) | Certification request (CSR): subject and public key, signed with the requester's private key | `.csr` file sent to the CA |
| PKCS #11 | Cryptographic token interface (API) | Smart cards, hardware security modules (HSMs) |
| PKCS #12 (RFC 7292) | Personal information exchange: certificate **with its private key**, password-protected | `.pfx`, `.p12` |

Other encodings: **DER** is binary; **PEM** is Base64 DER between `-----BEGIN CERTIFICATE-----` and `-----END CERTIFICATE-----` lines (`.pem` files; `.crt` and `.cer` files can be either).

> **Exam trap.** A CSR (PKCS #10) contains the public key, never the private key; the private key stays on the requester. A `.pfx`/`.p12` file found on a file share or in an email is a security incident (exportable private key), a `.p7b` file is not.

<!-- section: key-points -->
## Key points

- Symmetric (AES, ChaCha20) encrypts bulk data; asymmetric (RSA, ECC) authenticates and exchanges keys. Encrypt with the recipient's public key; sign with your own private key.
- PKI: root CA (self-signed, in the trust store), intermediate CA, leaf; revocation by CRL or OCSP (stapling). Chain validation checks signature, dates, revocation, SAN name, usage, basic constraints.
- The certificate and public key cross the network; private keys and session keys never do. TLS 1.3 encrypts the certificate; ECH (RFC 9849) hides the server name.
- X.509 v3: version, serial, signature algorithm, issuer, validity, subject, public key, extensions (SAN, Key Usage, EKU, Basic Constraints, CRL DP, AIA).
- SSL 2.0/3.0, TLS 1.0/1.1 are deprecated; TLS 1.2 and 1.3 are current. TLS 1.3 shows `0x0303` in the legacy field and the real version in `supported_versions`.
- ECDHE and DHE give forward secrecy; RSA key transport and static DH/ECDH do not and are gone from TLS 1.3 (RFC 9846, which replaced RFC 8446 in July 2026). TLS 1.2 suite = key exchange, authentication, cipher, hash; TLS 1.3 suite = AEAD cipher + hash.
- PKCS #1 RSA, #7 certificate bundles (no private key), #8 private key, #10 CSR, #11 token API, #12 certificate with private key (`.pfx`, `.p12`).
