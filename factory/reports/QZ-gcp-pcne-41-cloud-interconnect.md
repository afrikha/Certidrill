# QZ-gcp-pcne-41-cloud-interconnect — report

File: `content/gcp-pcne/quizzes/41-cloud-interconnect.yaml` (10 questions, English only, 2 `multi` in positions 9–10). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): interconnect/concepts/dedicated-overview, partner-overview, cci-overview, ha-vpn-interconnect, macsec-overview, tutorials/dedicated-creating-9999-availability, how-to/dedicated/using-interconnects-other-projects.

## Doubts and unverified points
- Q6: "10GBASE-LR covers runs up to 10 km" is inferred from the requirement that runs longer than 10 km need a lit wavelength, DWDM or another managed circuit.
- Q7: "Cloud Router uses the received MED as the learned route priority, lower wins" is standard Cloud Router behavior but not stated on the referenced Partner page (which only says MED can't cross the provider's AS on Layer 3).
- Q8: the page gives `compute.interconnects.use` as the minimal permission on the connection's project and names no predefined role holding only it; the custom role is inferred.
- Q10 distractor a: a single-metro 99.99% Dedicated topology exists through a connection group with `PRODUCTION_CRITICAL` intended topology; the question avoids it (moving to one metro without a connection group). Its launch stage was not checked.
- MACsec was not used: the MACsec overview page does not mention Cross-Cloud Interconnect, while the CCI overview says CCI supports MACsec — conflicting coverage, left out.

## Chapter vs current docs
- Dedicated overview lists 400GBASE-LR4 optics for 400-Gbps circuits (chapter says "the 400 Gbps optic") and EBGP-4 with multi-hop as a requirement (chapter says "EBGP").
- CCI overview describes a single-region 99.99% topology as well as the multi-region one (two pairs in two metros); the chapter table lists only "two pairs in two metros".
- 99.99% Dedicated: the tutorial requires at least two VLAN attachments per region and states that more than two Cloud Routers add no reliability; on-premises routers must advertise the same prefixes over each attachment — the chapter mentions equal prefixes only for ECMP; worth stating as a 99.99% requirement.
- HA VPN over Cloud Interconnect: single-region topologies get 99.9%, multi-region 99.99% — consistent with the chapter.
