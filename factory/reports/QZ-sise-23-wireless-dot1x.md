# QZ-sise-23-wireless-dot1x — report

File: `content/sise/quizzes/23-wireless-dot1x.yaml`, 10 questions `sise-qz-23-01` to `-10`, objective 2.3.1, English only, all draft.
Difficulty 1,1,2,2,2,3,3,3,3,3. Types: single 6, ordering 1 (pos 6), dragdrop 1 (pos 7), multi 2 (pos 8 and 9). `npx tsx factory/check-quiz.ts sise 23-wireless-dot1x`: 0 problem(s), 0 warning(s).

## Decisions tested (none repeats a mock-exam decision)

1. Why 802.1X goes with an Enterprise mode (EAP keying material sent to the controller).
2. EAP-TTLS with PAP/ASCII inner for one-time passwords.
3. Policy set per SSID: Called-Station-ID ENDS_WITH (Calling-Station-ID trap).
4. Authentication rule condition for EAP-TLS (EapAuthentication; AuthenticationStatus is not available in identity rules).
5. ISE 3.5 Allow Password Change and Windows Server 2025 domain controllers.
6. Order of a PEAP exchange through WLC1 (RFC 3579).
7. WLC1 verification commands (dragdrop).
8. A dedicated Allowed Protocols service for one policy set instead of editing the shared Default Network Access.
9. Reading a 9800 RadioActive trace of an Access-Accept (VLAN, AAA override, MS-MPPE keys).
10. VLAN names in Tunnel-Private-Group-ID so one profile serves two controllers with different VLAN IDs.

The bank already covers many points next to 2.3.1 in other objectives, so I left them out: load balancer stickiness (sise-1a-lb-stickiness), intermediate CA chain (sise-2a-pki-intermediate-chain), CRL bypass (sise-2a-pki-crl-bypass), CoA and dynamic-author (sise-6b-coa-dynamic-author, sise-3a-cwa-coa-missing), NAC with AAA override (sise-3a-wlc-policy-profile-cwa), expired-certificate renewal (sise-5b-renewal-*), RADIUS attribute meanings and packet senders (sise-7a-*).

## Doubts and partly verified facts

- Q3: no fetched page gives the default Called-Station-ID format of the 9800. Tech note 213919 uses `RADIUS:Called-Station-ID ENDS_WITH <SSID>`, and the chapter says the same. The 17.15 "RADIUS Call Station Identifier" chapter shows that the format can be changed (`radius-server attribute wireless authentication call-station-id ...`), but it does not give the default. The stem assumes the default.
- Q10: tech note 213919 says the 9800 accepts a VLAN ID or name in attributes 64/65/81. Tech note 217043 says the VLAN ID returned must exist on the controller. That a returned VLAN name must exist as a VLAN name on the controller is my inference from those two pages.
- Q7: what each `show` command displays comes from the comments in tech note 213919 ("Tag information for AP's", "Detailed information on given policy tag", "Configured AAA servers", "AAA configuration (server, server group, methods)") and from its `show aaa servers | s WNCD` example (current UP). No full output was used.
- Q9: the exhibit follows the RadioActive trace layout of tech note 217043 (lab on IOS XE 16.12.4a). Values, process ID and lengths are adapted (User-Name length 6, Tunnel-Private-Group-Id "30" length 5). No vendor-specific attribute other than the MS-MPPE keys, which appear in that trace.
- Q1 and Q6: the WPA 4-way handshake is not named, because no fetched Cisco page describes it after 802.1X. The keying material rests on RFC 3579 §4.3.9 (MSK sent to the NAS), RFC 3580 §3.16 (MS-MPPE keys) and the 217043 trace.
- Q5: rests only on the ISE 3.5 Segmentation chapter note: Windows Server 2025 domain controllers deny password changes over EAP-MS-CHAPv2 and EAP-GTC, so Allow Password Change is off by default. I did not check this against Microsoft documentation.

## Chapter remarks (not edited)

- Chapter table "Authentication starts but times out → supplicant does not trust ISE; Live Logs often show the supplicant stopped responding": the ISE 3.5 Troubleshoot chapter lists generic causes for "Supplicant Stopped Responding" (supplicant or NAS configuration, short EAP timeout). It does not link the message to certificate trust. Not used in the quiz.
- Chapter says EAP-MD5 is "never on wireless": I did not find this on a fetched Cisco page. Not used as a reason in the quiz.
- The ISE 3.5 attribute table says Network Access EapAuthentication is usable in identity (authentication) rules but not in the rules that choose the allowed protocols. This matches chapter step 3, which uses it in the authentication policy.
- Everything else I checked against the fetched pages (Default Network Access protocols, Preferred EAP Protocol default EAP-TLS, PEAP/TEAP options, Allow Password Change, VLAN attribute numbers, 9800 CLI, `aaa-override`/`nac`) matches the chapter.

## Pages fetched

ISE 3.5 Administrator Guide: Segmentation, Basic Setup, Troubleshoot. Tech notes 213919 (9800 802.1X) and 217043 (9800 dynamic VLAN). 9800 17.15 configuration guide: RADIUS Call Station Identifier, Central Web Authentication, Wi-Fi Protected Access 3, 802.11r BSS Fast Transition, VLANs, VLAN Groups, WLANs, WLAN Security. WPA3 Deployment Guide. RFC 3579, RFC 3580.
