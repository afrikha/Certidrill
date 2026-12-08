# Q-ccst-net-6b — questions, CCST Networking, security 6.3.1 (English and French), 2026-12-08

## Files written

22 questions in `content/ccst-net/questions/security/`, prefix `ccstnet-6b-`, all objective `6.3.1`, `status: draft`:

| Type | Count | Files |
| --- | --- | --- |
| single | 15 | personal-no-server, enterprise-needs-radius, psk-employee-left, ticket-wpa3-old-laptop, sae-offline-guessing, forward-secrecy-capture, 6ghz-wpa2-ssid, enhanced-open-cafe, hidden-ssid-open, private-mac-filter, 192bit-eap-tls, radius-secret-mismatch, ticket-forget-network, default-ssid-name, guest-network |
| multi | 4 | m-weak-router-settings, m-radius-fields (Choose three), m-wpa3-statements, m-enterprise-benefits |
| dragdrop | 2 | dd-8021x-roles, dd-wpa-generations |
| ordering | 1 | order-8021x-join |

The task's type mix adds up to 23 (16 + 4 + 2 + 1) for 22 questions. I wrote 15 single questions so the total stays at 22.
- Difficulty: 8 easy, 11 medium, 3 hard (forward-secrecy-capture, 192bit-eap-tls, m-wpa3-statements).
- Correct single answers are spread over the options: a 3, b 4, c 4, d 4.
- Exhibits: 7 questions (tickets, technician's notes, a settings summary). Per the instruction, none is a command output, because I fetched no page that shows the layout of a CLI or OS output for this topic.

## Check

- `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-6b-`: 22 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccst-net --prefix ccstnet-6b-`: 0 problem(s), 0 warning(s).
- Before writing, no stem in `content/ccst-net/questions/` covered WPA or wireless security. 6a works on 6.1.1/6.2.1 at the same time.

## Sources fetched (2026-12-08)

- Cisco, "WPA3 Deployment Guide": SAE, offline dictionary protection, forward secrecy, PMF required (Optional but not disableable in transition mode, mandatory on 6 GHz), transition mode for 2.4/5 GHz only and "only when necessary", WPA2 not permitted on 6 GHz, 192-bit mode (GCMP-256), Enhanced Open with Diffie-Hellman.
- Meraki, "WPA3 Encryption and Configuration Guide": WPA3 Only vs transition mode, 192-bit mode limited to EAP-TLS with certificates on the supplicant and the RADIUS server, a different SAE secret for each authentication, each guess needing live interaction.
- Meraki, "Wireless Fundamentals: Encryption and Authentication": WEP (original 802.11, easily decoded, deprecated), WPA/TKIP (per-frame key, susceptible), WPA2 AES-CCMP with PSK, WPA3 PMF, 802.1X user-level authentication vs a PSK that is open to social engineering.
- Meraki, "Configuring RADIUS Authentication with WPA2-Enterprise": host, auth port 1812 by default, shared secret that must match, AP as RADIUS client/authenticator that only relays, client as supplicant, PEAP-MSCHAPv2 asking for credentials.
- Meraki, "How to Configure Hidden SSIDs": blank SSID in beacons, "does not provide any security", manual client configuration.
- Wi-Fi Alliance, "Security | Wi-Fi Alliance": WPA3 mandatory for Wi-Fi CERTIFIED devices, PMF required, Enhanced Open = unauthenticated encryption.
- CISA, "Securing Wireless Networks": change default passwords and the SSID (the default SSID can reveal the router type), guest access with a separate password.
- Apple, "Use private Wi-Fi addresses on Apple devices": a different MAC address for each network by default, turned off per network in Wi-Fi settings.
- Microsoft Support, "Fix Wi-Fi connection issues in Windows": Manage known networks > Forget, then reconnect with the password.

## Doubts and deviations

- **forward-secrecy-capture**: no fetched page says outright that a recorded WPA2-Personal handshake plus the passphrase decrypts the recorded traffic. The Cisco and Meraki pages present forward secrecy as a WPA3 gain over WPA2. The WPA2 side comes from standard knowledge (PSK-derived keys plus nonces exchanged in clear) → FIX-ccst-net-bank: verify, or drop this question.
- **order-8021x-join**: the claim that the access point lets data traffic, including DHCP, through only after the RADIUS server accepts the client is standard 802.1X behaviour. The fetched Meraki page does not state it.
- **dd-wpa-generations**: "WPA2 = AES-CCMP with PSK in Personal mode" is used to tell WPA2 apart from WPA. Some WPA implementations also offered AES as an option. The Meraki page ties WPA to TKIP only.
- **6ghz-wpa2-ssid / m-weak-router-settings**: the distractor "WPA/WPA2 mixed mode adds WPA (TKIP)" follows the course chapter and is not on a fetched page.
- **CISA vs the course on hiding the SSID and MAC filtering**: CISA lists MAC filtering and "avoid publicizing your SSID" as measures, while Meraki says a hidden SSID "does not provide any security". The questions follow Meraki and the course. No question makes MAC filtering the wrong answer only because it is weak: private-mac-filter tests the private-address cause.
- Not used because not verified on a fetched page: WPS PIN weakness, the WPA2 passphrase length (8–63), RADIUS accounting port 1813, the exact Windows/iOS error messages (tickets quote the user's words instead).
- Related decisions, kept apart on purpose: psk-employee-left (Personal: replace the passphrase on every device) and m-enterprise-benefits (Enterprise: disable one account).
- French: Windows menu names are not given in French (only described), because no fr-fr page was fetched. « demandeur (supplicant) » and « authentificateur (authenticator) » keep the English terms in parentheses. « confidentialité persistante » follows the course chapter.
- References use the two Meraki URLs I fetched (`/MR/...` paths). The pages identify newer `/Wireless/Design_and_Configure/...` paths, so the links may be redirects.
