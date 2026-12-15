Day-zero provisioning, fabric-wide orchestration and compute automation each have their own Cisco tool. PowerOn Auto Provisioning (POAP) turns a factory-fresh Nexus 9000 into a configured switch with no console session. Cisco Nexus Dashboard pushes intent to whole fabrics through templates and a REST API. Cisco Intersight manages UCS and other targets through an OpenAPI-based REST API and a workflow designer. PowerShell modules script both UCS Manager and Intersight. This chapter covers objectives 4.2.3 (POAP), 4.2.4 (Cisco Nexus Dashboard), 4.2.5 (PowerShell) and 4.2.7 (Intersight), using the Nexus 9000 NX-OS 10.6(x) Fundamentals Configuration Guide, the Nexus Dashboard 4.3.x documentation and the Intersight guides on cisco.com. Examples use switch `N9K-1`.

<!-- section: poap-process | objectives: 4.2.3 -->
## How POAP provisions a switch

POAP runs at boot when a Nexus 9000 finds **no startup configuration**. It needs no license and is enabled by default. The [POAP chapter](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/fundamentals/cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-release-106x/m-using-poap.html) lists the infrastructure it needs:

- A **DHCP server** that hands out the switch IP address, gateway and DNS server, plus the script server and the script (bootfile) name.
- A **TFTP or HTTP server** that hosts the configuration script.
- One or more servers that hold the NX-OS images and configuration files.
- With a USB device instead, no DHCP or TFTP server is needed.

| Phase | What happens |
| --- | --- |
| Power up | The switch boots without a startup configuration. A prompt offers to abort POAP. No input is needed to continue. |
| USB discovery | The switch looks for `poap_script.py` in the root directory of attached USB devices. |
| DHCP discovery | The switch puts its serial number in the client-identifier option and asks for the script server and bootfile name. The first offer that meets the requirements is used. |
| Script execution | The script downloads and installs the image and downloads the configuration. It does not apply the configuration yet. |
| Post-installation reload | The switch reboots on the new image, replays the configuration, then copies it to the startup configuration. |

If no offer or script is found, POAP alternates between USB and DHCP discovery until it succeeds or someone aborts it. Aborting leads to the normal interactive setup. The configuration is applied only after the reload because the running image may not support every command in it. If connectivity is lost during the process, the switch reloads its original image and boot variables.

| DHCP detail | Value from the guide |
| --- | --- |
| Minimum lease | 3600 seconds. With a shorter lease, POAP does not complete DHCP negotiation. |
| Script location, classic POAP (IPv4) | Options 66 (server) and 67 (bootfile); script transfer over HTTP or TFTP |
| User class (RFC 3004) | Option 77 in DHCPv4 and option 15 in DHCPv6, value `Cisco-POAP` |
| Secure POAP (from 10.2(3)F) | Option 43 (IPv4) and option 17 (IPv6), an HTTPS script server and SUDI authentication |

The guide is not consistent about HTTPS: its setup steps say that the script server is TFTP or HTTP and that "HTTPS is not supported", while its secure POAP section replaces that server with an HTTPS server. Read HTTPS as a secure POAP feature only.

> **Exam trap.** POAP does not provision a switch that already has a startup configuration. The exception is perpetual POAP: with `boot poap enable`, a reload triggers POAP even when a startup configuration exists. Remove it with `no boot poap enable`.

<!-- section: poap-script-operations | objectives: 4.2.3 -->
## The POAP script and its controls

Cisco publishes a Python reference script. You edit its `options` dictionary to say where the image and configuration live and how the switch finds its configuration file.

| Script option | Default or rule |
| --- | --- |
| `mode` | `serial_number`; other modes are `hostname`, `mac`, `location` (uses CDP neighbors), `personality` and `raw` |
| `transfer_protocol` | `scp` |
| `config_path`, `target_image_path` | `/var/lib/tftpboot` |
| `destination_path` | `/bootflash` |
| `required_space` | 100,000 KB |
| `disable_md5` | `False` |
| `username`, `password`, `hostname` | Required (credentials and address of the file server) |
| `target_system_image` | Required, except in personality mode |

In the default mode, the script fetches a file named `conf.` followed by the switch serial number. Because MD5 checking is on, you must recalculate the `#md5sum` line in the script after **every** edit, or the switch rejects it. Logs go to bootflash as `date-time_poap_PID_script.log`. After an abort, collect `show tech-support poap`.

POAP can be switched off for good and back on from EXEC mode:

```text
N9K-1# system no poap
N9K-1# system poap
N9K-1# show system poap
System-wide POAP is enabled
```

`write erase poap` also clears the system-wide disable flag. POAP works on the mgmt0 port and on in-band ports. Under high traffic rates, the guide recommends the management port. For security, enable DHCP snooping and block rogue DHCP servers with firewall rules, because a rogue offer could point the switch to a malicious script. Secure POAP closes the same gap with HTTPS and SUDI. POAPv3 (9.3(5)) can also install licenses, RPMs and certificates from a YAML file named after the serial number.

