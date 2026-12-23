Installing one Endpoint Agent takes a few clicks. Installing thousands is a software distribution project: silent packages, a secret that ties each device to the right account group, browser extensions managed by another team, proxies, operating system permissions and laptops that disappear. Objective 2.2 asks you to describe this deployment on Windows, macOS and RoomOS. This chapter follows the project from the choice of package to the daily care of the fleet. The place of Endpoint Agents among the other agents is in chapter 11, and their tests are in chapter 26.

<!-- section: what-to-deploy | objectives: 2.2.1 -->
## What you deploy on each platform

There are [two types of agent](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents). The **Endpoint Agent** has every feature. **Endpoint Agent Pulse** doesn't include real user tests, so it needs no browser extension. Both run scheduled tests and dynamic tests.

| Platform | What you distribute | Tool for a large fleet | Browser extension for real user tests |
| --- | --- | --- | --- |
| Windows 10 or higher | MSI package, x86 or x64 | Group Policy, Intune or any tool that runs `msiexec` | Chrome, Edge, Internet Explorer |
| macOS, the three most recent major versions | PKG package, x64 or arm64 | Munki or any tool that runs `installer` | Chrome only |
| Windows or macOS with Cisco Secure Client | The ThousandEyes Endpoint Agent module | The process that already distributes Secure Client | Chrome or Edge on Windows |
| RoomOS (Board, Desk and Room devices) | Nothing: the agent is part of RoomOS | Webex Control Hub | Not applicable |

Mobile Endpoint Agents also exist for Android and ChromeOS, and Cisco phones have an agent activated from Control Hub. The official topic names only Windows, Mac and RoomOS.

On Windows and macOS, the agent is made of [several components](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/how-endpoint-agents-work/how-does-the-endpoint-agent-work): a system service (`te-agent`) that runs the network probes and fetches the configuration, a browser helper, an updater, and the optional browser extension that collects page data.

> **Exam trap.** Firefox and Safari aren't supported. A requirement to record real user sessions on a Mac means Chrome with the extension, and the full Endpoint Agent, not Pulse.

<!-- section: connection-string | objectives: 2.2.1 -->
## The connection string and registration

The [connection string](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/endpoint-agent-installation-reference) is a token that identifies the **account group** where the agent registers. It is used on every platform: MSI, PKG, Secure Client module and RoomOS.

- Only roles with the **Download Endpoint Agents** permission can see it.
- It must be shared securely. Anyone who has it can register an agent in your account group.
- If two business units have two account groups, they need two connection strings, so two deployment jobs or two sets of parameters.

At installation, the agent [registers](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/how-endpoint-agents-work/how-does-the-endpoint-agent-work) with this secret and a unique machine ID, then downloads its configuration. From then on, it checks for a new configuration every 10 minutes, or when the network changes.

An agent installed without the string is present on the device but absent from the platform. You can register it later with the `--register` option of the agent. The older method, customized installers with the account built in, is deprecated: use the generic package and the string.

<!-- section: windows-deployment | objectives: 2.2.1 -->
## Windows: silent installation, extensions and Npcap

The [silent command](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/endpoint-agent-installation-reference) is the base of every mass deployment:

```powershell
msiexec.exe /i <path_to_msi> /quiet /norestart ACCOUNT_CONFIG="<connection_string>"
```

Without another switch, it installs the agent **with** Extended Network Tests support and **without** browser extensions. The `ADDLOCAL` property changes this choice:

| Need | Value of `ADDLOCAL` |
| --- | --- |
| Default features plus the Chrome and Edge extensions | `ExtendedNetworkTestsSupport,ChromeExtension,EdgeExtension` |
| Base agent only, without Extended Network Tests | `Agent` |

Two points deserve a decision before the pilot.

**Extended Network Tests** rely on the Npcap driver, which the agent uses for TCP tests on Windows. If Npcap is already installed, for example with Wireshark, the installer doesn't change it. If that version isn't on the list allowed for your account group, the agent doesn't run TCP tests. An administrator can add versions to the list in the agent settings, from [version 1.0](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/npcap-upgrade).

**Browser extensions** must have one owner. If Group Policy or Chrome's cloud management already controls them, [don't install them with the MSI](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/install-browser-extension-via-group-policy): the installer modifies registry keys and may conflict with the policy. Install the base MSI, then push the extensions with the policy that forces extensions.

