# QZ-sise-26-trustsec — end-of-chapter quiz, SISE chapter 26-trustsec

File: `content/sise/quizzes/26-trustsec.yaml`, 10 questions `sise-qz-26-01` to `sise-qz-26-10`, all on objective 2.6.1, English only, `status: draft`.

- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Types: single ×7 (1-5, 8, 9), multi ×2 (6 and 10, "Choose two."), dragdrop ×1 (7). Positions 6-10 use multi and dragdrop. No ordering: the chapter's procedures have no strict order beyond what the mock bank already tests (`sise-2c-ts-packet-flow-order`).
- Exhibits: Q4 (commands entered on SW1), Q5 (cts manual configuration), Q9 (`show cts role-based sgt-map all`), Q10 (`show cts role-based permissions`).
- Check: `npx tsx factory/check-quiz.ts sise 26-trustsec` gives 1 quiz file, 0 problem(s), 0 warning(s), run again after the candidate reread.

## Sources (fetched 2026-12-15, www.cisco.com)

- Catalyst 9300 IOS XE 17.18.x TrustSec Configuration Guide: Cisco TrustSec Overview, Configuring Security Group ACL Policies, Configuring SGT Exchange Protocol, Configuring Security Group Tag Mapping, Configuring SGT Inline Tagging (WebFetch and full text with curl).
- ISE 3.5 Administrator Guide: Segmentation (end-user authorization, SXP service and SXP devices, SXP settings, non-CoA push, predefined SGACLs, HTTP service port 9063) and Secure Access (Advanced TrustSec Settings table).
- Tech notes 200278 (SXP listener and speaker: layouts of `show cts role-based sgt-map all` and `show cts role-based permissions`) and 222858 (PAC-less configuration).

WebFetch truncates the ISE 3.5 Segmentation page at about 243,000 characters, before its TrustSec part. The TrustSec facts of that page (Q3, Q6, Q8) were checked on the full HTML page downloaded with curl from www.cisco.com and converted to text, as C-sise-3 did. The Secure Access facts (Q8) were also confirmed with WebFetch.

## How the quiz avoids the mock exam

All 24 `sise-2c-ts-*` questions were read. The quiz does not test their decisions: binding priority, CoA from the primary PAN, the default policy appended to a cell, device ID case, DHCPv6 with default deny, VLAN enforcement, environment data content and output, inline trust, ISE page locations, matrix settings, Monitor All, NDAC default, packet-flow order, PAC-less restrictions, SGACL statements, SXP `mode local`, SXP PSN scope, SXP RADIUS mappings, Unknown destination, VLAN mapping with device tracking.
New decisions: SXP port (Q1), mode of `cts credentials` (Q2), Security Groups result of the authorization rule (Q3), missing TrustSec authorization list (Q4), `propagate sgt` toward a peer without CMD support (Q5), ISE SXP service and peer role (Q6), Source labels of the binding table on a speaker and a listener (Q7), CLI (SSH) push to devices without TrustSec CoA (Q8), SXP across a router that cannot carry tags (Q9), and directional cells with stateless SGACLs (Q10).

## Doubts and choices

- **`cts authorization list` syntax.** The 17.18 overview writes `cts authorization list network cts-mlist`; tech notes 222858 and 200278 and the chapter write `cts authorization list <name>`. Q4 never shows the full command: the option says "Add cts authorization list so that TrustSec uses the method list CTS-LIST". The chapter's form may need a check (FIX-sise-course).
- **Default policy appended vs. "no match = permit".** The ISE 3.5 guide says the device appends the default policy to each cell. The 17.18 overview has a note where traffic that matches a cell but none of its SGACL entries is "allowed" (HW-Permit), with no default policy shown. No answer here depends on it: in Q10 every cell ends with its own `Deny IP-00`, as in tech note 200278, and the default applies only to pairs without a cell ("The default policies are applied when no explicit policy exists between the source and destination", ACL policies page).
- **Q10 statelessness.** The overview says "SGACL provides stateless access control". The chapter does not use the word; Q10 can be reasoned from the chapter's directional source-by-destination matrix. The FIX-sise-course could add one sentence on replies being checked against the reverse cell.
- **Q10 exhibit.** The layout follows tech note 200278 (cell SGACL followed by `Deny IP-00`). The SGACL contents are given in the stem, not as `show ip access-lists` output, to stay under 15 lines.
- **Q9 exhibit.** `show cts role-based sgt-map all` with source LOCAL follows tech note 200278 (SW2 output); the summary lines are left out because no Cisco page shows a "LOCAL bindings" summary line.
- **Q9 design.** The 17.18 overview says non-egress devices that know the destination group might enforce SGACLs. The distractor on SW1 (option d) states that SW1 has no binding for the PCI servers, and the stem's requirement that other branch groups keep their own SGTs rules out the static-SGT distractor.
- **Q7 VLAN mapping syntax.** The 17.18 mapping page says `cts role-based sgt-map vlan-list` in its text and `cts role-based sgt-map vlan 100 sgt 10` in its example. Q7 describes the VLAN mapping in prose.
- **Q7 IP_ARP and INTERNAL.** The chapter lists these source names without defining them; they are distractors only, explained from the mapping page. The mapping page says priorities go "from lowest (1) to highest (7)" but lists six sources.
- **Q5.** The guide says to use `propagate sgt` only when the peer supports the CMD 0x8909 format. That FW1 drops the tagged frames is part of the scenario. The guide does not show `no propagate sgt` (the chapter does), so the option says "Remove propagate sgt".
- **Q6.** "Enable SXP Service" is in the node's General Node Settings (Administration > System > Deployment) per the Segmentation chapter. The role entered under SXP Devices is the peer device's role ("Enter these details for the peer device").
- **Q8.** The CLI (SSH) procedure comes from "Push Configuration Changes to Non-CoA Supporting Devices" (Segmentation) and the Advanced TrustSec Settings table (Secure Access). The guide's example of such devices is "some versions of the Nexus network device"; the stem names no product.
- **Untrusted port wording.** The 17.18 SXP page says a tagged packet on an untrusted port "is ignored" and gets the port's SGT; the chapter reads this as "the tag is ignored". No question depends on it.

## Chapter remarks (not edited)

- The `cts authorization list` syntax differs between the 17.18 guide and the chapter (see above).
- The chapter could add that SGACLs are stateless, so return traffic needs its own permit in the reverse cell.