> **Exam tip.** POAP uses the serial number by default, both in DHCP (client identifier) and in the configuration file name. If a question asks how the server tells two identical switches apart, the answer is the serial number, not the MAC address.

<!-- section: nexus-dashboard | objectives: 4.2.4 -->
## Cisco Nexus Dashboard as an orchestration platform

Cisco Nexus Dashboard is the central console for ACI, NX-OS LAN, SAN and IP Fabric for Media (IPFM) fabrics. Before release 3.1, Nexus Dashboard Insights, Orchestrator and Fabric Controller (formerly DCNM) were installed as separate services. Releases 3.1 and 3.2 packaged them together but still enabled them separately. From **4.1**, they form one product. The [4.3.x deployment guide](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-deployment-overview-and-requirements.html) describes the following capabilities per fabric:

| Capability (4.3.1 name) | Role in orchestration |
| --- | --- |
| Controller (fabric management) | Builds and configures non-ACI fabrics from fabric types such as Data Center VXLAN EVPN, upgrades their software and deploys configuration |
| Telemetry | Assurance, anomalies and flow analytics (formerly Nexus Dashboard Insights) |
| Orchestration | Connects several ACI fabrics and deploys stretched or fabric-local policy (formerly Nexus Dashboard Orchestrator) |

Orchestration works through **schemas and templates**. A schema groups application templates, which hold tenant objects (VRFs, BDs, EPGs, contracts). Tenant Policies, Fabric Policies, Fabric Resources Policies and Monitoring Policy templates cover the other settings. A template mapped to several fabrics creates stretched objects, and every change deploys to all of them at once. Before deployment, the Deployment Plan shows every object that will be provisioned on each fabric. Templates are versioned, can require review and approval, and from 4.3.1 drift detection and reconciliation cover more application-template properties.

The REST API is reachable from the GUI: the help menu offers a **REST API Tool** with a link to the API documentation, and the user menu has **Manage API keys**. The [templates article](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/templates-overview-and-operations.html) shows the schema resource `/mso/api/v1/schemas/` with an `enableVersionCheck=true` query: a PUT or PATCH carries the `_updateVersion` read by the previous GET, so two scripts cannot silently overwrite each other.

| Cluster rule | Value |
| --- | --- |
| Primary nodes | 1 or 3 |
| Secondary nodes | Up to 3; the 4.3.x guide says they are added at cluster deployment, not to an existing cluster, but also that worker nodes can be added later (without raising the validated scale) |
| Standby nodes | Up to 2, physical clusters only |
| Form factors | Physical appliance, VMware ESX, RHEL KVM, AWS, and Nutanix since 4.2(1); one form factor per cluster |
| Single-node cluster | Cannot be extended: back up, redeploy, restore |

> **Exam trap.** Nexus Dashboard 4.x is not a platform that runs separately installed apps. Questions that ask you to "install the Fabric Controller service" describe 3.0 and earlier. In 4.x you enable features such as Telemetry per fabric.

<!-- section: intersight-automation | objectives: 4.2.7 -->
## Intersight: claiming targets, API and workflows

Cisco Intersight is offered as SaaS, as a Connected Virtual Appliance (CVA) and as a Private Virtual Appliance (PVA), as described in the [Intersight data sheet](https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/intersight/intersight-ds.html).

| Form factor | Connectivity | Typical use |
| --- | --- | --- |
| SaaS | Hosted by Cisco, regional instances (for example `intersight.com` and `eu-central-1.intersight.com`) | Default choice, always current |
| Connected Virtual Appliance | On premises, connected to Cisco; you control which data leaves the site | Data-residency rules with cloud updates |
| Private Virtual Appliance | On premises, air-gapped | No data may leave the premises |

Targets talk to Intersight through the **Device Connector** embedded in their management controller. It opens outbound HTTPS connections on TCP 443, so no inbound firewall rule is needed. To **claim** a target, you enter its Device ID and claim code, read from the device's local management interface. The claim code refreshes every 10 minutes, which proves physical or administrative access to the device. Targets without a Device Connector (hypervisor managers, storage arrays, networking) are reached through **Intersight Assist**, a VM that calls their native APIs. On CVA and PVA, Assist services are built in.

The [Intersight hardening guide](https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/intersight/compute-intersight-hardening-guide-wp.html) describes an OpenAPI-based REST API with JSON bodies over HTTPS. The SDKs (Python, PowerShell) are generated from the OpenAPI document. Integrations include Ansible (a certified content collection) and Terraform. API access uses **API keys**: a key ID plus a private key that signs each request. By default, a key expires after 180 days, and the maximum is 360 days. Keys without expiry are disabled unless an Account Administrator allows them. OAuth2 applications follow the same expiry rules.

For orchestration without code, the built-in **workflow designer** assembles prebuilt tasks, custom tasks and sub-workflows in a drag-and-drop canvas. It needs the **Advantage** license tier. The Essentials tier already includes the full API and SDKs. It also includes the code generator, which turns UI actions into equivalent Python or PowerShell.

