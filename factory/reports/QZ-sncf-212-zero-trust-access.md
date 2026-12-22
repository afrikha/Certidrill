# QZ-sncf-212-zero-trust-access — end-of-chapter quiz, SNCF, chapter `212-zero-trust-access`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/212-zero-trust-access.yaml`, objective 2.5.5, all `status: draft`. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | Threat Defense is the SAML service provider |
| 2 | single | 1 | Universal model: high availability supported; cluster, transparent mode, container instance not |
| 3 | single | 2 | Return path of the server: source NAT of the application |
| 4 | single | 2 | Different identity provider for one application: ungrouped application |
| 5 | multi | 2 | Change of the policy domain name: identity provider and DNS |
| 6 | dragdrop | 3 | Four clientless problems and the element to correct |
| 7 | ordering | 3 | Universal model, Local only: events from the interception to the resource |
| 8 | multi | 3 | Review of a universal plan: common name of the certificate, global virtual router |
| 9 | single | 3 | Cloud or Local: one building isn't recognized as the trusted network |
| 10 | multi | 3 | Which of six applications clientless access can publish as described |

Check: `npx tsx factory/check-quiz.ts sncf 212-zero-trust-access`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

WebFetch returns the answer of a small model with short quotes, not the raw page. One old address of tech note 221242 returned 404; the current one was found by search.

DC = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/

- DC `ztna-overview.html`, `ztna-clientless.html` (two readings), `ztna-universal.html`
- UCG = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/universal-ztna-configuration-guide/m-configure-network-connections.html
- Universal ZTNA Solution Guide, troubleshooting (read, not used as a reference): https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/universal-zero-trust-access-solution-guide/m-troubleshooting-universal-ztna.html
- TN1 = https://www.cisco.com/c/en/us/support/docs/security/secure-firewall-threat-defense/221242-configure-clientless-ztna-remote-access.html
- TN2 = https://www.cisco.com/c/en/us/support/docs/security/secure-access/225858-configure-universal-ztna-for-private.html
- TN3 = https://www.cisco.com/c/en/us/support/docs/security/secure-access/225407-configure-zero-trust-network-access.html

## Doubts

1. **Q3**: Cisco documents source NAT for a server whose default route doesn't point to the firewall. The capture, the addresses and the choice of a range in the server's own subnet are ours. That requests keep the user's address without source NAT is deduced from the definition of the option.
2. **Q4**: that a second imported metadata file would replace the first is deduced from "one SAML configuration per group".
3. **Q5**: Cisco names the identity provider and DNS. That the three other elements don't change is a deduction, supported by the conditions of the stem.
4. **Q6**: the pages give the role of each element, not these symptoms. The failure of decryption after a new server key pair (t3) is deduced from the role of the application certificate.
5. **Q7**: the sequence comes from TN2, tested on version 7.7.10 only. The access token isn't in the chapter (point 2 below).
6. **Q9**: the OR inside a criterion is in UCG and TN3; the AND between criteria is only in TN3. TN3 describes trusted network detection that pauses zero trust steering, not the Cloud or Local choice; the same trusted network profiles are used, and applying the AND rule here is a deduction.
7. **Q8**: that a wildcard common name is refused is deduced from "must exactly match"; no page read mentions the wildcard for this certificate.
8. **Reference titles** of the three tech notes: the ending "- Cisco" follows the usual pattern.
9. Not tested, because Cisco pages disagree or are unclear: clientless access and the access control policy (listed as unsettled in the pipeline), clientless IPv6, clientless access on a cluster in individual mode, reboot of the devices when the universal model is enabled.

## Mock-exam questions

No factual error found in the 8 questions of objective 2.5.5. Partial overlaps, with a different decision: source NAT (Q3) is only a wrong option in `sncf-2d-zt-app-not-decryptable`; the ignored access control rules (`sncf-2d-zt-universal-block-rule`) are only distractors in Q7, Q8 and Q9.

## Chapter to complete / correct

Chapter `212-zero-trust-access` (`content/sncf/course/chapters/212-zero-trust-access.en.md`).

1. **To complete** (used by Q9), section `universal-ztna`, sentence "**Cloud or local**: **trusted network detection** in Secure Client chooses. On a trusted network the traffic goes to Threat Defense, elsewhere to the cloud.": a trusted network is defined by DNS servers, DNS domains or trusted servers; one value is enough inside a criterion, and different criteria must all match. A Threat Defense device can be associated with only one trusted network. Sources: UCG, TN3.
2. **To complete** (used by Q7), section `universal-ztna`, sentence "**Local enforcement**: Secure Access authorizes the connection, but the traffic goes to **Threat Defense**.": Secure Access gives the client a signed access token and redirects it to Threat Defense, which verifies the client certificate and the token, then opens a new connection to the resource. With Local only, this also applies to remote users. Sources: TN2, UCG.
3. **To check**, section `clientless-configuration`, table row "| Cluster in individual interface mode | Not supported |": TN1 (7.4.1) says it, but the 10.x guide only says "All hyperlinks in protected web applications must have a relative path and are not supported on individual mode clusters", which is ambiguous. Sources: TN1, DC `ztna-clientless.html`.
4. **To complete**, section `universal-ztna`, sentence "**Routed** mode, global virtual router.": jumbo frames and enforcement on traffic that crosses a site-to-site tunnel aren't supported either. The device must also resolve the FQDNs of the private resources (DNS in the platform settings). Source: DC `ztna-universal.html`.
5. **To complete**, section `universal-ztna`, sentence "A device identity certificate in **PKCS#12** format, whose common name matches the device's FQDN and is also a subject alternative name.": the match must be exact. Source: DC `ztna-universal.html`.
