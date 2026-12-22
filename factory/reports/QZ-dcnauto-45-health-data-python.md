# QZ-dcnauto-45-health-data-python — chapter quiz (2026-12-22)

10 questions, objective 4.6.1, English only, all draft: 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 45-health-data-python`: 0 problem, 0 warning. The correct option is the longest in 1 of the 6 `single` questions (tie).

## Run, in the scratch folder

- 45-04, 45-07, 45-09 and 45-10: the extracts, with the data of the exhibits (Python 3.13). The results are the ones of the questions: `peer-ok`, Leaf103 and Leaf104, `3 sessions, 0 down`, growth 0/0, 600/600 and 600/550.
- 45-08: one `requests` session against two local servers over HTTP. Both receive the two `X-Nd-` headers and the `Authorization` header.
- 45-06: only `growth()` was run, not the whole function.
- No Cisco device and no Nexus Dashboard. The data is invented.

## Read

NX-OS 10.6(x) Programmability Guide (NX-API CLI), CRC identification on Cloud Scale (216239), Requests advanced usage, Python documentation (`sys`, expressions), NX-API CLI reference 9.3(x) (BGP), OpenAPI files of Nexus Dashboard Analyze and Manage. No site refused access. WebFetch reads only the beginning of the OpenAPI files and of the BGP page: `/anomalies/summary`, `/fabrics/{fabricName}/switches`, `configSyncStatus` and the BGP keys were read in the copies downloaded the same day for the course (C-dcnauto-7).

## Doubts

- **45-04**: the code 400 and its message "Input CLI command error" come from the table of the guide. The element is written by hand; a real reply can contain other keys, for example the text of the error. The answer rests on `code` only.
- **45-04, 45-07, 45-09**: the JSON keys come from the 9.3(x) reference. They are shown in the exhibits, never asked from memory.
- **45-10**: the CRC note defines the two counters; that their difference points to this link is the reading of the chapter. The stem says that `eth_crc` counts both kinds of frames.

## Chapter to complete / correct

No factual error found in `45-health-data-python`. Three additions would help:

- Section `nexus-dashboard`, after the script: "Use one `requests.Session` for Nexus Dashboard and another for the switches: the headers and the authentication of a session are sent with all its requests, whatever the host." Used by 45-08. Source: https://requests.readthedocs.io/en/latest/user/advanced/
- Section `keys-to-read`, after "`"84.01"` must become a `float` before a comparison.": add that a comparison with the string `"20"` raises no error and gives a wrong result (`"9.50" < "20"` is false). Used by 45-07. Source: https://docs.python.org/3/reference/expressions.html
- Section `nxos-script`: add that a neighbor address can exist in several VRFs, so a dictionary needs the VRF and the address family in its key. Used by 45-09. Reasoning, no source.
- Mock-exam questions of 4.6.1: no error found.
