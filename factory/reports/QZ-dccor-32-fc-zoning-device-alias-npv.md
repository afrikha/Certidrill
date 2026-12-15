# QZ-dccor-32-fc-zoning-device-alias-npv — end-of-chapter quiz, chapter 32 (DCCOR)

Date: 2026-12-15. File: `content/dccor/quizzes/32-fc-zoning-device-alias-npv.yaml`, 10 questions, English only, all `status: draft`.

- Types: single 6 (Q1–Q5, Q8, Q10), multi 1 (Q6), dragdrop 1 (Q7), ordering 1 (Q9). Positions 6–10 use multi, dragdrop and ordering.
- Difficulty: 1, 1, 2, 2, 2, then 3 × 5.
- Objectives: 3.1.4 (Q4, Q7), 3.1.5 (Q1, Q5, Q10), 3.1.7 (Q3, Q9), 3.1.8 (Q2, Q6, Q8).
- Check: `npx tsx factory/check-quiz.ts dccor 32-fc-zoning-device-alias-npv` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources (fetched 2026-12-15)

The pages were downloaded with curl and converted to text locally (as C-dccor-5 did); the NPV facts of Q6 and Q8 were also checked with WebFetch.

- MDS 9000 Fabric Configuration Guide 9.x: Configuring and Managing Zones; Distributing Device Alias Services.
- MDS 9000 Interfaces Configuration Guide 9.x: Configuring N Port Virtualization; Configuring Port Channels; Configuring Trunking (not cited).
- MDS 9000 System Management Configuration Guide 9.x: Using the CFS Infrastructure.

Exhibit layouts were all seen on these pages: `show fcns database` with npv entries (NPV page), `show cfs application name ntp` (CFS page), `show npv traffic-map` (NPV page, rows added), `show device-alias merge status` and the short `show device-alias status` with two switches in one block (device alias page, mode-mismatch procedure), `show zoneset active` / `show zoneset` with device aliases in brackets (device alias page). Values were adapted to MDS1/MDS2/MDS7.

## How the quiz avoids the mock-exam questions

The 24 bank questions of 3.1.4, 3.1.5, 3.1.7 and 3.1.8 were read first. The quiz tests other decisions: zone member type that follows a device (Q1), the npv entries of the core name server (Q2), uncommitted device aliases (Q3), an application with distribution disabled on one switch (Q4), a merge failure from a same-name zone with different members (the bank tests the default-zone-policy cause) (Q5), F port channel and trunking toward an NPV switch (Q6), which lock-related commands work away from the lock holder (Q7), a traffic map that leaves a server offline after an uplink failure (the bank tests the default relogin) (Q8), device alias mode mismatch from a fresh 9.x switch (the bank tests duplicate pWWNs) (Q9), and the full zone database after a merge, with `zone copy active-zoneset full-zoneset` (Q10).

## Doubts and points for review

1. **Contradictory defaults avoided.** No answer depends on the NPIV default (pipeline note) or on the port channel default mode. Q6 relies only on "an F port channel is supported only on Active mode", stated on the port channel page. The trunking page says `feature fport-channel-trunk` "Enables ... (default)", which reads as if the feature were enabled by default; no option depends on enabling it.
2. **Q7, second user on the lock switch.** The CFS page says another user on the same switch is rejected while a lock is held. The stem therefore asks where each command can be entered, without a second administrator, so that commit and abort stay correct for the lock holder.
3. **Q7, `clear zone lock vsan`.** The zones page recommends `no zone commit vsan` on the switch that locked the database first, then `clear zone lock vsan` on the remote switches where the lock remains. The quiz maps `clear zone lock` to "also on MDS2", which follows that text.
4. **Q10.** The zones page example of a merge (Switch1) shows a `show zoneset active` output with only zone1, while the running configuration of the same switch shows both zones in the active zone set: the example output looks truncated. The quiz exhibit shows the merged active zone set with both zones, as in the running configuration. The page also warns that `zone copy` deletes all fcalias configuration; the stem states that VSAN 10 has no fcalias so that no answer depends on this.
5. **Q9.** The device alias page says a new switch with 8.5(1) or later added to a basic-mode fabric must be set to basic (or the fabric to enhanced). The step order (disable distribution, change mode, enable distribution, check the merge) follows the "Resolving Mode Mismatch" procedure; the final check with `show cfs merge status name device-alias` follows the steps that precede it on the same page.
6. **Chapter 32.** The `show npv status` exhibit of the chapter omits the `====` separator lines that the Cisco example shows under "External Interfaces:" and "Server Interfaces:". The quiz does not use this output. Chapter 32 also says that NPIV is "enabled by default from MDS NX-OS 8.4(2)" while a procedure line of the same NPV page still says "Disables (default)" (already logged).
7. **Not taught in chapter 32, left out of the quiz:** device alias session rejection rules (reusing a name or pWWN in one session), `zoneset overwrite-control` and `zoneset import`/`export`. FIX-dccor-course could add the import/export recovery to chapter 32's merge paragraph, because the exam asks about isolation recovery.