Two documented distribution tools:

- **[Group Policy](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/install-endpoint-agent-for-windows-via-group-policy).** The MSI is on a network share that the computers can read. A computer policy assigns the package. ThousandEyes recommends separate policies for the agent and for each browser, so that you can change one without touching the others.
- **[Intune](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/install-msi-package-to-intune).** Convert the MSI to an `.intunewin` file with the Win32 Content Prep Tool, create a Windows app (Win32), add the MSI product code as detection rule, then assign the app as **Required** to a group. Start with a test group.

<!-- section: macos-deployment | objectives: 2.2.1 -->
## macOS: package, registration and location permission

On macOS, the silent method has [two steps](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/macos/install-the-endpoint-agent-on-macos): install, then register.

```bash
installer -pkg <path_to_pkg> -target /
/Applications/ThousandEyes\ Endpoint\ Agent.app/Contents/MacOS/te-agent --register <connection-string>
```

Both run with administrator rights. A deployment script that stops after the first line leaves agents installed and unregistered.

Three differences from Windows matter:

- **Processor.** Use the arm64 package for Macs with an ARM processor, and the x64 package for the others.
- **Extension.** The PKG doesn't install the Chrome extension. Deploy it separately, with Google's method for managed extensions.
- **TCP tests.** They need [no additional configuration](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-tcp-support): there is no Npcap on macOS.

**[Munki](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/macos/install-endpoint-agent-for-mac-munki-deployment)** is the documented fleet example. You import the package with `munkiimport`, set the unattended installation to true, publish it in a testing catalog, then move it to the production catalog. The agent updates itself, so you don't import each new version.

> **Exam trap.** Location Services must be on and allowed for the agent on macOS. Otherwise the platform shows `Unknown SSID` and `Unknown BSSID` instead of the Wi-Fi names. The same recommendation applies to Windows 11 24H2 and later. The agent works; only the Wi-Fi identity is missing.

<!-- section: secure-client | objectives: 2.2.1 -->
## Deployment through Cisco Secure Client

If the company already distributes Cisco Secure Client (formerly AnyConnect), the agent can come as a [module](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/cisco-devices/secure-client-integration) of that client. This removes a separate installation. The [administrator guide](https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/thousand-eyes.html) gives the facts that decide:

- The VPN module **isn't required**: the ThousandEyes module can be installed without it.
- On Windows, the module is an MSI of the predeploy package. For a silent installation, Secure Client and each module are separate installation jobs, and the module takes the same `ACCOUNT_CONFIG` property.
- On macOS, register the module after installation, with its own `csc_te_agent --register` command.
- For users enrolled with **Cisco Secure Access**, the Windows module registers automatically with the linked ThousandEyes organization once the endpoint connects.
- The module isn't supported on Windows ARM64.
- The installer detects an enterprise version of ThousandEyes already on the device, and doesn't allow the installation while it is present. Look for existing agents before the rollout.

