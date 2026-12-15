Topic 1.5 lists the cryptography a security engineer must be able to describe: hashing, encryption, PKI, SSL and TLS, QUIC and MASQUE, IPsec with NAT traversal, preshared keys versus certificates, and post-quantum cryptography. Exam items give a requirement (integrity, non-repudiation, a tunnel through NAT, a quantum-safe migration) and ask which mechanism, protocol, port or version meets it. VPN deployment types are in chapter 14.

<!-- section: hashing-encryption | objectives: 1.5.1 -->
## Hashing, encryption and signatures

Each mechanism answers one security goal:

| Goal | Mechanism | Key |
| --- | --- | --- |
| Integrity (was it changed?) | Hash (SHA-256, SHA-384, SHA-3) | None |
| Integrity and origin between two parties | HMAC (keyed hash, for example HMAC-SHA-256) | Shared secret |
| Confidentiality | Symmetric encryption (AES) | Shared secret |
| Key establishment over an untrusted network | Diffie-Hellman, ECDH, RSA key transport, ML-KEM | Public and private key pair |
| Origin, integrity and non-repudiation | Digital signature (RSA, ECDSA, ML-DSA) | Signer's private key; anyone verifies with the public key |

**Hashing** maps any input to a fixed-size digest; a good hash is one-way and collision-resistant. It has no key, so it cannot be "decrypted", and alone it does not prove who sent the data (an attacker who changes the data recomputes the hash): protocols use an HMAC or a signature. Passwords are stored with salted, adaptive hash functions that have a work factor (Argon2, scrypt, PBKDF2), not with a plain fast hash.

**Symmetric encryption** uses one key to encrypt and decrypt; it is fast and protects bulk data. AES (128-, 192- or 256-bit keys) is the standard; AES-GCM is an AEAD mode that encrypts and authenticates in one operation. The hard part is distributing the key.

**Asymmetric cryptography** uses a key pair: what one key does, only the other undoes. It solves key distribution: Diffie-Hellman lets two peers derive a shared secret over an open network, and the result feeds symmetric encryption. **Forward secrecy** comes from ephemeral (per-session) Diffie-Hellman keys: stealing a server's long-term private key later does not decrypt sessions recorded earlier.

| Category in Cisco's Next Generation Cryptography guidance | Examples |
| --- | --- |
| Avoid | DES, RC4, MD5; DH, RSA and DSA with 768- or 1024-bit keys; IKE DH groups 1, 2 and 5 |
| Legacy (phase out) | 3DES, SHA-1, HMAC-MD5 |
| Next Generation Encryption | AES-GCM 256, SHA-256, SHA-384, SHA-512, HMAC-SHA-256, 384-bit ECDH and ECDSA |

> **Exam trap.** Hashing is not encryption: it has no key and cannot be reversed. Encryption alone does not prove origin: anyone with the shared key could have produced the ciphertext. Non-repudiation needs a signature made with a private key that only one party holds.

<!-- section: pki-certificates | objectives: 1.5.1 -->
## PKI, certificates and certificate-based authorization

A **public key infrastructure** binds public keys to identities. A **certificate authority (CA)** signs X.509 certificates that contain a subject name, a public key, a validity period, extensions and the issuer. Trust is a chain: the device trusts a root CA (a trust anchor installed in advance), the root signs intermediate CAs, an intermediate signs the end-entity certificate. Validation checks the chain up to a trusted root, the validity dates, the expected name or usage, and revocation.

**Revocation.** A certificate revoked before its expiry (compromised key, decommissioned device) must be refused:

| Method | How it works | Trade-off |
| --- | --- | --- |
| CRL | The CA publishes a signed list of revoked certificates, which the device downloads from the CRL distribution point and caches | A cached CRL can be older than the revocation, so a revoked certificate may still pass |
| OCSP | The device asks an OCSP responder for the status of one certificate, with a nonce | Real-time answer and less bandwidth, but the responder must be reachable |

