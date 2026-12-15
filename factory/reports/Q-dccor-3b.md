# Q-dccor-3b — 56 questions, DCCOR 3.2.1 (NFS and iSCSI), English only

Date: 2026-12-15. Files: `content/dccor/questions/storage/dccor-3b-*.yaml` (56), all `status: draft`, `{ en }` only.

- Types: single 41 / multi 9 (one "Choose three.") / dragdrop 4 / ordering 2.
- Difficulty: 14 easy / 28 medium / 14 hard.
- Exhibits: 17 (about 30 %): Linux `/etc/exports` and `/etc/fstab` entries, `mount` commands, iSCSI SendTargets responses, iSCSI login key exchanges and a CHAP login trace, UCS Manager CLI iSCSI boot sessions, NX-OS interface configuration.
- Single answer positions: a 10, b 11, c 11, d 9.
- Check: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-3b-` → `56 files, 0 problem(s)`.

Topics: block vs file storage (4), NFSv3, NFSv4.0, 4.1 and 4.2 protocol behavior (19), Linux NFS exports and mounts (7, counted inside NFS), iSCSI names, ports, discovery, iSNS, login, authentication and negotiated keys (21), UCS Manager iSCSI boot (6), FlexPod IP storage design and Nexus 9000 jumbo MTU (4).

## Sources fetched (2026-12-15)

- RFC 7143 (iSCSI, consolidated), RFC 4171 (iSNS), RFC 1813 (NFSv3, with MOUNT and NLM appendices), RFC 7530 (NFSv4.0), RFC 8881 (NFSv4.1), RFC 7862 (NFSv4.2), RFC 1833 (rpcbind port 111): downloaded as text from www.rfc-editor.org. Status checked in the RFC Editor metadata: none is obsoleted (RFC 3721 is updated by 7143 and not cited).
- man7.org: nfs(5), exports(5), showmount(8) (nfs-utils pages, rendered 2026-12-13).
- Cisco UCS Manager Server Management Using the CLI, Release 6.0 - Server Boot Configuration (iSCSI boot guidelines, iSCSI vNIC, IQN pools, static and auto targets, authentication profiles), read with WebFetch (curl gets HTTP 403 from cisco.com).
- Cisco Nexus 9000 Series NX-OS Interfaces Configuration Guide, Release 10.6(x) - Configuring Basic Interface Parameters (MTU rules).
- FlexPod Datacenter Zero Trust Framework Design Guide (dedicated iSCSI and NFS VLANs, iSCSI-A and iSCSI-B paths, MTU 9216 at all network levels, 9000 on the host switches).

## Doubts and points for review

1. **Exhibit layouts.** No Cisco `show` output is used. The SendTargets, login-key and CHAP-trace exhibits follow the example layouts of RFC 7143 (sections 13 and Appendices B and C). Changes: documentation addresses and names, `Text Request:` / `Text Response:` labels in `dccor-3b-sendtargets-name-only`, and the CHAP trace in `dccor-3b-login-mutual-chap` starts at the target's AuthMethod selection to stay within 15 lines (the stem states the first request). The UCS CLI exhibits reuse the commands and prompts of the 6.0 guide examples. `dccor-3b-nfs-jumbo-mtu-mismatch` shows an interface configuration excerpt in running-config form, not command output.
2. **UCS CLI self-contradiction.** In the 6.0 static target procedure, the step says `set ipaddress` and the example says `set ip-address`. `dccor-3b-ucs-static-target-auth` leaves that line out, and no answer depends on it.
3. **Static target auth-name.** WebFetch returned the step truncated ("If you need the target to authenticate itself and have set up an authentication profile, …"). `dccor-3b-ucs-static-target-auth` rests on that phrase, plus the guide's statement that authentication needs profiles for both the initiator and the target and that the iSCSI vNIC has its own auth-name. Check it on the full page.
4. **Linux-specific content.** Seven questions rest on Linux nfs-utils man pages: exports (root squash, sec=krb5p, match precedence, pnfs option), nfs(5) (version negotiation, NFSv4.0 callbacks, the NFSv3 rpcbind dependency) and showmount(8). DCCOR names no operating system, so the reviewer may judge some of them too detailed. The protocol facts behind them are also in the RFCs.
5. **iSCSI over lossy Ethernet** (`dccor-3b-iscsi-lossy-ethernet`). The answer (TCP recovers drops; no lossless class is required) is general TCP behavior. RFC 7143 maps iSCSI onto TCP but has no single sentence that says this.
6. **FlexPod guide.** One sentence on the NFS vNIC MTU (1500 vs 9000) is unclear on the page; no answer depends on it. `dccor-3b-flexpod-iscsi-paths` and `dccor-3b-multi-flexpod-ip-storage` rest on the clear statements (dedicated isolated VLANs, A and B paths each on its own vNIC as native VLAN, MTU 9216 at all network levels).
7. **Overlaps checked.** `dccor-2a-cimc-vmedia-nfs-port` already tests NFS port 2049, so `dccor-3b-nfsv3-firewall-rpcbind` tests the NFSv3 rpcbind/MOUNT dependency instead. `dccor-2b-net-qos-jumbo-class` (UCS system class MTU) tests another device than the Nexus 9000 MTU questions. Inside this batch, the rule of one IQN on both boot vNICs is the answer of `dccor-3b-ucs-boot-multipath-iqn` and a distractor in `dccor-3b-multi-ucs-iscsi-boot-reqs`. The multiple-discovery-domain rule is a distractor in two iSNS questions. iSNS port 3205 appears as a distractor of `dccor-3b-iscsi-default-port` and as a correct statement of `dccor-3b-multi-isns-facts`.
8. **Left out (not verified on an accepted page).** MDS iSCSI gateway features; NVMe/TCP; iSER; the exact NX-OS rejection message for a wrong Layer 2 MTU (the question describes it in prose); the default TCP/UDP transports of the Linux mountd client beyond nfs(5).
