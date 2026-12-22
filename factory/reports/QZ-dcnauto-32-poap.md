# QZ-dcnauto-32-poap — quiz of chapter 32 (objective 3.2.1), 2026-12-22

10 questions: 6 single, 2 multi (two and three answers), 1 ordering, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3. The correct option is never strictly the longest of the 6 `single` (equal to the longest in 3). `check-quiz.ts`: 0 problem, 0 warning.

## How the content was checked

- **Page fetched today**: "Using PowerOn Auto Provisioning", NX-OS 10.6(x) Fundamentals Configuration Guide, read twice through a page summariser (short quotes, not checked character by character).
- **Read again**: the YAML and file-name functions of Cisco's reference script (copy of C-dcnauto-4). The stems of questions 6 and 8, which rest partly on it, name the reference script.
- **Not run**: nothing was tried on a switch or on a DHCP server.

## Doubts

- Question 3: the guide says that the first offer that meets the requirement is used; it names no preferred interface. The wrong option on mgmt0 rests on this.
- Question 6: the guide shows how to create the MD5 file of the image and of the configuration; the exact names (`<complete name>.md5`) come from the script.
- Question 8: the guide confirms that POAP continues without a YAML file and says where the image must be kept. That it overrides `target_system_image` is written in the comments of the reference script. The image key is shown in the exhibit only, never asked.
- Question 9: the guide says that `poap.flag` skips the validation of the server certificate, but the text read does not give the value that does it (its example has 0). The exhibit says "set" instead of a value.
- Question 10, N9K-4: the guide says that `system no poap` prevents POAP at the next boot, even without a configuration; the normal setup dialog after that comes from the chapter.

## Chapter to complete / correct

POAP guide = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html

`32-poap`, to add (source: POAP guide):
- the suboptions of option 17 are numbered differently: `poap_v6.version` is code 1 and `poap_v6.url` is code 3; there is no NTP suboption for IPv6. "For IPv6, option 17 carries the same information." is therefore too short;
- options 43 and 17 are limited to 512 characters each;
- `poap.debug` (code 51) is missing from the table of suboptions;
- the YAML file needs its MD5 file too (the chapter says it; the guide confirms it);
- the console password lockout already asked in `Q-dcnauto-3a.md` is confirmed.

`32-poap`, to check: "`poap.flag` (code 52) | Can skip the validation of the server certificate: avoid it": add which value does it once a page gives it.

No mock-exam question of 3.2.1 was found wrong. The guide text read today uses both `Target-image` (sample) and `Target_image` (limitations): the rule "do not ask the spelling" stays.

## Access

No site refused access.
