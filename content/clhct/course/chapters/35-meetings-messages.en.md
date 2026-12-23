"The meeting was bad" and "my message doesn't arrive" are complaints, not symptoms. The first task is to turn them into something that can be checked: who, on which device, on which network, in which meeting or space. Control Hub then gives precise evidence for a meeting. For a message, the method matters more. The running case is an architecture studio that works every day with outside engineers.

<!-- section: meeting-record | objectives: 3.3.1 -->
## Find the right record of the meeting

The troubleshooting pages of Control Hub keep the recent meetings, and show meetings in progress too. Search with the email address of the host or of a participant, the meeting number, the conference ID or the name of a device.

| Situation | What to know |
| --- | --- |
| Meeting in a Personal Room | The number of the room is the same for every meeting: use the date and the person |
| Meeting hosted by another organization | You see only your own participants. The other side must read its own record |
| Two lines for one person | The person uses a phone for the audio, or a paired device. Read both lines together |
| Audio by telephone | The record gives only a score (MOS), without the cause. If everybody dialed in, there is no quality data |
| Meeting in progress | A full administrator with the role **Advanced Troubleshooting Access** can join it to help |

**Live meeting monitoring** can also warn you during a meeting, with the thresholds that you choose. The access point or the switch port of a participant appears only if **Allow Cisco to collect network details** is on. It is off by default.

Then ask how far the problem extends. One participant points to a device or a local network. All the participants of one office point to the network of this office. Everybody, when the same person speaks, points to this person.

<!-- section: cannot-join | objectives: 3.3.1 -->
## The participant can't join, or leaves too early

For each participant, the record gives a **System Code** that tells how the session ended.

| Evidence | Meaning | Next step |
| --- | --- | --- |
| **Leave Waiting Room** | The person waited in the lobby and never entered | The host hadn't started the meeting. This isn't a network fault |
| **Time Out** | The connection was lost by a network error | Check the network of this participant |
| **Fallback to PSTN** | The callback through Edge Audio failed and was repeated over the PSTN | The meeting worked. Check the Edge Audio path |
| No line at all for this person | Nothing shows that the person joined | Look at the restrictions below, then at the network |

**Join meeting time** is the time to load the preview, plus the time from **Join Now** to the connection. It excludes the choices in the preview and the wait in the lobby, and it has no value for a person who joins by telephone. A user who complains about "five minutes to join" with a short join time wasn't delayed by the network.

Two organization settings can also stop a participant, and they work in opposite directions:

| Setting | Who is stopped | Example |
| --- | --- | --- |
| Restriction on **external users** in internal meetings | Guests from outside, by email domain | An engineer can't enter the studio's meetings |
| Restriction on **external sites** for internal users | Your own users, by Webex site | An architect can't enter a customer's meeting, and enters the studio's meetings normally |

So an architect who fails with one customer only isn't helped by a change of the studio's lobby. Either the studio's settings don't allow the customer's site, or the customer restricts external users.

A user who joins as a guest or with a personal address escapes these restrictions, unless the company adds a token with its organization ID to its devices.

A missing function inside the meeting follows another rule. When the **host's** settings turn off a function such as the chat, nobody has it in this meeting. When the host has it, each participant still depends on their own settings.

> **Exam trap.** Only one participant has no chat, and the others use it: look at the settings of this participant. Nobody has the chat: look at those of the host.

<!-- section: which-leg | objectives: 3.3.1 -->
## Bad sound: which leg loses the packets?

Audio crosses two legs: from the speaker to the Webex cloud, then from the cloud to the listener. The record gives three measurements of loss for each participant.

| Measurement | Path |
| --- | --- |
| **Sending** | From this participant to the cloud |
| **Receiving** | From the cloud to this participant |
| **End to End** | From the speaker to this participant, after the recovery of lost packets |

The colour of the quality line uses only the end-to-end loss and the latency. It describes what the participant **hears**, not what they send.

```text
Poor: end-to-end loss above 5 %, or latency above 400 ms

While Ana speaks
Participant   Sending   Receiving   End to End   Latency   Quality
Ben           0.2 %     0.4 %       8.9 %        75 ms     red
Carla         0.1 %     0.3 %       8.7 %        80 ms     red
Ana           9.4 %     0.2 %       -            60 ms     -

While Ben speaks
Ana           9.1 %     0.2 %       0.3 %        60 ms     green
Carla         0.1 %     0.3 %       0.4 %        80 ms     green
```

Ben and Carla have red lines, but their own legs are clean: 0.4 % and 0.3 % in reception. The loss is already present when the audio arrives in the cloud, and Ana sends with a loss of 9.4 %. The network to repair is Ana's. Ana doesn't notice it: Ben's voice arrives well.

> **Exam trap.** The participant with the red line isn't always the one with the bad network. Compare their receiving loss with their end-to-end loss. If only the second is high, look at the sending loss of the speaker.

A **gray** line isn't a quality. Solid gray: little data, because the app is too old or the device is on-premises. Dotted gray: the audio, the video or the sharing was off.

A green line can hide a weak network. If the receiving loss is high and the end-to-end loss low, the recovery of packets does its work today. The network still deserves a check.

<!-- section: transport | objectives: 3.3.1 -->
## Transport, equipment and changes

The details of a participant also show the transport of the media, the hardware and the load of the computer.

