Intune is an API with a portal on top: the admin center itself works through Microsoft Graph, so what you do there can be scripted. This chapter covers PowerShell and Graph, what Security Copilot and its agent bring to threat and performance analysis, how to act on their recommendations, and how to extend compliance policies with your own PowerShell checks. Exam questions ask for a permission, an endpoint, the right script type or the next step in a procedure.

<!-- section: graph-powershell | objectives: 5.1.1 -->
## Automate Intune with PowerShell and Microsoft Graph

Intune objects live under two branches of `https://graph.microsoft.com`: `deviceManagement` (devices, policies, scripts, reports) and `deviceAppManagement` (apps, app protection, app configuration). Use `v1.0` in production. Some resources, such as platform scripts and Remediations, exist only in `beta`, which can change.

| Object in Intune | Graph resource |
| --- | --- |
| Enrolled devices and remote actions | `deviceManagement/managedDevices` |
| Windows platform scripts | `deviceManagement/deviceManagementScripts` |
| macOS shell scripts | `deviceManagement/deviceShellScripts` |
| Remediations | `deviceManagement/deviceHealthScripts` |
| Custom compliance discovery scripts | `deviceManagement/deviceComplianceScripts` |
| Report exports | `deviceManagement/reports/exportJobs` |
| Apps | `deviceAppManagement/mobileApps` |

The Microsoft Graph PowerShell SDK wraps these calls. `Connect-MgGraph` always comes first, with the authentication type that fits the job:

| Situation | Authentication |
| --- | --- |
| An administrator runs the script and is present | **Delegated**: `Connect-MgGraph -Scopes ...`. The script can do only what both the scope and the administrator's own Intune role allow |
| The script runs unattended on a server | **App-only**: app registration, application permissions, admin consent, sign-in with a certificate (preferred to a client secret) |
| The script runs in Azure, for example in an Azure Automation runbook | **App-only** with a managed identity: `Connect-MgGraph -Identity`, no credential to store or rotate |

```powershell
# Attended session: request only the scopes the task needs
Connect-MgGraph -Scopes "DeviceManagementManagedDevices.Read.All",
  "DeviceManagementManagedDevices.PrivilegedOperations.All"

# -All follows the paging links; without it you get only the first page
$devices = Get-MgDeviceManagementManagedDevice -All `
  -Filter "complianceState eq 'noncompliant'"

$devices | Select-Object DeviceName, OperatingSystem, LastSyncDateTime |
  Export-Csv -Path .\noncompliant.csv -NoTypeInformation

