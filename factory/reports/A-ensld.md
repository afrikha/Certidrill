# A-ensld — architect report (2026-12-22)

Cisco CCNP Enterprise concentration exam, Designing Cisco Enterprise Networks v1.1 (300-420 ENSLD), code `ensld`, English only.

## Files written

- `content/ensld/objectives.yaml`: 5 domains (`routing`, `campus`, `wan`, `services`, `automation`), 27 groups, **65 objectives** (49 lettered sub-topics + 16 topics without sub-topics; per domain 12 / 18 / 18 / 10 / 7). Every text compared by script with `factory/sources/cisco/300-420-v1.1.txt` (line breaks joined, footers ignored).
- `content/ensld/blueprint.yaml`: 90 min, 55–65 questions (hypothesis, said in the header), pass 80/100, weights 0.25 / 0.25 / 0.20 / 0.20 / 0.10, `maxPerObjective: 4`; everything else generated from `content/ensdwi/blueprint.yaml`, with 10 new level titles.
- `content/ensld/course/course.yaml`: 6 modules, **27 chapters** (`00-getting-started` + 26), `00` and `11-addressing-plans` free, all draft.
- `factory/plans/ensld.json`: professional, 683; each objective in exactly one chapter, in its own domain (checked by script).
- `factory/profiles/ensld.md` (about 500 words).

## Checks

- `npx tsx factory/check-cert.ts ensld`: `referential OK: ensld v300-420 ENSLD v1.1, 5 domains, 65 objectives`; 92 course problems, all expected (27 missing chapter files + 65 objectives covered by no section).
- `npm run -s content:validate -- --cert ensld`: the same 92 expected problems, none in the blueprint or the objectives. `lib/vendors.ts` refuses nothing.

## Decisions and unusual points

- **Chapter count: 27 entries with `00`, 26 without.** The aim was 22–26 without saying whether `00` counts; if it does, the plan is one over. With the splits and merges the task asks for, plus the two merges below, no further merge was found that keeps chapters within 2,200 words. If 26 in total is required, the least bad merge is 34 + 35 (SD-WAN architecture and design), at the price of a very dense chapter for 8 % of the exam.
- **Two merges not named in the task:**
  - 3.2.b (Layer 2 VPN) and 3.2.c (MPLS Layer 3 VPN) go with 3.1 in chapter 31, because the same two services are also 3.1.a and 3.1.b. Chapter 32 keeps the VPNs the enterprise runs itself (3.2.a, d, e, f). 3.2 is still split in two.
  - 4.4 and 4.5 (multicast) share chapter 44: the concepts of 4.4 are ENCOR knowledge (its chapter 39).
- **Word budget to watch** (25 minutes): 15, 21, 22, 25, 27, 31, 32, 35, 44. The riskiest are 31 (eight objectives) and 44 (two whole topics, 8 % of the exam; ENCOR's multicast chapter alone has about 2,300 words). Natural splits: 44 → 4.4 / 4.5; 31 → 3.1 / 3.2.b–c.
- **`maxPerObjective: 4`**: the formula gives 3 / 2 / 2 / 3 / 2, so 3. Raised to 4 because 2.4 and 2.5 are single objectives worth 3.25 questions each in a 65-question exam (equal share per topic). Arithmetic in the blueprint comment.
- **5.3 lettering**: misprinted 5.4.a/5.4.b in the PDF, coded 5.3.1/5.3.2, said in the header. "control plan design", "Cisco SD-WAN", "GRPC and GNMI" and "Saas" are kept in the topic text only.
- **Domain 5**: title verbatim, no AI objective; the blueprint header and the profile say so.
- **`00-getting-started` has 15 minutes** (10 in ENSDWI): it also teaches the design method.
- **Profile**: the trap list is condensed to stay within 500 words; the full list is in `factory/tasks/A-ensld.md`.

## Doubts

- **Question count** is a Certidrill hypothesis; the effective date of the 2025 text (2026-03-19) is R-cisco-16's inference, written as such.
- **"6to4/ISATAP retired"** (profile) is the task's wording; I did not verify the status of each technique. Writers should check before calling either one removed or unsupported.
- **No protocol fact was verified here.** The profile's traps come from the task; writers must check timers, limits and platform support on Cisco documentation.
- **Sources for 5.5 and 3.1.c**: the hosts and paths R-cisco-16 found missing (AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect, mplify.net) are now in the working copy of `lib/vendors.ts` (read, not edited).
- No page or repository was fetched for this task, so no access was refused.
