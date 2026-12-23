# FIX-clhct-bank-apis — correction pass, question bank CLHCT, domain apis (2026-12-23)

68 questions read (`clhct-7a` 33, `clhct-7b` 35) and compared with the pages that they cite. 7 files changed. No answer key was wrong, and no question was rewritten.

Checks: `CERT=clhct factory/validate.ts --prefix clhct-7` → 68 files, 0 problem. `content:validate -- --cert clhct` → 0 problem, 0 warning. All JSON exhibits parse, and none is longer than 15 lines. Among the 50 single questions, the correct option is the longest in 11. Correct positions: a 12, b 13, c 13, d 12.

`DV/` = `https://developer.webex.com/`; `RO/` = `https://roomos.cisco.com/`

## Changed files

- `clhct-7a-mac-self-signed-server.yaml`: the configurations `HttpClient AllowInsecureHTTPS` and `HttpClient AllowHTTP` take `True` or `False`, not `On`. Options a and b corrected. The second reference is now the page of the configuration. RO/xapi/Configuration.HttpClient.AllowInsecureHTTPS/, RO/xapi/Configuration.HttpClient.AllowHTTP/, RO/doc/Features/HttpClient
- `clhct-7a-hub-submission-to-correct.yaml`: the explanation no longer gives `Shift Planner for Webex` as a valid name, because the page contradicts itself on this point (see below). DV/app-hub/docs/app-hub-submission-process
- `clhct-7a-msg-spaces-of-one-employee.yaml`: the stem says which two people can give a token, that the administrator has no other role, and that the scopes aren't the obstacle. The explanation of option b keeps to the page: `roomId` is required, with an exception only for a compliance officer. DV/messaging/docs/api/v1/memberships/list-memberships
- `clhct-7b-call-test-caller-class.yaml`: incomplete phone number replaced by `+13125550161`. Form only. DV/calling/docs/api/v1/call-routing/test-call-routing
- `clhct-7b-ppl-partial-license-answer.yaml`: the request of the exhibit now gives an extension and a location for the calling license, which the page requires. DV/admin/docs/api/v1/licenses/assign-licenses-to-users
- `clhct-7a-ros-before-software-upgrade.yaml`, `clhct-7a-ros-dd-type-of-element.yaml`: reference title "xAPI Reference (Top Level)" replaced by the title of the page, "xAPI". RO/xapi

## Not confirmed / left as is

- Doubts of the Q- reports settled without a change:
  - `clhct-7b-mtg-hour-without-zone`: the Meetings guide gives UTC as the default twice, once for a series "when [it] was scheduled". DV/meeting/docs/meetings
  - `clhct-7b-mtg-space-meeting-refused`: the page says that the request fails if the caller isn't a member of the space, even with administrator scopes and `hostEmail`. DV/meeting/docs/api/v1/meetings/create-a-meeting
  - `clhct-7b-evt-meetings-list-empty`: the table of the guide has only `ended` for meetings. DV/compliance/docs/compliance-events
  - `clhct-7b-evt-text-before-the-edit`: the guide says that `data` shows the resource at the time of the event.
  - `clhct-7b-ppl-licenses-not-in-list`, `clhct-7b-evt-message-from-an-app`, `clhct-7b-evt-end-in-the-future`: they agree with the pages.
- `clhct-7a-mac-self-signed-server`: the page of the command `HttpClient Post` still writes `On` for this configuration. The page of the configuration and the guide write `True`. The value doesn't separate the options, so the answer doesn't depend on it.
- `clhct-7a-hub-submission-to-correct`: the review list of the page forbids "Webex" and "Cisco" in the title without permission, and its section on the name accepts them at the end. The name of the exhibit begins with "Webex", which both refuse.
- `clhct-7a-msg-card-answered-twice`: two pages disagree on the edit of a message with a card. The card has a photo, a case that both refuse.
- Near-duplicates: no pair with the same decision inside the domain. Some questions are close to a quiz question (72-07, 72-08, 73-04, 73-08, 73-09, 74-03, 74-06, 74-09), with another situation.
- Reference titles: "Events & Archiving" is the title in the navigation path of its page, whose browser title is only "Webex Compliance". Kept.
- Access: no refusal, no page of www.cisco.com needed, and no instruction addressed to an AI was seen in the pages.

## Priority for the human review

- `clhct-7a-msg-spaces-of-one-employee`: the page never names the full administrator; the answer rests on its single exception for compliance officers.
- `clhct-7a-hub-submission-to-correct`: the rules of App Hub can change, and the page contradicts itself on the name.
- `clhct-7a-mac-self-signed-server`: two official pages give different values for the same configuration; a test on a device would settle it.
- `clhct-7b-mtg-hour-without-zone`: the default time zone is in the guide, but not in the field table of Create a Meeting.
- `clhct-7a-ros-personal-device-privacy`: the marks are those of the portal in December 2026, and they can change with a RoomOS release. The exhibit gives them.

## Chapter to complete / correct

- **71**, `where-code-runs`, "It works only if the setting `HttpClient Mode` is `On`": when the settings for a self-signed certificate are added (point of Q-clhct-7a), write their value as `True`, not `On`. RO/xapi/Configuration.HttpClient.AllowInsecureHTTPS/
- **72**, `people-update`, "`PATCH /licenses/users` adds or removes a licence": add that a calling license needs a phone number, or an extension with a location. DV/admin/docs/api/v1/licenses/assign-licenses-to-users
- The points already listed by the Q- and QZ- reports are not repeated.