On IOS XE the trustpoint command `revocation-check` takes `crl` (the default), `ocsp` or `none`, in the order listed; a later method is used only if the previous one returns an error. If no method can get an answer, the peer's certificate is rejected, unless `none` is configured, which always accepts it.

**Preshared key versus certificates.** Both authenticate IKE peers:

| | Preshared key | Certificates (RSA or ECDSA signatures) |
| --- | --- | --- |
| Scale | Poor: N sites need many keys; a leaked key exposes every tunnel that shares it | Good: a new site needs only its own certificate |
| Revocation | Change the key everywhere it is used | Revoke one certificate |
| Weakness | A key derived from a user-chosen password is insecure (RFC 7296) | Expired certificate, wrong time on the device, unreachable CRL |

**Certificate-based authorization** goes one step further: the certificate does not only prove who the peer is, its fields decide what the peer gets. On IOS XE, a certificate map can match fields such as the subject name, and an IKEv2 profile selects peers with `match certificate`; an IKEv2 profile must contain a `match identity` or a `match certificate` statement, otherwise it is incomplete and not used. In network access, ISE authorization rules can use certificate attributes after an EAP-TLS authentication (chapter 62).

```text
R1(config)# crypto ikev2 profile PROF-HQ
R1(config-ikev2-profile)# match identity remote address 198.51.100.2 255.255.255.255
R1(config-ikev2-profile)# authentication local rsa-sig
R1(config-ikev2-profile)# authentication remote rsa-sig
R1(config-ikev2-profile)# pki trustpoint CA-EXAMPLE
```

Both sides authenticate with certificates under the trustpoint `CA-EXAMPLE`. A profile accepts one local but several remote authentication methods, and the directions may differ (`authentication local pre-share` with `authentication remote rsa-sig`).

> **Exam trap.** Certificate authentication fails silently when the clock is wrong: a device without NTP may see a valid certificate as not yet valid or expired. Time synchronization is a PKI prerequisite.

<!-- section: ssl-tls | objectives: 1.5.1 -->
## SSL and TLS

SSL is the ancestor of TLS and is no longer acceptable: SSL 2.0 is prohibited (RFC 6176) and RFC 7568 states "SSLv3 MUST NOT be used". RFC 8996 (March 2021) deprecated TLS 1.0 and TLS 1.1. The acceptable versions are TLS 1.2 and TLS 1.3. "SSL" survives as a name (SSL VPN, SSL decryption) for what is TLS on the wire.

TLS 1.3 is specified today by **RFC 9846** (July 2026), which obsoletes RFC 8446. Its differences from TLS 1.2:

| TLS 1.3 change | Consequence |
| --- | --- |
| Static RSA and static Diffie-Hellman key exchange removed | Every public-key exchange provides forward secrecy |
| Only AEAD algorithms; legacy symmetric algorithms, compression, DSA and custom DHE groups removed | Fewer, stronger cipher suites; an application must implement `TLS_AES_128_GCM_SHA256` and should implement `TLS_AES_256_GCM_SHA384` and `TLS_CHACHA20_POLY1305_SHA256` |
| Cipher suites no longer name the key exchange and authentication | Key exchange and signature algorithms are negotiated separately |
| All handshake messages after the ServerHello are encrypted | The server certificate is no longer visible to a passive observer |
| Full handshake in one round trip, plus an optional 0-RTT mode | 0-RTT (early) data is not forward secret and can be replayed: clients may send only data that is safe to replay |

> **Exam trap.** Because the server certificate is encrypted in TLS 1.3, a passive device can no longer read it from the handshake. Inspection of TLS 1.3 content requires active decryption (a proxy that terminates the session), which is the FTD decryption policy of chapter 25.

<!-- section: quic-masque | objectives: 1.5.1 -->
## QUIC and MASQUE

**QUIC** (RFC 9000, May 2021) is a multiplexed, secure transport carried in UDP datagrams. It integrates the TLS 1.3 handshake (RFC 9001: clients must not offer TLS versions older than 1.3), but carries the handshake in its own frames and protects its packets itself. Several streams share one connection, and connection IDs let a client keep its connection when its address changes (connection migration). HTTP/3 runs over QUIC, normally on UDP port 443.

