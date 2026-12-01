Chrome is the window through which users reach Workspace, so the exam expects you to manage it from the Admin console with **Chrome Enterprise Core** (the free browser management formerly called Chrome Browser Cloud Management). You need to know how a browser gets enrolled, which policies apply to an enrolled browser versus a signed-in user, how update and offline settings are configured, and how to allow, block or force-install extensions per OU or group. Managing ChromeOS devices is out of scope; this chapter is about Chrome browser on Windows, macOS and Linux.

<!-- section: enroll-browsers | objectives: 5.2.2 -->
## Enrolling browsers in Chrome Enterprise Core

Enrollment ties a browser installation (a machine) to an organizational unit of your Admin console. Steps:

1. **Generate an enrollment token**: **Devices > Chrome > Managed browsers** (organizations that signed up only for Chrome Enterprise Core see **Chrome browser > Managed browsers**), select the OU, click **Enroll** and copy the token. Each OU has **only one active enrollment token**; the first enrollment asks you to accept the Chrome Enterprise Core terms.
2. **Deploy the token at machine level** with your usual tools:

| Platform | Where the token goes |
| --- | --- |
| Windows | Group Policy "The enrollment token of cloud policy", or the registry value `CloudManagementEnrollmentToken` under `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Google\Chrome` (system-level Chrome install, admin rights) |
| macOS | `CloudManagementEnrollmentToken` pushed as a policy by an MDM (for example Jamf), or a token file under `/Library/Google/Chrome/` |
| Linux | A file named `CloudManagementEnrollmentToken` containing only the token, in `/etc/opt/chrome/policies/enrollment` |

3. **Relaunch Chrome**, then check that the machine appears under **Managed browsers** (filter by OU, click the machine name for details). Turn on browser reporting to get detailed version, extension and policy data.

```text
HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Google\Chrome
  CloudManagementEnrollmentToken = <token copied from the Admin console>
  CloudManagementEnrollmentMandatory = true
```

By default, if enrollment fails (invalid or revoked token), Chrome starts **unmanaged**. Setting the `CloudManagementEnrollmentMandatory` policy (Windows, or macOS through a pushed policy) or a `CloudManagementEnrollmentOptions` file containing `Mandatory` (macOS, Linux) makes Chrome refuse to start until enrollment succeeds. To stop new enrollments, use **Enroll > Revoke and regenerate token**: browsers already enrolled stay enrolled. Unenrolling a browser removes its cloud policies but not platform (GPO) policies.

> **Exam trap.** On Windows and Linux, enrollment is per machine, not per user: users don't need to sign in to Chrome for an enrolled browser to receive machine policies, and setting the token at user level (HKEY_CURRENT_USER) does not enroll the browser. On **macOS** the enrollment data is stored under the user's home directory, so **each macOS user must enroll separately**; if the token is pushed both as a policy and as a file, the policy wins.

> **Exam tip.** Cloned Windows images must be generalized (Sysprep `/generalize`) so each machine gets a unique identity; on Linux, `/etc/machine-id` must be unique. Duplicated identities make several machines appear as one browser.

<!-- section: browser-policies | objectives: 5.2.1, 5.2.2 -->
## Applying browser policies: scope and precedence

Browser policies are set in **Devices > Chrome > Settings > Users & browsers** for an OU (Chrome Enterprise Core-only organizations: **Chrome browser > Settings**). Two audiences:

