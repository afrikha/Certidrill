# Q-dccor-3a — questions DCCOR, domain `storage`, objectives 3.1.1–3.1.9

54 files `content/dccor/questions/storage/dccor-3a-*.yaml`, all `draft`, English only. `CERT=dccor npx tsx factory/validate.ts --prefix dccor-3a-`: `54 files, 0 problem(s)`; `npm run content:validate -- --cert dccor --prefix dccor-3a-`: `0 problem(s), 0 warning(s)`.

- Per objective: 6 each for 3.1.1 to 3.1.9.
- Types: single 39, multi 9 ("Choose two.", 5 options, no per-selection scoring sentence), dragdrop 4, ordering 2.
- Difficulty: 13 easy, 28 medium, 13 hard. Exhibits: 18 questions.
- Single answers spread: a 9, b 9, c 9, d 12.

## Sources fetched (2026-12-14/15, cisco.com, MDS 9000 NX-OS 9.x guides)

System Management: Configuring Domain Parameters; Using the CFS Infrastructure. Fabric: Managing FLOGI, Name Server, FDMI, and RSCN Databases; Configuring and Managing VSANs; Configuring and Managing Zones; Distributing Device Alias Services; Advanced Features and Concepts. Interfaces: Configuring Port Channels; Configuring N Port Virtualization; Configuring Trunking; Configuring Fibre Channel Interfaces; Configuring Interfaces; Interfaces Overview.

All content is MDS-only (no Nexus 9000 SAN content, so no FCoE/feature-set naming question). No DCNM, HyperFlex or FCoE.

## Contradictory facts avoided (no correct answer depends on them)

- Default mode of an MDS SAN port channel (On vs Active): questions state the mode explicitly (pc-active-incompatible) or rely on "F/TF/NP port channels support only Active" (pc-f-port-channel-mode).
- NPIV default (enabled from 8.4(2) in the NPV page vs other wording): no question depends on it; npv-enable-impact only says NPIV is used on the core.
- `fport-channel-trunk` default and the reserved VSAN ranges (3840–4079, 4079 EVFP): not used. The VSAN ID drag-drop uses 1, 4094, 2–4093 and the distractor "1 to 256".
- Meaning of the asterisk in `show zoneset active`: no exhibit of that command.
- The NPV page's `show npv flogi-table` example maps one server interface to two external interfaces, which contradicts "all end devices behind a server link are mapped to only one NP link". npv-uplink-failure uses one device per server interface, each on one external interface.

## Exhibit adaptations (review)

- dccor-3a-vsan-trunk-mode-auto: `show interface` of a nontrunking E port is built from the F-port and TE-port layouts of the guides ("fc1/13 is up", "Port mode is E"), abridged with "...". No E-port example was seen as such.
- dccor-3a-fcid-static-entry-rejected: `show fcdomain vsan` excerpt abridged.
- dccor-3a-zone-merge-default-policy: syslog line copied from the zones guide with switch name, date, VSAN and interface changed.
- dccor-3a-da-clear-session: `show device-alias status` with `Mode: Enhanced` and a pending database on the lock holder switch, combining two layouts of the device alias page.
- dccor-3a-fcns-remote-device: blank line before "VSAN 10:" and FC4 `scsi-fcp:init/target` values follow the zones and NPV page examples.

## Doubts

- FCID and WWN bit lengths (24/64 bits) were not found on a fetched page; multi-fcid-facts says "three bytes" vs "eight bytes", read from the example values.
- dccor-3a-order-zone-device-alias assumes device aliases are committed (distributed) before being used as zone members in basic mode; the guide recommends it but does not make it a hard rule.
- dccor-3a-da-clear-session: the CFS page says commit/abort are supported only from the switch holding the lock and that other users on the same switch are rejected; the question uses `clear device-alias session`, which the device alias page says can be run from any switch and discards the pending changes.
- dccor-3a-npv-uplink-failure relies on the guideline sentence on dynamic login rebalancing for NP links that are not in a port channel.
- dccor-3a-static-domain-refused: wording about restarts with static domain IDs is close to the guide but should be checked by a reviewer.
- Switch names MDS1 to MDS6 and NPV1, pWWNs, SWWNs and FCIDs are invented sample values.
