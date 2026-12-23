When users work from anywhere, identity decides access before any firewall does, so attackers steal logins and sessions. Topic 1.1 names four approaches: MFA, passwordless, continuous trust and identity intelligence. Each answers a different question at a different moment. This chapter helps you to choose and combine them, to see what each one leaves open, and to plan for the day when one fails.

<!-- section: four-questions | objectives: 1.1.2 -->
## Four approaches, four questions

| Approach | Question it answers | When | What it doesn't do |
| --- | --- | --- | --- |
| **MFA** | Is this the right person? | At login | Say anything about the rest of the session |
| **Passwordless** | Can we prove it without a secret that people can give away? | At login | Judge the device or the behavior |
| **Continuous trust** | Is the access still justified? | During the session | Replace a strong login |
| **Identity intelligence** | Is this identity normal, in all our systems? | All the time, across directories | Authenticate anybody |

Read the verb and the moment in the stem. "Prevent the use of a stolen password" is about the login. "Cut the access when the laptop becomes unhealthy" is about the session. "Find former employees who still have an account in one of our directories" is about intelligence.

> **Exam trap.** A stronger login doesn't solve a session problem, and session monitoring doesn't repair a weak login. When the stem states both needs, the right answer combines two approaches.

<!-- section: choosing-mfa | objectives: 1.1.2 -->
## MFA: choose the factor from the attack

A second factor stops an attacker who can only replay a stolen password. The attacks that remain decide which factor to choose:

| Factor | Repeated push requests (push fatigue) | Fake site that relays the login (phishing proxy) | SIM swap |
| --- | --- | --- | --- |
| Code by SMS | No push | **Defeated** | **Defeated** |
| Phone call | **Defeated** | **Defeated** | **Defeated** |
| Code from an app or a token | No push | **Defeated** | Resists |
| Simple push | **Defeated** | **Defeated** | Resists |
| Push with a code to type | Resists | **Defeated** | Resists |
| FIDO2 security key or passkey | No push | **Resists** | Resists |

**Phishing-resistant** has a precise meaning in NIST SP 800-63B: the protocol itself prevents the login from being used by an impostor site, without relying on the attention of the user. The signature of a passkey is tied to the name of the real site, so a fake one gets nothing useful. A code that a person types can never qualify: it can be typed in the wrong place.

