Topic 2.3 is an "Implement" topic: multifactor authentication (MFA), including phishing-resistant MFA, for users and devices with **Cisco Duo**. SCOR presents the product; here you choose the methods, set the policies that allow only the right ones, and explain why a login passed or failed. The point that decides most questions is the difference between **stopping push fatigue** and **stopping phishing**: several methods do the first, few do the second.

<!-- section: attacks | objectives: 2.3.1 -->
## Which attack does the method stop?

| Attack | How it works | What it defeats |
| --- | --- | --- |
| **Push fatigue** (push harassment) | The attacker has the password and sends push requests until the user approves one | Standard Duo Push, phone callback |
| **SIM swap** | The attacker obtains the phone number of the victim | SMS passcodes, phone callback |
| **Phishing proxy** (adversary in the middle) | The victim logs in on a false site that relays everything to the real one in real time | Every method that the user can complete without a link to the **real site** |

A phishing proxy also defeats a code that the user types: the user believes in the page, so they copy the code correctly. To resist, the method must be bound by cryptography to the site: this is **origin binding**. The authenticator signs for the address that the browser really visits. On a false site, the signature is not valid for the real one, and the login fails even if the user is completely fooled.

| Method | Push fatigue | Phishing proxy |
| --- | --- | --- |
| **Platform authenticator** (passkey: Windows Hello, Touch ID) | Resists | **Resists** |
| **Roaming authenticator** (FIDO2 security key, passkey on a phone), with PIN or biometrics required | Resists | **Resists** |
| **Duo Mobile Push with Bluetooth proximity verification** | Resists | **Resists** |
| Duo Desktop authentication (approval on the same computer) | Resists | Origin check, but not in Duo's list of phishing-resistant methods |
| **Verified Duo Push** (typed code) | Resists | Does not resist |
| Standard Duo Push | Vulnerable | Does not resist |
| Passcodes: Duo Mobile, hardware token, SMS | No push | Does not resist |
| Phone callback | Vulnerable | Does not resist |

> **Exam trap.** "Duo Push" is not one answer. **Standard** push stops neither attack. **Verified** push stops fatigue. Push with **Bluetooth proximity verification** stops both. Read which one the question names.

<!-- section: phishing-resistant-methods | objectives: 2.3.1 -->
## The phishing-resistant methods

**Passkeys (WebAuthn, FIDO2).** The private key stays in the authenticator, and Duo keeps the public key.

- A **platform authenticator** is built into the device. It is convenient for a user with one computer. Linux has none that Duo supports.
- A **roaming authenticator** is a security key, or a passkey on a phone. It works on several computers and suits shared workstations and administrators. The option **Require user verification with a PIN or biometric** makes a stolen key useless alone, and Duo asks for it to count the method as phishing-resistant; it is off by default, and older keys without FIDO2 user verification are then blocked.

**Proximity verification.** The user approves a Duo Push, and Bluetooth confirms that the enrolled phone is near the computer. **Duo Desktop** on the computer checks that the request comes from the real Duo prompt, which adds the origin binding. The two devices do not need to be paired.

| Condition | Detail |
| --- | --- |
| Computer | Windows or macOS, with Duo Desktop and Bluetooth allowed |
| Phone | Duo Mobile on Android or iOS, with Bluetooth allowed |
| Application | Must show the **Duo Universal Prompt** in a browser |
| Not possible | Access from ChromeOS or Linux; RADIUS, LDAP and Duo Unix applications; Duo for Windows Logon |

> **Exam trap.** Two Bluetooth options look alike. **Autofill the verification code with Bluetooth** is a convenience for Verified Duo Push: without Bluetooth, the user types the code. **Require proximity verification** has no such fallback, and only this option is phishing-resistant.

<!-- section: methods-policy | objectives: 2.3.1 -->
## Configuring the authentication methods policy

A phishing-resistant method protects an application only if the weaker methods are **not accepted** there. If a passkey is enrolled but SMS stays allowed, the attacker chooses SMS. The policy, not the enrollment, gives the protection.

