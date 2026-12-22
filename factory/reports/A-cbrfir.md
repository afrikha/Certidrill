# A-cbrfir — architect report (2026-12-22)

Cisco CCNP Cybersecurity concentration exam, Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity v1.2 (300-215 CBRFIR), code `cbrfir`, English only.

## Files written

- `content/cbrfir/objectives.yaml`: 5 domains, 34 groups, **39 objectives** (7 lettered sub-topics, 32 topics without sub-topics): 10 / 8 / 11 / 5 / 5. Every group and objective text compared by script with `factory/sources/cisco/300-215-v1.2.txt`: verbatim, no split.
- `content/cbrfir/blueprint.yaml`: compared by diff with `content/sncf/blueprint.yaml`; besides the header comment, only code, title, version, level titles, the `maxPerObjective` comment and the domains differ. `maxPerObjective: 3` (each of the five domains gives 3).
- `content/cbrfir/course/course.yaml` and `factory/plans/cbrfir.json`: **28 chapters** (`00-getting-started` + 7 / 6 / 7 / 4 / 3), `00` and `11` free; every objective in exactly one chapter of its own domain (checked by script); `bankTotal: 683`.
- `factory/profiles/cbrfir.md`: 505 words by `wc -w`.

## Checks

- `npx tsx factory/check-cert.ts cbrfir`: `referential OK: cbrfir v300-215 CBRFIR v1.2, 5 domains, 39 objectives`; 67 course problems, all expected (28 chapter files missing, 39 objectives covered by no section).
- `npm run -s content:validate -- --cert cbrfir`: the same 67 problems, nothing on blueprint, objectives or vendor.

## Facts found while checking the profile (writers: use them)

- **ATT&CK technique IDs moved, not only the tactic.** `T1070.001` and `T1562` now answer with a redirect stub; clearing Windows event logs and Linux logs is now under **T1685 Disable or Modify Tools** (Defense Impairment, TA0112). T1070 Indicator Removal (Stealth) keeps .003–.010 (command history, file deletion, timestomp…). Open the technique page before writing any ID.
- **ATT&CK merges polymorphic and metamorphic** (T1027.014: "polymorphic code (also known as metamorphic or mutating code)"). The distinction is in the first edition of NIST SP 800-83 (2005, §2.1, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-83.pdf), superseded by Rev. 1, which no longer has it. Questions must describe the mechanism, not rely on the word.
- **Volatility 3 (2.29.0)**: `windows.malfind`, `windows.ldrmodules`, `windows.psxview` and `windows.hollowprocesses` now live under `windows.malware.*`; `windows.malfind` is marked "(deprecated)" in the documentation. No profiles.
- **Threat score** (Firewall Management Center 10.0 guide): 0–100; Low 1–25, Medium 26–50, High 51–75, Very High 76–100. This is the firewall's rating: do not present it as the scale of the Secure Malware Analytics report.
- **Sysmon**: does not analyze events; no network connection events with the default installation; event IDs 27 and 28 do block when configured.
- **Event 4688**: command line empty unless a group policy enables it.
- **TAXII 2.1** reserves the keywords of Channels but does not specify them.

## Left out of the profile

- **Short-term vs long-term containment** (suggested by the task): not found in SP 800-61 Rev. 2, Rev. 3 or SP 800-83 Rev. 1. The CISA playbooks PDF answered HTTP 403 and was not retried. No question should depend on it without a citable page.

## Decisions

- **1.6.a–d are one chapter (16)**, as the task groups them: four objectives, but all "describe the role of", about 450 words each, no commands (Volatility commands are in 26, objdump in 44). It is the exception to "three demanding objectives".
- Merged to stay within 28 chapters: 3.1 + 3.2 (31), 3.7 + 3.9 + 3.10 (36), 3.8 + 3.11 (37), 4.4 + 4.5 (44), 5.1 + 5.2 (51), 5.3 + 5.4 (52).
- **Tightest against 2,200 words**: 23 (2.3.a, b, c) and 36. If 23 overflows, move 2.3.3 to its own chapter; that makes 29 chapters.
- Subjects that Cisco puts in two domains (antiforensics 1.3 / 4.1, network traffic 2.3.c / 4.3, files 4.4 / 5.4, post-incident 1.1 / 3.4, Cisco products 3.5 / 3.8 + 3.11) have two chapters with different angles, written in the header of `course.yaml`. Question writers risk near-duplicates there.
- The profile spells "no question depends on" the end of sale of Umbrella; the chapter that says it once is 37.

## Hosts refused by `lib/vendors.ts` (not edited)

Tested with `isDocsUrl`:

- No accepted source page for **1.6.a** (`hexfiend.com`, `www.hiew.ru`, `mh-nexus.de`) nor **1.6.c** (`upx.github.io`; xortool and XORBruteForcer are on GitHub). Without a host, chapter 16 and the questions of 1.6.1 and 1.6.3 can only cite neighbouring pages (PE format on Microsoft Learn, YARA `xor` modifier, ATT&CK T1027). Adding `hexfiend.com` and `upx.github.io` would solve most of it.
- 1.6.b: `book.rada.re` accepted; `www.radare.org` and Ghidra on GitHub refused.
- 2.5: refused on `learn.microsoft.com`: `/powershell/module/microsoft.powershell.utility/` (`Select-String`, `Get-FileHash`, `ConvertFrom-Json`); refused on `www.gnu.org`: grep and gawk manuals (the `man7.org` pages are accepted). **To add before the 2.5 chapter and questions.**
- 1.7 and 2.3.b: refused: `docs.aws.amazon.com` `/ebs/` (snapshots) and `/vpc/` (flow logs), Azure Monitor activity log, `cloud.google.com/logging/`. Useful for "major cloud vendors"; Google Cloud has no accepted page on audit logs here.

## Doubts

- 55–65 questions is a Certidrill hypothesis; the question types come from generic wording on the Learning Network page. Both are in the blueprint header.
- HxD, Hiew, Hex Fiend, Ghidra, edb-debugger, xortool and XORBruteForcer were not checked on their own pages in this task. The mapping "XORBruteForces" → XORBruteForcer is a reading of R-cisco-18.
- No public page describing the Secure Malware Analytics cloud report was found by R-cisco-18; 5.3 must rest on the appliance guide and the Management Center guide. An exhibit that imitates the report needs a page showing its layout.
- `www.cisco.com` answered normally on 2026-12-22 (three pages, one per step).
