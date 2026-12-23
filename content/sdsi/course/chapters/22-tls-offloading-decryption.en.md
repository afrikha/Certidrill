The exam topics say "SSL offloading" and "SSL decryption". The protocol in use today is TLS; "SSL" remains as a habit of language. The two terms name different goals. **Offloading** ends the clients' TLS session in front of your own servers, to relieve them and to read the requests. **Decryption** opens a session on a security device in order to inspect it, then usually encrypts it again. This chapter decides where TLS ends, what is in clear text after that point, and what must stay closed. Chapters 21, 23 and 110 rely on this decision.

<!-- section: where-tls-ends | objectives: 2.1.2 -->
## Four places where TLS can end

A device that ends TLS creates **two separate connections**: it is the server for the client, and a client for the real server. The security of TLS applies to each connection alone. What happens between the two, inside the device, is outside its protection.

| Design | From the client | Behind the device | Who can read the data |
| --- | --- | --- | --- |
| **Offloading** (termination) | TLS to the load balancer | **Clear text** to the servers | The device and anybody on the internal path |
| **Re-encryption** (bridging) | TLS to the device | A **second TLS session** to the servers | The device and the servers |
| **Passthrough** | TLS to the server, unopened | The same session | The server only |
| **Offloading, then an encrypted tunnel** | TLS to the device | Clear text inside a tunnel to the server zone | The device, and the systems behind the tunnel's end |

Each design meets a different requirement:

- **Offloading** centralizes certificates, reduces the work of the servers, and lets the load balancer route on the URL. A web application firewall (WAF) can read the request.
- **Re-encryption** keeps those benefits and protects the internal path. It costs a second encryption and certificates on the servers.
- **Passthrough** is the only one that meets "no intermediate device may read the data". The price: no WAF and no routing on the URL in front of the server.

> **Exam trap.** "Traffic is encrypted from the browser to the load balancer" doesn't meet "encrypted in transit everywhere". After offloading, the internal segment is readable. "End-to-end" in a strict sense means passthrough; many products also use the phrase for re-encryption. Read what the stem says about **who may read the data**.

<!-- section: offloading-consequences | objectives: 2.1.2 -->
## What offloading changes for the application

- **The client's address disappears.** The server sees the address of the load balancer. The proxy can add a header with the original address, but any client can write that header too. The proxy must remove what it receives and write its own value, and the server must accept connections from the proxy only.
- **The original protocol disappears too.** The server receives HTTP and may redirect to HTTPS a visitor who already uses it, without end. A header such as [X-Forwarded-Proto](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html) tells it which protocol the visitor used.
- **Client certificates stop at the device.** With mutual TLS, the client proves that it holds a private key, and the proof is valid for that session only. The device can check the certificate itself and pass the result to the application in a header, or let the session pass unopened so that the application checks it.
- **The device becomes a target.** It holds private keys and sees clear text. Protect its administration (chapter 19), and plan a second unit, because all the traffic depends on it.
- **The way around must be closed.** If servers also accept direct connections, an attacker avoids the inspection.

With re-encryption, ask one more question: does the device **verify** the server's certificate? The TLS standard, [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846), requires a device that terminates sessions to verify it, but products differ. AWS documents that its Application Load Balancer encrypts to its targets without validating their certificates, and relies on the protections of its virtual network. Encryption without verification stops a passive listener, not a system that takes the place of the server.

<!-- section: decryption-directions | objectives: 2.1.2 -->
## Decryption for inspection: outbound, inbound, passive

| Case | How the device can decrypt | Condition | Typical need |
| --- | --- | --- | --- |
| **Outbound**: your users to external sites | It creates a certificate for the site, signed by an authority of the organization | The clients **trust that authority** | Malware in downloads, data loss prevention, full URL filtering |
| **Inbound**: internet to your servers | It uses a certificate and key **that you control** | You own the servers | Intrusion prevention, WAF |
| **East-west**: between internal zones | As outbound or inbound, depending on who manages the two ends | Trust or keys on internal systems | Lateral movement hidden in TLS |
| **Passive**: a copy of the traffic | It uses the server's private key on the recorded packets | Old RSA key exchange only | Monitoring without a device in the path |