Example of a policy for a sensitive application:

```text
Policy: Finance - phishing-resistant       Applied to: application "Finance ERP"

Platform authenticator (passkey)           Allowed
Roaming authenticator (passkey)            Allowed, user verification required
Duo Mobile Push                            Allowed
  Require a Verified Duo Push              Yes
  Require proximity verification           Yes
Duo Desktop authentication                 Not allowed
Duo Mobile passcodes, hardware tokens      Not allowed
SMS passcodes, phone callback              Not allowed
Bypass code                                Allowed (help desk recovery)
Require Duo Desktop (Windows, macOS)       Yes
```

Steps to reach it without locking users out:

1. **Inventory.** Which applications show the Universal Prompt? The others (RADIUS, LDAP) cannot use passkeys or proximity verification: move them to SAML with Duo Single Sign-On if possible (chapter 25).
2. **Enroll.** Let the users add a passkey while their current method still works, and ask for two methods, in case one is lost.
3. **Limit enrollment.** An enrollment policy decides which authenticators users can register. Leave phone numbers out, so that nobody registers SMS.
4. **Pilot.** Apply the policy to a test group on one application.
5. **Enforce** on the application, then on the others. Keep a recovery procedure: a **bypass code** given by the help desk after checking the identity of the user. The policy must allow bypass codes.

Where phishing-resistant methods are not possible yet, use **Verified Duo Push** with a code of 3 to 6 digits; Duo recommends 6 for the requirements of NIST assurance level AAL2. Keep passcodes and telephony as a last resort.

> **Exam tip.** If the requirement says "only phishing-resistant", the correct policy **removes** methods. An answer that only adds security keys is incomplete.

<!-- section: access-policies | objectives: 2.3.1 -->
## Who must authenticate, and when

Policies apply at four levels, and the most specific wins **setting by setting**: application and group, application, user group, global. A user group policy therefore ranks **below** the policy of the application. The settings that decide whether MFA is asked:

| Setting | Options | Use |
| --- | --- | --- |
| **New user policy** | Require enrollment, allow access without MFA, block access | Users that Duo does not know. "Allow" is a hole outside a short transition |
| **Authentication policy** | Enforce MFA (default), skip MFA, block access | Users already enrolled |
| **Authorized networks** | Skip MFA, require MFA every time, or block, by network | "Skip" for a trusted network contradicts zero trust |
| **Anonymous networks** | Allow (default), require MFA every time, block | Logins through anonymizing proxies |
| **User location** | Allow, require MFA, skip or block, by country | Countries without employees |
| **Remembered devices** | Not remembered, or remembered for a time | Fewer prompts; the risk-based option ends the session when the network looks unusual |

**The status of the user** is another control, separate from the policies:

| Status | Effect |
| --- | --- |
| **Active** | MFA required (default) |
| **Bypass** | No Duo MFA, and policy restrictions do not apply to this user. Duo Passwordless is **not** skipped |
| **Disabled** | Login refused |
| **Locked Out** | Login refused after failed attempts, for example |

> **Exam trap.** A user in **Bypass** status passes even where the policy requires a security key. If one user connects without a second factor and everybody else is prompted, check the status before the policies. A **bypass code** is different: it replaces the second factor, by default for one use or 60 minutes. The log then gives the reason `bypass_user`, although the status of the user is Active.

<!-- section: risk-based | objectives: 2.3.1 -->
## Risk-based factor selection

With **Risk-Based Factor Selection**, a user keeps the usual methods as long as nothing is suspicious. When Duo detects a risk signal, only the strongest methods remain (**step-up**): passkeys, security keys, Verified Duo Push with a code, Duo Desktop authentication, and also bypass codes and YubiKey passcodes. The signals include:

- a push that the user reported as fraud, push harassment of one user, push spray over many users;
- unrealistic travel, a country mismatch, a network provider never seen before, a large distance between the phone and the computer.