Tools built for TCP may not see or proxy QUIC. For a secure web gateway client that does not support UDP, Cisco documents blocking QUIC on the firewall: UDP port 443, or the application name where the firewall inspects Layer 7.

**MASQUE** (Multiplexed Application Substrate over QUIC Encryption) is the IETF work that tunnels traffic through an HTTP proxy, typically over HTTP/3 and QUIC:

| Specification | Upgrade token | Carries |
| --- | --- | --- |
| RFC 9298 Proxying UDP in HTTP (August 2022) | `connect-udp` | UDP flows to a target host and port |
| RFC 9484 Proxying IP in HTTP (October 2023) | `connect-ip` | Full IP packets: remote access VPN (full or split tunnel) and site-to-site use cases |

Both use HTTP Extended CONNECT over HTTP/3 or HTTP/2 (or an Upgrade over HTTP/1.1), and must run over TLS or QUIC. Cisco's data sheet states that Cisco Secure Access "utilizes QUIC and MASQUE protocols for faster transit" (Secure Access and its zero trust access are in chapter 41).

> **Exam tip.** QUIC is a transport (UDP plus integrated TLS 1.3); MASQUE is a tunneling method that uses HTTP proxying, usually over QUIC. A VPN or ZTNA client built on MASQUE looks like HTTPS traffic on port 443.

<!-- section: ipsec-nat-t | objectives: 1.5.1 -->
## IPsec and NAT traversal

IPsec (RFC 4301) protects IP packets with two protocols: **ESP** (IP protocol 50) provides confidentiality, integrity and data origin authentication; **AH** (IP protocol 51) provides integrity and origin authentication only, including parts of the outer IP header. **Tunnel mode** wraps the whole original packet in a new IP header (gateway-to-gateway VPNs); **transport mode** protects the payload and keeps the original header (host-to-host, or GRE between two routers).

**IKE** negotiates the security associations and keys and authenticates the peers on UDP 500. IKEv1 uses phase 1 (main mode, six messages, or aggressive mode) then phase 2 (quick mode); IKEv2 (RFC 7296) needs four messages, `IKE_SA_INIT` and `IKE_AUTH`, to create the IKE SA and the first child SA.

**NAT traversal (NAT-T) for IPv4.** ESP has no ports, so a NAT device that translates many hosts to one address (PAT) cannot track it, and AH breaks because NAT changes the header it protects. NAT-T encapsulates ESP in UDP:

| Step | IKEv1 (RFC 3947) | IKEv2 (RFC 7296) |
| --- | --- | --- |
| Support detected | Vendor ID payloads in the first two messages | Built into the protocol |
| NAT detected | NAT-D payloads (hashes of addresses and ports) in main mode messages 3 and 4 | `NAT_DETECTION_SOURCE_IP` and `NAT_DETECTION_DESTINATION_IP` notifications in `IKE_SA_INIT` |
| Port change | Initiator moves to UDP 4500 when it sends its ID payload (message 5) | All later IKE and ESP packets of the SA use UDP 4500 |

UDP encapsulation is defined by RFC 3948: IKE and ESP share UDP 4500, so one NAT mapping serves both; IKE packets on port 4500 start with a four-byte non-ESP marker of zeros, which tells them apart from ESP; one-byte NAT-keepalive packets (0xFF) keep the NAT mapping open. AH is not supported through NAT.

> **Exam trap.** A firewall in front of an IPsec peer must permit UDP 500 and ESP, and UDP 4500 as soon as a NAT is on the path. Once NAT is detected, IKE itself moves to UDP 4500 (IKEv1 from main mode message 5, IKEv2 from `IKE_AUTH`), so a blocked UDP 4500 makes phase 1 (`IKE_AUTH`) fail after the first exchange: it is not a "phase 1 up, no traffic" symptom.

<!-- section: post-quantum | objectives: 1.5.1 -->
## Post-quantum cryptography

