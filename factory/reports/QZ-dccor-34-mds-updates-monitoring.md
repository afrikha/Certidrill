# QZ-dccor-34-mds-updates-monitoring — end-of-chapter quiz, DCCOR chapter 34 (English only)

File: `content/dccor/quizzes/34-mds-updates-monitoring.yaml`, 10 questions `dccor-qz-34-01` to `-10`, all `status: draft`.

- Objectives: 3.3.1 (Q2, Q4, Q6, Q8, Q9), 3.4.1 (Q1, Q3, Q5, Q7, Q10).
- Types: single 7 (Q1-Q5, Q9, Q10), dragdrop 1 (Q6), multi 1 (Q7, Choose two, 5 options), ordering 1 (Q8, 5 of 7). No scoring NOTE.
- Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Check: `npx tsx factory/check-quiz.ts dccor 34-mds-updates-monitoring` gives 0 problems and 0 warnings, both before and after the candidate reread.

## Sources fetched (2026-12-15, WebFetch and full-page download)

- MDS 9000 NX-OS Software and Firmware Upgrade and Downgrade Guide 9.x: Overview, and Upgrading Cisco MDS NX-OS Release 9.x.
- Tech note 118952, "Perform an MDS 9000 Series Switch Non-Disruptive NX-OS Upgrade".
- Release Notes for Cisco MDS 9000 Series EPLD Firmware, 9.4(5a).
- MDS 9000 System Management Configuration Guide 9.x, Monitoring Network Traffic Using SPAN.
- Nexus Dashboard 4.3.1 articles: SAN Insights; Understanding Fabric Overview for SAN Fabrics; Configuring SAN Host Path Redundancy.

## Overlap with the mock exam (dccor-3c-*, dccor-3d-*, 111 questions)

The bank covers almost every fact in the chapter, so the quiz tests other decisions or combinations:

- Q2: SSH session behavior on a director. The bank's console-vs-SSH question uses a fabric switch.
- Q3: NX-API vs SNMP polling, decided by release. Bank 3d-nd-pm-nxapi asks why NX-API was enabled.
- Q4: Which platforms need an EPLD update without TAC advice.
- Q5: The two-week history in Congestion Analysis.
- Q6: Impacts of ISSU and EPLD operations across platforms. Bank 3c-dd-epld-impact covers components of one director.
- Q7: A SPAN design that shares one SD port between two sessions.
- Q8: The order of events in a director ISSU. The bank tests these as separate single and multi facts.
- Q9: EPLD planning combined with Host Path Redundancy.
- Q10: A missing NVMe subscription. The bank's baseline-training and host/storage-duplicate decisions appear here only as distractors.

## Doubts and points for review

1. **Q8 order.** The order of "former active supervisor upgraded" before "switching modules upgraded" comes from tech note 118952 and the timestamps in the guide's 9710 log. The guide also writes the BIOS of every module before the standby reloads. That step is not listed, so no item rests on it.
2. **Q3.** Q3 rests on one sentence of the ND 4.3.1 Fabric Overview page. That sentence sits in the Congestion Analysis section: NX-API for NX-OS 9 and later, SNMP for NX-OS 8 and earlier. The chapter generalizes it to "Fabric Overview metrics".
3. **Q5.** The page says slow-drain data runs with PM collection "for 24 hours by default" and that the date picker shows history "up to two weeks". The stem says PM collection has been enabled for a year, so the answer does not depend on how PM retention is defined.
4. **Q10.** The page says the subscription sets which telemetry the receiver gets (SCSI only, NVMe only, both, none). That NVMe flows then never appear is inferred from this. The page does not describe that symptom.
5. **Avoided on purpose** (listed in the pipeline as contradictory):
   - SD port speeds and SD port VSAN
   - SPAN session count
   - EPLD command forms and the `xbar` keywords
   - the SAN Insights recalibration and 14-day reset
   - congestion color levels
   - menu paths
   No answer uses an EPLD install command or a menu path. No output exhibit was used: everything is in prose.

## Chapter 34 points for FIX-dccor-course

- **RSPAN on MDS 9700.** The SPAN guide says that MDS 9700 directors do not support ST ports and that RSPAN is replaced by "Remote Monitor" there. The chapter presents RSPAN with an ST port without saying that it applies to fabric switches only.
- **SAN Insights retraining.** The chapter says the baseline is "retrained every 14 days by default". The ND page also says the baseline is recalibrated after 7 days, and that training runs for seven days every 14 days. This contradiction is already logged; the chapter wording should follow one source.
- **SPAN source shared by two sessions.** The SPAN guide allows two sessions to share a source, one ingress and one egress. The chapter does not say this, and the quiz does not test it.
- **ISL query placement.** ND 4.3.1 allows only one query type per switch, and the ISL query only on storage-edge switches. The chapter mentions the first rule and not the second; the bank tests the second.
