# QZ-sise-25-deployment-modes-mab — end-of-chapter quiz, SISE chapter 25-deployment-modes-mab

File: `content/sise/quizzes/25-deployment-modes-mab.yaml`. It has 10 questions, `sise-qz-25-01` to `sise-qz-25-10`. They are English only and `status: draft`.

- Objectives: 2.4.1 (Q2, Q6), 2.4.2 (Q3, Q7), 2.4.3 (Q4, Q10), 2.5.1 (Q1, Q5, Q8, Q9).
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Types: single ×7, dragdrop ×1 (Q6), ordering ×1 (Q8), multi ×1 (Q9, "Choose two."). Positions 6 to 10 therefore use three formats other than single.
- Check: `npx tsx factory/check-quiz.ts sise 25-deployment-modes-mab` gives 1 quiz file, 0 problem(s), 0 warning(s). I ran it again after the candidate reread.

## Sources fetched (2026-12-15, www.cisco.com)

- MAC Authentication Bypass Deployment Guide (TrustSec 1.99), covering:
  - attribute formats;
  - MAC discovery in monitor mode;
  - no timeout in the MAC learning phase;
  - "do not assign dynamic VLANs to MAB endpoints in open access mode";
  - the workarounds for critical-VLAN reinitialization.
- Wired 802.1X Deployment Guide: PXE and DHCP timing, and low impact mode for time-critical traffic.
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide, three chapters:
  - 802.1X: open1x, waiting for an Ethernet packet before MAB, `mab [eap]`, VLAN attributes 64/65/81;
  - Identity Control Policies: `access-session closed`, and IBNS ports open by default;
  - Identity Service Templates: the LOW_IMPACT_TEMPLATE example.
- Tech note 226214, "Standardize Wired 802.1X AP Authentication with IBNS 2.0 and Interface Templates" (August 2026, ISE 3.5 patch 1). It covers the `aaa-timeout`, `agent-not-found`, `authoritative` and `method-timeout` classes, CRITICAL_AUTH_VLAN, and `aaa-available` with `clear-session`.
- ISE 3.5 Administrator Guide, Segmentation, covering:
  - the policy set evaluation flow;
  - the predefined MAB rule options;
  - Process Host Lookup (PAP/CHAP with Call-Check, and EAP-MD5);
  - host lookup support for EAP-MD5;
  - the Allowed Protocols labels.
- I also read the ISE 3.5 Secure Access chapter and the 17.18 command reference. Neither is cited.

## How the quiz avoids the mock exam

I read all 42 mock-exam questions on 2.4.1–2.4.3 (`sise-2b-*`) and 2.5.1 (`sise-2c-mab-*`), plus the related questions `sise-2c-pol-*`, `sise-3a-cwa-mab-user-not-found` and `sise-2b-wireless-dot1x-condition`. The quiz tests other decisions:

- Q1: User-Name format. The bank only tests the Calling-Station-Id format.
- Q2: MAC discovery from monitor-mode MAB records.
- Q3: choosing low impact mode for PXE at link up, against closed-mode timer or order fixes.
- Q4: the IBNS 2.0 `aaa-timeout` class. The bank's critical-auth questions are legacy only.
- Q5: a silent endpoint never triggers MAB, because the learning phase has no timeout.
- Q6: legacy and IBNS 2.0 defaults (closed vs open) shown as configurations.
- Q7: a VLAN returned on a low impact port. In `sise-2b-lowimpact-no-dacl` the answer is to add a dACL; here it is to remove the VLAN.
- Q8: the ISE-side processing order of a MAB request. `sise-2c-mab-session-order` covers the switch side.
- Q9: `mab eap` against allowed protocols without EAP-MD5. In `sise-2c-mab-process-host-lookup` the answer is Process Host Lookup.
- Q10: the critical VLAN differs from the access VLAN, so MAB endpoints keep a stale address after `clear-session`.

I did not use the 90-second fix question ("lower timers or MAB first"), because the bank already covers the timer formula and order/priority, and Q5 already names those fixes.

## Doubts and choices

- **User-Name format (Q1).** The lowercase, unpunctuated default comes from the 2011 MAB guide, and chapter 25 repeats it. No current IOS XE page documents the attribute 1 format or a command that changes it: the 17.18 command reference only lists `mab request format attribute 32`. The stem says "default request format".
- **Service-Type numbering.** Already logged as contradictory (ISE writes Framed = 1, RFC 2865 has 2). Q9 names EAP-MD5 only and gives no Service-Type value. Q8 names Call-Check without a number.
- **"User name equals Calling-Station-ID" (Q8).** The ISE guide uses this wording, while the two attributes have different formats (Q1). The ordering step says "matches the MAC address in the Calling-Station-ID" to avoid a contradiction between Q1 and Q8.
- **Phased-mode definitions.** As already logged, there is no current cisco.com page on the three modes. Q2, Q3, Q6 and Q7 rest on these pages:
  - the 2011 MAB and 802.1X deployment guides;
  - the 17.15 identity-control-policy defaults;
  - the LOW_IMPACT_TEMPLATE example.
- **Q6 monitor target.** An open IBNS 2.0 port counts as monitor mode only if ISE returns no enforcement. The stem therefore says that ISE1 returns no VLAN and no ACL during the audit (see `sise-2b-monitor-dacl-enforced`).
- **Q10, `clear-session` and the critical VLAN.** The MAB guide describes the stale-address problem and its workarounds for legacy reinitialization. Applying it to the IBNS 2.0 `aaa-available` / `clear-session` pattern of tech note 226214 is my reasoning. The stem states the observed outcome: the readers stay unreachable until power-cycled, and ISE returns no VLAN.
- **Q4 distractors.** `method-timeout` and `agent-not-found` are explained only by what tech note 226214 does with each class (fall back to MAB). No fetched page defines their exact semantics.
- **Q7 exhibit.** The authorization profile is a plain summary (Access Type, DACL Name, VLAN), not a copy of an ISE screen.
- **Q9 exhibit.** The labels follow the ISE 3.5 Allowed Protocols table. The layout is the same text rendering as `sise-2c-mab-process-host-lookup`.

## Chapter remarks (not edited)

- Chapter 25, MAB process step 3, says that with `mab eap` "Service-Type is 1 (Framed)". This follows Cisco's wording, which conflicts with RFC 2865 (already logged).
- Chapter 25 states the lowercase User-Name format as current. Only the 2011 guide supports it (see above).
- The chapter does not mention that the MAC learning phase has no timeout, or the stale-address problem of critical VLANs for MAB endpoints after recovery. Q5 and Q10 combine facts the chapter does teach (MAB needs a packet; a VLAN change leaves an address from the wrong subnet) with these two points from the MAB guide. FIX-sise-course could add one sentence on each.
