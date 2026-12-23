# FIX-wlsd-course, chapters 35, 36, 37 and their quizzes — correction report (2026-12-23)

Checks: `check-cert.ts wlsd` on the three chapters: 0 problem; `check-quiz.ts wlsd`: 0 problem, 0 warning; `content:validate -- --cert wlsd`: 0 problem, 0 warning. Words: 2,028 / 2,179 / 2,195 (limit 2,200).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`. WebFetch returns extracts: check the wording before quoting.

## Changed files

| File | Change | Source |
|---|---|---|
| `35-mobility-control-path.en.md` | `encryption-choice`: a mismatch is a common cause of a tunnel that fails; "disables the data path" is now given only for a 9800 with an AireOS controller. `identity` and key points: RSA certificates only, no ECDSA | `CG/m_vewlc_mobility.html`, `SD/213913-building-mobility-tunnels-on-catalyst-98.html`, `BP` |
| `36-mobility-data-path.en.md` | **Low PMTU**: false cause replaced (missed path MTU keepalives); 1385 at most, fragmentation, loss of performance at 576. Causes table: column renamed "Why it is a suspect", encryption row corrected. Key point on the PMTU | `SD/226071-understand-traffic-flow-in-foreign.html` (second part), `SD/213913-…` |
| `37-site-tags-roaming-domains.en.md` | Added: 802.1X clients (3,000); equal load isn't equal number of access points; separate buildings; two controllers for a campus with many branches; no CPU problem, no change; aggressive client load balancing inside one custom tag. Step 4: "should take", because the choice of the least loaded process is a deduction. Repetitions cut first | `CG/m-sniffer-cg.html`, `SD/222000-design-guide-cx-wireless-for-large-pub.html`, `BP`, `CG/m_client_load_balance_ewlc.html` |
| quiz `35-…yaml` | 35-10: the explanation uses the state shown in the log. 35-09 t3: the origin of the mobility MAC (hardware) is now in the text of the target | `CG/m_vewlc_mobility.html`, `BP` |
| quiz `36-…yaml` | 36-03 and 36-07 (t1): a laboratory test in the stem gives the state seen with different encryption settings; explanations adapted; reference 213913 added to 36-03 | `SD/213913-…`, `SD/221707-configure-9800-wireless-lan-controller-m.html` |

No right answer changed. Quiz 37: no change needed. No bank question changed: those that touch these points already agree (`3c-slow-pages-at-one-site`, `3c-encryption-half-changed`, `3c-entries-to-encrypt`, `3c-sheet-with-two-faults`, `3c-certificate-for-three-controllers`).

Cross-references checked: 35 to 31 and 36; 36 to 33, 35 and 42; 37 to 25; and the mentions of 35, 36 and 37 in 27, 28, 31, 32, 33, 34 and 44. Each points to a chapter that treats the subject.

## Not confirmed / left as is

- State shown by two 9800 whose encryption settings differ: no page read gives it. The two chapters name the mismatch as a suspect for `Data Path Down`, not as a certain result.
- 36-03 option d: that port translation can stop one path only isn't a sentence of Cisco (it says that PAT isn't supported). The question only needs this cause to stay possible.
- 35-09 t3: the best practices extracts read here don't say that new hardware changes the mobility MAC (QZ-wlsd-35 read it elsewhere in the guide). The target now gives the origin of the address.
- Keepalive interval: the 17.18 page gives two ranges (3 to 20 s, 1 to 30 s). No figure in the chapter.
- 3c-address-for-the-firewall-team: `CG/m_config-wmi.html` (management interface) was read by FIX-wlsd-bank-mobility-cd, not again here.

## Priority for the human review

- Chapter 36, Low PMTU: rests on one Cisco note, like `wlsd-3c-slow-pages-at-one-site`.
- 36-03 and 36-07: the laboratory result is a fact of the case, not a documented behavior.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No refusal. No instruction addressed to an AI seen. No git command, no sub-agent, no page saved.
