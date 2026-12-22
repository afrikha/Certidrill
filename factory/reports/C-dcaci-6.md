# C-dcaci-6 report (COURSE, DCACI chapters 54, 55, 61, 62)

## Files written

- `content/dcaci/course/chapters/54-aaa-rbac.en.md` (5.4.1)
- `content/dcaci/course/chapters/55-fabric-upgrade.en.md` (5.5.1)
- `content/dcaci/course/chapters/61-multi-pod-remote-leaf.en.md` (6.1.1, 6.3.1)
- `content/dcaci/course/chapters/62-multi-site.en.md` (6.2.1)

Each chapter ends with a "Sources" line, as chapters 43 to 53. The Cisco pages were downloaded on 2026-12-22 and read as text: Security Configuration Guide 6.2(x), Installation/Upgrade/Downgrade Guide (updated July 12, 2026), Layer 3 Networking Configuration Guide 6.2(x), Multi-Pod white paper (May 2022), Remote Leaf white paper (August 2026), Multi-Site white paper (August 2024), Nexus Dashboard 4.3.1 Orchestration article (August 2026).

## Exhibits

- JSON payloads (54, 55): converted from the XML examples of the guides, because the course format refuses `xml` blocks. They were not posted to an APIC. The version string `n9000-16.2(1)` in 55 is a placeholder: the guide shows only a version variable.
- IPN configuration (61): shortened from the sample configuration of the Layer 3 guide, with other addresses and names. Not tested on a switch. The single RP address is illustrative; the phantom RP is described in prose only.
- Schema tree (62): a drawing, not a screen or a command output.

## Doubts for the reviewer

1. **Remote Leaf and Layer 3 multicast.** The Layer 3 guide lists it as unsupported, the white paper says supported since 5.1(3). Not mentioned in the chapter; avoid questions on it.
2. **Back-to-back spines in Multi-Pod.** The body of the white paper (2022) says not supported; the guide says supported since 5.2(3). The chapter follows the guide.
3. **Schedulers.** The upgrade guide says that they are no longer supported from 6.2(1) but still describes them. The chapter says "no longer supported".
4. **Remote Leaf bandwidth.** 100 Mbps in general, 10 Mbps since 4.2(4) for restricted designs. The chapter gives only the first figure.
5. **Scale figures** (pods, spines, leaves) of the Multi-Pod white paper date from release 5.2. The chapter refers to the scalability guide instead. The wizard of Nexus Dashboard 4.3.1 says up to 12 ACI fabrics; not quoted.
6. **AV pair syntax.** The guide requires the slashes, but some of its examples omit the last one. The chapter always writes both.
7. **MTU of the control plane.** 9000 bytes by default in both white papers; the Nexus Dashboard wizard proposes an inherited interface MTU of 9150.
8. **Multi-Site wording.** The white paper still says Nexus Dashboard Orchestrator and gives the behavior in detail; the 4.3.1 article gives the current names and menus (**Manage > Orchestration**, **Inter-Fabric Connectivity**, "fabric" in place of "site"). The chapter keeps "site", the word of the exam topic, and takes the options L2 Stretch and Intersite BUM Traffic Allow from the white paper; their labels in 4.3.1 were not checked.
9. **Enhanced mixed versions** (6.2(1) and later) depends on a list of release pairs. The chapter gives no pair.
10. **CloudSec** between sites: Cisco no longer recommends it because of a security advisory. Not mentioned in the chapter.
11. **Validation findings** (55): the list of typical findings, and three rows of the grouping and symptom tables (border leaves of one L3Out, bootflash or reachability after a failed download, single-homed host), are drawn from the general rules or from the known checks of the script, not from one quoted page.
12. **Symptoms** in 54, 61 and 62 are deduced from the documented behavior; Cisco does not publish them as such tables. The RADIUS statement "encrypts only the password" is general knowledge of the protocol, not a sentence of the ACI guide.