> **Exam trap.** A device that is reachable from Intersight does not need any inbound port opened toward it. The Device Connector initiates the session. Blocking outbound TCP 443 from the management network, not inbound traffic, is what breaks claiming.

<!-- section: powershell | objectives: 4.2.5 -->
## PowerShell for UCS Manager and Intersight

Two Cisco PowerShell offerings matter for the exam.

**Cisco UCS Manager PowerTool** (module `Cisco.UcsManager`, part of the UCS PowerTool Suite) works on the UCS Manager management information tree. Cmdlets read, create, modify or delete managed objects identified by their DN, such as `sys/chassis-3/blade-1`. `Connect-Ucs` adds the domain handle to the **DefaultUcs** list, so later cmdlets run against it without a `-Ucs` parameter. With `-NotDefault`, you keep the handle in a variable instead. `ConvertTo-UcsCmdlet` captures actions performed in the UCS Manager GUI and prints the matching cmdlets. `InvalidCertificateAction` defaults to `Ignore`, and `Set-UcsPowerToolConfiguration -InvalidCertificateAction Fail` hardens it ([PowerTool Getting Started](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/sw/msft_tools/powertools/ucs_powertool_book/3x/b_cisco_ucsm_powertool_ug_release_3x/m_ucsm_getting_started.html)).

```powershell
$handle = Connect-Ucs 192.0.2.10 -NotDefault
Get-UcsChassis -Id 1 -Ucs $handle | Get-UcsBlade
Get-UcsStatus -Ucs $handle
Disconnect-Ucs -Ucs $handle
```

**Intersight.PowerShell** ([CiscoDevNet repository](https://github.com/CiscoDevNet/intersight-powershell)) is generated from the Intersight OpenAPI 3.x document. It installs with `Install-Module -Name Intersight.PowerShell`. It supports only HTTP signature authentication with an API key ID and a PEM private key (RSA or ECDSA), and `BasePath` defaults to `https://intersight.com`.

```powershell
Set-IntersightConfiguration -BasePath https://intersight.com -ApiKeyId $keyId -ApiKeyFilePath ./SecretKey.pem
Get-IntersightNtpPolicy -Name DC1-NTP
Get-IntersightOrganizationOrganization -Name default
Get-IntersightFirmwareRunningFirmware -Type adaptor -Top 1000 -Skip 0
```

Cmdlets follow the verb-noun pattern `Get-Intersight` plus the managed object name, with matching `New-`, `Set-` and `Remove-` cmdlets. One call returns at most 10,000 objects. Use `-Top` and `-Skip` to page through more. Generic cmdlets such as `Get-IntersightManagedObject` take an object type and return the objects in JSON format; the README pipes the result to `ConvertFrom-Json` to get a PowerShell object, while the specific cmdlets (`Get-IntersightServerProfile -Name …`) return objects whose properties can be read directly.

| Need | Tool |
| --- | --- |
| Script a UCS Manager domain (fabric interconnects, service profiles) | UCS Manager PowerTool, `Connect-Ucs` |
| Script Intersight (IMM profiles, policies, claimed targets) | Intersight.PowerShell, `Set-IntersightConfiguration` |
| Learn the cmdlet for a GUI action | `ConvertTo-UcsCmdlet` (UCS Manager) or the Intersight code generator |

> **Exam tip.** UCS Manager PowerTool logs in with a user name and password to one UCS domain. Intersight.PowerShell never sends a password: every request is signed with the API key's private key.

<!-- section: key-points -->
## Key points

- POAP runs only when the startup configuration is missing (or with perpetual POAP). It needs DHCP with a lease of at least 3600 seconds, a script server and file servers, or a USB device instead.
- POAP phases: power up, USB discovery, DHCP discovery, script execution, post-installation reload. The configuration is replayed after the reload, on the new image.
- Script defaults: `serial_number` mode, `scp` transfer, MD5 check on. Recalculate the MD5 after every edit. `system no poap` disables POAP permanently; `system poap` or `write erase poap` restores it.
- Secure POAP (10.2(3)F) uses DHCP options 43 and 17, HTTPS and SUDI. Protect classic POAP with DHCP snooping.
- Nexus Dashboard 4.x is one product with Controller, Telemetry and Orchestration capabilities. Orchestration deploys schemas and templates to one or many fabrics, with a deployment plan, versioning and approval.
- Intersight comes as SaaS, CVA or PVA. Targets connect outbound on TCP 443 through the Device Connector and are claimed with Device ID plus claim code. Assist reaches targets without a connector.
- Intersight API: OpenAPI, JSON, signed requests with API keys (default expiry 180 days, maximum 360). The workflow designer requires Advantage.
- PowerShell: `Cisco.UcsManager` with `Connect-Ucs` for UCS Manager; `Intersight.PowerShell` with `Set-IntersightConfiguration` and API keys for Intersight.
