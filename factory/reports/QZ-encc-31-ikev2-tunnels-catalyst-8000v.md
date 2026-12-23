# QZ-encc-31-ikev2-tunnels-catalyst-8000v

10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering), objective 3.2.1. The correct answer is the longest option in 1 of the 6 `single` questions. No configuration was run on a router.

| Position | Decision tested |
| --- | --- |
| 01 | `Hash: None` with AES-GCM |
| 02 | Objects that the smart defaults don't include |
| 03 | `nat keepalive` shorter than the NAT timeout |
| 04 | `ip tcp adjust-mss` doesn't act on UDP |
| 05 | One local method, several remote methods |
| 06 | New public address of the cloud router |
| 07 | `ip mtu` and MSS for two paths |
| 08 | Order of the objects, from the keyring to the interface |
| 09 | Asymmetric authentication and trustpoint in the profile |
| 10 | Two peers with the same private identity |

## Sources

IKEv2 and IPsec VTI guides for IOS XE 17.x, Cisco technical note 25885, RFC 3948, RFC 5282, RFC 7296, AWS page "Best practices for a customer gateway device".

## Doubts

- 01: the layout of `show crypto ikev2 sa` follows the chapter and a Cisco technical note. It wasn't captured on a Catalyst 8000V.
- 02: the table of the smart defaults lists no keyring and no profile. No sentence that says "there is no default keyring" was seen.
- 03: a periodic DPD probe also refreshes a translation. The distractor uses 90 seconds, longer than the timeout in the stem, so it stays wrong in any case.
- 07: the bytes added by IPsec are given in the exhibit, because they depend on the algorithms.
- The Cisco pages were read with WebFetch, which returns summaries with quotations: reread before quoting.

## Chapter to complete / correct

Source of the first four points: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html. The chapter `31-ikev2-tunnels-catalyst-8000v` doesn't contain them, or only in part, and questions test them.

- Certificates (09): "a trustpoint must be configured in an IKEv2 profile", and "There is no fallback for globally configured trustpoints".
- Authentication (05): a profile accepts only one local method but several remote methods.
- Choice of the profile (10): "In the case of multiple profile matches, no profile is selected".
- NAT (03): the chapter says that NAT keepalives are disabled by default and gives the command. Add that the interval must be shorter than the timeout of the NAT device.
- Same chapter, "One VPC network per interface": out of date for Google Cloud, already noted with its source in `factory/reports/Q-encc-3b.md`. No question of this quiz uses it.

## Access

- Rule slip: the WebFetch of the Cisco technical note 25885 was sent in the same message as one shell command that downloaded AWS, Microsoft, Google and RFC pages with curl. The other Cisco pages were read alone in their message. No Cisco page was read with curl.
- Order: this report and the one of chapter 32 were written after the quiz of chapter 33, not before the next quiz as the instructions ask.
- No site refused access.
