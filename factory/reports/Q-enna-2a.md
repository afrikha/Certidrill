# Q-enna-2a — question report (2026-12-22)

47 questions in `content/enna/questions/collection/`, prefix `enna-2a-`, English only.

- Objectives: 2.1.1 = 27, 2.2.1 = 20.
- Types: single 34, multi 8, dragdrop 3, ordering 2. Difficulty: easy 12, medium 23, hard 12.
- 22 questions have an exhibit (15 lines at most).
- The correct option is the only longest one in 8 of the 34 `single` questions. Positions: a 9, b 9, c 8, d 8.
- Check: `CERT=enna npx tsx factory/validate.ts --prefix enna-2a-` → 0 problem(s).

## Sources

- docs.thousandeyes.com (Enterprise Agent and Endpoint Agent sections): `curl`, default User-Agent.
- www.cisco.com with WebFetch, one per message, nothing beside it: Catalyst 9000 ThousandEyes agent, application hosting (IOS XE 17.18.x, first 100,000 of 106,914 characters), Secure Client ThousandEyes module. WebFetch returns excerpts, not the full page.
- Exhibits are invented examples built with documented fields and commands.

## Doubts

1. **Wrong reinstallation key.** The page says that a new key revokes the previous one and that an invalid key gives a special status at registration. It doesn't say that a second record is created. `reinstallation-key-revoked` gives the double entry as a fact of the stem.
2. **"Enterprise version of ThousandEyes"** (Secure Client installer): Cisco doesn't define the term. The stem and the answer keep Cisco's words.
3. **Cluster utilization**: the utilization page says "most heavily used" member, the cluster page says "average". No question uses it.
4. **Minimum IOS XE release for BrowserBot, Npcap versions, update frequency, BrowserBot on Ubuntu, NTP in the SD-WAN Manager template**: no question depends on them. `switch-ntp-list` is about the `run-opts` of the command line, which is documented.
5. **RoomOS minimum versions** are given in the stem.

## Overlap with the other batches

Two drafts were replaced because batches 1a and 1b test the same decision (cluster restrictions, MX that can host an agent). `roomos-selected-devices` is the opposite case of `enna-1b-room-devices-all-and-future`.

## Chapter to complete / correct

- Chapter `21-enterprise-agents`: no error found. It could add that with a PAC file the package manager needs its own static proxy and the bypass list of the agent is ignored (https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/proxy/configuring-an-enterprise-agent-to-use-a-proxy-server), and the reset needed to change the account group (https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/managing/resetting-an-enterprise-agent).
- Chapter `22-endpoint-agents-at-scale`: no error found. It could add that Auto-enable must have fewer days than Auto-delete, and the transfer of ownership between account groups (https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/managing/manage-endpoint-agent-settings).

## Notes

- docs.thousandeyes.com pages carry a pointer to versions meant for AI tools. Ignored. No access was refused.
