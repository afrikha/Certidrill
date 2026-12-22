Topic 1.2 is the only "Select" topic of the first section: a stem describes what an attacker does against an identity provider, a SaaS application or an IaaS environment, and you choose the mitigation that stops it. The reference is MITRE ATT&CK, whose cloud matrix links each technique to documented mitigations. Learn to recognize the technique in a scenario, its goal (the tactic) and the control that acts on it, rather than technique numbers.

<!-- section: cloud-matrix | objectives: 1.2.1 -->
## How the cloud matrix is built

| Object | Meaning | Example |
| --- | --- | --- |
| Tactic | **Why**: the attacker's goal | Credential Access |
| Technique, sub-technique | **How** the goal is reached | Multi-Factor Authentication Request Generation |
| Procedure | How a real group or tool used the technique | A group that sent repeated push requests to victims |
| Mitigation | A control that prevents the technique or limits it | Multi-factor Authentication, with a stronger method than simple push |

The cloud matrix is a part of the Enterprise matrix. It covers four platforms: **Office Suite**, **Identity Provider**, **SaaS** and **IaaS**. The exam topic names the last three. Its 12 tactics, in order:

| Tactic | The attacker wants to |
| --- | --- |
| Initial Access | Get in |
| Execution | Run code or commands |
| Persistence | Keep the access |
| Privilege Escalation | Gain higher permissions |
| Stealth | Hide, by looking like normal activity |
| Defense Impairment | Break or blind the security controls |
| Credential Access | Steal account names, passwords, tokens |
| Discovery | Learn the environment |
| Lateral Movement | Move from one system or service to another |
| Collection | Gather data of interest |
| Exfiltration | Take the data out |
| Impact | Disrupt, destroy or manipulate |

One technique can serve several tactics. **Valid Accounts** (cloud accounts) is listed under Initial Access, Persistence, Privilege Escalation and Stealth: a stolen login opens the door, keeps it open and looks normal.

> **Exam trap.** Since ATT&CK version 19 (April 2026), the tactic "Defense Evasion" no longer exists: it was split into **Stealth** and **Defense Impairment**. Creating resources in a region nobody watches is Stealth, because the controls stay intact. Turning off the cloud audit log is Defense Impairment, because a control is broken.

<!-- section: identity-providers | objectives: 1.2.1 -->
## Attacks on the identity provider

The identity provider (IdP) signs users in to every connected application, so one compromised account or setting reaches far. The attacks fall into three groups: get a session, keep it, or change the trust itself.

| What the attacker does | Technique | Mitigations to select |
| --- | --- | --- |
| Tries a few common passwords on many accounts | Password Spraying | MFA; account use policies (lockout, conditional access by location or device); password policy |
| Sends push requests until the user accepts | MFA Request Generation | Stronger MFA than one-tap push, such as entering the code shown on the login screen; a limit on the number of requests in a period; policies that refuse unusual locations; user training |
| Relays a login page and keeps the session cookie | Steal Web Session Cookie | MFA bound to the login domain (FIDO key); access only from trusted devices; shorter cookie life; audit of impossible travel |
| Enrolls their own phone for MFA | Device Registration | MFA to register a device; no enrollment for inactive accounts; first enrollment only from trusted locations or devices |
| Disables or weakens MFA for some accounts | Modify Authentication Process: MFA | Audit that every account has MFA; MFA that fails closed; controlled enrollment and deactivation |
| Edits a conditional access policy | Modify Authentication Process: Conditional Access Policies | Limit who may modify these policies |
| Adds a federated IdP they control, and signs in as anyone | Trust Modification | Least privilege; few accounts allowed to create identity providers |
| Forges SAML tokens with a stolen token-signing certificate | Forge Web Credentials: SAML Tokens | Protect the federation server and its administrators; after an incident, rotate the token-signing certificate **twice in rapid succession** |
| Uses an old protocol that can't ask for MFA | Valid Accounts: Cloud Accounts | Disable legacy authentication |

Two details decide many questions:

- **Lockout and spraying.** Spraying is designed to stay under the lockout threshold of each account, and a very strict lockout can block legitimate users. MFA and conditional access carry most of the weight.
- **Which MFA.** A typed or displayed code answers push fatigue. It doesn't answer a proxy that relays the whole login. For that, ATT&CK asks for a method that includes the login domain in the exchange, such as a FIDO key. Chapter 23 teaches the Duo methods and which of them are phishing-resistant.

> **Exam trap.** Resetting the password isn't enough after an attacker has added a device, a token or an application. Persistence means that the access survives the first reaction: also remove the registered device, the added credential and the application consent.

<!-- section: saas | objectives: 1.2.1 -->
## Attacks on SaaS applications

In SaaS, the customer has no operating system or network to protect. What remains is accounts, permissions, sharing settings and connected applications, so the mitigations are about configuration and governance.

| What the attacker does | Technique | Mitigations to select |
| --- | --- | --- |
| Persuades a user to consent to a malicious OAuth application | Steal Application Access Token | Block user consent, require administrator consent; ban the application with a CASB; train users to read permissions; audit granted applications |
| Uses the stolen token on the API | Use Alternate Authentication Material: Application Access Token | Restrict tokens to the expected context; bind tokens to a device or secret; list of approved applications |
| Registers or hijacks an integration to stay | Cloud Application Integration | Users can't add integrations; periodic review of integrations |
| Downloads files from an overshared store | Data from Cloud Storage | Audit permissions; access control lists; least privilege; IP allowlist; encryption at rest |
| Shares files with an account outside the company | Transfer Data to Cloud Account | **DLP**; restrict external sharing (off, by domain or by user) |
| Forwards mail automatically to an outside address | Email Forwarding Rule (Office Suite) | Disable external forwarding; audit forwarding rules |

