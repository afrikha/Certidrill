# Report Q-dcnauto-4c

59 questions in `content/dcnauto/questions/operations/`, prefix `dcnauto-4c-` (`hd-` health data, `cn-` container networking).

| | 4.6.1 | 4.7.1 | Total |
| --- | --- | --- | --- |
| single | 19 | 24 | 43 |
| multi | 5 | 5 | 10 |
| dragdrop | 2 | 2 | 4 |
| ordering | 1 | 1 | 2 |
| Total | 27 | 32 | 59 |

Difficulty: 14 easy, 31 medium, 14 hard. 30 questions have an exhibit. In 5 of the 43 `single` questions the correct option is the longest. Correct positions: a 13, b 10, c 11, d 9.

Check: `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-4c-` → `59 files, 0 problem(s)`.

## What was run

- 4.7.1: veth, VLAN filtering, PVID, trunk, subinterface, double tag, isolated ports, spanning tree and `br0.10` cases on a Linux 6.8 virtual machine. The switch side was a Linux network namespace, **not a Nexus switch**. Some exhibits are shortened or adapted (names, addresses, VLANs).
- 4.6.1: the string, dictionary, BGP threshold, exception and date extracts ran in Python 3.13 with requests 2.34.2, on invented data. The Nexus Dashboard and NX-API replies come from the published schemas and from simulated servers. **No Cisco device and no real Nexus Dashboard was used.**
- Not run: the Docker questions (documentation only), the NX-OS configurations and the `show port-channel summary` output (layout of the guide).

## Doubts

- The NX-API JSON keys come from the 9.3(x) command reference; they appear only in exhibits.
- Nexus Dashboard fields and values (`anomalyLevel`, `discoveryStatus`, `configSyncStatus`, `anomalyScore`, `cleared`, `meta.counts`) come from the OpenAPI files. WebFetch reads only the beginning of these large files; the schemas were read in the copies downloaded the same day for the course.
- `hd-api-key-401` and `hd-token-expires` give the status 401 for a missing user name and an expired token. This is the usual HTTP meaning, not tested on Nexus Dashboard.
- `hd-naive-dates` states in the stem that the API reads a date without an offset as UTC; the documentation only says that the offset is optional.
- `hd-counter-went-down`: the reset of the counter is reasoning, with the CRC note as the reference for the counter itself.
- `cn-round-robin-suspended`: the suspended state relies on the default `lacp suspend-individual` of the guide.
- `hd-review-one-command` uses the "single object instead of a list" trap, which `dcnauto-3c-py-single-row-object` and `dcnauto-3d-nx-conf-single-output` also use, here combined with a missing timeout. `hd-fourteen-commands` and `hd-no-structured-output` each cover one error that is also a pair in `dcnauto-3d-nx-dd-error-correction`.

## Access incidents

- developer.cisco.com returned the DevNet home page for most Nexus Dashboard API pages. Only `latest/authentication/` and the NX-API CLI reference answered. The other API pages were read on pubhub.devnetcloud.com (accepted host).
- Two www.cisco.com addresses, guessed at first, returned 404 (port channels guide, CRC note); the correct ones were found by a search. No refusal was worked around.

## Chapter to complete / correct

- No factual error found in chapters 45 and 46.
- Chapter `46-linux-container-networking.en.md`: these facts are absent and a question needs each of them. Sentences to add:
  - "An isolated bridge port exchanges frames only with ports that aren't isolated." (`cn-isolated-ports`) https://man7.org/linux/man-pages/man8/bridge.8.html
  - "`br0.10` needs `bridge vlan add dev br0 vid 10 self`, because the bridge device has its own VLAN list." (`cn-host-address-in-vlan`) https://man7.org/linux/man-pages/man8/bridge.8.html
  - "With the spanning tree enabled on a Linux bridge (it is disabled by default), a new port waits about 30 seconds, listening then learning, before it forwards." (`cn-stp-listening`) https://docs.kernel.org/networking/bridge.html
  - "With ipvlan, the containers share the MAC address of the parent interface." (`cn-ipvlan-one-mac`) https://docs.docker.com/engine/network/drivers/ipvlan/
  - "The default transmit policy of a bond is `layer2`; `layer3+4` also uses the IP addresses and the ports." (`cn-hash-layer2`) https://docs.kernel.org/networking/bonding.html
- Same chapter, "Docker also sets the default policy for forwarded packets to drop": add that your own rules go in the chain `DOCKER-USER`. https://docs.docker.com/engine/network/firewall-iptables/
- Same chapter, MTU paragraph, "`br0` and `bond0` at 1500": for bridged traffic, the MTU of the output port seems to decide, not the one of `br0`. Not tested; to check before any change. No question depends on it.