The restriction ends after one secure authentication, or when an administrator clears it. The authentication log has a **Risk-Based Policy Assessment** column, and a preview shows which logins would have been stepped up.

It covers browser applications and those that use the Duo Auth API, not Windows Logon or Duo Unix.

**Risk-Based Device Registration** is another function: it judges the **registration of a new device** in the self-service portal, not the login. In its default **preview** mode, it only reports the suspicious registrations. With automatic enforcement, for the groups you select, the device is **quarantined** until an administrator restores it.

> **Exam trap.** Risk-based selection is a complement, not a guarantee of phishing resistance: the step-up accepts Verified Duo Push, and nothing changes when no signal is detected. For a permanent requirement, use the authentication methods policy.

<!-- section: devices | objectives: 2.3.1 -->
## MFA at the computer, and passwordless

**Duo for Windows Logon** adds MFA to local and remote desktop logins.

| Question | Answer |
| --- | --- |
| Online factors | Duo Push, Verified Duo Push, passcodes, phone call, bypass code |
| Computer without a network | **Offline access**: a Duo Mobile offline code or a security key, one enrolled per user, for a limited number of days or logins |
| Duo service unreachable | **Fail closed** refuses the login (default of current installers); **fail open** allows it without MFA |

Fail open favors availability, but an attacker who cuts the connection avoids MFA. With offline access, Duo recommends disabling it.

**Duo Passwordless** replaces the password itself in SAML and OIDC applications. The user logs in with a passkey, or with a Duo Push confirmed by biometrics or PIN. It is still multifactor: something the user has (the device) and something they are or know. If two-factor methods remain allowed, Duo can **fall back** to the password and a second factor; to prevent that, turn off all the two-factor methods in the policy.

**Trust in the device** is another setting of the same policy: Duo Desktop checks, registration and trusted endpoints (chapters 24 and 25). MFA proves the user, not the health of the computer.

<!-- section: log-diagnosis | objectives: 2.3.1 -->
## Reading the authentication log

Each entry gives the user, application, access device, authenticator used, result and **reason**. Extract with the names of the Admin API:

```text
user    application  factor                                       result   reason
amara   Finance ERP  Verified Duo Push (Proximity Verification)   success  user_approved
bruno   Finance ERP  sms_passcode                                 denied   factor_restricted
chen    VPN          bypass_code                                  success  bypass_user
dana    Mail         duo_push                                     fraud    user_marked_fraud
```

- **bruno** used a method that the policy does not allow. The answer is to enroll an allowed method, not to loosen the policy.
- **chen** logged in with a **bypass code**: that is what `bypass_user` means. Check who issued the code and why; a remembered session can outlast it. It doesn't say that the user is in Bypass status.
- **dana** reported a push request as fraud. The attacker probably has the password: change it, end the sessions, and move the application to Verified Duo Push or better.

| Symptom | Likely cause |
| --- | --- |
| Proximity verification fails for all users of Linux workstations | Not supported there: allow a security key |
| Users of one RADIUS application are refused since proximity is required | The application has no Universal Prompt |
| Security keys refused after a policy change | User verification required, keys without FIDO2 verification |
| Unknown users enter without MFA | New user policy set to allow access |

<!-- section: key-points -->
## Key points

- Phishing-resistant in Duo: platform authenticators, FIDO2 security keys, and Duo Mobile Push with Bluetooth proximity verification. Not standard push, Verified Duo Push, passcodes or calls.
- Proximity verification needs Duo Desktop on Windows or macOS, Bluetooth on both devices and the Universal Prompt.
- Protection comes from removing the weaker methods in the policy, not from adding strong ones.
- New user policy: unknown users. Authentication policy: enrolled users. Bypass status avoids both MFA and policy restrictions.
- Risk-based selection restricts the methods after a risk signal only.
- Windows Logon: offline access for computers without a network, fail closed by default. Passwordless is multifactor without the password.
