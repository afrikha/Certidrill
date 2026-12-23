# Q-wlcor-3a — QUESTIONS, WLCOR (350-101 v1.0), domain implementation, 2026-12-23

## Result

- 31 questions in `content/wlcor/questions/implementation/`, prefix `wlcor-3a-`: 3.1.1 = 11, 3.1.2 = 11, 3.1.3 = 9.
- Types: 23 single, 5 multi, 2 dragdrop, 1 ordering. Difficulty: 8 easy, 15 medium, 8 hard. 12 questions have an exhibit.
- `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-3a-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 6, b 6, c 5, d 6. It is the longest option, alone or tied, in 6 of 23 (three more have options of equal length: numbers, site or device names).
- Calculations (repeater chain, adjusted ease, controller load) were recomputed with a short script.

## Sources (read 2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases.

- 17.18 configuration guide: `m_software_defined_access_wireless.html`, `m_mesh_ewlc.html` (all parts), `m_data_dtls.html`.
- SD-Access design guide (characters 0 to 200,000) and campus LAN and wireless LAN design guide (0 to 200,000).
- Tech notes 220427 (SD-Access wireless workflows), 215100 (mesh on the 9800), 221056 (join process).
- Mesh Deployment Guide for the 9800, IOS XE 17.1 (PDF, revised 2025-02-24): WebFetch saved the file, and the text was read locally.
- documentation.meraki.com: Wireless Mesh Networking, Mesh Deployment Guide. RFC 5416, section 2.2.1 (split MAC).

## Doubts and choices

- **Age of the mesh sources.** The adjusted ease with its 20 % bonus (`mesh-parent-adjusted-ease`), the channel of a spare root (`mesh-spare-root`) and the two exits of a mesh (`mesh-camera-misses-firewall`) come from the 17.1 deployment guide. I found no 17.18 page that repeats them. The ease rule is given in the stem, and the spare-root stem says that background scanning is off, because this function reduces the need for the same channel.
- **`fabric-missing-profile`**: note 220427 gives the missing fabric profile as a cause of clients without an address. It also lists it for an SSID that isn't broadcast, which doesn't fit mixed mode, so only the first symptom is used. The capture in the exhibit (DHCP inside CAPWAP) is my illustration: the note doesn't show it.
- **`fabric-wrong-l2-vnid`**: the note says that the edge node maps the L2 VNID to a VLAN interface. The mapping is in the exhibit. The wrong subnet follows from it and isn't a symptom described by Cisco.
- **`local-readable-client-data`**: the 17.18 page doesn't state the default of data encryption in words (its sample output shows `Data Encryption : DISABLED`). The capture in the exhibit shows the state, so the question doesn't rest on the default.
- **`local-where-mac-learned`, `local-controller-load`**: logic from the path of the traffic in the design guide. FlexConnect with central switching would give the same MAC tables, so it isn't an option.
- **L2 VNID range**: the 17.18 page gives two different ranges. No question on it.
- **AP that loses its controller in local mode**: no page read describes it. No question on it.
- Titles of the 17.18 chapters follow the form already used in the bank (guide title, then chapter name).
- Exhibits are invented values. The MAC tables use the IOS XE layout. No `show wireless mesh` output is shown: the pages read don't print the ones I needed.
- Close to other banks, with another decision or angle: `ensld-2c-*` on fabric wireless (design choices, route to the controller), `ccna-2b-*` (switch ports). `fabric-latency-limit` uses the same 20 ms limit as `ensld-2c-fabric-wireless-plan-review`.
- Left to other batches: Meraki SSID modes and Campus Gateway (3b), MAC authorization and role commands of mesh access points (4c).

## Access

- **One slip**: the WebFetch of note 215100 (`www.cisco.com`) went out with a local shell command in the same message. Every other `www.cisco.com` WebFetch was alone, and there was no `curl` on that site.
- 404: the HTML address that I tried for the SD-Access wireless deployment guide, and one guessed Meraki address.
- No refusal. No page addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- **31-wireless-architectures**, section Mesh, "Cisco advises different channels for the roots, in the same VLAN." Incomplete: this is for roots that add capacity. A root that is only a spare should use the **same** channel, for a faster failover. Source: https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-1/deployment-guide/c9800-mesh-rel-17-1.pdf ("Multiple RAPs").
- **31**, table row "Choice of the path", dashboard: "Automatic: link quality and number of hops". Add that a preferred gateway can be set for a repeater, for one hop only. Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Wireless_Mesh_Networking
- **31**, "Bridged wired devices behind a remote access point need Ethernet bridging, which is off by default on the 9800 (chapter 44)." Add: it is needed on the access point with the device, on each parent in the path and on the root; and bridged traffic enters the wired network at the root, while WLAN client data goes to the controller. Sources: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_mesh_ewlc.html and the 17.1 deployment guide above.
- **31**, section Mesh, tested here and absent: strict match of the bridge group name (ten scans, then 15 minutes on another group), adjusted ease and its bonus, a static IP address that makes a Meraki access point a gateway. Same sources.
- **31**, section Fabric, tested here and absent: fabric access points join in **local mode**; the order of the onboarding; the controller gives the access point the L2 VNID, the SGT and the RLOC; the SSID becomes fabric enabled through the fabric profile in its policy profile. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220427-implement-software-defined-access-for-wi.html
- **31**, section Local mode, "UDP 5247 for data, not encrypted by default". Add the command that encrypts it: `link-encryption` in the AP join profile (the access points restart). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html
- **31**, section Choosing, tested here and absent: when a site deserves its own controller (more than 100 access points, distribution layer, data center, more than 100 ms to the shared controller). Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html
