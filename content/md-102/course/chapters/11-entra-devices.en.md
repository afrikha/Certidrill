Every endpoint scenario starts with one question: what is this device to Microsoft Entra ID? The answer decides who can sign in to the device, whether Group Policy applies, how it gets into Intune and what Conditional Access can check. This chapter covers the three device identities, how to choose between them, the tenant settings that control joining and registering, the two procedures, and the groups that target devices, including dynamic membership rules.

<!-- section: device-identities | objectives: 1.1.1 -->
## Registered, joined, hybrid joined

| | Microsoft Entra registered | Microsoft Entra joined | Microsoft Entra hybrid joined |
| --- | --- | --- | --- |
| Typical device | Personal computer or phone (BYOD) | Organization-owned, cloud-first | Organization-owned, already in an on-premises domain |
| Sign-in to the device | Local or personal account | Entra account | Domain account, synchronized to Entra ID |
| Platforms | Windows 10 or later, macOS, iOS/iPadOS, Android, Linux | Windows 10 and 11 except Home, Windows Server 2019 or later virtual machines in Azure (not Server Core), macOS 13 or later, Linux | Windows 10 and 11 except Home, Windows Server 2016 or later |
| How it is created | Settings, Company Portal, Microsoft Authenticator | OOBE, Settings, bulk enrollment, Windows Autopilot | Microsoft Entra Connect or AD FS configuration, Autopilot |
| Group Policy | No | No: use Intune | Yes |
| Single sign-on | Cloud resources | Cloud resources, and on-premises resources when a domain controller is reachable | Cloud and on-premises resources |
| Trust type (`trustType`) | `Workplace` | `AzureAD` | `ServerAD` |

Two consequences come back in questions:

- **Registration isn't enrollment.** Registering a phone gives it an identity in Entra ID. Intune manages it only after enrollment. An app protection policy needs the registration, not the enrollment.
- **A joined device isn't in Active Directory.** It has no computer object, so an on-premises application that relies on machine authentication doesn't work, nor does a RADIUS server that looks up the computer object. For Wi-Fi, deploy certificates with Intune instead.

> **Exam trap.** "Users need single sign-on to on-premises file shares" doesn't require hybrid join. A Microsoft Entra joined device can still open them as long as it can reach a domain controller. Hybrid join is needed for Group Policy or for applications that authenticate the machine.

<!-- section: choose-join-type | objectives: 1.1.1 -->
## Choosing the join type

| Requirement | Choice |
| --- | --- |
| Employees use their own laptops to read company mail | Registered |
| New Windows 11 laptops, shipped to remote staff, managed only by Intune | Joined |
| Existing domain computers that must keep their Group Policy settings and also satisfy Conditional Access | Hybrid joined |
| Win32 applications that use Active Directory machine authentication | Hybrid joined |
| Organization with no on-premises Active Directory | Joined |
| Devices imaged with Sysprep | Hybrid joined: imaging isn't supported for Entra join |
| Windows Home edition | Registered only |
| Contractors who sign in as guest users | Not joined: guests can't sign in to a joined device |

Constraints to check before you answer:

- A hybrid joined device needs a periodic line of sight to a domain controller; without it, password changes and sign-ins end up failing. For staff who are never on the network, that is an argument for Entra join.
- With a federated identity provider, the join needs the WS-Fed protocol and the Windows sign-in needs WS-Trust.
- TPM 2.0 in FIPS mode is supported; TPM 1.2 in FIPS mode isn't: disable it before joining.

Contoso has 800 domain-joined desktops and buys 200 laptops for its sales staff, who never come to the office. The desktops stay in the domain and become hybrid joined; the laptops are Entra joined with Autopilot. A tenant can hold all three identities at once: choose per device population, not per company.

<!-- section: device-settings | objectives: 1.1.2, 1.1.3 -->
## Device settings in the tenant

The settings are in the Microsoft Entra admin center, **Entra ID > Devices > Device settings**. **Cloud Device Administrator** is enough for most of them; Intune Administrator can only read them.

