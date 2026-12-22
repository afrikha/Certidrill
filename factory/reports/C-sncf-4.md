# C-sncf-4 — course writer report (2026-12-22)

Chapters written: `26-discovery-detectors-eve`, `27-correlation`, `28-device-management`, `29-nat` (English only). `factory/check-cert.ts`: 0 problems for the four chapters. Length without Markdown marks: about 2,160 / 2,000 / 1,930 / 1,950 words (`wc -w` counts table pipes too: up to 2,450).

## Access to Cisco pages

`www.cisco.com` answered normally to WebFetch, one page at a time, about 20 seconds apart (a few consecutive requests had only the processing time between them). **No 403.** One 404: my wrong address for the NAT tech note (right folder: `firepower-management-center/212702-…`).

WebFetch returns a small model's extract, not the page. Quotes were asked for on the deciding facts, but nobody compared the chapters with the raw page text. A few long pages were read in part only.

## Pages used

DC and AD as in R-cisco-15 §4.

- 26: DC `discovery-policies`, `discovery-overview`, `discovery-host-sources`, `discovery-app-detection`, `encrypted-traffic-eve`.
- 27: AD `correlation-policies`, `correlation-compliance-lists`, `correlation-traffic-profiling`, `correlation-remediations`, `report-alert-responses`.
- 28: DC `get-started-device-registration`, `objects-certs`, `objects-object-mgmt` (PKI part), `interfaces-settings-platform`, `get-started-deployment`; AD `health-health`.
- 29: DC `network-policies-nat`, `secure-connections-s2s`, `secure-connections-remote-access`; Device Manager 10.x guide `fptd-fdm-access` and `fptd-fdm-nat`; tech note 212702; Threat Defense command reference `s_6` (`show nat`).

## Profile traps checked

| Trap | Result |
| --- | --- |
| Discovery limited to internal networks | Confirmed as a recommendation (RFC 1918 "in most cases"). The **default** is all networks, applications only: taught that way |
| Correlation rules, allow lists, traffic profiles | Confirmed; added: no allow list event at the initial evaluation, no trigger before the end of the profiling window |
| EVE without decryption | Confirmed; needs Snort 3, the Management Center and the IPS license |
| Auto and manual NAT order | Confirmed, with the four criteria of section 2; a section 0 (system rules) exists too |
| NAT exemption for VPN | Confirmed; for policy-based site-to-site VPN an option creates the rules, so a manual rule is not the only answer |
| Certificate enrollment | Confirmed; starts when the certificate is added to the device |
| Health policy vs platform settings | Confirmed |
| Changes need a deploy | **Not always**: correlation policies and most alert responses are immediate, and changing a detector's state restarts Snort without a deployment. Said in 26, 27 and 28 |

No trap was contradicted by its source; the last one needed exceptions.

## Doubts for the reviewer

1. **Discovery and Fastpath/Trust (26)**: the discovery pages only mention blocked traffic. "Fastpathed and trusted traffic skips discovery" comes from the reviewed SCOR chapter 25, not re-read here.
2. **First packets pass before the application is identified (26)**: the page read says only that a server response is needed; the rest is from SCOR 25.
3. **Real address in access control rules (29)**: exact sentence found in the Device Manager 10.x guide, not in the part of the Management Center guide that I read. Same data plane.
4. **Where automatic VPN exemptions sit in the rule order (29)**: not found, so not stated.
5. **Exhibits**: `show nat detail` uses the layout of the command reference (`Origin` / `Translated`, as in its Section 0 example; its older examples say `Real` / `Mapped`), with our own names, addresses and counters: it is not a real capture. The meaning of the two counters comes from a search extract of the ASA NAT tech note. The other `text` blocks are rule tables in our own layout.
6. **Registration key length**: the same guide gives two limits (36 and 37 characters); left out.
7. **EVE (26)**: whether it is off by default is not stated on the page; the chapter says only that it is switched on in the access control policy. Modes and levels are described without testing the 10.0 change. Avoid questions on them.
8. **Certificates (28)**: key types and sizes, and CRL/OCSP options, could not be read (end of a long page); left out. "Self-signed: lab or test" and the "choose it when" column are my advice, not Cisco text.
9. **VTI and NAT**: aligned with chapter 211 (a rule must use "any" as interface), confirmed on the NAT page.

## Deviations

- `course.yaml` references are empty and were not edited (not in this task); the pages above can fill them.
- `configure manager add`, `clear xlate` and `clear conn` appear as inline code only, not in CLI blocks.