With Cisco Duo, the word "push" is therefore not enough. Standard Duo Push doesn't resist a phishing proxy. Verified Duo Push, with its code, stops push fatigue only. Duo Mobile Push with **Bluetooth proximity verification** is on [Duo's list](https://duo.com/docs/authentication-methods-security-guide) of phishing-resistant methods (December 2026), with platform authenticators and FIDO2 keys that ask for a PIN or biometrics: Duo Desktop ties this push to the site. This is Duo's classification; NIST says that out-of-band authentication, the family of push requests, isn't phishing-resistant.

**Adding isn't enough.** If a passkey is offered but SMS is still accepted, the attacker chooses SMS. A requirement for phishing resistance is met only when the weaker factors are **refused** for that application.

<!-- section: passwordless | objectives: 1.1.2 -->
## Passwordless: fewer secrets, new decisions

Passwordless login replaces the password with a key held by a device and unlocked by a PIN or biometrics. It is still multifactor: something the user has, and something they know or are. There is no password left to reuse, guess or steal. The design question becomes **where the key lives**:

| Kind of authenticator | Suits | Limit |
| --- | --- | --- |
| Built into the computer or phone (platform) | An employee with a personal work device | Tied to that device, unless its key is synced |
| Security key (roaming) | Shared workstations, administrators, places without phones | Must be bought, distributed and replaced |
| Passkey copied between devices through a cloud account (**synced**) | Large populations, easy recovery | The key can leave the device; its protection depends on the cloud account |

NIST SP 800-63B accepts synced passkeys at assurance level AAL2 but **not at AAL3**, the highest level, which requires a private key that can't be exported. If a stem says "the key must never leave the hardware", synced passkeys are eliminated, even though they resist phishing. A service can recognize them: the **Backup Eligible** flag says that the key can be copied, while Backup State only says whether a copy already exists.

Two design points are often forgotten:

- **Old applications.** Passkeys work with web applications, usually through single sign-on. If one knows only a password, put it behind an access service that authenticates users, replace it, or accept the risk explicitly.
- **Fallback.** If the login returns to "password plus SMS" when the passkey isn't available, the attacker will ask for the fallback.

<!-- section: continuous-trust | objectives: 1.1.2 -->
## Continuous trust: the login is only the beginning

After login, the application gives the browser a **session token**. Whoever holds the token is the user. Malware on the computer can copy it, and no MFA method is asked again. SP 800-207 describes trust as a cycle, with monitoring and possible reauthentication during the session.

A continuous trust design has three parts:

1. **Signals**: the health of the device, place, network, behavior, risk level of the user, alerts from other tools.
2. **A decision point** that evaluates them again when they change, or at intervals.
3. **A reaction** that something can really apply: ask for a stronger factor, reduce the access, end the session.

| Design | What it brings | What remains |
| --- | --- | --- |
| Login check only | Simple | A stolen token works until the session ends |
| Shorter sessions | A stolen token is useful for less time | More logins; no reaction to an event |
| Risk-based step-up | Stronger factor only when the login looks unusual | Acts at login; a careful attacker may look normal |
| Evaluation during the session | Reacts to an event within the session | Needs signals, and applications that obey |

Duo Risk-Based Authentication illustrates the third row: after a signal such as unrealistic travel or repeated push requests, only the more secure factors are accepted.

**Limits.** NIST warns that the session at the identity provider and the session at each application are managed separately: ending the first doesn't end the others, and shortening it doesn't shorten them. If the requirement says "cut all access immediately", the design needs a way to tell the applications, through shared signals, or an access gateway that stays in the path. Monitoring also has privacy consequences, and false alarms interrupt work.

> **Exam trap.** Disabling an account in the directory stops new logins. It doesn't prove that open sessions are closed.

<!-- section: identity-intelligence | objectives: 1.1.2 -->
## Identity intelligence: seeing all the directories

An identity provider knows its own users only. After an acquisition, a person can have a protected account in one directory and a forgotten one, without MFA, in another. Identity intelligence collects data from identity providers, HR systems, applications and security tools, attaches them to a person, and looks for two things:

- **Weaknesses**: accounts without MFA, inactive accounts, people who have left the company, excessive rights.
- **Signs of attack**: impossible travel, floods of requests, an unexpected administrator role.

Cisco Identity Intelligence summarizes the result in a **user trust level**, from Trusted to Untrusted. Other tools, such as Cisco Secure Access, can use it to allow, ask for a new login or block: this is how intelligence feeds continuous trust.

| Limit | Consequence for the design |
| --- | --- |
| It sees only connected sources | Connect HR data, or departures stay invisible |
| It detects and advises, but doesn't authenticate | Keep strong MFA in the identity provider |
| A user without recent activity has no level (Unknown) | Decide what "unknown" allows; it isn't "trusted" |

> **Exam trap.** Identity intelligence isn't another identity provider, and it doesn't replace MFA. If the requirement is "block password-only logins", its report shows the accounts concerned; the policy of the identity provider closes the hole.

<!-- section: failure-modes | objectives: 1.1.2 -->
## How identity designs fail

| Failure | Effect | Design answer |
| --- | --- | --- |
| Lost phone or key | The user can't work, or a weak recovery opens the door | Two authenticators per user; recovery with proof of identity, and a notification to the user each time |
| Caller who pretends to be an employee at the help desk | An attacker enrolls their own factor | Verified procedure before any reset; same notification |
| MFA service unreachable | Fail open: login without a second factor. Fail closed: nobody works | Decide per application; keep a tested, monitored emergency access that doesn't depend on the same MFA service |
| Exempt accounts (service, old protocols) | A way around MFA | Inventory, restricted rights, removal date |
| Strong login on an infected computer | The session is stolen | Device posture, endpoint detection (chapter 11) |

Recovery deserves the same strength as login. A strong key is worth little if a phone call removes it.

<!-- section: worked-example | objectives: 1.1.2 -->
## Worked example: a regional bank

A regional bank has bought a smaller one. It has 1,200 employees, two identity providers, and this list:

```text
R1  Logins to all web applications resist a phishing proxy
R2  The keys of the 20 platform administrators never leave their hardware
R3  The 300 call center agents share workstations, and phones are
    forbidden in the room
R4  An open session on the payment application ends when the laptop
    loses its security agent, without waiting for the next login
R5  Accounts without a second factor are found in both directories
```

| Option | Result |
| --- | --- |
| A. Push with a code to type for everybody, and a dashboard of both directories | Fails R1 (the code can be relayed), R3 (phones) and R4 |
| B. Synced passkeys on phones for everybody, sessions of 8 hours | Fails R2 (the key is copied), R3 and R4: a time limit isn't a reaction. Nothing for R5 |
| C. Security keys for administrators and call center agents, passkeys for the others, weaker factors refused | Meets R1, R2 and R3. Fails R4 and R5 |
| D. C, plus an access gateway that evaluates the device during payment sessions, plus identity intelligence connected to both directories | Meets all five |

**Why D and not C?** C has an excellent login. But R4 is about the session and R5 about the whole population of accounts: a login method can answer neither. Without R4 and R5, C would be the right answer.

**What remains open in D.** When the device signal is missing, the payment gateway should refuse, given R4. The recovery procedure for a lost key must verify the person. Fraud by an employee with a valid login isn't covered: it needs approval by two people.

<!-- section: decision-table | objectives: 1.1.2 -->
## Requirement to approach

| Requirement | Choose | Why not the neighbor |
| --- | --- | --- |
| Resist a real-time phishing proxy | FIDO2 or passkeys, weaker factors refused | A typed code can be relayed |
| Stop users from approving requests they didn't start, with phones already in use | Push with a code or proximity | Simple push is the problem |
| Shared workstations, no phones | Security keys with a PIN | A platform passkey belongs to one user's own device |
| Private key can't be exported | Hardware-bound key | Synced passkey |
| More checks only for unusual logins | Risk-based step-up | The strongest factor at every login |
| End access when a device becomes unhealthy | Continuous evaluation with a way to cut the session | Posture check at login |
| Weak or orphan accounts in several directories | Identity intelligence, with HR data | Reports of a single identity provider |

<!-- section: key-points -->
## Key points

- MFA and passwordless act at login, continuous trust during the session, identity intelligence across all directories.
- Phishing-resistant means bound to the real site: passkeys and FIDO2 keys. Duo also lists its push with proximity verification. A typed code never qualifies.
- A strong factor protects only if weaker ones are refused and recovery is strong too.
- Synced passkeys resist phishing, but their key can be exported: not for AAL3.
- A stolen session token bypasses MFA. Limit it with device checks, shorter sessions and evaluation during the session.
- Ending the session at the identity provider doesn't end it at the applications.
- Identity intelligence finds weak and abnormal identities; it doesn't authenticate them.
