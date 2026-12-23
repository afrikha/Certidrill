# QZ-wlcor-54-client-operating-systems — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/54-client-operating-systems.yaml`, all on 5.3.1.
- Types: 7 single, 2 multi, 1 dragdrop. The correct answer is the longest option in 1 of 7 singles (05, by one letter of an SSID name). Positions of the right answers: c, a, d, b, c, c, d.
- `npx tsx factory/check-quiz.ts wlcor 54-client-operating-systems` → 0 problem(s), 0 warning(s).

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extract): 17.18 configuration guide, Disabling Clients with Random MAC Address.
- With `curl`: Microsoft Learn (`netsh wlan`, EAP for network access, EAP changes in Windows 11, Credential Guard known issues, Intune Wi-Fi settings for Apple and Android), Microsoft Support (faster Wi-Fi), Apple 102509 and 102076, NetworkManager reference, Red Hat Enterprise Linux 9 chapter 11, Meraki (MAC address randomization, access control, WPA2-Enterprise on Android, client troubleshooting).

## Doubts and choices

- **07**: the rule "Windows ignores the CN when the SAN contains a DNS name" isn't in the chapter. It is on the Microsoft page and is given in the stem.
- **09**: the wildcard in the server names of an iPhone comes from the Intune page for Apple devices (Apple's own page answered 429). The Linux suffix match comes from the NetworkManager reference.
- **10**: the scenario is invented. It applies two documented rules: without a server name, Windows checks the CA only; `domain-suffix-match` compares the end of the name. The page doesn't describe an attack step by step.
- **06**: the four tickets are invented. The 6 GHz ticket and the changed MAC address follow the chapter's tables.
- **08**: the first exhibit is a summary of settings, not device output. "Deny LAA clients" is the label of the 17.18 guide.
- Not used: PMF with Wi-Fi 7, the `key-mgmt` value of a WPA3-only SSID, Wi-Fi 7 Enterprise on Windows, computer authentication before sign-in, a WLAN with WPA2 and WPA3 in 6 GHz.
- Closest questions of the mock exam: `wlcor-5c-third-radius-server` and `wlcor-5c-renewed-certificate-iphones` (one system each) for 09, `wlcor-5c-linux-ca-without-name` for 10, `wlcor-5c-spot-random-address` for 08. The decisions differ.

## Access

- **One slip**: the only WebFetch of `www.cisco.com` went out in the same message as a local shell command. No `curl` on that site.
- `support.apple.com`, "Connect to 802.1X networks" of the deployment guide: 429, not retried, not cited. One 404 on a guessed Microsoft Learn address.
- No instruction addressed to an AI was followed or found in the parts read (learn.microsoft.com links to an `llms.txt` index). No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter `54-client-operating-systems`: nothing wrong found. Optional additions, besides those of `Q-wlcor-5c.md`:

- "`export profile` and `add profile` move a profile from one computer to another.": for a hidden SSID, `netsh wlan set profileparameter name=… nonBroadcast=yes` (question 03). Source: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan
- "**The name**: the name in the certificate is one that the profile expects.": Windows ignores the CN when the SAN contains a DNS name (question 07). Source: https://learn.microsoft.com/en-us/windows-server/networking/technologies/extensible-authentication-protocol/windows-11-changes
