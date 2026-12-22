# QZ-enauto-31-controller-day-0 — report (2026-12-22)

10 questions, objective 3.1.1, all `draft`. Positions 1–5: `single`. Positions 6–10: ordering, single, multi, dragdrop, multi. Catalyst Center 1, 3, 8, 10; SD-WAN Manager 2, 4, 6; Meraki 5, 7; all three 9. `check-quiz.ts enauto 31-controller-day-0`: 0 problem(s), 0 warning(s).

## Checks

- `www.cisco.com` pages were read with WebFetch (extracts, not the full text). DevNet and Meraki pages were read with curl.
- The corrected loop of question 8 was run with a fake `call()`: `True` after Provisioned, `False` after Error. No request was sent to a controller or a device.
- All 35 mock-exam questions of 3.1.1 were read first.

## Points for the reviewer

- Question 4: the onboarding guide says that the hardware bootstrap file has no one-time password and that the file for software devices has one. It names CSR and ISRv, not the Catalyst 8000V, as software devices. The Getting Started guide describes the token as a one-time password in its section on vEdge Cloud routers.
- Question 6: no public DevNet page was opened for `smartaccount/sync`, `vedge/list?action=push`, `device/fileupload` or the task status. These paths come from the chapter. The two references cover the deployment and the sending of the list. The order "associate, then variables" is stated as a requirement in the stem, because the API pages don't state it.
- Question 8: `deviceInfo.state` is confirmed by the reply schema of the import operation. The bare array of the list operation is confirmed by the SDK page (a list); the DevNet page of the operation was not found.
- Question 10: branches 1 and 3 use the domain `south.example.com` on purpose. Branch 1 fails even if the agent falls back to DNS after a certificate error, a case that the documentation doesn't describe. The option 43 strings use HTTP on port 80; Cisco requires the certificate name in this case too, but doesn't describe the change from HTTP to HTTPS. The stem therefore states that the switches validate the certificate.
- Closest mock-exam questions: `enauto-3a-cc-certificate-name` (question 10), `enauto-3a-meraki-autobind-profiles` (question 7, which tests the default value instead of the limit of one profile per model), `enauto-3a-dd-calls-results` and `enauto-3a-meraki-inventory-only` (question 9, SW4).

## Left out on purpose

SD-WAN task reply fields, debug digit of option 43, network profile endpoints, state of a device after a reset, onboarding of a WAN Edge router without DHCP, effect of `autoBind` on switches claimed after the bind.

## Chapter 31: points to check

- **WAN Edge without DHCP.** The chapter gives only the bootstrap file for hardware without DHCP on the WAN. The onboarding guide 26.x also describes an automatic IP detection from ARP packets, enabled by default on day zero, which lets Plug and Play continue without a DHCP server. The mock-exam question `enauto-3a-sdwan-bootstrap-filename` says that a router without DHCP "can't use Plug and Play": same nuance. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/device-install-upgrade-17-2-later/pnp-workflow.html
- **Meraki `autoBind`.** `open_branch()` binds the network with `autoBind=True` before it claims the switches, and the key points say to bind first. The Meraki procedure adds the devices to the network first, then binds it with the automatic binding. No page read says that switches claimed later are bound too. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Templates_for_Switching_Best_Practices
- **`autoBind` default.** The chapter doesn't say that it is false when omitted (question 7 relies on it): add it. Source: https://developer.cisco.com/meraki/api-v1/bind-network/
- **Certificate and DNS discovery.** The chapter could say that the certificate must contain `pnpserver.<domain>` when the switches use DNS discovery (question 10). Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/hardening_guide/cisco-catalyst-center-security-best-practices.html
- **One-time password.** The chapter lists it for virtual routers; it could add that the file of a hardware router doesn't contain one (question 4).
- **`deviceInfo.state`.** The chapter's table gives `state` without its place in the record. Question 8 shows it in an exhibit.
- **Reset.** The user guide says that a reset puts the device back in the Unclaimed state and reloads it, and that a device with a saved startup configuration may need a factory reset. The chapter says only "reset".
