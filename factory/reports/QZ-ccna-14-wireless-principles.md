# QZ-ccna-14-wireless-principles — report

Quiz: `content/ccna/quizzes/14-wireless-principles.yaml`, 10 questions (1.5.1 ×2, 1.5.2 ×3, 1.5.3 ×2, 1.5.4 ×3). Check: `npx tsx factory/check-quiz.ts ccna 14-wireless-principles` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-07)

- WPA3 Deployment Guide (cisco.com): WPA3-Enterprise builds on WPA2-Enterprise with 802.1X/RADIUS and 802.1X-SHA256 AKM; PMF required on all WPA3 connections; 192-bit mode optional (GCMP-256), 128-bit by default; WPA2 not permitted on 6 GHz; PMF mandatory on 6 GHz; H2E mandatory for 6 GHz and Wi-Fi 7; OWE for password-less encrypted networks; OWE transition mode not supported on 6 GHz; WPA2/WPA3 transition mode with 6 GHz since 17.12.1 (only the WPA3 part applies on 6 GHz).
- Wireless RF Reference Guide (cisco.com): 6 GHz US = 59×20, 29×40, 14×80, 7×160 MHz; directional antennas give passive gain, not amplification.
- RF Power Values (cisco.com): dBm/mW table (13 dBm = 20 mW, 14 = 25, 17 = 50, 20 = 100, 23 = 200), 3 dB and 10 dB rules, EIRP = Tx power + antenna gain − cable loss.
- Catalyst 9800 configuration guide 17.9.x, Radio Resource Management: TPC, DCA, coverage hole detection, ED-RRM with CleanAir.
- Meraki High Density Wi-Fi Deployments: at most 3 SSIDs recommended (requirement in high density), more than five SSIDs creates substantial management-frame airtime overhead; 20 MHz channels in high density.
- Meraki Wi-Fi 6E FAQ: WPA3 mandatory on 6 GHz, PSC and RNR discovery (not used as a reference).

## Doubts and unverified points

- Q8 (stadium SSIDs): "Open is not allowed on 6 GHz" is not stated in so many words by the WPA3 Deployment Guide (it says WPA3 is mandatory on 6 GHz and lists OWE for open networks). The answer does not depend on it: the Fans SSID requires encryption, which Open lacks.
- Q10 (fewer SSIDs): the mechanism (beacons per SSID consuming airtime on every same-channel radio) is backed by the Meraki high-density page; Cisco 9800 documentation was not fetched for it.
- The 17.9.x RRM guide is an older release; TPC/DCA definitions have not changed, but a newer release page could replace the reference.

## Chapter issues (not edited)

- Known error, already listed for the correction pass: the Security protocols section (table row "SSID broadcast on 6 GHz … no mixed mode" and the Exam trap "An SSID in WPA2/WPA3 transition mode cannot be offered on 6 GHz") contradicts the WPA3 Deployment Guide: since IOS XE 17.12.1 a transition-mode WLAN can include 6 GHz, where only the WPA3 settings apply. No quiz answer relies on the chapter's wording; Q8 and Q9 use WPA2-only SSIDs, which remain forbidden on 6 GHz.
- The WPA3 table says WPA2 is "not allowed in 6 GHz": correct for a WPA2-only SSID; the same transition-mode nuance applies.
- No other discrepancy found with the pages fetched.

## Mock-exam overlap

All 49 mock-exam questions of 1.5.1–1.5.4 were read. The quiz tests other decisions: 80 MHz channel count in 6 GHz, dBm→mW, TPC as the RRM function, what changes from WPA2- to WPA3-Enterprise, a 6 dB drop as a quarter, fixes (not causes) per interference ticket, EIRP preserved after an antenna swap, security per SSID across bands, an AI 6 GHz design (160 MHz count + WPA2), and SSID overhead as the cause of utilization.
