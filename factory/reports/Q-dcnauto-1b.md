# Q-dcnauto-1b — questions report (2026-12-22)

57 questions, English only, all draft: `1.3.1` 14, `1.4.1` 25, `1.5.1` 18. Types: single 41, multi 10, dragdrop 4, ordering 2. Difficulty: 14 easy, 29 medium, 14 hard. The correct answer is the longest option in 4 `single` questions of 41. `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-1b-`: 0 problem.

## Run here

- pyang 2.7.1 on `Cisco-NX-OS-device` 10.6(1) and the OpenConfig modules: every tree, type and default shown is an extract of the real output or of the module (lines removed, spacing tightened, typedefs shortened).
- Python with the classes generated from `gnmi.proto`: the `TypeError` on an integer key, the Base64 log and the text format of the messages are real output.
- No request was sent to a switch. The `show` outputs follow the examples of the Cisco guides, with other names, addresses and dates.

## Choices

- Error statuses and the effect of `replace` are asked "by the gNMI specification", or with the status given in the stem.
- Not asked: the order of the fields of a `Set`, gNMI `Get` with several paths or wildcards, the spelling of max-concurrent-call(s), the command of the pinning mode, the default state of NX-API.
- `dpu-order-onboarding` follows the order of the workflow page of the Smart Switches guide, and the stem says so.

## Doubts

- `www.cisco.com` pages are read through a summariser. The title of the subpages of the Smart Switches guide is returned as the title of the guide, so several references have the same title with different addresses.
- **Place of the Hypershield agent**: the guide says that it runs on the CPU, next to NX-OS; the FAQ says that the DPU firmware includes it. No question depends on it ("in the switch").
- **Route withdrawal** (`dpu-routes-withdrawn`): the guide says that the service VRFs "isolate the switch from the network by altering the route advertisement behavior", without saying if it concerns this VRF only. The question holds in both cases.
- `pr-gnmi-on-change-wildcard`: the table of the guide says that wildcards aren't supported in `ON_CHANGE`. The error text of the switch isn't known, so the stem only says "refuses".
- The gNOI page lists the `wait` option of Traceroute as supported and as unsupported: not asked.

## Chapter to complete / correct

Base address of the first three: `https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/`

- `13-dpu-smart-switches`, section `redirection`, after "A listed VRF fails closed. Listing a production VRF before the controller connection and the rules are ready cuts its traffic.": add that the routing protocols then change their advertisements to isolate the switch, until the firewall is in service. Source: `configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x/onboarding-and-security-enablement/configure-traffic-redirection-to-the-firewall-service.html`.
- Same section, "Filtering between two VRFs works with symmetric hash only.": add that the load-balancing mode can be changed only when the firewall isn't in service. Same source.
- `14-netconf-gnmi-grpc-gnoi`, section `gnoi-services`, "Activate an image already on the switch, then check the running version.": add that `Activate` reboots the switch. Source: `programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/gnoi---operation-interface.html`.
- Same chapter, section `netconf-nx-os`, "A **confirmed commit** goes back to the previous configuration unless a second `commit` arrives in time; the default is 600 seconds.": add that it also goes back if the session ends, unless the commit has `persist` (then `persist-id` in the confirmation). Source: https://www.rfc-editor.org/rfc/rfc6241, section 8.4.
- Same chapter, section `grpc-agent`, "Changing the port or the certificate can restart the gRPC server, which drops the active subscriptions.": add the root certificate of the clients. Source: `programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-grpc-agent.html`.

## Access

No site refused access. https://developer.cisco.com/docs/yangsuite/welcome-to-cisco-yang-suite/ returned general DevNet text with nothing on YANG Suite: the repository `CiscoDevNet/yangsuite` and the YANG Suite documentation on pubhub.devnetcloud.com are used instead.
