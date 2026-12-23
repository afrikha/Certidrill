# QZ-enna-14-cisco-platform-integrations — end-of-chapter quiz (2026-12-22)

`content/enna/quizzes/14-cisco-platform-integrations.yaml`: 10 questions on 1.5.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: c a b d c d; the right option is never the longest.

## Sources

- curl: `docs.thousandeyes.com` (Webex Control Hub, RoomOS, Secure Client module, SD-WAN Manager workflow and feature templates, Meraki MX, Meraki data enrichment, cloud-managed wireless); help.webex.com nymfj2d; the Meraki MX configuration guide was downloaded but not needed.
- `www.cisco.com`, WebFetch, one page per message with nothing beside it: agent in a service VPN; Monitor Application Health (release 3.2.x); Configure ThousandEyes integration (release 3.3.x). WebFetch returns extracts, not the full page.
- No refusal. Pointers for AI tools on the ThousandEyes pages: ignored.

## Doubts

- 06: help.webex.com says that an administrator whose role lacks the permissions can't view the data. The question applies this to the user who owns the token, as chapter 14 does.
- 08: the setup steps (start, code, sign-in) come from the 3.3.x administration guide, the installation of agents and the dashboard from the 3.2.x Assurance guide. That the installation needs the link first follows from the purpose of the setup.
- 09: "supported everywhere" excludes any question of model or release.
- No question on the sources of the health score, on Control Hub colors, or on VPN 0 against a service VPN for one link.

## Chapter to complete / correct

- Chapter 14, sentence "In Control Hub, **Allow ThousandEyes API access** turned on, with the **OAuth bearer token** of a ThousandEyes user who may view endpoint data." Correct, tested in 06.
- The corrections already listed in Q-enna-1b (health score sources, origin of the WAN Insights path quality, Meraki regions) still apply. The ThousandEyes page words the region rule as: EU organizations only with EU accounts, all other organizations only with US accounts. Source: https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/installing/cisco-devices/meraki
