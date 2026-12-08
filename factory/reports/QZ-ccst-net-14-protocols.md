# QZ-ccst-net-14-protocols — report

File: `content/ccst-net/quizzes/14-protocols.yaml`, 10 questions (en + fr), objective 1.5.1. Check: `npx tsx factory/check-quiz.ts ccst-net 14-protocols` → 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Layout

| # | Type | Diff. | Decision tested |
|---|---|---|---|
| 1 | single | 1 | Record type that routes a domain's email → MX |
| 2 | single | 1 | Web traffic on UDP 443 → HTTP/3 over QUIC |
| 3 | multi | 2 | Read a socket pair: server on the well-known port, client's temporary source port |
| 4 | single | 2 | Laptop clock three years behind, certificate warnings on every HTTPS site → NTP |
| 5 | single | 2 | ICMP type 3 from the gateway → destination unreachable (not time exceeded, not echo reply) |
| 6 | dragdrop | 3 | Flow → transport and port: SFTP TCP 22, HTTP/3 UDP 443, fallback TCP 443, DNS UDP 53, ping ICMP (UDP 22, TCP 21 unused) |
| 7 | ordering | 3 | Fresh laptop opens an https site: DHCP, DNS, TCP handshake, TLS with certificate check, HTTP request (ICMP and FTP port 20 as distractors) |
| 8 | single | 3 | New VLAN gets a lease without a DNS server → DHCP scope lacks the DNS option (not relay, not firewall, not records) |
| 9 | multi | 3 | IPv6-only clients and a missing reverse name → AAAA + PTR (A, CNAME, MX as distractors) |
| 10 | multi | 3 | Firewall allows TCP 53 and TCP 123 → add UDP 53 and UDP 123; denied UDP 443 is HTTP/3 with working TCP fallback, so not needed |

The 21 mock-exam questions of 1.5.1 were read first. The quiz avoids their decisions: no port-of-DHCP-server, SFTP rule, FTP data connection, port 8443, zone transfer over TCP, TFTP authentication or reliability, handshake order, client DHCP messages, stratum of a GPS-fed server, tracert time exceeded, ping rule or voice-over-UDP question. The traceroute UDP-versus-ICMP trap was dropped: `ccstnet-5a-traceroute-udp-blocked` and `ccstnet-3b-cl-traceroute-icmp-method` already test it.

Exhibits: no command output. Q8 is a technician's note (lease values written as a list, not an `ipconfig` layout), Q9 lists zone records as a table plus tickets, Q10 is a firewall rule table plus help desk notes.

## Sources fetched (2026-12-08)

All on www.rfc-editor.org:
- RFC 9114 (HTTP/3 over QUIC; HTTP/3 on any UDP port; when UDP is blocked, clients SHOULD fall back to TCP-based HTTP).
- RFC 1035 (A, NS, CNAME, MX, PTR; DNS on UDP and TCP port 53).
- RFC 3596 (AAAA stores an IPv6 address).
- RFC 2132 (subnet mask, router and DNS server options).
- RFC 6335 (port ranges 0–1023, 1024–49151, 49152–65535; clients pick dynamic ports at run time; addresses and ports identify a session).
- RFC 5280 (validity period from notBefore through notAfter).
- RFC 792 (ICMP is part of IP; type 3 codes; types 0, 8 and 11).
- RFC 9110 (https: TCP 443 default, TLS before any request is sent, certificate identity check).
- RFC 5905 (NTP over UDP, port 123).

## Doubts and unverified points

- UDP port 443 for HTTP/3 (Q2, Q6, Q10): RFC 9114 does not name the port. It says a URI without an explicit port uses the scheme's default port, and RFC 9110 gives 443 for https. The chapter's "UDP 443" follows from those two texts, not from one quoted sentence.
- Q4: the browser checks the validity period against the device clock. RFC 5280 defines the period; I did not read the path-validation text (section 6.1.3) because the fetch stopped before it. The chapter states that certificate validity checks depend on correct time.
- SFTP on TCP 22 (Q6, Q10): from the chapter and the mock exam's RFC 4253 reference. I did not fetch it again (fetch budget).
- Q10 relies on a Windows client sending ordinary name queries over UDP and not falling back to TCP 53 on its own. This is standard DNS behaviour (RFC 1035: UDP for queries, TCP for zone transfers and truncated answers), as the chapter teaches.
- Chapter 14 and the 1.5.1 mock-exam questions look correct for everything this quiz uses. Nothing out of date found. Course fix (optional): chapter 14 could cite RFC 9114 for the HTTP/3 fallback sentence, which report C-ccst-net-2 lists as written from memory. The RFC confirms it.
