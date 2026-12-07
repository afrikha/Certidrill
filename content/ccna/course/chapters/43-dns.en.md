Users reach hosts, web applications and mail servers by name, so a wrong or missing DNS record looks like a network outage: "the site is down", "mail bounces", "SSH takes 30 seconds to log in". The CCNA asks you to read a zone extract or the output of `nslookup` and `dig`, recognize the record type involved (A, AAAA, CNAME, MX, NS, PTR) and say what is wrong. This chapter gives the rules from the DNS standards (RFC 1034, RFC 1035, RFC 2181, RFC 3596, RFC 5321) that make records fail, and a method to diagnose them.

<!-- section: dns-resolution | objectives: 4.4.1 -->
## How a name is resolved

| Component | Role |
| --- | --- |
| Stub resolver | The client's DNS library. Sends one recursive query to the configured DNS server and caches the answer |
| Recursive resolver | The DNS server in the client's settings (company server, ISP, public resolver). Follows referrals from the root to the authoritative servers and caches what it learns |
| Authoritative server | Holds the zone (for example `example.com`) and answers for its records. Listed in the parent zone by NS records |
| Hosts file | Local static entries, checked before DNS on most systems; an old entry overrides DNS silently |

Every record has a **TTL**: resolvers and clients keep the answer that many seconds. After a change, clients can keep the old address until the TTL expires; lowering the TTL before a migration shortens that window. Failed lookups are cached too (negative caching, RFC 2308), so a record created after a failed lookup may not be visible at once.

DNS uses UDP port 53 for ordinary queries and TCP port 53 for large answers and zone transfers. An ACL or firewall that allows UDP 53 only can break large responses.

<!-- section: dns-records | objectives: 4.4.1 -->
## The six record types

A zone extract for `example.com`, in zone file format:

```text
$ORIGIN example.com.
@        3600  IN  NS     ns1.example.com.
@        3600  IN  NS     ns2.example.net.
ns1      3600  IN  A      192.0.2.53
@         300  IN  A      192.0.2.80
www       300  IN  CNAME  web1.example.com.
web1      300  IN  A      192.0.2.80
web1      300  IN  AAAA   2001:db8:10::80
@        3600  IN  MX     10 mail1.example.com.
@        3600  IN  MX     20 mail2.example.com.
mail1    3600  IN  A      192.0.2.25
mail2    3600  IN  A      198.51.100.25
```

| Type | Maps | Used for | Typical failure |
| --- | --- | --- | --- |
| A | Name → IPv4 address | Hosts, servers, web sites | Wrong or old address after a server move |
| AAAA | Name → IPv6 address | Same, over IPv6 (RFC 3596) | Record present but the server or path isn't reachable over IPv6 |
| CNAME | Alias → canonical name | `www` pointing to a server or a provider's name | Placed at the zone apex or next to other records; chain to a missing name |
| MX | Domain → mail server name, with a preference | Delivery of mail for `user@example.com` | Points to an IP address or to a CNAME; mail server name has no A/AAAA |
| NS | Zone → its authoritative server names | Delegation from the parent zone | Parent and child list different servers; a listed server doesn't answer for the zone (lame delegation) |
| PTR | Address → name, in the reverse zone | Reverse lookups by mail servers, logging, `traceroute`, SSH | Missing or not matching the A record |

Reverse names are built backwards under special domains: `192.0.2.25` is looked up as `25.2.0.192.in-addr.arpa`; IPv6 addresses use nibbles under `ip6.arpa`. The reverse zone usually belongs to whoever holds the address block (often the ISP), not to the owner of the forward zone.

MX preference: the **lowest** value is tried first; equal values share the load. In the extract, mail goes to `mail1` (10), then `mail2` (20) if `mail1` doesn't answer. When a domain has no MX record at all, senders fall back to its A or AAAA record (the implicit MX of RFC 5321).

> **Exam trap.** `www` is a CNAME and `web1` holds the address: to change the web server's IP address, you edit the **A record of web1**, not the CNAME. The CNAME follows automatically.

<!-- section: record-rules | objectives: 4.4.1 -->
## Rules that make records fail

These rules come from the DNS standards and explain most "the record exists but it doesn't work" cases:

| Rule | Source | Consequence |
| --- | --- | --- |
| A name that has a CNAME can't have any other record | RFC 1034 §3.6.2 | No CNAME at the zone apex (`example.com` always has NS and SOA records): use an A/AAAA record there |
| MX and NS targets must be names that have address records, never an alias | RFC 2181 §10.3 | `MX 10 mail.example.com.` where `mail` is a CNAME is invalid; many senders reject it |
| MX and NS records contain a name, not an address | RFC 1035 §3.3 | `MX 10 192.0.2.25` is wrong: create an A record and point the MX to its name |
| A name without a final dot is relative to the zone | RFC 1035 §5.1 | `MX 10 mail1.example.com` (no dot) in the `example.com` zone becomes `mail1.example.com.example.com.` |
| A CNAME chain must end on a name that has the requested type | RFC 1034 §3.6.2 | The alias resolves, but the final name has no A or AAAA record: the client gets no address |

