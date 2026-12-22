# Q-encc-4c — questions ENCC, domain `sdwan`, objective 4.3.1

23 files `content/encc/questions/sdwan/encc-4c-*.yaml`, all `draft`, English only. `CERT=encc npx tsx factory/validate.ts --prefix encc-4c-` → `23 files, 0 problem(s)`; `content:validate` with the same prefix: 0 problem, 0 warning.

- Types: single 16, multi 4 (three "choose two", one "choose three"), dragdrop 2, ordering 1 (17 + 4 + 2 + 1 in the task makes 24, so one single less).
- Difficulty: 6 easy, 11 medium, 6 hard.
- Single answers: a 4, b 4, c 4, d 4. The right option is the longest (ties included) in 4 of 16, two of them being "Proposal n" / "Change n".
- Exhibits: 12 files, 15 lines at most. Names and addresses differ from chapter 44: zones OFFICE, SUPPLIER, LAB, DEVICES, APPS; VPNs 21, 61, 64, 71; sites 240, 241, 246; 10.62.0.0/16 and 10.66.0.0/16.
- Overlap: compared with encc-4a (tags and mappings, no question on the isolation of two tags). No file of encc-4b and 4d, and only the 5c files on 5.3 (`encc-5c-self-zone-provisioning` is near `encc-4c-self-zone-permits`), existed at the last check: compare the later ones with this batch. Four ENSDWI questions (`ensdwi-5a-fw-*`) treat Pass, self zone, default zone and `class-default` as diagnoses. Closest: `encc-4c-self-zone-permits` (list the traffic to permit) and `encc-4c-one-way-sessions` (choose the design).

## Sources (WebFetch, 2026-12-22)

- Enterprise Firewall with Application Awareness, 26.x (three parts of the page, updated April 24, 2026). The details were read in the text copy of the same version made by Q-ensdwi-5a.
- Restrictions for NGFW policy (policy groups, 26.x).
- Zone Based Firewall Commands (qualified command reference).
- AWS Integration (Cloud OnRamp for Multicloud, 26.x).
- Tech note 217758, "Configure SD-WAN Zone-Based Firewall (ZBFW) and Route Leaking".

## Access notes

- Rule slip: the second WebFetch of the firewall page (offset 100000) was sent in the same message as a shell command. The other fetches of www.cisco.com were alone. No refusal.
- A guessed address for tech note 222711 returned 404. The page wasn't read and isn't cited.
- No instruction addressed to an AI was found in the pages.

## To review

- `encc-4c-gateway-visibility`: the stem says that the transit gateway routes between the two VPC attachments. The conclusion (the routers don't see the flow) follows from the path.
- `encc-4c-vrrp-symmetry`: Cisco describes the TLOC preference aligned with the VRRP primary for a hub site. The question puts it in a colocation site and says that the firewall sessions aren't synchronized.
- `encc-4c-set-vpn-zone`: the failed reverse route lookup is given in the exhibit, and another data policy handles the replies.
- `encc-4c-partner-two-parts`: the zone pair on the router of the source site, with routes shared by a control policy, rests on tech note 217758 (see below). The question doesn't mention `export-to` or its direction.
- No question depends on the default for traffic inside one zone without a zone pair, on firewall counters, or on the zone seen by the far router with `export-to`.

## Chapter to complete / correct

Source of the first four points: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html

- **Chapter 44, section "Deploying and verifying"**, table "Changes affect live sessions" (to complete): renaming a rule also resets sessions. The row "Add a match condition in the same rule | Kept" is given by Cisco for a protocol only.
- **Chapter 44, section "What changes on a cloud gateway"**, sentence "Keep a rule based on addresses and ports for the unrecognized packets, or the default action decides for them." (to complete): the traffic is reclassified to the application rule when the application is recognized within ten packets.
- **Chapter 44, section "Zones, zone pairs and actions, in brief"** (to complete): interfaces of different VPNs can't be in the same zone.
- **Chapter 44** (to complete): a rule that uses an FQDN needs a rule that allows DNS. A profile attached to a rule is preferred over the profile of the device, which applies to the Inspect rules without a profile.
- **Chapter 44, section "Deploying and verifying"**, sentence "The cloud gateway and the branches usually need different NGFW policies, therefore different policy groups." (to complete): with policy groups, the deployment fails when a zone names a VPN or an interface that the router doesn't have. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/ngfw-security-policy/security-policy-restrictions.html
- **Chapters 44 and 45**, doubt of C-encc-6 on the zone seen for a route shared with `export-to` (partly answered): tech note 217758 shows that the router of the source site applies the zone pair from its own VPN to the VPN of origin of the route ("Output VPN ID"). Its policy matches the site that announces the routes; reread the page for the direction. Source: https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/217758-cisco-sd-wan-zone-based-firewall-zbfw.html