| Evidence | Cause | Correction |
| --- | --- | --- |
| **Audio Transport** is TCP for everybody in one office, with a high latency | The firewall blocks the media over UDP, and the app fell back to TCP | Open outbound UDP 9000 and 5004 to Webex |
| The transport is xTLS, through the web proxy | UDP and the first TCP choice are blocked, so the media uses port 443 | The same rule, and no proxy on the path of the media |
| The meeting opens, but audio and video never connect behind a proxy that inspects TLS | The media servers of the meetings can't be inspected | Exempt their domains from the inspection |
| Low loss, very high **system** CPU, normal CPU of the Webex App | Another program loads the computer | Close it |
| A diamond on the timeline, and the problem starts there | The participant changed the network, the microphone, the speaker or the camera | Study the new choice |
| The participant isn't muted in Webex, but nobody hears anything | The headset has its own mute button, which Webex doesn't show | Check the button and the selected microphone |

> **Exam trap.** Blocked UDP doesn't give silence. The app falls back to TCP, and the meeting works with more delay.

The transport shown is the **first** one used. A participant who starts in the office and moves to a mobile network keeps the first value in the record.

Low video resolution isn't always a fault either. In a grid of many participants, each image is small and a low resolution is normal.

<!-- section: message-method | objectives: 3.4.1 -->
## A message problem: reduce the field

There is no quality line for a message. The method is to change one element at a time.

| Test | If the problem disappears | If it remains |
| --- | --- | --- |
| The same account in the web app | The installed app or the computer | Account, policy or service |
| Another device, on the same network | The first device | Network, account or policy |
| The same device on another network, or without the VPN | Firewall, proxy or VPN | Device, account or policy |
| Another member writes in the same space | The user | The space, or the policy |
| Another file, of another type | The file or a file policy | The storage domain |

Ask for the exact error text, the sender and the receiver, and whether the space contains external people. If several users in different places have the same trouble, look at the Webex service status before anything else.

If only the installed app fails, reset its database in the **Health Checker**. Reinstalling is the last step.

The Webex App uses several domains, and they can be blocked separately:

| Symptom, on one network only | Look at |
| --- | --- |
| Text messages pass, files, images and whiteboards fail | The domain `*.webexcontent.com`, which stores them |
| Only the GIFs fail, or only the previews of links | `*.giphy.com`, or `safebrowsing.googleapis.com` |
| Messages arrive when the app is open, but the mobile gives no notification | The push services of Apple and Google |
| Nothing works after the start of TLS inspection | The certificate authority of the proxy, missing on the computers |

If notifications are missing on every network, read the settings first: those of the phone's system win over those of the app, and **Quiet hours** mutes messages and calls.

> **Exam trap.** Files that fail only **at the office** suggest a blocked domain. Files that fail only **outside** it suggest the policy that limits file sharing to the trusted network.

<!-- section: external | objectives: 3.4.1 -->
## External people: which side refuses?

Each organization has its own setting for external messaging: allow everybody, allow all except some domains, or allow some domains only. Both settings count. One refusal is enough.

```text
Studio (example.com)      Allow all domains except the blocked domains
                          Blocked: rival.example.org
Engineers (example.net)   Allow selected domains only
                          Allowed: partner.example.org

Ana (example.com) invites Omar (example.net) to a space   -> refused
```

The studio allows `example.net`, so there is nothing to correct on this side. The engineers' list doesn't contain `example.com`. Their administrator must add it. An allowed list that is empty blocks everybody.

A second fact confuses users: the restriction is applied when a person **joins** a space. It doesn't remove the existing members.

| Observation | Explanation |
| --- | --- |
| Two colleagues of Omar still write in an old space, and Omar can't join it | They joined before the restriction. They keep their place |
| An external member left the space and can't come back | Coming back is a new join, so the restriction applies |
| Bots still work | The restriction doesn't apply to bots |

> **Exam trap.** External members who still write in an old space don't prove that external messaging is open. Test with a new invitation.

A separate control prevents your users from joining group spaces **owned by other organizations**. Direct messages and your own spaces still work with the same people.

**Internal** communication policies between groups behave differently. When such a policy is applied, users who break it are removed from group spaces, and their one-to-one spaces become **read-only**. A policy that is older than this function must be deleted and added again to act on existing spaces.

<!-- section: files-history | objectives: 3.4.1 -->
## Files refused, messages gone

When text passes on every network and files don't, read the file policies:

| Evidence | Policy |
| --- | --- |
| One extension fails, the others pass | The list of allowed file types |
| Small files pass, large ones fail | The size limit |
| It works in the studio's spaces and fails in a customer's space | A restriction for internal users in spaces owned by others |

These policies cover spaces. File sharing in meetings has its own settings, so a file that is refused in a space can pass in a meeting.

Old messages that disappear for everybody are rarely lost by a fault. The content of a group space follows the retention of the organization that **owns** the space. An architect may lose the old messages of a customer's space even if the studio keeps everything. The owner stays the same when the creator leaves. In a conversation between two people, each organization owns what its own user writes. **View space policy**, in the space, shows the owner and the retention. After the period, the content can't be recovered.

<!-- section: key-points -->
## Key points

- Find the extent first: one participant, one office, or everybody when one person speaks.
- **Sending** is participant to cloud, **Receiving** is cloud to participant, **End to End** is speaker to participant. Only the last one, with the latency, gives the colour.
- A red line with a clean reception points to the speaker's sending leg.
- TCP or xTLS as the media transport means that UDP is blocked. The meeting works, with more delay.
- **Leave Waiting Room** is a lobby matter, **Time Out** is a network matter.
- For messages, change one element at a time: app, device, network, space, file.
- External messaging needs the agreement of both organizations. It is checked when a person joins, so old members remain.
- Files that fail alone point to their storage domain or to a file policy. Old messages follow the retention of the owner of the space.