Why OAuth consent deserves attention: with an access token, the attacker calls the API directly. The user's password isn't needed, a second factor isn't requested, and changing the password may have no effect. If a **refresh token** was granted too, the access can last. An integration can even remain valid after the user who approved it has been disabled.

> **Exam tip.** Look at when the control must act. Before the grant: block user consent. On an application already in use: review it, then ban it. While a file leaves: DLP. After sharing was opened too wide: audit permissions and correct the sharing settings.

Chapters 43 and 44 configure these controls in Cisco Secure Access: data loss prevention, application control and tenant restrictions.

<!-- section: iaas | objectives: 1.2.1 -->
## Attacks on IaaS

In IaaS, the attack surface has two halves: the **workloads**, which behave like servers, and the **control plane**, the API that creates, changes and deletes everything. A workload is attacked through its software; the control plane is attacked with credentials and excess permissions.

| What the attacker does | Technique | Mitigations to select |
| --- | --- | --- |
| Exploits a flaw in a public web application | Exploit Public-Facing Application | Web application firewall; patching and scanning; segmentation; least-privilege service account; restricted outbound traffic |
| Makes the server read its own metadata service and steals the role credentials | Unsecured Credentials: Cloud Instance Metadata API | Disable the metadata service or its insecure version; WAF against request forgery; host firewall |
| Adds access keys or SSH keys to an account | Additional Cloud Credentials | Low-privileged users can't add keys; MFA for sensitive API calls; root account never used for daily work |
| Attaches a powerful role to an account | Additional Cloud Roles | Least privilege; approval before a privileged role is assigned; MFA |
| Launches instances to get around existing rules | Create Cloud Instance | Few users allowed to create instances; audit of permissions |
| Works in a region the company never uses | Unused/Unsupported Cloud Regions | Deactivate unused regions |
| Stops or alters the audit log | Disable or Modify Cloud Log | Limit who may change logging policies; logging enabled by default |
| Copies a snapshot or a bucket to their own account | Transfer Data to Cloud Account | Least privilege; filter transfers to untrusted networks; DLP; sharing restrictions |
| Deletes storage or backups | Data Destruction | Backups kept off the system; MFA to delete; few accounts allowed to change lifecycle policies |

The metadata case shows how layers work together. Every instance can query a local address that returns the temporary credentials of its role. A flaw that lets an outsider choose the address the server requests (server-side request forgery) exposes them. A WAF filters the request, requiring the session-oriented version of the service (IMDSv2 on AWS) makes requests to the older version fail, and a least-privilege role limits what stolen credentials can do. A network ACL is not an answer on AWS: network ACLs and security groups don't filter traffic to the metadata service.

> **Exam trap.** A security group protects the workload, not the control plane. If the stem says that the attacker calls the provider's API with valid keys, choose an identity control (least privilege, MFA, conditions, short-lived credentials), not a network rule on the instance.

<!-- section: selecting | objectives: 1.2.1 -->
## Selecting the mitigation

Five mitigations answer most cloud scenarios. ATT&CK uses precise names that sound alike:

| Mitigation | What it covers |
| --- | --- |
| User Account Management | Life cycle and permissions of all accounts: create, review, limit, remove |
| Privileged Account Management | The same discipline for administrators: few accounts, temporary elevation, monitoring |
| Account Use Policies | When, where and from which device an account may be used: lockout, conditional access |
| Multi-factor Authentication | Proof of identity beyond the password |
| Audit | Recording activity and reviewing configurations, permissions and applications |

Work through a stem in this order:

1. **Platform.** Identity provider, SaaS or IaaS? A network control is rarely right for the first two.
2. **Goal.** What has the attacker obtained, and what comes next? That gives the tactic.
3. **Technique.** Name the action in one verb: guesses, relays, consents, adds a key, disables a log.
4. **Timing.** Must the control prevent, limit or detect? "Audit" finds an abuse; it doesn't block it.
5. **Constraint.** Eliminate the controls that the stem excludes.

| Scenario | Best choice | Why not the tempting option |
| --- | --- | --- |
| Users approve pushes they didn't start | MFA with a code to enter | A longer password: the attacker already has it |
| Session cookies stolen through a relay page | FIDO keys and trusted devices | A one-time passcode: it is relayed too |
| Unknown third-party application reads all mailboxes | Remove the consent; administrator consent only | Password reset: the token isn't a password |
| Cryptomining in a region never used | Deactivate unused regions | Security group on existing servers: other resources |
| Storage bucket readable by everyone | Correct and audit permissions | MFA: anonymous access doesn't sign in |

**When prevention isn't possible.** Some techniques abuse normal features, and ATT&CK says so: Cloud Service Discovery and Resource Hijacking "cannot be easily mitigated with preventive controls". The right answer then is detection, with logs and behavior analysis, combined with controls on the technique that came before. The operations chapters (51 to 53) cover these tools.

<!-- section: key-points -->
## Key points

- Tactic is why, technique is how, mitigation is the control. The cloud matrix covers Office Suite, Identity Provider, SaaS and IaaS.
- Twelve tactics; "Stealth" and "Defense Impairment" replace "Defense Evasion".
- IdP: strong MFA, controlled enrollment, conditional access, few accounts able to change policies or federation, no legacy authentication.
- Push fatigue calls for a code to enter; a relay page calls for a method bound to the login domain.
- SaaS: administrator consent for OAuth applications, review of integrations, restricted sharing, DLP, CASB.
- IaaS: least privilege on the control plane, protected metadata service, unused regions deactivated, protected logs and backups, WAF and patching for public applications.
- Audit detects and corrects; it doesn't block. A password reset doesn't remove tokens, devices or integrations.
