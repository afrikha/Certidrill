# Q-dcnauto-3a — objectives 3.1.1 (ncclient) and 3.2.1 (POAP), 2026-12-22

54 questions, prefix `dcnauto-3a-`: 3.1.1 = 31, 3.2.1 = 23. Types: 39 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 13 easy, 28 medium, 13 hard. 25 questions have an exhibit. The correct option is the longest one in 9 of the 39 `single`. `factory/validate.ts` and `content:validate`: 0 problem.

## How the content was checked

- **Pages fetched**: NETCONF Agent and POAP chapters of the NX-OS 10.6(x) guides, RFC 6241 (sections 1 to 8, in two parts), ncclient `manager` page, the `nx` folder and `10.6-4/netconf-capabilities.xml` of github.com/YangModels/yang. The Cisco pages were read through a page summariser: short quotes, not checked character by character.
- **ncclient code** run with ncclient 0.7.2 against the local stand-in NETCONF server of C-dcnauto-4: errors for a missing filter, a closed port, an integer timeout and a refused lock, `get_config` without state, default target, result of the three-operation payload, `:url` refused by ncclient, drift function. It proves what ncclient sends and raises, not what a switch does. Paths and keys were checked in the published `Cisco-NX-OS-device.yang` 10.6(1).
- **Not run**: the OR rule, the 250,000-object error, the rejected `replace` and the "same property" rule. They rest on the guide alone.
- **POAP**: the option check and the CDP file-name function of Cisco's reference script were run alone; `dhcpd -t` accepts the DHCP exhibits (the first one with the answer filled in). The two hashes of the MD5 question are real, but from a short test file, not from the full script.

## Doubts for the reviewer

- `poap-misspelled-option`, `poap-vrf-hard-coded`, `poap-location-file-name`: the detail comes partly from the reference script, whose repository isn't an accepted host. The stems name the reference script; the guide, cited as reference, documents the options, the modes and `POAP_VRF`.
- `poap-port-channels`: the cause given for the static channels (no port channel configuration yet on the new switch) explains the guide's text; the guide only says that all links are activated.
- `nc-two-day-observation`: the guide documents the `checkpoint` and `rollback` RPCs but doesn't say that a checkpoint survives the session; the chapter does.
- `poap-user-class`: the guide gives the option and its text, not the use on the server. No server syntax is shown.
- Avoided: USB script name, replay file name, HTTPS in classic POAP, YAML image key, `scheduled-config` (absent from the guide), role permissions for NETCONF (summary unclear), exact effect of `cancel-commit` on the candidate.
- RFC 6241, section 8.3.5.2: outstanding changes of the candidate are discarded when its lock is released. Not checked on NX-OS, so not asked.

## Chapter to complete / correct

NETCONF guide = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-netconf-agent.html
POAP guide = https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html

**`31-ncclient`, to add** (tested here, absent from the chapter; source: NETCONF guide):
- port 22 leads to the older XML management interface, port 830 to the NETCONF agent;
- one Get request supports 250,000 objects: split the filters;
- once the candidate is edited, running must not be edited for the same property;
- `replace` can fail because of run-time defaults: build the payload from `get-config`, not from the Developer Sandbox;
- NETCONF writes appear in `show accounting log`;
- notifications: stream `NETCONF` only, subtree filter only, no replay (`start_time`, `stop_time`), subscription lost with the session.

**`31-ncclient`, to correct**:
- "Prefer `subtree`: the hello example of the guide does not list the `:xpath` capability." A better source exists: the published capabilities of 10.6(4) list neither `:xpath` nor `:url`: https://github.com/YangModels/yang/blob/main/vendor/cisco/nx/10.6-4/netconf-capabilities.xml
- "ncclient has no method for them: send the XML with `dispatch()`." Right advice, but `m.checkpoint("pre")` raises no local error in ncclient 0.7.2: it sends a wrong element, `<checkpoint><pre/></checkpoint>` in the NETCONF base namespace. Worth a warning.

**`32-poap`, to add** (source: POAP guide):
- the downloaded configuration must contain an administrator username and password, otherwise the console is locked;
- HTTP GET requests carry `X-Vendor-*` headers (MAC, model, serial, hardware, software, architecture).

**`32-poap`, to correct**:
- "The script rejects an option that it does not know, so a misspelled key stops POAP with "Invalid option detected" in the log." In the reference script, the options are checked before the `_script.log` file is opened: the message goes to syslog, not to that file. The troubleshooting row "Script starts, then aborts | Log on bootflash: options, ..." has the same problem. Source: the reference script read by C-dcnauto-4 (no accepted URL).

## Access

No site refused access. One wrong www.cisco.com address answered 404; the right one is in the chapter reports.
