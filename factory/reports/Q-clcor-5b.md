# Q-clcor-5b — 40 questions, CLCOR domain `cloud` (2026-12-23)

Files: `content/clcor/questions/cloud/clcor-5b-*.yaml`. English only, all draft. World: Webex Calling and Control Hub.

| Objective | Questions |
|---|---|
| 5.4.1 | 13 |
| 5.4.2 | 14 |
| 5.4.3 | 13 |

- Types: single 29, multi 7, dragdrop 3, ordering 1.
- Difficulty: easy 10, medium 22, hard 8 (task: 25 / 50 / 25 %).
- Exhibits: 18, all of 15 lines or fewer.
- Positions of the right answer (single): a 7, b 9, c 9, d 4. The right answer is the only longest option in 4 of 29, and tied with others in 5 more.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-5b-` → `40 files, 0 problem(s)`.
- The stems were compared with those of `clcor-5a-` and `clcor-1b-`. `clcor-5c-` to `clcor-5f-` had no file yet.

## Sources read

`help.webex.com` with `curl`, whole pages, all answered 200 (`WX/` = `https://help.webex.com/en-us/article/`): `fozeml` (operating modes), `n5dkowx` (switch the mode from a phone), `njvdjf2` (configure the organization), `wkj3f0` (numbers), `pxtu15` (dial plan), `h68cdcb` (move users), `nzqvtyq` (emergency callback number), `pou6mk` (external numbers), `g1gtsdb` (toll-free), `nousk9ab` (Cisco Calling Plans, section United States and Canada), `nqojzwt` (design of a migration), `ajh6iy` (locations), `nsioxoi` (auto attendants), `bx6j0h` (schedules), `upg0eu` (comparison), `n0xb944`. Also the operating modes pages of `developer.webex.com` (end time of each kind of exception), not used as a reference.

## Doubts

1. **Time zone of an auto attendant, call queue or hunt group.** `njvdjf2` and `nsioxoi` say that it can be edited in the general settings of the service. `ajh6iy` says that it can't be changed after creation, and that a time zone different from the location isn't supported. All agree that a change of the location doesn't change the service: the questions use only this. In `om-one-mode-many-time-zones`, services and locations have the same time zone.
2. **Deleting a location.** `njvdjf2`: delete the users and workspaces first. `ajh6iy`: remove their licence and disable calling. `loc-close-site-keep-numbers` states that they are already deleted and asks only about the numbers.
3. **Number formats accepted.** `wkj3f0` requires E.164 outside the United States, then says that the country code can be left out. No question.
4. **`loc-national-number-begins-with-nine`** rests on one sentence of `pxtu15` ("the system removes the initial digit"). The page gives no example; the numbers are ours.
5. **`loc-two-pstn-in-one-building`**: the page says one PSTN option for each location, with a mix across locations. It doesn't show two locations in one building.
6. **`loc-users-in-wrong-country`**: emergency numbers and routing by location are in `nqojzwt`; national dialing by country is in chapter 51 and `757iyo` (one table for each country).
7. **`om-order-lunch-and-manager`** has four steps: turning on forwarding by modes and adding the modes are one action, because their order isn't fixed.
8. The tables of the exhibits are summaries written for the questions, not screens of Control Hub.
9. Not used, as the C-clcor-8 report asks: a hunt group that "can't" route by hours, and what happens outside all schedules.

## Access

No page of `www.cisco.com` was needed. No refusal, no instruction addressed to an AI seen in the pages, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

All in **52-locations-numbers-operating-modes**. Nothing wrong was found, but these tested points are missing:

- Section `operating-modes`, "Amber | Exception that ends by itself, for example *Day* extended by one hour": add the three cases. A mode started early ends as an exception at its start time; an extended mode, at its end time plus the extension; a mode chosen inside its own schedule against the order, at its own end time. Source: https://help.webex.com/en-us/article/n5dkowx/Switch-the-operating-mode
- Same section, "The administrator gives a user, such as the office manager, the right to manage the modes of chosen services": add that the service is flagged if it no longer forwards by modes, and that a switch of several services offers only common modes and is ended by hand. Sources: the page above and https://help.webex.com/en-us/article/fozeml/Call-routing-based-on-operating-modes-in-Webex-Calling
- Section `locations`, "To delete a location, first delete its users and workspaces.": add that its numbers go back to the provider, so move them first. Add that numbers can't be added, deleted or moved during a change of PSTN connection to the Cisco PSTN. Source: https://help.webex.com/en-us/article/njvdjf2/Configure-Webex-Calling-for-your-organization
- Section `locations`, "Correct each of them in its own settings.": see doubt 1, the pages disagree.
- Section `main-number`, "Cisco recommends another number for the **emergency callback**": define this number, and say that it must be answered by a person, never by an auto attendant. Source: https://help.webex.com/en-us/article/nzqvtyq/Emergency-Callback-Number-in-Control-Hub
- Section `internal-dialing`, "**The outbound dial digit** is an option for each location.": add that a national number that begins with this digit loses it, unless the digit is dialed once more. Source: https://help.webex.com/en-us/article/pxtu15/Configure-your-Webex-Calling-dial-plan
- Section `numbers`, "The repair: unassign the number, move it, then assign it in the new location.": add the other way, moving the user with **Keep current phone number**, its conditions (not the main number, not the emergency callback number, not in a block) and its effects. Source: https://help.webex.com/en-us/article/h68cdcb/Move-users-from-one-location-to-another
- Section `numbers`, "It is then assigned to a user, a workspace, or a service.": add that a toll-free number can be assigned only to a service. Source: https://help.webex.com/en-us/article/g1gtsdb