> **Exam trap.** NXDOMAIN and "no data" are different answers. NXDOMAIN means the **name** doesn't exist at all. NOERROR with an empty answer section means the name exists but has **no record of the requested type** (for example, an AAAA query on a name that only has an A record).

<!-- section: dns-tools | objectives: 4.4.1 -->
## Diagnostic tools and their answers

Query each record type explicitly, and compare your resolver's answer with the authoritative server's answer.

| Client | Commands |
| --- | --- |
| Windows | `nslookup -type=mx example.com`, `Resolve-DnsName www.example.com -Type AAAA`, `ipconfig /all` (configured DNS servers), `ipconfig /displaydns`, `ipconfig /flushdns` |
| Linux / macOS | `dig www.example.com AAAA`, `dig -x 192.0.2.25` (PTR), `dig @ns1.example.com example.com MX` (ask the authoritative server), `nslookup`, `host` |

```text
$ dig www.example.com A
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 4312
;; flags: qr rd ra; QUERY: 1, ANSWER: 2, AUTHORITY: 0, ADDITIONAL: 1

;; ANSWER SECTION:
www.example.com.    300   IN  CNAME  web1.example.com.
web1.example.com.   300   IN  A      192.0.2.80
```

The answer shows the alias and the record it resolves to. The `status` field is the first thing to read:

| Status | Meaning | Look at |
| --- | --- | --- |
| NOERROR with answers | The record exists | Is the address the expected one? Compare with the authoritative server (stale cache, old TTL) |
| NOERROR, ANSWER: 0 | The name exists, not this type | Missing AAAA, MX or PTR record |
| NXDOMAIN | The name doesn't exist | Typo, missing record, wrong zone, missing final dot |
| SERVFAIL | The resolver couldn't get an answer | Authoritative servers unreachable, broken delegation, DNSSEC validation failure |
| REFUSED | The server won't answer this client | Querying a server that doesn't offer recursion to you, or an access policy |
| Timeout, no answer | No DNS server reached | Wrong DNS server address on the client, UDP/TCP 53 blocked |

If `ping 192.0.2.80` works and `ping www.example.com` fails, the network is fine and the problem is name resolution: check the client's DNS servers first, then the record.

<!-- section: ios-xe-dns | objectives: 4.4.1 -->
## DNS on IOS XE devices

A router or switch is itself a DNS client, used by `ping`, `traceroute`, `ssh`, `copy` and name-based configuration:

```text
R1(config)# ip domain lookup
R1(config)# ip domain name example.com
R1(config)# ip name-server 192.0.2.53 198.51.100.53
R1(config)# ip host SW1 192.168.10.2
R1(config)# end
R1# ping www.example.com
```

| Command | Effect |
| --- | --- |
| `ip domain lookup` | DNS-based name resolution; enabled by default |
| `ip name-server` | Up to six DNS servers, IPv4 or IPv6 addresses |
| `ip domain name` | Domain appended to unqualified names (also needed to generate RSA keys for SSH) |
| `ip host` | Static name-to-address entry in the local host cache, checked without DNS |
| `show hosts` | The host cache: static entries and names learned from DNS |

With `ip domain lookup` on and no reachable name server, a mistyped command in EXEC mode is treated as a host name and the console waits for the lookup to fail. Administrators often configure `no ip domain lookup` in labs; on a production device it also disables `ping` and `traceroute` by name.

<!-- section: dns-symptoms | objectives: 4.4.1 -->
## Symptom to record

| Symptom | Record to check |
| --- | --- |
| Web site unreachable by name, reachable by IP address | A/AAAA of the name, or the CNAME and its target |
| Some clients reach the site, others time out; the failing ones have IPv6 | AAAA record points to an address that isn't reachable or not listening |
| Old server still receives traffic after a migration | A record not updated, or TTL not expired in caches; flush the client cache |
| `www.example.com` works, `example.com` doesn't | No A/AAAA at the apex (and a CNAME isn't allowed there) |
| Mail for the domain isn't delivered | MX missing, MX pointing to a CNAME or an IP address, mail server name without an A record |
| Outgoing mail rejected by other providers as suspicious | No PTR record for the mail server's public address, or PTR not matching its name |
| Slow SSH logins, `traceroute` showing addresses only | Missing PTR records (the server does a reverse lookup) |
| Lookups from outside the company fail for the whole domain | NS records in the parent zone wrong, or listed servers not authoritative |

> **Exam tip.** For a mail question, check three records in order: the MX of the domain, the A/AAAA of the name it points to, and the PTR of that address.

<!-- section: key-points -->
## Key points

- A and AAAA map names to IPv4 and IPv6 addresses; PTR maps addresses back to names under `in-addr.arpa` or `ip6.arpa`.
- CNAME is an alias: no other record can share its name, so no CNAME at the zone apex.
- MX and NS point to names with A/AAAA records, never to an IP address or a CNAME; the lowest MX preference wins.
- NXDOMAIN = name doesn't exist; NOERROR with no answer = name exists without that record type; SERVFAIL = resolver failure.
- TTLs and negative caching explain why a change isn't visible yet; flush caches or wait for the TTL.
- IOS XE: `ip domain lookup` (default on), `ip name-server`, `ip domain name`, `ip host`, `show hosts`.
