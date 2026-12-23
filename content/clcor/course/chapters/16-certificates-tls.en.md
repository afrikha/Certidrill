"The trunk is down since this morning" is often a certificate story. A certificate expired, was renewed without its chain, or carries the wrong name. Each fault stops the TLS handshake at a precise place, and the message that ends the handshake tells you which side to repair. This chapter covers objective 1.4.2, X.509 certificates, and objective 1.4.4, the TCP and TLS handshake, for Unified CM 15, CUBE and Expressway. The role of each protection is in chapter 15.

<!-- section: certificate-fields | objectives: 1.4.2 -->
## What to read in a certificate

An **X.509 certificate** links a name to a public key, and an authority signs this link. Display it with OpenSSL before you guess:

```bash
openssl x509 -in cube1.pem -noout -subject -issuer -dates -ext subjectAltName,extendedKeyUsage
```

```text
subject=O = Example Corp, CN = cube1.example.com
issuer=O = Example Corp, CN = Example Issuing CA
notBefore=Dec 23 05:52:32 2026 GMT
notAfter=Dec 22 05:52:32 2028 GMT
X509v3 Subject Alternative Name:
    DNS:cube1.example.com
X509v3 Extended Key Usage:
    TLS Web Server Authentication
```

The side that receives a certificate makes four checks. All four must succeed:

| Check | Field | Typical fault |
| --- | --- | --- |
| **Chain** | Issuer, signature | The CA isn't in the trust store, or an intermediate CA is missing |
| **Time** | notBefore, notAfter | Expired certificate, or a wrong clock on a healthy one |
| **Name** | Subject (CN), Subject Alternative Name (SAN) | The connection uses an IP address or another name |
| **Purpose** | Key usage, extended key usage (EKU) | Certificate for servers only, used by a client |

The certificate above passes as a **server** certificate. If this router opens a connection where the other side also asks for its certificate, it plays the client. The EKU has no *TLS Web Client Authentication*, so a strict peer refuses it. This matters in collaboration, because most trunks use **mutual TLS**, and each side can be the client for one call and the server for the next. Recent updates of Unified CM and IOS XE can use two certificates, one for each role.

> **Exam trap.** The clock is part of the certificate check. If a server's date is wrong by some years, all its peers seem to have expired or future certificates. Repair NTP first and don't renew anything.

<!-- section: stores | objectives: 1.4.2 -->
## Where certificates and trust live

Each product separates **its own** certificates (identity) from those that it **trusts**. A Unified CM node has several identities, one per service:

| Certificate | Used for |
| --- | --- |
| **tomcat** | Web pages, web services and APIs; SIP lines in SIP OAuth mode |
| **CallManager** | SIP trunks and phones over TLS, TFTP |
| **CAPF** | Signs the LSC certificates of phones |
| **TVS** | Confirms unknown certificates for phones |
| **ipsec** | IPsec connections |
| **ITLRecovery** | Signs the ITL and CTL files; can sign SAML messages |

The matching trust stores have the suffix **-trust**. Most questions need two of them: `CallManager-trust` for a SIP trunk or a secure phone, `tomcat-trust` for web and API connections.

| Product | Identity | Trust |
| --- | --- | --- |
| Unified CM | Certificate per service | `CallManager-trust`, `tomcat-trust`... |
| CUBE | Trustpoint with a key pair and a certificate | Trustpoint that contains the CA certificate |
| Expressway | One server certificate | Trusted CA list, on **each** peer of a cluster |

On CUBE, a **trustpoint** is a named object that holds a CA certificate and, when needed, the router's own certificate. This line chooses the identity for SIP:

```text
sip-ua
 crypto signaling default trustpoint CUBE-ID
```

> **Exam trap.** A new certificate for CUBE, signed by a new CA, is installed on CUBE. Unified CM now refuses the trunk. The repair is on **Unified CM**: the new CA certificate goes into `CallManager-trust`, not `tomcat-trust`. To trust someone, you install the CA of the **other** side.

<!-- section: renewal | objectives: 1.4.2 -->
## Installing and renewing without an outage

For a certificate signed by a CA, the order on Unified CM is fixed:

1. Generate a **certificate signing request (CSR)** on the server. The private key never leaves it. A new CSR replaces the previous one, so a certificate made from the old CSR no longer matches.
2. Have the CA sign it, with the names and the EKU that you need.
3. Upload the **root** CA certificate to the trust store, then the **intermediate** CA certificates.
4. Upload the signed certificate as identity.
5. **Restart the services** that use it: Cisco Tomcat after the tomcat certificate, for example. Until then, the old certificate can stay in use.

A **multi-server certificate** contains the names of all the nodes in its SAN field, so one certificate serves the whole cluster. After adding a node, create it again. Unified CM doesn't support wildcard certificates such as `*.example.com`. Two CA certificates with the same subject can't stay in one trust store: the newer replaces the older.

The service that fails names the expired certificate. With **tomcat**, browsers show a warning and phones lose services over HTTPS, such as the corporate directory. With **CallManager**, authenticated and encrypted phones don't register and TLS trunks fail, but non-secure phones keep working.

Two precautions for phones. Renew **one certificate at a time**, wait until the phones are registered again, then continue. Start with CallManager and finish with TVS: during the change, TVS confirms the new CallManager certificate to the phones (chapter 15). In mixed mode, run `utils ctl update CTLFile` after a change of the CallManager certificate, then reset the phones.

After a change of the tomcat certificate, look at single sign-on too: the identity provider may need new metadata (chapter 17). The **Cisco Certificate Expiry Monitor** service sends an email before the date. Use it.

<!-- section: handshake | objectives: 1.4.4 -->
## The connection, step by step