| Setting | Default | Know this |
| --- | --- | --- |
| Users may join devices to Microsoft Entra ID | All | All, Selected or None. Doesn't apply to hybrid join, Autopilot self-deploying mode or Entra joined virtual machines in Azure |
| Users may register their devices with Microsoft Entra ID | All with Intune | Forced to All, with None unavailable, once Intune enrollment is configured, because enrollment needs registration |
| Require multifactor authentication to register or join devices | No | Microsoft recommends a Conditional Access policy on the user action **Register or join devices** instead; this toggle must then stay on **No** |
| Maximum number of devices per user | 50 | Counts joined and registered devices, not hybrid joined ones; can go up to 100 or Unlimited |
| Additional local administrators on joined devices | None added | Members of the Microsoft Entra Joined Device Local Administrator role, on **all** joined devices; needs Entra ID P1 or P2 |
| Registering user is added as local administrator during join | User added | Can be limited so that joining users stay standard users |
| Enable Microsoft Entra Local Administrator Password Solution | No | Prerequisite for storing Windows LAPS passwords in Entra ID |
| Restrict users from recovering the BitLocker keys of their devices | No | Removes self-service recovery; changing it needs Privileged Role Administrator |

At join time, three identities become local administrators of the device: the user who joins it, the Global Administrator role and the Microsoft Entra Joined Device Local Administrator role. When a user who is already signed in to the device is added to a role, the right comes only when the device receives a new primary refresh token, which can take up to four hours, and after signing out and in again. A user who has never signed in to the device gets it at the first sign-in.

| Requirement | Solution |
| --- | --- |
| The joining user must stay a standard user | Autopilot profile with a standard account, bulk enrollment, or the device setting above |
| Helpdesk must administer every Entra joined device | Microsoft Entra Joined Device Local Administrator role |
| Helpdesk must administer only the devices of the Paris site | Intune **Local user group membership** policy assigned to a device group: the Entra role can't be scoped |

> **Exam trap.** The Entra role and the Entra device settings don't touch hybrid joined computers. For them, manage the local Administrators group with Group Policy or with an Intune policy that uses the Active Directory accounts.

<!-- section: join-devices | objectives: 1.1.2 -->
## Joining devices

| Method | When | User interaction | Joining user is local administrator | Effort for IT |
| --- | --- | --- | --- | --- |
| Self-service | OOBE or **Settings > Accounts > Access work or school > Join this device to Microsoft Entra ID** | Yes | Yes, by default | None |
| Windows Autopilot | OOBE | Reduced | Configurable | Device registration and profile |
| Bulk enrollment | OOBE, with a provisioning package | No | No | Package to create |

If the user is in the **MDM user scope** and has the required licenses, the join also enrolls the device in Intune. If that enrollment fails, the join is rolled back. If the user is outside the scope, the device is joined but unmanaged: a classic explanation for "the laptop appears in Entra ID but not in Intune".

**Hybrid join** is configured once, then devices do the rest. The computers stay joined to the domain, and Microsoft Entra Connect synchronizes their computer objects:

1. In Microsoft Entra Connect, open **Configure device options** and select hybrid join. You need Hybrid Identity Administrator in Entra ID and Enterprise Admin for the forest.
2. Configure the **service connection point** (SCP), which tells the computers which tenant to use.
3. Make sure that the organizational units of the computers are synchronized.
4. The computers register themselves at the next sign-in or restart, when they reach both the domain and the internet.

A device whose **Registered** column shows **Pending** in Entra ID has been synchronized but hasn't completed its own registration. To check the state on the client:

```powershell
dsregcmd /status
```

| `AzureAdJoined` | `DomainJoined` | Meaning |
| --- | --- | --- |
| YES | NO | Microsoft Entra joined |
| YES | YES | Hybrid joined |
| NO | YES | Domain joined only |

The registered state appears as `WorkplaceJoined` in the user section of the same output. To repair a hybrid joined device, run `dsregcmd /debug /leave` from an elevated prompt, then restart; for a joined device, use `dsregcmd /forcerecovery`.

> **Exam tip.** To turn off a hybrid joined device, disable the computer object in Active Directory. If you disable it only in Entra ID, the next synchronization can enable it again.

<!-- section: register-devices | objectives: 1.1.3 -->
## Registering devices and managing their lifecycle

| Platform | How the user registers |
| --- | --- |
| Windows | **Settings > Accounts > Access work or school > Connect**, or by adding the account in an app |
| iOS/iPadOS, Android | Microsoft Authenticator or Company Portal |
| macOS | Company Portal |
| Linux | Microsoft Intune app |

The user keeps their own sign-in to the device and gets single sign-on to cloud resources. If Conditional Access requires a compliant device, registration alone isn't enough: the device must also be enrolled and compliant.

| Action in Entra ID | Effect | Who |
| --- | --- | --- |
| Disable | Revokes the primary refresh token and blocks access to Entra resources; can take up to an hour. The user can still open a Windows session with cached credentials | Cloud Device Administrator, Intune Administrator |
| Delete | Can't be undone; also removes the BitLocker recovery keys and the LAPS password stored on the object | Cloud Device Administrator, Intune Administrator, Windows 365 Administrator |