A large quantum computer would break RSA, Diffie-Hellman and elliptic-curve algorithms; symmetric algorithms and hashes are far less affected, and Cisco's guidance notes that AES-256, SHA-384 and SHA-512 are believed to have post-quantum security. The urgency comes from "harvest now, decrypt later" (chapter 11), so key establishment is migrated first.

| Standard (NIST, August 13, 2024) | Algorithm | Replaces |
| --- | --- | --- |
| FIPS 203 | ML-KEM, Module-Lattice-Based Key-Encapsulation Mechanism (from CRYSTALS-KYBER) | Diffie-Hellman, ECDH, RSA key transport |
| FIPS 204 | ML-DSA, Module-Lattice-Based Digital Signature Algorithm | RSA, ECDSA, EdDSA signatures |
| FIPS 205 | SLH-DSA, Stateless Hash-Based Signature Algorithm | Same, based only on hash functions |

NIST also selected HQC as an alternative KEM and is developing a signature standard derived from FALCON. NIST IR 8547 (October 2026) deprecates quantum-vulnerable public-key algorithms after 2030 and disallows them after 2035.

**Hybrid key exchange** combines a classical exchange with ML-KEM, so the session stays secure if either one holds. In TLS 1.3, RFC 10024 (August 2026) defines `X25519MLKEM768`, `SecP256r1MLKEM768` and `SecP384r1MLKEM1024`. In IKEv2, RFC 9370 allows multiple key exchanges for one SA (with the `IKE_INTERMEDIATE` exchange).

**On Cisco routers:**
- **Postquantum preshared keys (PPK)**, RFC 8784: a high-entropy PPK is mixed into the IKEv2 key derivation, so a quantum attacker who breaks the Diffie-Hellman exchange still cannot derive the IPsec keys. IOS XE supports manual PPKs (`ppk manual` in the IKEv2 keyring, with `required` to forbid fallback to a normal session) and dynamic PPKs obtained from an external key source through Cisco Secure Key Integration Protocol (SKIP). Cisco lists FlexVPN and DMVPN as supported, GETVPN as excluded.
- **ML-KEM in IKEv2**: Cisco's Quantum-Ready Migration Guide (IOS XE 26.1.1, Cisco 8000 Series Secure Routers) adds an ML-KEM parameter set to the IKEv2 proposal next to a classical group, in a hybrid exchange; its example line is `pqc mlkem1024 optional`, where `optional` lets PQC and classical spokes coexist on one hub during a migration.

> **Exam tip.** PPK protects IKEv2 and IPsec against future decryption without new public-key algorithms; ML-KEM replaces the vulnerable key exchange itself. Signatures can migrate later than key exchange, because a signature only has to resist the attacker at the moment it is verified.

<!-- section: key-points -->
## Key points

- Hash: integrity, no key, one-way; HMAC: integrity and origin with a shared key; AES-GCM: confidentiality and integrity (AEAD); signature: origin and non-repudiation with a private key.
- PKI: chain to a trusted root, validity, revocation (CRL cached, default on IOS XE; OCSP real time). Certificates scale and revoke individually; preshared keys do not.
- SSL 2.0 and 3.0, TLS 1.0 and 1.1 are deprecated; TLS 1.3 (RFC 9846): forward secrecy always, AEAD only, encrypted handshake after ServerHello, 0-RTT replayable.
- QUIC: UDP, TLS 1.3 built in, HTTP/3; MASQUE: `connect-udp` (RFC 9298), `connect-ip` (RFC 9484); Cisco Secure Access uses QUIC and MASQUE.
- IPsec: ESP 50 (encrypts), AH 51 (no NAT); IKE UDP 500; NAT-T moves IKE and ESP to UDP 4500 with a non-ESP marker and keepalives.
- PQC: FIPS 203 ML-KEM, FIPS 204 ML-DSA, FIPS 205 SLH-DSA; hybrid key exchange in TLS (`X25519MLKEM768`) and IKEv2 (RFC 9370); IOS XE PPK (RFC 8784, SKIP) and ML-KEM proposals.
