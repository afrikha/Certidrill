# C-dccor-6 — course chapters 34, 41, 42, 43 (350-601 DCCOR v1.2), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/dccor/course/chapters/34-mds-updates-monitoring.en.md` (2,194 words by `wc -w`; 3.3.1, 3.4.1)
- `content/dccor/course/chapters/41-eem-scheduler-shells.en.md` (2,207 words; 4.1.1, 4.1.2, 4.1.3)
- `content/dccor/course/chapters/42-nx-api-on-box-python.en.md` (1,955 words; 4.1.4, 4.1.5)
- `content/dccor/course/chapters/43-ansible-python-terraform.en.md` (1,757 words; 4.2.1, 4.2.2, 4.2.6)

`wc -w` counts markers, tables and code; 34 and 41 sit at the 2,200 ceiling.

Checks: `npx tsx factory/check-cert.ts dccor 34-mds-updates-monitoring 41-eem-scheduler-shells 42-nx-api-on-box-python 43-ansible-python-terraform` → referential OK, 0 course problems in these chapters; `npm run -s content:validate -- --cert dccor --course --chapters …` → 0 problems in these chapters.

## Sources fetched (2026-12-15)

- Nexus 9000 NX-OS Programmability Guide 10.6(x) (www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/…): chapters Shells and Scripting (m-bash), Guest Shell, Python API, NX-API CLI, NX-API REST, NX-API Developer Sandbox, NETCONF Agent, XML Management Interface, Using Ansible with Cisco NX-OS.
- Nexus 9000 NX-OS System Management Configuration Guide 10.6(x) (…/sw/106x/config-guides/sys-mgmt/…): Configuring the Embedded Event Manager, EEM events and configuration examples appendix, Scheduler.
- MDS 9000 NX-OS Software Upgrade and Downgrade Guide 9.x (overview, software installation, upgrading to 9.x); MDS 9000 EPLD release notes 9.4(5a) (latest in the release-notes list); MDS 9000 System Management Configuration Guide 9.x, Monitoring Network Traffic Using SPAN.
- Nexus Dashboard 4.3.1 user content (www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/): san-insights, understanding-fabric-overview-for-san-fabrics, configuring-san-host-path-redundancy, event-analytics-san, detecting-anomalies.
- docs.ansible.com: cisco.nxos collection index (13.0.0), nxos_vlans, nxos_command, nxos_config, nxos_interfaces, nxos_l3_interfaces; NX-OS platform options; network differences; playbooks intro; introduction.
- developer.hashicorp.com: Terraform CLI run, init, plan, apply, destroy, validate, fmt; language/state.
- github.com/CiscoDevNet: terraform-provider-nxos (README, docs/index.md, docs/resources/dme.md, bridge_domain.md, resources directory), terraform-provider-aci (README).
- developer.cisco.com NX-API REST SDK user guide (logging-in page and landing page): read through WebFetch only (curl gets a JavaScript shell). Used for the `/api/aaaLogin.json` login, the URL format `/api/[mo|class]/….[xml|json]`, DN/RN definitions. The pipeline note says these pages redirect; on 2026-12-15 WebFetch rendered them. No cisco.com page with aaaLogin for NX-OS was found; the chapter states only the URL, the `aaaUser` name/pwd payload and the token returned as a cookie.

## Doubts and points for review

1. **NX-API default state**: the 10.6 NX-API CLI chapter says both "Starting with Cisco NX-OS Release 9.2(1), the NX-API feature is enabled by default on HTTPS port 443. HTTP port 80 is disabled." and "NX-API is disabled by default" (plus "enabled by default for local access; remote HTTP access disabled"). Chapter 42 shows `feature nxapi` and says only that HTTPS 443 is used and HTTP 80 is off unless configured. No correct answer should depend on whether `feature nxapi` is on by default.
2. **NX-API chunked output format**: the guide says "When the output is chunked, only XML output is supported" and also "When the output message format is JSON, the chunks are concatenated to create a valid JSON object". Chapter 42 does not state the format of chunked output.
3. **Guest Shell resource defaults**: the guide gives 1 % CPU, 400 MB memory, 200 MB storage in its table, but notes also say 5 MB/35 MB of RAM and 200/350 MB of bootflash, and Guestshell 4.x rootfs is about 400 MB. Chapter 41 states only the 1 % CPU default; questions should not test memory or rootfs defaults.
4. **EEM `event cli` expressions**: the guide's rule says "All keywords must be expanded", while its own examples use `conf t`. Chapter 41 uses expanded keywords (`configure terminal`, `write erase`) and states the rule.
5. **EEM syslog pattern**: no NX-OS syslog message text was taken from a Cisco page; the applet example uses the guide's own pattern ("authentication failed") with `occurs 6 period 60`. `action 1.0 cli show users` relies on `show users` existing on NX-OS (not re-checked on a 10.6 page).
6. **MDS images in the example**: the `install all` command and the compatibility table follow the 9.x guide's 9.2.1 example (file names `m9700-sf4ek9-…9.2.1.bin`, table trimmed to four modules). The EPLD bundle name in the commands follows the 9.4(5) release-notes example (`m9000-pkg3.9.4.5.epld`); the same notes also write `m9000-pkg3-9.4.5a.epld` in the support matrix.
7. **MDS SPAN exhibit**: built from the 9.x guide's MDS 9700 `monitor session` example and SD port steps (`switchport mode SD`, `switchport speed 8000` on 9700); no SPAN `show` output reproduced. The guide is legacy in places (prompts `switch(config-span)#`, 1/2 Gbps SD speeds for older platforms).
8. **Fabric switch nondisruptive upgrade**: the guide says the control plane is disrupted for about 80 seconds and that FSPF timers must be at their defaults (hello 20 s, dead 80 s); the chapter puts these side by side without asserting causality.
9. **Nexus Dashboard SAN Insights defaults** (training time frame 7 days, training reset 14 days) come from the 4.3.1 server properties table; "AI-powered" is the exam topic's wording, the ND pages speak of baselines and anomalies.
10. **Terraform example**: HCL shown in a `text` fence (no `hcl` language in the validator). `required_providers` block written from general Terraform knowledge (provider docs page shows only the `provider "nxos"` block); `nxos_dme` resource copied from the provider's dme.md (DN `sys/intf/phys-[eth1/1]`, class `l1PhysIf`, `mode = "trunk"`). The same object is used for the NX-API REST JSON payload in chapter 42 (derived from that provider example, not from a cisco.com page).
11. **Ansible NETCONF**: the NX-OS platform page lists only CLI (network_cli) and NX-API (httpapi); chapter 43 mentions `ansible.netcommon.netconf` only as a general Ansible connection.
12. **ncclient example**: connection parameters follow the Programmability Guide; the body is a placeholder (`pass`), no ncclient method was asserted.
13. MDS ISSU guide still names DCNM in places; the chapter uses Nexus Dashboard only.