For a managed device, retire or wipe it in Intune first, then delete the Entra object. For an Autopilot device that leaves the organization, delete the device from Intune, then deregister it from Windows Autopilot, and don't delete the Entra object by hand. If it is hybrid joined, delete its computer object in Active Directory.

> **Exam trap.** Deleting a stale device looks harmless, but it destroys the BitLocker recovery keys kept on the object. When the scenario says "might be needed again", disable the device and delete it later.

<!-- section: device-groups | objectives: 1.1.4 -->
## Planning groups for devices

Only **security groups** can contain devices; Microsoft 365 groups contain users only.

| Membership type | Use it when |
| --- | --- |
| Assigned | The list is short or decided by a person; mandatory for enrollment time grouping and for groups that receive Entra roles |
| Dynamic device | Membership follows an attribute: operating system, ownership, category, enrollment profile, Autopilot tag |
| Dynamic user | Membership follows a user attribute such as `department` |

Rules for dynamic groups:

- A rule targets users **or** devices, never both, and a device rule can't read the attributes of the device's owner.
- You can't add or remove members by hand.
- Dynamic user groups need an Entra ID P1 license for each unique member; devices don't need a license.
- The rule builder only handles user rules. Write device rules in the **rule syntax** text box (3,072 characters at most).
- Membership is recalculated after a change, not instantly: don't rely on a dynamic group for settings needed in the first minutes of enrollment.

| Target | Prefer |
| --- | --- |
| Settings that follow a person on all their devices | User group |
| Shared, kiosk or userless devices | Device group |
| An Intune policy limited to some devices of a large population | Assign to a broad group and add an **assignment filter**, evaluated when the device checks in |
| An Autopilot profile, a Conditional Access policy, several workloads at once | Dynamic group |

<!-- section: dynamic-rules | objectives: 1.1.4 -->
## Writing dynamic device rules

A rule is made of `device.<property> -operator value`, joined with `-and` and `-or`. Without parentheses, `-and` is evaluated before `-or`.

| Need | Rule |
| --- | --- |
| All devices | `device.objectId -ne null` |
| Company-owned Windows devices | `(device.deviceOSType -eq "Windows") -and (device.deviceOwnership -eq "Company")` |
| iPhones and iPads | `(device.deviceOSType -eq "iPad") -or (device.deviceOSType -eq "iPhone")` |
| All devices registered in Autopilot | `(device.devicePhysicalIDs -any _ -startsWith "[ZTDId]")` |
| Autopilot devices with the group tag Kiosk | `(device.devicePhysicalIds -any _ -eq "[OrderID]:Kiosk")` |
| Devices enrolled with a given Apple, Android or Autopilot profile | `device.enrollmentProfileName -eq "Fabrikam-Dedicated"` |
| Devices of an Intune category | `device.deviceCategory -eq "HR"` |
| Hybrid joined devices | `device.deviceTrustType -eq "ServerAD"` |

Details that decide a question:

- The ownership value is `Company` in the rule, although Intune displays **Corporate**. The other value is `Personal`.
- `deviceTrustType` takes `AzureAD` (joined), `ServerAD` (hybrid joined) or `Workplace` (registered).
- `devicePhysicalIds` is a collection, hence `-any _`. The group tag of Autopilot is stored there as `[OrderID]`.
- `organizationalUnit` can't be used for devices. Use `extensionAttribute1` to `extensionAttribute15` for your own classification.

> **Exam trap.** "Create a group of all devices whose owner is in the Sales department" has no dynamic device rule. Assign the policy to a dynamic **user** group based on `user.department`, or give the devices a category or an extension attribute.

<!-- section: key-points -->
## Key points

- Registered: personal device, local sign-in. Joined: organization device, Entra sign-in, no Group Policy. Hybrid joined: domain device that is also known to Entra ID.
- Hybrid join is justified by Group Policy, machine authentication or imaging, not by single sign-on to on-premises resources.
- Device settings: join is allowed to all by default, 50 devices per user, MFA better required with a Conditional Access user action.
- The joining user is a local administrator unless Autopilot, bulk enrollment or the device setting says otherwise.
- The Joined Device Local Administrator role covers all joined devices; for a subset, use the Intune policy on local groups.
- Enrollment follows the join only for users in the MDM user scope.
- Disable before you delete: deletion loses BitLocker keys and the LAPS password.
- Dynamic device rules are written by hand, use `Company` for ownership, and can't read user attributes; devices need no P1 license.
