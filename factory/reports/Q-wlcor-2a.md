# Q-wlcor-2a — 60 questions, WLCOR domain `standards` (2.1.x and 2.2.x)

Date: 2026-12-23. Files: `content/wlcor/questions/standards/wlcor-2a-*.yaml`.

## Counts

| Item | Result |
|---|---|
| Objectives | 2.1.1: 9; 2.1.2: 8; 2.1.3: 7; 2.2.1: 12; 2.2.2: 11; 2.2.3: 13 |
| Types | single 44, multi 10, dragdrop 4, ordering 2 |
| Difficulty | easy 15, medium 30, hard 15 |
| Exhibits | 20 questions |
| Position of the right answer (single) | a 11, b 10, c 12, d 11 |
| Right answer is the only longest option | 2 of 44 |

Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-2a-` → 60 files, 0 problem(s).
EIRP, density, channel frequency, PSC, TPC and coverage hole figures were recomputed with a script.

## Sources read today

- With curl: 47 CFR 15.247, 15.403 and 15.407 (law.cornell.edu); Meraki pages (AFC, EU compliance, regulatory domains, RRM, RF profiles, AI-RRM, channel planning, WPA3, Wi-Fi 6 and Wi-Fi 7 guides, Wi-Fi 6E FAQ, 802.11k/r, 802.11w); IEEE 802.11-2024, 802.11ax-2021 and 802.11be-2024 pages; IEEE 802.11 timelines (dated 2026-12-22); wi-fi.org (why certified, MAC/PHY, security, all technologies, 6 GHz regulations by country, membership); etsi.org; itu.int.
- With WebFetch (extracts, not whole pages): 9800 guide 17.18 (RRM, coverage hole detection, countries, AFC, 6 GHz operations); RF reference guide; best practices (characters 0 to 100,000 and 170,000 to 270,000); 9800 RRM deployment guide; RRM white paper, TPC chapter; -ROW note; 6 GHz white paper; Wi-Fi 6E layer 2 security note; configuration model note.

## Access

- **One slip:** the first WebFetch of the best practices page (www.cisco.com) went out in the same message as a local shell command. All the others were alone. No curl on www.cisco.com.
- 404: one guessed ETSI page and the Wi-Fi Alliance FAQ. No refusal. No instruction addressed to an AI was seen.
- No git, no sub-agent, no page saved in the repository.

## Doubts

1. **TPC formula** (`rrm-tpc-third-neighbor`): it comes from the older white paper (AireOS controllers). The formula is in the exhibit and the question asks for the *ideal* power only.
2. **EU limits** (`eirp-eu-four-aps`, `eirp-new-antenna-germany`): values of the Meraki EU table, printed in the exhibit or stem. No question uses the European 6 GHz power limits.
3. **Cable loss in the US rule** (`eirp-us-24-multipoint`): the stem says that the conducted limit applies after the cable, because the rule doesn't mention the cable.
4. **DCA sensitivity** (5, 15, 30 dB): the 17.18 page gives them without a band. The question uses 5 GHz channels.
5. **AFC renewal:** Cisco and Meraki say every 24 hours. 47 CFR 15.407(k) says at least once per day, and allows operation until 11:59 p.m. of the following day after a failed contact. The stem says that the authorization has expired, so the answer doesn't depend on this.
6. **IEEE project list** (`ieee-read-project-list`): status of December 2026, dated in the stem. To review when 802.11bn or the next edition is approved.
7. **RF group leader and coverage holes:** no question asks where coverage hole detection runs, because the 17.18 page doesn't say it.
8. **Regulators other than FCC, ISED, ETSI, CEPT and ITU-R** (Japan, United Kingdom): no question, no accepted source read.
9. The tables in the exhibits are summaries with invented values, not `show` output.

## Chapter to complete / correct

Nothing false found. Facts that the questions use and the chapters don't give:

- **Chapter 21, section `dfs`**, after "If radar appears, all transmission stops on the channel within **10 seconds**, and the AP moves.": add that the channel then stays unavailable for at least 30 minutes. Source: https://www.law.cornell.edu/cfr/text/47/15.407 (h)(2)(iv).
- **Chapter 21, section `country-setting`**, after "The country code sets the legal bands, channels and power.": add that with several countries enabled, RRM channels and power levels are limited to the common ones. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_countries_and_regulations.html
- **Chapter 21, section `afc`**, sentence "The request is repeated at least **every 24 hours**.": correct for Cisco; the US rule allows operation until the end of the following day (doubt 5).
- **Chapter 22, section `wifi-alliance`**, program table: add Passpoint (automatic network authentication). Source: https://www.wi-fi.org/explore-all-technologies
- **Chapter 23, section `rrm-functions`**, paragraph "**RF group.** Controllers with the same **RF group name** can plan together.": add that the name is case-sensitive. Section `dca-dbs`: add the freeze mode, which locks the channel assignment. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_rrm_c9800.html
- **Chapter 23, section `rrm-dashboard`**, after "the access points keep their channel and power, but the optimization stops.": add that the cloud keeps the RRM configuration for seven days for an access point that was without power. Source: https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Auto_RF%3A__Wi-Fi_Channel_and_Power_Management
