# QZ-ccna-21-trunks-etherchannel — end-of-chapter quiz (2026-12-07)

Output: `content/ccna/quizzes/21-trunks-etherchannel.yaml`, 10 questions `ccna-qz-21-01` to `-10`, English only, `status: draft`.
`npx tsx factory/check-quiz.ts ccna 21-trunks-etherchannel` → 0 problem(s), 0 warning(s).

- Objectives: 2.1.1 (q3), 2.1.2 (q4, q6, q7), 2.1.3 (q1, q5, q8), 2.1.4 (q2, q9, q10).
- Difficulty 1,1,2,2,2,3,3,3,3,3. Positions 6–10: single (q6, q10), multi (q7, q9), dragdrop (q8).
- I read the mock-exam questions for these objectives (`ccna-2a-*`, `ccna-2b-*`) and chose different decisions: default allowed list (no change needed), allowed VLAN `add` on the Port-channel instead of a member, native-mismatch leak shown through a DHCP symptom with CDP disabled, desirable versus trunk + nonegotiate, where each EtherChannel command is configured, SVI up/down caused by a wrong access VLAN combined with `no ip routing`, and `ip default-gateway` ignored while IP routing is on.

## Sources fetched
- Catalyst 9300 17.12: Configuring EtherChannels, Configuring VLAN Trunks, Configuring Interface Characteristics.
- Tech note 16448 "Configure a Gateway of Last Resort that Uses IP Commands" (`ip default-gateway` only when IP routing is disabled; use `ip route 0.0.0.0 0.0.0.0` otherwise).

## Doubts / facts not found word for word
- q1: "LACP is now in IEEE 802.1AX". The fetched page says only 802.3ad. The 802.1AX part comes from my own knowledge, and it appears only in the explanation.
- q5: the page says "misconfigurations in port mode or VLAN mask → suspended" and "if the allowed range of VLANs is not the same, the ports do not form an EtherChannel". The explanation says only "do not stay in the bundle".
- q7: the IOS XE rejection of `switchport nonegotiate` on a dynamic-mode port is backed by the page ("only when the mode is access or trunk"). The exact error text is not quoted.
- q9: the exhibit shows that `switchport access vlan 21` auto-created VLAN0021. This is classic IOS behaviour and matches mock `ccna-2b-access-vlan-autocreate`, but no fetched page states it.
- The layouts of the `show` outputs (`show ip interface brief`, `show interfaces trunk`, `show vlan brief`, `show ip route | begin Gateway`) are standard IOS XE formats that I kept short. They are not quoted from a page.
- The `show interfaces status` value "routed" in the Vlan column could not be verified (the guide's sample shows only VLAN numbers), so I did not use it.
- Not used: the `switchport trunk allowed vlan except` keyword. The VLAN trunks page lists it but does not define it.

## Chapter 21 (not edited)
- Section physical-interfaces, mismatch table: "late collisions **and CRC errors** on the half-duplex side". The usual description puts late collisions on the half-duplex side and FCS/CRC errors and runts on the full-duplex side, and report Q-ccna-2a notes that the two tech notes disagree. The fetched interface guide says only that with one side fixed and one side auto "the link may or may not be up". Suggest rewording. No quiz answer relies on it.
- Section etherchannel: "Catalyst 9300 default `src-mac`". The EtherChannel page's example uses `src-mac`, but the fetched summary did not state the default. Not tested.
- Section physical-interfaces, row "Routed port facing a trunk port: link up but no forwarding". No fetched source confirms it. Not tested.
- Section etherchannel: LACP is "IEEE 802.1AX, originally 802.3ad". The Cisco page says 802.3ad. Consistent, nothing to fix.