# Remote action: a POST without a body
foreach ($d in $devices) {
  Invoke-MgGraphRequest -Method POST -Uri `
    "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/$($d.Id)/syncDevice"
}
```

Permission names follow one pattern: the area, then `Read.All` or `ReadWrite.All`.

| Task | Permission |
| --- | --- |
| Read the device inventory | `DeviceManagementManagedDevices.Read.All` |
| Sync, retire, wipe, remote lock, reboot, reset a passcode | `DeviceManagementManagedDevices.PrivilegedOperations.All` |
| Create configuration or compliance policies | `DeviceManagementConfiguration.ReadWrite.All` |
| Create or change scripts of any type, Remediations included | `DeviceManagementScripts.ReadWrite.All` |
| Manage apps, app protection and app configuration | `DeviceManagementApps.ReadWrite.All` |
| Manage enrollment, Apple tokens, branding | `DeviceManagementServiceConfig.ReadWrite.All` |
| Manage Intune roles | `DeviceManagementRBAC.ReadWrite.All` |

All of them require an administrator's consent. A 403 (Forbidden) means a missing permission, consent or role; it is not a syntax problem.

> **Exam trap.** `DeviceManagementManagedDevices.ReadWrite.All` does not let a script wipe or retire a device. Actions that affect the user need `PrivilegedOperations.All`. Likewise, script endpoints no longer accept the `Configuration` permissions: they need the `DeviceManagementScripts` ones.

**Which script mechanism on the device?** Graph automates the service; three other features run PowerShell on Windows devices, through the Intune Management Extension:

| Requirement | Feature | Behavior |
| --- | --- | --- |
| Run a setup action once | Platform script | Runs once, and again only if the script or the policy changes. Three retries after a failure, 30-minute timeout, less than 200 KB |
| Detect a problem on a schedule and fix it | Remediations | Detection script, then remediation script if the exit code is 1 |
| Base access on a value that Intune does not check | Custom compliance | Discovery script plus JSON file; reports, never fixes |

<!-- section: vulnerability-agent | objectives: 5.1.2 -->
## Investigate threats with the Vulnerability Remediation Agent

Security Copilot agents are assistants that run a complete task and hand you a result to review. The list of Intune agents changed during 2026: in December 2026, Microsoft Learn lists only one, the **Vulnerability Remediation Agent**, in public preview. It reads the CVEs (known vulnerabilities) that Microsoft Defender Vulnerability Management finds on your devices, ranks them and explains how to fix each one with Intune. Find it under **Agents** or **Endpoint security** in the admin center.

| Prerequisite | Detail |
| --- | --- |
| Licenses | Intune Plan 1, Security Copilot with enough security compute units (SCUs), and Defender Vulnerability Management (in Defender for Endpoint P2, or standalone) |
| Plugins | Microsoft Intune and Microsoft Defender, enabled in Security Copilot |
| Set up and manage | Security Copilot **owner** role, plus Read Only Operator in Intune or an equivalent custom role |
| Cloud and scope | Public cloud only. Windows client devices and apps in Intune; Windows Server is not counted |
| Identity | The agent runs under its own **agentic identity**, created at setup in Microsoft Entra ID, not under your account |

Order of operations:

1. Select **Set up Agent**, review the requirements, then **Start agent**. Setup creates the agentic identity and its agentic user.
2. Delegate permissions to the agentic user: Read Only Operator (or a custom role) in Intune, and a role equivalent to Security Reader in Defender. If you use Defender device groups, also give it access to those groups.
3. Pass the **Run Readiness Check**. Runs stay disabled until the permissions are in place.
4. Run the agent. A run cannot be paused or stopped.

To investigate, open **Suggestions** and drill into a row. You see the associated CVEs, an impact analysis based on the Defender exposure score, the exposed devices, the remediation type (app or operating system) and the suggested actions. Ranking takes the CVSS score, the exposure and the number of devices into account, so the first row is where to begin.

> **Exam trap.** The agent does not support scope tags in preview. An administrator who can open it may see devices outside the assigned scope. Copilot in Intune, on the other hand, always respects Intune roles and scope tags.

<!-- section: respond-recommendations | objectives: 5.1.4 -->
## Review recommendations and make a decision

The agent advises; it never changes a device. The decision and the deployment are yours:

| Suggestion | What you do in Intune |
| --- | --- |
| Vulnerable app | Deploy the updated version, or a policy that restricts the app |
| Windows vulnerability | Deploy a quality update policy, with update rings for a gradual rollout |
| Suggestion that starts with **Expedite** (CVSS 9.0 or higher) | Deploy an expedite policy now instead of waiting for the rings |
| **Configurations** section | Create a settings catalog policy with the listed settings and values |

A sound review follows the same path each time: check the exposed devices and the impact, read the description of each recommended setting (the citation icon), test on a pilot group, deploy widely, then select **Mark as applied**.

**Mark as applied** is a statement by the administrator. It records a date, triggers nothing on devices and does not prove that the vulnerability is gone. Marked suggestions stay in the list, so later runs can be compared with them; if the guidance changed, select **Mark update as applied**. Verify the result in Defender Vulnerability Management and in the update or app reports.

> **Exam trap.** Removing the agent deletes all its suggestions, including those marked as applied. Its Security Copilot logs record create, run and delete actions, not the vulnerabilities found.

Do not confuse agent suggestions with **security tasks**, which are generally available and need no Copilot:

| | Agent suggestion | Security task |
| --- | --- | --- |
| Origin | The agent analyzes Defender data | A security admin submits a remediation request in the Defender portal |
| Location in Intune | **Agents** | **Endpoint security > Security tasks** |
| Requires | Security Copilot and SCUs | The connection between Intune and Defender for Endpoint |
| Your response | Fix it, then **Mark as applied** | **Accept** or **Reject**, fix it, then **Complete Task** |
| Status returned to Defender | No | Yes, visible to the security team |

The stem decides: "the security team must request the fix and follow its status" points to security tasks; "a prioritized list with step-by-step guidance generated by AI" points to the agent.

<!-- section: copilot-performance | objectives: 5.1.3 -->
## Analyze device performance with Copilot in Intune

No Intune agent on the current Learn list is dedicated to performance. For this objective, combine **Copilot in Intune**, which explains and queries, with Endpoint analytics, which measures (next chapter).

There are two ways to reach Copilot with Intune data:

| | Copilot in Intune | Security Copilot portal |
| --- | --- | --- |
| Audience | IT administrators, inside the Intune admin center | Security operations center (SOC) |
| Data | Intune and Windows 365 only | Every enabled service: Defender, Entra, Purview, Intune |
| Prompts | Built-in prompts, matched to what you type | Open prompts and promptbooks |
| Prompt history | No | Yes, including prompts from Intune |

Copilot in Intune needs Security Copilot with SCUs and the Microsoft Intune plugin, but no additional Intune license. By default, Intune Administrator gets **owner** access and every other Intune role gets **contributor** access. Check the status under **Tenant administration > Copilot**.

| Need | Copilot feature |
| --- | --- |
| Overview of one slow device | **Summarize with Copilot** on the device |
| Find what differs between a good device and a bad one | **Compare two Intune devices** |
| Understand an installation or policy error code | The error analysis prompt |
| Ask a question about the whole fleet, then act | **Explorer**: export the result, or add the devices or users to a group |
| Inspect live processes or crashes without knowing KQL | Ask Copilot to write the **device query** (requires a license that includes Advanced Analytics) |

For "which processes use the most memory on this device?", Copilot proposes a query such as this one. Review it before you select **Run**:

```kusto
Process
| project ProcessName, WorkingSetSizeBytes, ProcessorTimePercent
| order by WorkingSetSizeBytes desc
| take 10
```

A typical investigation starts from a low device score in Endpoint analytics, compares the device with a healthy one of the same model, queries its processes and recent crashes, then ends with a decision: update the app, run a remediation, or replace the hardware.

> **Exam tip.** Copilot can only write queries on properties that device query supports, and it shows only the data your role and scope tags allow. An empty answer is more often a permission or data limit than a healthy fleet.

<!-- section: custom-compliance | objectives: 5.1.5 -->
## Extend compliance with PowerShell

When the built-in settings do not cover a requirement (a service that must run, a minimum agent version, a BIOS version), use **custom compliance**. It combines two files in one compliance policy:

- a **discovery script** that reads values on the device: PowerShell on Windows, shell script on macOS and Linux;
- a **JSON file** that states the expected values and the message shown to the user.

```powershell
$svc = Get-Service -Name "ContosoAgent" -ErrorAction SilentlyContinue
$exe = "C:\Program Files\Contoso\agent.exe"
$ver = if (Test-Path $exe) { (Get-Item $exe).VersionInfo.FileVersion } else { "0.0" }

$hash = @{ AgentRunning = ($svc.Status -eq "Running"); AgentVersion = $ver }
return $hash | ConvertTo-Json -Compress
```

```json
{
  "Rules": [
    {
      "SettingName": "AgentRunning",
      "Operator": "IsEquals",
      "DataType": "Boolean",
      "Operand": true,
      "MoreInfoUrl": "https://support.contoso.com/agent",
      "RemediationStrings": [
        {
          "Language": "en_US",
          "Title": "The Contoso agent must be running.",
          "Description": "Restart the device or contact the help desk."
        }
      ]
    },
    {
      "SettingName": "AgentVersion",
      "Operator": "GreaterEquals",
      "DataType": "Version",
      "Operand": "4.2",
      "MoreInfoUrl": "https://support.contoso.com/agent",
      "RemediationStrings": [
        {
          "Language": "en_US",
          "Title": "Agent version {ActualValue} is too old.",
          "Description": "Install version 4.2 or later from Company Portal."
        }
      ]
    }
  ]
}
```

Rules the exam uses:

- `SettingName` is **case-sensitive** and must match the script output. At least one message in `en_US` is required.
- Operators: `IsEquals`, `NotEquals`, `GreaterThan`, `GreaterEquals`, `LessThan`, `LessEquals`. Data types: Boolean, Int64, Double, String, DateTime, Version.
- The Windows script must end with `return $hash | ConvertTo-Json -Compress`, which outputs a single line.
- One script per policy, and one policy per script; a script can return several settings.
- Limits: JSON of 100 KB and 100 rules, script of 1 MB, 10 minutes of run time on Windows and macOS, 5 minutes on Linux. Windows Home is not supported.
- By default, the Windows script runs in the System context and in 32-bit PowerShell. Select the 64-bit host to read the 64-bit registry view.

Order of operations:

1. Upload the script: **Endpoint security > Device compliance > Scripts > Add**.
2. Create the compliance policy, enable custom compliance, select the script and upload the JSON file.
3. Set the actions for noncompliance and assign the policy.
4. Require a compliant device in a Conditional Access policy; without it, nothing is blocked.

On Windows, the Intune Management Extension runs the script every eight hours, so a repaired device can remain noncompliant for up to eight hours. A user can speed this up from Company Portal.

| Error code | Meaning |
| --- | --- |
| 65007 | The script returned a failure |
| 65008 | A setting is missing from the script result |
| 65009 | Invalid JSON for the setting |
| 65010 | Invalid data type for the setting |

> **Exam trap.** The JSON file is uploaded in the compliance policy, but the script must already be in Intune before you create that policy. And a discovery script repairs nothing: add a Remediation if the device must fix itself.

<!-- section: key-points -->
## Key points

- Attended script: delegated scopes. Unattended: app-only with a certificate or a managed identity, application permissions and admin consent.
- Remote actions need `PrivilegedOperations.All`; scripts and Remediations need `DeviceManagementScripts.ReadWrite.All`.
- The Vulnerability Remediation Agent (preview) uses Defender data, runs under an agentic identity and never changes devices. **Mark as applied** is only a record.
- Security task: requested in Defender, accepted and completed in Intune. Agent suggestion: generated by Copilot, handled in Intune.
- Copilot in Intune respects roles and scope tags, consumes SCUs and can write device query KQL if you have Advanced Analytics.
- Custom compliance = discovery script uploaded first, JSON in the policy, one compressed JSON line as output, evaluation every eight hours.
