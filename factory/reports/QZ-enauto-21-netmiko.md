# QZ-enauto-21-netmiko — quiz report (2026-12-22)

10 questions in `content/enauto/quizzes/21-netmiko.yaml`, all on 2.1.1 (the only objective of the chapter): 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning.

## Checked by running

Netmiko 4.8.0 (PyPI) ran against a local SSH server that imitates an IOS prompt, not against a real device:

- 05: with `raise_parsing_error=True`, a command without a template raises `NetmikoParsingException`; without it, a string is returned.
- 06: the substring comparison leaves only the `.30` line.
- 07: both correct calls work; the bracket pattern returns before the question; the default `read_timeout` ends in `ReadTimeout` during a 12-second transfer.
- 08: order of the commands received by the server (tested with another typing error in the second line).
- 09: the first result is printed, then `ValueError`; the third router received `write mem`.
- 10: `lost` contains only the description line, and the emulated router rejects it in global configuration mode.

03 (Telnet) and 04 were checked in the documentation and the source only.

## Unverified facts

- Nothing ran on IOS XE. The rejection of `description` and of `ip ospf cots 20` with `% Invalid input detected` is general IOS knowledge, not a quoted Cisco page.
- 07: the "Destination filename" question comes from the Cisco HTTP copy example. The "six minutes" is a scenario value. The stem says that the file isn't in flash memory, because an existing file adds another question.
- `docs.python.org` titles contain the version (3.15.3) and will change.
- WebFetch truncates the long Netmiko page; the rest was compared with the installed 4.8.0 source.

## Chapter 21: remarks (not edited)

- No error found that affects an answer.
- Connection table, `read_timeout_override`: "of all show methods" is too narrow. In 4.8.0, `read_until_pattern()` and `read_channel_timing()` apply it too, so it also replaces the `read_timeout` of `send_config_set()`. No quiz answer depends on it.
- `device_type` suffix `_telnet`: the online Supported Platforms page lists `cisco_ios_telnet` but not `cisco_xe_telnet`, although 4.8.0 accepts both. Question 03 uses `cisco_ios_telnet`.

## Mock-exam questions

The 25 questions of 2.1.1 were read; no error found. Closest pairs: 07 and `2a-nm-confirm-prompt` (here a wrong pattern and a short time in the same dialog), 08 and `2a-nm-partial-config-state` (here the commands sent, including the error handler), 10 and `2a-nm-harden-script` (here the lost parent line and the direction of the diff).