The passive method is disappearing. TLS 1.3 removed the static RSA exchange: every public-key exchange now gives **forward secrecy**, so the server's private key doesn't open recorded sessions. [RFC 8404](https://www.rfc-editor.org/rfc/rfc8404) describes this effect on data center monitoring. A design that must read TLS 1.3 needs a device that takes part in the session, or a sensor on the server itself, after decryption.

> **Exam trap.** "Give the intrusion detection sensor on the mirror port the server's private key" fails when the stem says TLS 1.3. It also fails when the requirement is to **block**: a sensor on a copy only alerts.

<!-- section: exceptions | objectives: 2.1.2 -->
## What shouldn't be decrypted, and what can't be

"Decrypt everything" rarely meets the requirements. Cisco's guide for [Secure Access](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/traffic-decryption-intro/manage_traffic_decryption.html) lists traffic that shouldn't be decrypted; the reasons apply to other products.

| Situation | Why decryption fails or isn't wanted | Design answer |
| --- | --- | --- |
| Confidential destinations: health, banking, legal limits | Law, regulation or company policy | Exception by category, decided with the legal and privacy teams |
| Applications with **pinned certificates** | They accept only the expected certificate or key and refuse the one of the device | Exception for these destinations; control the application on the endpoint |
| Printers, IoT, visitors' devices | You can't install the authority | Exception by **source**, and a segment with few destinations |
| Servers that ask for a **client certificate** | The device doesn't have the client's private key | Passthrough; for your own servers, the device can also check the certificate |
| Services whose supplier advises against inspection | Slow or broken service | Narrow exception, plus controls in the service |

Some limits are technical, and depend on the product. [AWS Network Firewall](https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-considerations.html) doesn't decrypt QUIC, which runs over UDP; AWS describes a rule that blocks it, so that browsers use TLS over TCP. [Cisco Secure Firewall 7.7](https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/770/management-center-device-config-77/encrypted-traffic-overview.html) can decrypt it, but the function is experimental in that release and disabled by default. Encrypted Client Hello hides the real server name, so rules based on that name lose their input.

An exception isn't an "allow everything". Without decryption you still have the destination address, reputation, the visible server name, volume and time, the fingerprint of the client in the handshake, and the endpoint, which sees the file before encryption.

> **Exam trap.** The users' browsers show certificate warnings on every site after decryption starts. The authority of the device isn't in their trust store. The answer is to distribute the authority to managed devices, not to tell users to accept warnings.

<!-- section: cost-and-failure | objectives: 2.1.2 -->
## Cost and failure modes

- **Capacity.** Decryption uses much more processing than address filtering, and inspection starts only then. Size the device for decrypted traffic, and choose what deserves it: unknown sites before a trusted, high-volume service.
- **The device stops.** Failing **closed** cuts the service; failing **open** lets traffic pass uninspected. The requirement decides; chapter 11 gives the method.
- **The device lowers security.** It negotiates its own session with the server. If it accepts expired certificates or old versions, all users inherit the weakness, and their browsers no longer see it.
- **An expired certificate** on the device stops every site at once. Automate renewal and alert before the date.
- **The authority for outbound decryption** can sign a certificate for any name. Whoever steals its key can impersonate any site to your users. Keep the key in protected hardware and use an authority made for this purpose only.
- **Privacy.** Decrypted content must not end up in logs that many administrators can read. [Mask or remove](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) passwords, session identifiers, health and payment data. Inform the users as your legal team requires.

<!-- section: decision-table | objectives: 2.1.2 -->
## Decision table

| Requirement in the stem | Choice | Why not the neighbor |
| --- | --- | --- |
| Reduce the load on web servers; the internal network may carry clear text | Offloading | Passthrough leaves the work on the servers |
| Inspect web requests **and** no clear text on any network | Re-encryption after the WAF | Offloading leaves the internal path readable |
| No intermediate device may read the content | Passthrough | Re-encryption opens the data in the device |
| The application itself must verify the client's certificate in the TLS session | Passthrough for that service | A terminating device ends the session first |
| Block malware in employees' HTTPS downloads | Outbound decryption, authority on managed devices | A mirror port can't block |
| Limit unmanaged devices without decryption | Destination and reputation control in their own segment | They don't trust your authority |
| See attacks in TLS 1.3 traffic to a server, without a device in the path | Sensor or agent on the server | Passive decryption with the private key doesn't work |

<!-- section: worked-example | objectives: 2.1.2 -->
## Worked example: a group of clinics

**Requirements.**

- **R1.** Injection attacks in patients' web requests are blocked before the application receives them.
- **R2.** Patient data never crosses a network in clear text, including inside the data center.
- **R3.** Laboratories call a results service with client certificates. The service itself verifies them in the TLS session.
- **R4.** Malware in staff downloads over HTTPS is blocked.
- **R5.** Staff visits to banking and health sites stay private.

```text
Flow                                  Port  Volume/day  Clients
Patients -> portal                    443   60 GB       Any browser
Laboratories -> results service       443   4 GB        12 known addresses, client certificates
Staff laptops -> internet             443   900 GB      Managed laptops
```

| Option | Result |
| --- | --- |
| A. Offload at the load balancer, WAF on it, HTTP to the servers | R1 is met. The internal segment is readable: **fails R2** |
| B. Passthrough for all inbound traffic | R2 and R3 are met. No device reads the portal requests before the application: **fails R1** |
| C. Terminate everything at the WAF, re-encrypt, decrypt all staff traffic | **Fails R3**, because the laboratories' session ends at the WAF, and **fails R5** |
| D. IDS on a mirror port with copies of the private keys | An alert isn't a block: **fails R1 and R4** |
| **E. Portal: WAF, then verified TLS to the servers. Results service: passthrough on its own name, 12 addresses allowed. Staff: outbound decryption except banking and health categories** | **Meets the five** |

**Choice: E.** Each flow gets its own TLS decision. Separate names let the portal and the results service follow different paths.

**What remains open.** The WAF reads patient data in memory, so its administrators are part of the risk. No network device reads the laboratories' requests: the service must check its inputs, and a sensor on the server watches it. Malware on a site wrongly classified as health passes the network without inspection; endpoint protection is the second barrier.

<!-- section: key-points -->
## Key points

- "SSL" in the topics means TLS. Offloading serves your own servers; decryption serves inspection.
- Offloading leaves clear text behind the device. Re-encryption closes that path, but the device still reads the data. Only passthrough keeps it closed until the server.
- Termination hides the client's address and ends client certificate authentication: plan a trusted header and block direct access to the servers.
- Outbound decryption needs an authority that clients trust; inbound decryption needs a certificate and key that you control.
- With TLS 1.3, the server's private key doesn't decrypt a copy of the traffic.
- Plan exceptions: confidential destinations, pinned certificates, devices without your authority, client certificates.
- An exception still leaves destination, reputation, volume and endpoint controls.
