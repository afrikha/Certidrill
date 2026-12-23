# FIX-spcor-course-1: correction pass, SPCOR course, chapters 00 and 11 to 19 with their quizzes (2026-12-23)

Eight chapters and four quizzes changed. Chapters 00, 11 and 13 were reread: no report names an error in them, no change. No bank question changed. `status: draft` kept.

Checks: `check-cert.ts spcor` 0 problem for the ten chapters; `check-quiz.ts spcor` 43 files, 0 problem, 0 warning; `content:validate -- --cert spcor` 0 problem, 0 warning. `wc -w`: 1,968 to 2,200.

## Changed: chapters (`content/spcor/course/chapters/`)

- `12-ios-xe-ios-xr.en.md`
  - start from subpackages limited to releases before 17.5, same directory for `packages.conf` and the subpackages, one monolithic package from 17.5 (ASR 1000 guide named). https://www.cisco.com/c/en/us/td/docs/routers/asr1000/software/configuration/xe-17/asr1000-sw-config-xe-17/software_packaging_architecture-1.html
  - job ID, PID and respawn count after a restart; a process that can't be restarted stays down, and the node reboots only if it is mandatory. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/system_management/command/reference/b-system-managment-cr-asr9000/process-and-memory-management-commands.html
  - `load rollback changes` (quiz question 7). https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/system_management/command/reference/b-system-managment-cr-asr9000/configuration-management-commands.html
- `14-nfv-containers.en.md`
  - activation fails without the resources; stop, deactivate, activate, start after a configuration change. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/application-hosting.html
  - no limit by default for a Docker container (quiz question 8). https://docs.docker.com/engine/containers/resource_constraints/ (read by the quiz task, not reopened)
- `15-qos-architecture.en.md`
  - uniform mode: the router that removes the top label copies its EXP into the label below; explicit null is "one answer", no longer "Cisco's answer". https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html
  - CBTS: input policy counted, output policy ignored; the default tunnel takes over the EXP values of a tunnel that goes down. https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-te-tun-select-xe.html
- `16-control-plane-security.en.md`
  - **error corrected**: the table said that IOS XE, like IOS XR, sends TTL 255. The IOS XE page says that the command has no effect on outgoing packets, and the Cisco 8000 page doesn't give the TTL sent. The row is removed; the text now gives the rule of RFC 5082 (section 3) and what the IOS XE guide covers. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-neighbor-0.html , https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-ebgp-security-gtsm.html , https://www.rfc-editor.org/rfc/rfc5082.txt
  - `service-policy output` under `control-plane`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
  - key without a lifetime rejected, `accept-tolerance`. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-keychain-management.html ; send ID and receive ID crossed: https://www.rfc-editor.org/rfc/rfc5925.txt
  - LDP on IOS XE: order of the passwords, hellos ignored without the required password; the trap on the discovery now speaks of two different secrets. https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-ldp-md5-global.html
  - `PE-LOOPBACKS` is an access list on IOS XR only; prefix list on IOS XE, and an undefined list permits everything. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-alloc-filter.html
  - session reset after a wider inbound filter on IOS XR. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
  - SSH added to the protocols with several LPTS flow types (checked by FIX-spcor-bank-architecture, not reopened). https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/ip-addresses/command/reference/b-ip-addresses-cr-asr9000/b-ipaddr-cr-asr9k_chapter_0111.html
- `17-bgp-security.en.md`
  - `le 32` to refuse the more specific prefixes of one's own block (quiz question 9). https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html (read by the quiz task, not reopened)
  - validation repeated when the unicast routes change. https://www.rfc-editor.org/rfc/rfc8955.txt (section 6)
  - `local-install interface-all`: optional according to the IOS XR guide; the fault "applied to no interface" is now tied to IOS XE. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html , https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_bgp-flow-specification-client.html
  - wording of the sentence before the output filter ("two policies" for a single one).
- `18-management-plane-ddos.en.md`: `401` and `403` with RESTCONF. https://www.rfc-editor.org/rfc/rfc8040.txt (sections 4.3 to 4.7 and 12)
- `19-data-plane-security.en.md`
  - `allow-default` in strict mode (quiz question 7); the guide contradicts itself on IPv6 uRPF by line card, said briefly. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
  - "(weight)" added to the third repair of asymmetric routing. https://www.rfc-editor.org/rfc/rfc3704.txt (section 2.2, read by the bank task)
  - ACL entry without a number at the end; `fragments` can't be combined with a port. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-access-lists-and-prefix-lists.html
  - RTBH: one community for each group of routers, black hole started by a customer, another community for the source form. https://www.rfc-editor.org/rfc/rfc5635.txt (sections 3 and 4)
  - MACsec: `Secured` with zero peers, overlap of one minute, MTU 1514 to 1546. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html ; VLAN tag in the clear: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/macsec/configuration/xe-17/macsec-xe-17-book/m_wan_macsec_MKA_support_enhancements.html

To stay near 2,200 words, a few redundant sentences were cut in chapters 15, 16 and 19. They were restatements; I didn't compare each cut sentence with every question.

Figures touched: 1514 + 32 = 1546.

## Changed: quizzes (`content/spcor/quizzes/`), reference titles only

`16-control-plane-security`, `17-bgp-security`, `18-management-plane-ddos`, `19-data-plane-security`: 17 titles, aligned with the titles used in the bank (some of them completed there with the pattern of the book, see FIX-spcor-bank-networking-2), and the GTSM title read on its page.

The doubts of the QZ reports 11 to 19 were compared with the stems and exhibits. The deciding rule or fact is already in the stem or the exhibit, or is now in the chapter. No stem, option or key changed.

## Not confirmed / left as is

- TTL sent by IOS XR with `ttl-security`: not on the page read. Quiz 16, question 7, gives the values in its exhibit.
- What happens without `local-install`: neither page says it. Quiz 17, question 10 (PE2, IOS XE), and `spcor-1c-fs-xe-local-install` rest on the documented effect of the command.
- RFC 8040 isn't uniform: `401` for a read that isn't authorized (4.3) and for any operation not authorized (12), `403` for a refused creation, change, deletion or operation (4.4 to 4.7). Chapter 18 says both. Chapter 51 (other agent) keeps only the rule of section 12 in its row `401`: true to that section, but incomplete.
- Whether IOS XE 17.5 and later can still start from subpackages: the page doesn't say.
- Reset of the LDP session after a wider inbound filter: command reference only, not in the 26.x guide.

## Priority for the human review

1. Chapter 16, section `ttl-security`: RFC 5082 and the IOS XE guide differ on the packets sent.
2. Chapter 18, sentence on `401` and `403`, together with the table of chapter 51.
3. Chapter 17, section `flowspec-configuration`: `local-install` on IOS XR.

## Access and rules

**Two slips, mine:** a www.cisco.com WebFetch (LDP command reference) was sent in the same message as a local shell command, and another one (MACsec guide, second part) in the same message as a WebFetch of www.rfc-editor.org. All the others were alone. No `curl` on www.cisco.com (RFC texts only were downloaded, to the private scratch folder). WebFetch returns extracts, not the full text. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent.
