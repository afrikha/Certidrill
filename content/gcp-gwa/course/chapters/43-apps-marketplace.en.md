Users want add-ons, mobile apps, third-party web apps that sign in with Google, and consumer services such as YouTube. The administrator decides which ones are allowed, for whom, and with what access to company data. This chapter covers the Google Workspace Marketplace (user install settings, the allowlist and admin installs), mobile apps from managed Google Play, SAML single sign-on into third-party apps with Google as identity provider, additional Google services, and API controls to see and cut the access of connected apps.

<!-- section: marketplace-allowlist | objectives: 4.3.1 -->
## Managing the Marketplace allowlist

**Where:** **Apps** > **Google Workspace Marketplace apps** > **Apps list**. Needs the **Google Workspace Marketplace** administrator privilege.

**User Install Settings** (button on the Apps list) decides what users may install themselves, per OU or configuration group (groups override OUs):

| Manage access to apps | Effect |
| --- | --- |
| **Any apps** | Users can install and run any Marketplace app; the allowlist doesn't apply to them |
| **Only allowlisted apps** | Users can install only apps on the allowlist; optionally also all **internal** apps of the organization |
| **No apps** | Users can't install Marketplace apps |

Admin-installed apps keep working under every option: limiting user installs doesn't remove what the admin installed.

**Adding an app to the allowlist:** **Allowlist app**, search and **Select** the app, choose **allow** or **exclude**, then the scope, **Finish**. Users find allowlisted apps in the **Approved for you** category of the Marketplace. Apps that only admins can install can't be allowlisted.

| Allowlist scope rule | Effect |
| --- | --- |
| Allowed for the whole organization | Everyone can install it; you can **exclude** specific OUs |
| Allowed for a child OU or a group | Implicitly excluded for everyone else |
| Group allowlist vs OU excludelist | The **group allowlist wins** |
| Excluding for an OU | Only meaningful if a parent OU allows the app |
| Exclude entries | OUs only, not groups |

**Removing an app from the allowlist** (Allowlisted Apps tab > the app > **Remove app from allowlist**) also removes access for users who had already installed it: add-ons disappear from the side panel and a Chat app stops working.

> **Exam trap.** An allowlisted app can still fail if **API controls** block it or restrict the services it needs. The allowlist controls installation; API controls control data access.

> **Exam tip.** "Only the sales team may install the e-signature add-on, nobody else may install anything" = user install setting **Only allowlisted apps** for everyone, and the add-on allowlisted for the sales group or OU.

<!-- section: deploy-apps | objectives: 4.3.2 -->
## Deploying and restricting Marketplace and Google Play apps

**Admin install of a Marketplace app** (signed in as a **super administrator**; changes can take up to 24 hours): Apps list > **Install app**, search the Marketplace, **Admin install**, review and **grant the data access** the app requests on behalf of users, then choose **everyone** or specific **OUs or groups**. The app appears for those users without them installing it; it works even when user installs are set to **No apps**.

| Requirement | Approach |
| --- | --- |
| Make an add-on appear for all 2,000 users without action from them | Admin install for the organization |
| Let a department choose whether to use it | Allowlist it for that OU or group |
| Stop a whole department from using it | Uninstall for that OU (admin install) or remove from its allowlist |
| Users may not install anything themselves | User install setting **No apps** |
| Internal apps built by the company only | **Only allowlisted apps** with "allow internal apps" |

**Mobile apps from Google Play and the App Store** are deployed through **Google endpoint management**. **Android** app management works with **basic or advanced** mobile management; **iOS** app management needs **advanced** management:

| Step | Detail |
| --- | --- |
| Add the app | **Apps** > **Web and mobile apps** > **Add app** > search for an Android app (managed Google Play) or an iOS app, or add a private or web app |
| Assign | Per OU or group: make it available for users to install from the work store, or **force install** |
| Android | Users install from **managed Google Play** in the work profile or fully managed device |
| Restrict | Allow only the apps you approved in managed Google Play (Android) |
| Remove | Uninstalling the app for the OU, or removing the device's work profile or account, removes managed apps |

With **basic** mobile management you can still manage Android apps through managed Google Play; managing **iOS** apps requires advanced management (or a third-party mobile management solution).

> **Exam trap.** Restricting which **Android apps** users can install is a device management feature (managed Google Play, available with basic or advanced management), not a Marketplace setting. The Marketplace controls Workspace add-ons and Chat apps, not phone apps.

<!-- section: saml-apps | objectives: 4.3.3 -->
## Configuring SSO into third-party applications

Google can act as the **SAML identity provider (IdP)** for third-party apps (the service providers, SP), so users sign in to them with their Workspace account and its 2SV and context-aware access policies.

**Where:** **Apps** > **Web and mobile apps** > **Add app**: either **Search for apps** (a pre-integrated catalog app) or **Add custom SAML app**. Super administrator required.

| Step | Details |
| --- | --- |
| 1. Name the app | Name, optional icon |
| 2. Google IdP details | Download the **IdP metadata**, or copy the **SSO URL** and **Entity ID** and download the **certificate** (or SHA-256 fingerprint); enter them in the service provider |
| 3. Service provider details | **ACS URL** (required, https) and **Entity ID** (required) from the SP; optional **Start URL** (RelayState); optional **Signed response** (by default only the assertion is signed) |
| 4. Name ID | Format and value; default is the **primary email** |
| 5. Attribute mapping | Map directory attributes (and custom attributes) to the SP's attributes; optionally send group membership (up to 75 groups) |
| 6. Turn it on | **User access**: on for everyone, for specific OUs (inherit or override) or through access groups |
| 7. Test | **IdP-initiated**: **Test SAML login** in the console. **SP-initiated**: open the app's URL, get redirected to Google sign-in |

