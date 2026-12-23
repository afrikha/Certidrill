# Q-clhct-3c — 50 questions, CLHCT domain `management` (2026-12-23)

Files: `content/clhct/questions/management/clhct-3c-*.yaml`. English only, all draft. World: Webex Meetings, Webex App messages, registration of phones and RoomOS devices.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 3.3.1 | 19 | 15 | 3 | 1 | 0 |
| 3.4.1 | 12 | 9 | 2 | 1 | 0 |
| 3.5.1 | 19 | 13 | 3 | 1 | 2 |

- Difficulty: easy 13, medium 25, hard 12. Exhibits: 29, all of 15 lines or fewer.
- Positions of the right answer (single): a 9, b 8, c 10, d 10. The right answer is the longest option in 6 of 37, ties included.
- Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-3c-` → `50 files, 0 problem(s)`.
- Compared with the stems of `clhct-1*`, `clhct-2*`, `clhct-3a-`, `clhct-3b-` and of the CLCOR questions on meetings, messages and Webex devices. Five drafts too close to an existing question were replaced (host policy for participants, common access point, NTLM proxy, option 42 as a single question, phone added again with `#000`).
- Closest remaining pairs: `ms-invited-by-partner-refused` (symptoms) and `clcor-5d-msg-only-own-group-spaces` (choice of the control); `dv-ord-wrong-time-source` (order of the events) and `clcor-1c-dhcp-option-42-webex` (the cause).

## Sources read

- `help.webex.com` with `curl` (all 200). Used as references: `ni3wlvw`, `nlapmibb`, `WBX9000036485`, `agrt8`, `ne9iydeb`, `pesuw`, `WBX000028782`, `WBX000023772`, `b2exve`, `ndb7w0db`, `nz17xaab`, `u3uiam`, `s189es`, `no5dwuq`, `nujzhkab`, `708ce3`, `nutc0dy`, `ng7w8cj`, `5wy2h0`, `WBX1122`, `WBX9000018881`, `luzmeeb`, `mykour`, `ov50hy`, `n2g8glg`, `WBX000028402`, `cy2l2z`.
- Read or skimmed only: `n9r1aac`, `baztm6`, `o9j6zx`, `n0rlwxe`, `nizi9w8`, `n3xhuxx`, `nk4o0ym`, `kcmxs6`, `n76ogrbb`, `n62z1k5`, `nlbihhs`, `iqy5ww`, `n4b3rrr`, `WBX5154`, `WBX63066`, `WBX000020269`, `WBX9000036495`, `WBX9000036497`, `WBX9000032753`, `ncbzpu`.
- www.cisco.com: one fetch, alone in its message, of the technical paper "Troubleshooting Webex Meetings and Calls" (PDF). The fetch tool saved the file without readable text; the text was extracted locally in the scratch folder.
- No refused page, no page with instructions for an AI. No git command. Pages saved only in the scratch folder.

## Doubts

1. **`mt-who-waits-in-lobby`**: `ov50hy` defines a guest as a person who didn't sign in or wasn't invited. `n3xhuxx` and `nk4o0ym` say "guests from outside of your organization". The question follows `ov50hy`, and the exhibit states the rule for signed-in users of the organization. The delay of the automatic lock also differs between the two pages: not used.
2. **`dv-certificate-of-company-proxy`**: the pages say that a TLS-inspecting proxy needs a CA known by the device, installed through Cisco TAC. The exemption is documented for meeting media (`WBX000028782`) and for WebSocket trouble (`b2exve`). That an exemption also removes this certificate error follows from the way inspection works.
3. **`ms-upload-by-space-owner`**: `pesuw` puts direct messages with external people among the "externally-owned spaces (both group and direct message)", while `baztm6` says that in a direct space each organization owns the content of its own users. The question follows the text of the setting.
4. **`ms-old-policy-old-violations`**: the page tells customers who "have already enabled" policies to delete them and add them again. The stem says that the policy is older than this enforcement.
5. **`mt-guest-on-company-computer`**: the registry method is described for Windows. The part of the page on Webex devices contradicts itself and isn't used.
6. **`mt-vpn-far-media-node`**: the paper describes this case. The remedy (Webex traffic outside the VPN) is in the explanation only, not in the options.
7. **`dv-automatic-onboarding-hidden`, `dv-ord-zero-touch`**: the minimum RoomOS version is young and may move. The stems only say that the version supports the method.
8. **`dv-dd-status-of-phones`**: Offline needs at least 4 hours and Expired more than 60 days (`nz17xaab`). The situations are far from both limits (one day, six months).
9. Meeting thresholds differ between the pages: every threshold used is in the exhibit or the stem.
10. The exhibits are simplified summaries written for the questions, not screens of Control Hub.

## Chapter to complete / correct

Sources: `WX/` = `https://help.webex.com/en-us/article/`.

**Chapter 36 (`36-endpoint-registration.en.md`)**

- "NTP server        192.0.2.1      not reachable  (source: DHCP)" (example of the board in Oslo): `WX/WBX000028782` lists `activation.webex.com`, which sets the time of cloud-registered video devices. The example is safer with a desk phone, the case that `WX/WBX000023772` describes. To check before a change.
- "3. Add it to the new owner, by code or by MAC address.": add that with a MAC address, `#000` is entered on the Activation Code screen (`WX/n9r1aac`).
- "On a new video device, the proxy options are on the registration screen.": tested and missing: the certificate of the server of an HTTPS PAC file, and the client certificate, which must be activated for the purpose `HttpProxy` (`WX/no5dwuq`). Also the 407 answer and its message on the screen (`WX/WBX000028402`).
- "Typical mistakes" of the table on activation: add the network settings of an ATA, to be done before the activation (`WX/ndb7w0db`), and the wired MAC address, not the Wi-Fi one (`WX/nujzhkab`).
- "On a network that requires it, enable it on the phone first.": add the choice of the call service on a 9800 phone, **Cisco cloud service** for Webex Calling (`WX/s189es`).
- Section "Tests and logs": add the **Cloud Connection Test** button of the setup wizard (`WX/luzmeeb`), the alert "Device credentials will soon expire" (`WX/u3uiam`) and **Registration Pending** in Device Connector (`WX/nutc0dy`).

**Chapter 35 (`35-meetings-messages.en.md`)**

- "Two lines for one person": add that for phone audio Control Hub gives only a MOS, without a cause (PDF https://www.cisco.com/c/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf), and that a meeting in which everyone dialed in has no data (`WX/ni3wlvw`).
- "The colour of the quality line uses only the end-to-end loss and the latency.": add the solid gray line (old client, minimal data) and the dotted one (media off) (`WX/ni3wlvw`).
- Section on the record of the meeting: missing the role **Advanced Troubleshooting Access** to join a live meeting, the setting that collects network details, off by default (`WX/ni3wlvw`), and the live monitoring alert (`WX/mykour`).
- "Two organization settings can also stop a participant": add that a guest or a personal account escapes them without the organization ID on the computer (`WX/nlapmibb`).
- "When such a policy is applied, users who break it are removed from group spaces": older policies must be deleted and created again to act on existing spaces (`WX/ne9iydeb`).
- Section on messages: missing notifications (device settings before app settings, `WX/5wy2h0`; quiet hours, `WX/ng7w8cj`), the control on group spaces owned by others (`WX/agrt8`), the deactivated account (`WX/WBX9000036485`), and the domains `*.clouddrive.com`, `*.giphy.com` and `safebrowsing.googleapis.com` (`WX/WBX000028782`).