With Intune, Cisco documents [the same Win32 method](https://www.cisco.com/c/en/us/support/docs/security/secure-access/222791-deploy-cisco-thousandeyes-module-via-mic.html): the module's MSI is packaged with a `Profiles\thousandeyes` folder that holds the configuration file in JSON.

In the ThousandEyes agent list, `CSC` in the agent version shows that an agent came from Secure Client.

<!-- section: roomos | objectives: 2.2.1 -->
## RoomOS: activation, not installation

The agent is already in the RoomOS software. An administrator [activates it in Control Hub](https://help.webex.com/en-us/article/gg3kd3):

1. Activate the integration between ThousandEyes and Control Hub.
2. Take the connection string of the **same account group** as that integration.
3. In the device settings, turn on **Enable ThousandEyes Agent**.
4. For the whole organization, add the connection string there. Devices added later are activated automatically. For selected devices, leave that field empty and enter the string in the configuration of each device.
5. Check that the devices appear in the agent list of ThousandEyes. The first registration takes about 10 minutes; a restart makes it immediate.

[Prerequisites and limits](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/cisco-devices/install-roomos):

- RoomOS 11.7.1.6 or higher, and 11.10.0.18 or higher behind a proxy. DX, SX and MX devices aren't supported.
- FIPS mode must be disabled on each device, before registration and afterwards. It can't be disabled in bulk.
- Networks with IPv6 only aren't supported.
- You can disable the agent, but not uninstall it.

> **Exam trap.** Don't look for an MSI, a PKG or an Intune policy for a Room device. The tool is Control Hub, and the only secret to enter is the connection string.

<!-- section: network-privacy | objectives: 2.2.1 -->
## Network access, TLS inspection and privacy

Agents only make outbound [HTTPS connections on port 443](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/how-endpoint-agents-work/how-does-the-endpoint-agent-work). A control host (`c1.eb.thousandeyes.com`) serves registration, configuration and updates; a data host (`data.eb.thousandeyes.com`) receives results. Regional names exist, for example for the EU. Packages come from `downloads.thousandeyes.com`.

A proxy that decrypts TLS is a classic cause of failure. Either the browser that runs the agent trusts the proxy's certificate, or these hosts are [excluded from inspection](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/install-the-endpoint-agent-on-windows). On Windows, the SYSTEM account must also authenticate to the proxy, or be exempt.

The agent runs on personal workstations, so plan privacy with the rollout. [Dedicated permissions](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents) control who sees agent names, usernames, network identifiers, location and visited pages. Without a permission, a user sees an anonymized value that is always the same for the same original. Existing roles have all these permissions **by default**: restricting them is your action.

<!-- section: fleet-operations | objectives: 2.2.1 -->
## Keeping the fleet healthy

| Situation | What to use |
| --- | --- |
| New agent version | Nothing to redeploy: agents [update automatically](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/how-endpoint-agents-work/how-does-the-endpoint-agent-work), gradually, over 72 hours |
| Laptops lost or unused | [Agent Status Settings](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/managing/manage-endpoint-agent-settings): **Auto-disable** after some days of inactivity, **Auto-delete** later, **Auto-enable** if the agent shows activity again. Auto-enable must have fewer days than Auto-delete |
| Laptop given to a team that uses another account group | [Transfer Ownership](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/managing/manage-endpoint-agent-settings) in the agent settings. The history stays in the original account group, and an offline agent moves at its next check-in |
| Windows PC reinstalled with the same hostname | [Reinstallation key](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/installing/windows/reinstall-the-endpoint-agent) with `ENDPOINT_REINSTALLATION_METHOD=MERGE_BY_HOSTNAME`: history, alerts and tests are kept, without a duplicate |
| Group agents by subnet, VPN state or location | [Dynamic tags](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/configuring/dynamic-tags): rules add and remove them as the agent moves |
| Agent registered but not collecting | [Agent Health](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/managing/endpoint-agent-health): state, reason, impact and recommended action |

Uninstalling the software from a PC doesn't remove the agent from the platform, and its license stays used until you disable or delete the agent there.

**Case.** A retailer pushes the MSI to 1,200 PCs with Intune. Intune reports 1,200 successful installations, but ThousandEyes lists 1,150 agents. The 50 missing PCs are in one warehouse, behind a new proxy that decrypts TLS. The package and the connection string work elsewhere, so repackaging is useless. The next check is the path to the control host: proxy exclusion and authentication of the SYSTEM account.

> **Exam tip.** Separate three states: *installed* (seen by the distribution tool), *registered* (listed in the right account group) and *collecting* (healthy, with tests assigned). Each has its own causes.

<!-- section: key-points -->
## Key points

- Windows: MSI with `msiexec`, through Group Policy or Intune. macOS: PKG, then `te-agent --register`, for example through Munki. RoomOS: activation in Control Hub.
- The connection string chooses the account group on every platform. Protect it.
- By default, the MSI includes Extended Network Tests (Npcap) and no browser extension.
- If a policy manages the browser extensions, push them with that policy, not with the MSI.
- Pulse has no real user tests. On macOS, only the Chrome extension exists.
- The Secure Client module doesn't need the VPN module, and its installer stops if an enterprise version of ThousandEyes is already present.
- Location Services give the SSID and BSSID on macOS and recent Windows 11 versions.
- TLS inspection and proxy authentication explain many "installed but not registered" agents.
- Agents update themselves. Status settings, the reinstallation key, dynamic tags and Agent Health keep the inventory clean.