| Policy source | Applies to |
| --- | --- |
| Machine cloud policies (enrolled browser, set on the browser's OU) | Anyone who opens Chrome on that enrolled machine |
| Cloud user policies (signed-in managed account, set on the user's OU or group) | That user's Chrome profile on any device where they sign in |
| Platform policies (GPO, macOS configuration profiles, Linux JSON files) | The machine or OS user, managed outside the Admin console |

When the same policy is set in several places, Chrome applies the highest one in this **default precedence** (highest first):

1. Platform policies
2. Machine cloud policies
3. OS-user policies
4. Cloud user policies (Chrome profile)

You can change the order with the **Policy precedence** setting in the Admin console or the machine policies `CloudPolicyOverridesPlatformPolicy` and `CloudUserPolicyOverridesCloudMachinePolicy`. Cloud user policies win over machine policies only if the Chrome profile is **affiliated** (managed by the same organization as the browser); otherwise the default order applies.

> **Exam trap.** A setting changed in the Admin console "doesn't apply" on a Windows PC: first suspect a conflicting Group Policy, because platform policies beat machine cloud policies by default. Remove the GPO value or set `CloudPolicyOverridesPlatformPolicy`.

<!-- section: updates-offline | objectives: 5.2.1 -->
## Update and offline access policies

**Chrome updates** (Windows and macOS) are in the Chrome settings of the OU:

| Setting | Options and use |
| --- | --- |
| Chrome browser updates | Allow updates (default, recommended) or Disable updates |
| Target version prefix | Pin to a major, major.minor or exact version, temporarily (testing) |
| Rollback to target version | Roll back to the pinned version; only the three most recent major releases can be targeted |
| Release channel | Stable, Extended stable, Beta, Dev |
| Major and minor version rollout | Participate in gradual rollout (default), apply after rollout completes, or apply when rollout begins |
| Auto-update check period | Minutes between checks; 0 disables all checks |
| Suppress auto-update check | A daily window (start time, duration) without update checks |
| Relaunch notification | No notification, show a notification recommending relaunch, or force relaunch after a period (with a relaunch window) |

Google recommends keeping updates allowed: "We do not recommend turning off browser updates." Pin a version only while testing, then unpin. An update is applied when the browser relaunches, so the **Relaunch notification** setting is the answer when users keep Chrome open for weeks and stay on an old version.

**Offline access** to Docs, Sheets and Slides combines a Workspace setting and browser policies:

- **Apps > Google Workspace > Drive and Docs > Features and Applications > Offline**: "Allow users to turn on (enable) offline access (recommended)" lets users turn offline on for themselves.
- To restrict offline to managed computers, choose control through device policies and push the Chrome (or Edge) policies "Allowed domains for Google Docs Offline support" and optionally "Auto enabled domains" (offline turned on automatically). If you select policy control before pushing the policies, users who had offline access lose it after 24 hours.
- Offline needs Chrome or Edge; the policy option doesn't exist for ChromeOS or mobile devices, and Drive for desktop is a separate product.

> **Exam trap.** A user's Chrome has been on an old version for a month although updates are allowed: the browser was never relaunched. Configure **Relaunch notification** (force relaunch after a period); don't disable and re-enable updates.

<!-- section: extensions | objectives: 5.2.3 -->
## Allowing, blocking and force-installing extensions

Extension and app policies are in **Devices > Chrome > Apps & extensions > Users & browsers**. Select an OU (users or enrolled browsers) or a **group** (users only: groups contain user accounts, browsers are targeted through OUs; for users, group settings override OU settings), add the extension by its Chrome Web Store ID or URL, and set its installation policy:

| Installation policy | Effect |
| --- | --- |
| Force install | Installed automatically; users can't remove it. Force-installed items keep installing even when the Chrome Web Store is turned off |
| Force install + pin to ChromeOS taskbar | Same, and pinned to the ChromeOS taskbar |
| Block | Users can't install it |

Whether users may install an extension themselves otherwise depends on the **Allow/block mode** below. To let one child OU install an extension that its parent blocks, override the inherited Block on that child OU.

The default stance is set in **User app settings**, **Allow/block mode** for the Chrome Web Store:

| Mode | Use |
| --- | --- |
| Allow all apps, admin manages blocklist | Permissive: block specific extensions |
| Block all apps, admin manages allowlist | Restrictive: only the extensions you put on the allowlist or force-install |
| Block all apps, admin manages allowlist, users may request extensions | Restrictive, with a request workflow: admins approve, block or force-install requested extensions |

You can also block extensions by **permissions** (for example access to USB devices or cookies) under **Additional app settings > Permissions and URLs**, which catches risky extensions you never listed. These settings apply to signed-in users on any device and to enrolled browsers on Windows, macOS and Linux (Chrome management must be on for the OU).

| Requirement | Answer |
| --- | --- |
| Finance OU must always have the password manager extension and can't remove it | Force install on the Finance OU |
| Only approved extensions anywhere, but users can ask for new ones | Block all, admin manages allowlist, users may request extensions |
| Block any extension that can read cookies | Block by permission in Permissions and URLs |
| A pilot group of users (across several OUs) gets a new extension | Force install for that group |
| A shared kiosk-like PC with nobody signed in must get the extension | Set it on the OU of the enrolled browser (groups target users only) |

> **Exam trap.** Groups can target only users. To apply an extension policy to an enrolled browser regardless of who uses it, set it on the browser's OU.

<!-- section: key-points -->
## Key points

- Enrollment: token per OU (one active token), deployed at machine level (`CloudManagementEnrollmentToken`), relaunch, check Managed browsers; failed enrollment means unmanaged unless enrollment is mandatory.
- Machine policies follow the browser's OU; user policies follow the signed-in user's OU or group.
- Default precedence: platform, machine cloud, OS user, cloud user; change it with Policy precedence or `CloudPolicyOverridesPlatformPolicy`/`CloudUserPolicyOverridesCloudMachinePolicy`.
- Keep updates allowed, pin only temporarily, use Relaunch notification to make updates apply.
- Offline Docs: allow offline in Drive and Docs settings; restrict to managed computers with the Docs Offline browser policies.
- Extensions: Force install (users can't remove), Force install + pin (ChromeOS taskbar), Block; Allow/block mode with or without requests; block by permissions; groups target users only and override OUs.
