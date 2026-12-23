# QZ-dcit-34-zoning-device-alias-cfs (2026-12-23)

`content/dcit/quizzes/34-zoning-device-alias-cfs.yaml`: 10 questions. `check-quiz.ts dcit 34-zoning-device-alias-cfs`: 0 problem, 0 warning.

- Objectives: 3.2.2 four questions (1, 4, 6, 8), 3.2.3 three questions (3, 9, 10), 3.2.4 three questions (2, 5, 7). Types: 7 single, 2 multi, 1 ordering.
- Right answers of the `single` questions: a 1, b 2, c 2, d 2. The right answer is the longest option, tie included, in 1 of 7.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch (extracts, not full text), each fetch alone in its message: MDS 9.x guides, chapters on zones (characters 0 to 200,000 of 216,000), device aliases and CFS; MDS troubleshooting guide for SAN-OS 3.x, zones chapter (`ts_zones.html`, old).
- The first address tried for the 3.x zones chapter (`ts_zone.html`) doesn't exist (404). The right one was found with a search.
- No page refused access, and none showed an instruction addressed to an AI. No sub-agent.

## Doubts

- Exhibits are built by hand from documented layouts, with fictional values. The table of locks in question 7 is a summary, because the layout of `show cfs lock` for a logical scope wasn't in the extracts. The stem gives the meaning of the two scopes.
- Question 4: the guide says that smart zoning can be disabled for one zone and that the device types stay configured. That two initiators can't communicate comes from the chapter; the extract read today doesn't contain this sentence.
- Question 8: the restart of the merge for one VSAN (remove it from the allowed list of the trunk and add it again) is documented only in the 3.x guide. The 9.x guide gives the three ways to recover (import, export, edit and activate). It is used here because the chapter teaches it.
- Question 9: the guide says that zones that contain an alias in enhanced mode are updated automatically. The state of the zone of DB01 is shown in the exhibit, so the question doesn't depend on what a change of mode does to existing members.
- Question 10: the rename follows the procedure of the guide (disable distribution, correct, enable). The effect of a rename on zones with native members wasn't found; the stem only says that the zoning of MDS-1 must not be touched.
- The asterisk in `show zoneset active` appears in question 6, as in the guide, and no option depends on it.

## Chapter to complete / correct

- `34-zoning-device-alias-cfs`, section `activation-merge`, sentence "Fix the policy on MDS-2, then restart the merge for this VSAN only: remove VSAN 10 from the allowed list of the trunk and add it again.": right, but it has no source link. Add the 3.x zones chapter: https://www.cisco.com/en/US/docs/storage/san_switches/mds9000/sw/rel_3_x/troubleshooting/guide/ts_zones.html
- Same chapter, section `host-target-not-visible`, last row of the table, to add: smart zoning is disabled per zone without removing the device types, and a device must have the same type in all its zones. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html
- Same chapter, section `cfs`, sentence "`Scope: Physical` means one lock for the fabric. A `Logical` application, such as port security, is locked per VSAN and cannot use IP.": consistent with the scopes of the guide (logical: inside a VSAN). Nothing to correct.
