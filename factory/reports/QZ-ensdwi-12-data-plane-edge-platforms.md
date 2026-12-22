# QZ-ensdwi-12-data-plane-edge-platforms — report

File: `content/ensdwi/quizzes/12-data-plane-edge-platforms.yaml`, 10 questions, all `status: draft`, English only.

- Types: 6 single, 2 multi (positions 6 and 9), 1 ordering (7), 1 dragdrop (8).
- Objectives: 1.1.4 × 7 (1, 3, 5, 6, 8, 9, 10); 1.2.1 × 3 (2, 4, 7).
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Check: `npx tsx factory/check-quiz.ts ensdwi 12-data-plane-edge-platforms` → 0 problem(s), 0 warning(s).

All referenced pages were downloaded and read on 2026-12-22 (full HTML through the proxy, not the WebFetch summary). Titles are the HTML `<title>`.

## Chapter 12: points to correct (FIX-ensdwi-course)

1. **IKE is no longer always absent.** The chapter says "Catalyst SD-WAN drops IKE", "No IKE, no pre-shared keys" and "no IKE runs between routers". Since IOS XE Catalyst SD-WAN Release 26.2.1 there is an optional IKEv2 keying method for the data plane tunnels, with post-quantum options. The configuration procedure is noted as supported only on Cisco 8000 Series Secure Routers. The Controllers supply the pre-shared key and the routers negotiate directly. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/sd-wan-ikev2-and-post-quantum-encryption.html . The chapter should say "by default" and mention this option. The 26.x security overview still says that the solution "dispenses with IKE altogether". No quiz answer depends on it: question 6 names the default model and the pairwise model explicitly.
2. **Anti-replay maximum (4096)**: already reported in FIX-ensdwi-bank-architecture (the command reference allows 8192). No quiz question uses the window size.
3. **Pairwise keys validity**: the pairwise keys page says a key is valid for 3600 seconds by default; the command reference and the design guide give a rekey timer of 86400 seconds. Contradictory, not used.

## Mock-exam question to recheck

- `ensdwi-1b-last-release`: the compatibility page (last updated 2026-10-05) now gives, for the ISR 4331 and the other ISR 4000 models listed, "17.12.x and Release 17.18.6 or later within the 17.18.x release train", not only 17.12.x. The answer (ISR 4331 and ASR 1001-X do not reach 26.x) is still right; the explanation is incomplete.

## Doubts for the reviewer

- **Question 4**: Cisco says that IPS, URL filtering and AMP are deployed with the security virtual image, and does not say so for the enterprise firewall. That the firewall needs no image is deduced from this, as in the chapter and in `ensdwi-1b-svi-features`. The Catalyst 8200 data sheet says the C8200-1N-4T ships with 16 GB of M.2 storage, so the stem says that the module was removed.
- **Question 7**: the on-site bootstrap page describes a device in factory state; the mode-change page lists `ciscosdwan.cfg` on bootflash or USB as the prerequisite for a change from autonomous to controller mode on ISR 1000 and ISR 4000. The sequence combines both pages; no single Cisco page shows all four steps together.
- **Question 9**: the exhibit follows the `show sdwan bfd sessions table` sample of the command reference (same columns, a `down` row with uptime `NA`). The values are invented; the sample has no `down` row with a non-zero transition count.
- **Question 10**: the exhibit is a design sheet, not a command output. The count rests on three documented rules: same encapsulation at both ends, any color without restrict, no tunnel inside a site.
- **Close topics in the bank, with another decision**: `ensdwi-1a-multi-gre-ipsec-tloc` (result of two encapsulations; question 5 asks for the fix of a mismatch), `ensdwi-1a-ipsec-pairwise-keys` (the command; question 6 asks who holds which key), `ensdwi-3a-dc-same-site-id` (one of the three rules in question 10).
