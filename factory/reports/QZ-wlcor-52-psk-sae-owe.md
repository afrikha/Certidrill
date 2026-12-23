# QZ-wlcor-52-psk-sae-owe — end-of-chapter quiz (2026-12-23)

File: `content/wlcor/quizzes/52-psk-sae-owe.yaml`, 10 questions, objective 5.2.1.

- Types: single 6, multi 2, ordering 1, dragdrop 1. Correct positions of the `single` questions: c, a, d, b, a, c. The correct answer is the longest option in 1 of 6 (question 04, a command name).
- Check: `npx tsx factory/check-quiz.ts wlcor 52-psk-sae-owe` → 0 problem(s), 0 warning(s).

| # | Decision tested |
|---|---|
| 01 | OWE: origin of the master key |
| 02 | Identity PSK: what the server recognizes |
| 03 | Forward secrecy: which recordings a leaked passphrase opens |
| 04 | Anti-clogging threshold against a flood of SAE requests |
| 05 | OWE and a consent page together |
| 06 | Order of an identity PSK connection; the passphrase never leaves the device |
| 07 | Recognize PSK, SAE, 802.1X and OWE in a capture |
| 08 | PMF optional with a mixed fleet: who is protected |
| 09 | Weak point of transition mode; two WLANs with two different keys |
| 10 | Review of five WLANs: Multi-PSK gives no VLAN, no OWE transition in 6 GHz |

## Sources read

- `www.cisco.com` (WebFetch, extracts): 17.18 guide `m_wpa3.html` (first 100,000 of 109,996 characters), `m_multi-preshared_key_or_multi-psk.html`, `m_pvt_psk_ewlc.html`, `m_vewlc_802_11w.html`; `wpa3-dg.html`
- `documentation.meraki.com`: WPA3 guide, 802.11w, identity PSK without RADIUS
- RFC 8110

## Doubts

1. Question 03: "WPA2-PSK: passphrase and recorded handshake give the session keys" is standard knowledge, as in the chapter. The pages cited only say that SAE has forward secrecy.
2. Question 07: the number of EAP frames (18) is invented; the number depends on the method and on the size of the certificates. The two authentication frames of an open authentication and the four of SAE (two commit, two confirm) are standard. No page that I read counts them.
3. Question 10, W4: the WPA3 specification forbids OWE transition in 6 GHz (quoted by the Meraki WPA3 guide), the Cisco deployment guide advises against it. The stem therefore says "respect the WPA3 specification". The controller doesn't block the configuration as far as the chapter knows.
4. Avoided: WPA2 and WPA3 together on a WLAN in 6 GHz, PMF with Wi-Fi 7, whether PMF is applied by itself, SSID names of OWE transition.

## Access

Every `www.cisco.com` page read for this chapter was fetched alone in its message (the slip noted in `QZ-wlcor-51-external-authentication.md` concerns chapter 51). No refusal, no instruction to an AI, no git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

`52-psk-sae-owe`: no wrong sentence found. To add:

- Section `psk-variants`, "MPSK … Any of the five opens the same network": with FlexConnect and central authentication, an access point in standalone mode accepts only the key with priority 0; Multi-PSK doesn't support local authentication (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_multi-preshared_key_or_multi-psk.html).
- Section `psk-variants`, identity PSK: the order of the exchange, tested by question 06: association request, MAC address to the server, passphrase in the Access-Accept, master key, handshake (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_pvt_psk_ewlc.html).
- Section `sae`, "The *anti-clogging threshold* limits the effect of a flood": name the command `security wpa akm sae anti-clogging-threshold`, which counts open sessions (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wpa3.html).