SIP over TLS normally uses TCP port **5061**. First TCP, then TLS, then SIP: a fault at one level hides the next levels. The complete mutual handshake, with CUBE as the client:

```text
CUBE                                   Unified CM
TCP SYN                   ----------->
                          <-----------  SYN, ACK
ACK                       ----------->
ClientHello               ----------->  versions, cipher suites
                          <-----------  ServerHello: the choice
                          <-----------  Certificate (Unified CM)
                          <-----------  CertificateRequest
Certificate (CUBE)        ----------->
CertificateVerify         ----------->  proof of the private key
Finished                  <---------->  Finished
SIP in Application Data   <---------->
```

- **ClientHello** proposes TLS versions and cipher suites. **ServerHello** chooses one of each.
- **CertificateRequest** is the sign of **mutual** TLS. Without it, only the server is checked, as on a web site.
- After **Finished**, a capture shows *Application Data*: the session is established, and the SIP messages inside are unreadable.

The table compares the two versions in use. The order of some messages also changes in TLS 1.3.

| | TLS 1.2 | TLS 1.3 |
| --- | --- | --- |
| Certificates in a capture | Readable | **Encrypted**, like everything after ServerHello |
| Alert about a certificate | Readable during the handshake | Usually hidden: use the logs of the two devices |
| Suites without encryption (*Authenticated* mode) | Possible | Not available: with a minimum version of 1.3, trunks in this mode no longer connect |

<!-- section: failure-point | objectives: 1.4.4 -->
## Where did it stop?

Find the last message of the exchange. It gives the level of the fault.

| Last thing seen | Meaning | Check |
| --- | --- | --- |
| SYN, SYN, SYN | No answer | Routing, firewall on 5061, address |
| SYN, then RST | Host reached, port closed | Service stopped, wrong port, TLS not enabled there |
| ClientHello, then an alert | No common version or suite | Minimum TLS version, cipher lists |
| Certificate, then an alert | Certificate refused | The four checks |
| Handshake complete, then a SIP error | TLS is good | SIP: trunk, number, authorization |

An **alert** is the message that closes a failed handshake. **The side that sends it is the side that didn't accept something.** The defined names are clear:

| Alert | Reason |
| --- | --- |
| `protocol_version` | TLS version refused |
| `handshake_failure` | No acceptable set of parameters, for example no common suite |
| `unknown_ca` | The sender doesn't know the CA that signed the certificate received |
| `certificate_expired` | Expired, or not valid yet for the sender's clock |
| `bad_certificate` | Damaged certificate, or a signature that isn't correct |
| `certificate_required` | TLS 1.3: the server asked for a client certificate and got none |

Example: the capture shows `unknown_ca` sent **by Unified CM** to CUBE. Unified CM didn't recognize the CA of CUBE's certificate. Install this CA in `CallManager-trust` on Unified CM and restart the Cisco CallManager service. If CUBE had sent the alert, the CA of Unified CM would be missing in a trustpoint of CUBE.

> **Exam trap.** `unknown_ca` doesn't mean that the certificate is false or expired. The usual repair is to add a CA certificate to the trust store of the alert's **sender**, not to renew the certificate.

<!-- section: name-check | objectives: 1.4.2, 1.4.4 -->
## The name check, product by product

A valid chain isn't enough: any server with a certificate from the same CA would be accepted. Each product compares a name in its own way:

| Product | Expected name | Compared with |
| --- | --- | --- |
| Unified CM SIP trunk | Certificate subject or SAN in the **SIP trunk security profile** | The certificate of the peer |
| Expressway zone | **TLS verify subject name** | The **SAN**, not the CN |
| CUBE | `cn-san validate` in a TLS profile | CN and SAN |

Consequences:

- CUBE receives a new certificate with another name. The chain is good, but Unified CM refuses calls until the profile contains the new name.
- In Unified CM, two trunks can't use the same certificate name with the same incoming port.
- Expressway-C finds Unified CM by **FQDN**, not by IP address, when it verifies certificates: the address isn't in the certificate.

<!-- section: tools | objectives: 1.4.2, 1.4.4 -->
## Tools

| Place | Command | Gives |
| --- | --- | --- |
| Any computer | `openssl s_client -connect cube1.example.com:5061 -showcerts` | The chain really sent, the version, the suite |
| Unified CM | `utils network capture eth0 file packets count 100000 size all host ip 192.0.2.10` | A capture for Wireshark |
| CUBE | `show sip-ua connections tcp tls detail` | Connections, handshake failures as client and as server |
| CUBE | `show crypto pki certificates` | Certificates and dates of the trustpoints |

This test uses a computer that trusts the root CA:

```text
Certificate chain
 0 s:O = Example Corp, CN = cube1.example.com
   i:O = Example Corp, CN = Example Issuing CA
---
Verify return code: 21 (unable to verify the first certificate)
```

The server sent only its own certificate (number 0). The intermediate CA, *Example Issuing CA*, is missing, and the computer can't build the path to the root. The repair is to install the intermediate certificate, not to replace the server certificate. Compare serial number and dates with those in the administration page too: if they differ, the service hasn't been restarted.

<!-- section: key-points -->
## Key points

- Four checks: chain, time, name, purpose. A wrong clock looks like an expired certificate.
- Install the CA of the other side in your trust store: `CallManager-trust` for SIP trunks, `tomcat-trust` for web connections.
- Order: CSR, root, intermediate, identity, restart of the service. One certificate at a time.
- Mutual TLS: the server sends a CertificateRequest, and the client certificate needs the client purpose.
- No SYN-ACK: network. Alert after ClientHello: version or suite. Alert after Certificate: the certificate.
- The sender of the alert refused something. `unknown_ca`: add a CA to the sender's trust store.
- TLS 1.3 hides certificates in a capture; use logs and `openssl s_client`.