Changes can take up to 24 hours to propagate. Users must sign in to the SAML app with an email address that matches their Google email.

| Symptom | Likely cause |
| --- | --- |
| "App not configured for user" error | The app is **off** for the user's OU or group |
| Signature error at the SP | Wrong certificate at the SP, or the SP expects a **signed response** |
| User not found at the SP | Name ID doesn't match the account at the SP (wrong format or attribute) |
| ACS URL mismatch | SP's ACS URL or Entity ID entered incorrectly |

> **Exam trap.** Here **Google is the IdP** and the third-party app is the SP. This is the opposite of objective 1.1.5, where a third-party IdP (such as Entra ID or Okta) signs users in to Google Workspace.

<!-- section: additional-services | objectives: 4.3.4 -->
## Managing access to additional Google services

Beyond core services (Gmail, Calendar, Drive and the others covered by the Workspace terms), users can use **additional Google services** with their work account: YouTube, Blogger, Google Analytics, Google Ads, AdSense, Google Maps, AI Studio and many more.

**Where:** **Apps** > **Additional Google services** (**Service Settings** administrator privilege). Each service with an individual control can be turned **On** or **Off** per **OU** or **access group**.

| Situation | Setting |
| --- | --- |
| Only the marketing team can use YouTube and Google Ads with work accounts | Off for the organization, On for the marketing OU or group |
| A school must keep students away from YouTube | YouTube Off for the student OU (and check minimum age laws for any service you enable) |
| A service has no individual switch | **Services without individual control**: one setting turns all of them on or off together |

Some services have their own extra settings once enabled (for example YouTube's content restrictions). Organizations signed up with an email-verified account (Google Workspace Essentials, or a business edition created with a @gmail.com-style account) can't use these controls until they verify their domain.

> **Exam trap.** Turning a service **off** stops users from using it **with their work account**; it doesn't stop them using a personal account in the browser. For that, use network or Chrome controls.

<!-- section: connected-apps | objectives: 4.3.5 -->
## Reviewing and removing connected applications

Third-party apps that users authorized with **Sign in with Google** or OAuth hold tokens to company data. **API controls** let the admin see and control them.

**Where:** **Security** > **Access and data control** > **API controls** (Service Settings privilege).

| App access level | Meaning |
| --- | --- |
| **Trusted** | Can access all Workspace services, even **restricted** ones |
| **Specific Google data** | With Trusted, the only setting that lets an app reach **restricted** services, limited to the Google data you specify |
| **Limited** | Can access only **unrestricted** Google services |
| **Blocked** | Can't access any Google service (the block wins over device allowlists) |

| Control | Use |
| --- | --- |
| **Manage Third-Party App Access** > accessed apps | See every app that users have connected, its scopes and users; change its access to Trusted, Specific Google data, Limited or Blocked |
| **Manage Google Services** | Set Gmail, Drive and other services to **Restricted**: untrusted apps lose access and their tokens are **revoked**; for Gmail, Drive, Docs and Chat you can choose to restrict only a predefined list of high-risk scopes |
| **Unconfigured third-party apps** | "Don't allow users to access any third-party apps", or "Allow users to access third-party apps that only ask for Google sign-in info" (not in Education) |
| **Trust internal apps** | Trust all the organization's internal apps for restricted APIs at once |

The accessed apps list updates about 48 hours after a token is granted or revoked.

**Removing access:**

| Who | How |
| --- | --- |
| Admin, for everyone | Set the app to **Blocked** in API controls (or restrict the service) |
| Admin, for one user | User's page > **Security** > connected applications: revoke the app's access |
| Admin, Marketplace app | Uninstall it, or remove it from the allowlist |
| User | Google Account > **Security** > third-party connections: remove access |

> **Exam trap.** Removing a user's token alone doesn't stop the user from authorizing the app again. To stop it durably, **block** the app (or restrict the service) in API controls.

> **Exam tip.** A suspicious OAuth app found in the security dashboard or OAuth log events: block it in API controls, then review the OAuth log events to see which users had granted it access.

<!-- section: key-points -->
## Key points

- Marketplace user install settings: any apps, only allowlisted apps (plus optional internal apps), no apps; per OU or group. Admin-installed apps work under all three.
- Allowlist: Apps list > Allowlist app; group allowlist beats OU excludelist; removing from the allowlist removes the app from users who had it.
- Admin install pushes an app to OUs or groups and grants data access on their behalf.
- Mobile apps: Web and mobile apps > Add app, managed Google Play, available or force install; Android apps with basic or advanced management, iOS apps with advanced only.
- Custom SAML app: Google IdP metadata to the SP, ACS URL and Entity ID from the SP, Name ID defaults to primary email, turn on per OU, up to 24 hours, test IdP- or SP-initiated.
- Additional Google services: Apps > Additional Google services, On/Off per OU or access group; services without individual control share one switch.
- API controls: Trusted, Specific Google data, Limited, Blocked; restricting a service revokes untrusted apps' tokens; block the app to stop reconnection.
