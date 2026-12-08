No single control stops every attack, so a SOC works on the assumption that one layer will fail and another must catch what got through. This chapter covers the two topics behind that idea: the defense-in-depth strategy (topic 1.5) and the access control models that decide who may do what with which resource (topic 1.6). Exam items describe a policy, a product behaviour or a failed control and ask which layer, which model or which AAA function it is: the vocabulary must be exact.

<!-- section: defense-in-depth | objectives: 1.5.1 -->
## The defense-in-depth strategy

NIST defines defense in depth as an "information security strategy integrating people, technology, and operations capabilities to establish variable barriers across multiple layers and missions of the organization" (CNSSI 4009, quoted in SP 800-53 Rev. 5 and SP 800-30). A second NIST definition, taken from ISA/IEC 62443, is shorter: "the application of multiple countermeasures in a layered or stepwise manner to achieve security objectives."

Three ideas come out of these definitions, and exam items test each of them:

1. **Layers.** Controls are stacked so that an attacker must defeat several of them, in sequence, to reach the asset. Each layer slows the attack and gives the defenders another chance to detect it.
2. **Diversity.** The layers should not fail for the same reason. Two firewalls running the same rule set from the same vendor give less depth than a firewall plus an IPS plus endpoint protection.
3. **People, technology and operations.** Depth is not only products: training, procedures, monitoring, patching and incident response are layers too.

| Layer | Example controls | What it stops or reveals |
| --- | --- | --- |
| Policies, procedures, awareness | Acceptable use policy, security training, phishing exercises | Users who click, share passwords or plug in unknown devices |
| Physical | Badges, locks, cameras, locked racks | Direct access to hardware, theft of disks |
| Perimeter | Edge firewall, VPN gateway, email and web filtering | Unsolicited inbound traffic, known-bad URLs and attachments |
| Internal network | Segmentation, VLANs and ACLs, NGFW between zones, IPS, NetFlow monitoring | Lateral movement, scanning, command-and-control traffic |
| Host | Hardening, patching, host firewall, antimalware, EDR, HIDS | Exploits of local services, malicious processes |
| Application | Secure coding, input validation, web application firewall, authentication | Injection, broken access control in the application |
| Data | Encryption at rest and in transit, access control lists on files, DLP, backups | Disclosure or loss of the data itself |

**Related principles** that often appear with defense in depth:

- **Least privilege**: give each user, process and service only the rights its task needs. It limits what a compromised account can reach.
- **Separation of duties**: split a sensitive task between people (one requests a change, another approves it) so that one person cannot misuse it alone.
- **Fail secure**: when a control fails, it should deny rather than allow.
- **Monitoring at every layer**: detection matters as much as prevention, because a layer that is bypassed silently gives no second chance.

**Reading a scenario.** Malware arrives in an email attachment. The email gateway misses it (layer 1 fails), the user opens it (awareness fails), but the endpoint protection blocks the payload when it runs (host layer succeeds), and the NGFW logs the blocked callback to a known command-and-control domain (network layer reveals it). That is defense in depth working: one breach of one layer did not reach the data.

> **Exam trap.** Defense in depth is not "buy the best firewall" or "add a second firewall of the same kind". Choose the answer that adds a **different** layer (endpoint, monitoring, segmentation, training) to the one that failed.

> **Exam tip.** When a question asks which principle is shown by "multiple overlapping controls so that the failure of one does not expose the asset", the answer is defense in depth; when it asks which principle limits the damage of a compromised account, the answer is least privilege.

<!-- section: access-control-basics | objectives: 1.6.1 -->
## Access control vocabulary and AAA

Every access control model answers the same question: may this **subject** (a user, a process, a device) perform this **operation** (read, write, execute, delete) on this **object** (a file, a database row, a network segment, an application)? The models differ in **who sets the rule** and **what the rule is based on**.

AAA is the framework that network devices and identity services use to enforce access:

| Function | Question it answers | Examples |
| --- | --- | --- |
| Authentication | Who are you? Prove it. | Password, certificate, one-time code, MFA |
| Authorization | What are you allowed to do? | Privilege level, permitted commands, VLAN or downloadable ACL assigned after login |
| Accounting | What did you do, and when? | Session start and stop records, commands entered, bytes transferred |

Authentication factors fall into three categories: something you know (password, PIN), something you have (token, smart card, phone) and something you are (fingerprint, face). MFA combines factors from **different** categories: a password and a PIN are both "something you know" and are not MFA.

The two AAA protocols:

| Property | RADIUS | TACACS+ |
| --- | --- | --- |
| Standard | RFC 2865 (accounting: RFC 2866) | RFC 8907 |
| Transport and port | UDP, 1812 for authentication (1813 for accounting) | TCP, port 49 |
| Separation of AAA | Authentication and authorization combined in the Access-Accept | Authentication, authorization and accounting separated ("a key element of the design", RFC 8907) |
| What is protected | Only the User-Password attribute is hidden with the shared secret | The whole packet body is obfuscated; the header stays in clear text |
| Typical use | Network access: 802.1X, VPN and wireless users | Device administration: per-command authorization and accounting on routers and switches |

RFC 8907 itself states that TACACS+ obfuscation "does not include a security mechanism that would meet modern-day requirements" and should be run over a secured transport: treat "TACACS+ encrypts the entire body" as the exam's comparison with RADIUS, not as strong protection.

> **Exam trap.** Accounting is not authorization. A log that shows which commands an administrator typed is **accounting**; the rule that refused one of those commands is **authorization**.

<!-- section: access-control-models | objectives: 1.6.1 -->
## Comparing the access control models

| Model | Who decides | Decision based on | Typical example |
| --- | --- | --- | --- |
| Discretionary (DAC) | The **owner** of the object | Identity of the subject, in the object's access control list | File permissions a user sets on a folder they created (NTFS, Linux `rwx`) |
| Mandatory (MAC) | The **system**, enforcing a central policy; owners and users cannot change it | **Labels**: the object's classification compared with the subject's clearance | Military classification (Confidential, Secret, Top Secret); SELinux enforcing policy |
| Nondiscretionary | A **central authority**, not the object owner | Organizational policy, usually the subject's role or function | RBAC and rule-based systems administered by IT |
| Role-based (RBAC) | Administrators, by assigning permissions to roles and users to roles | The subject's **role** (job function) | "Help desk" role may reset passwords; "SOC tier 1" role may view alerts but not close cases |
| Rule-based | Administrators, by writing rules that apply to **everyone** | Rules on the request: addresses, ports, protocol, conditions | Firewall ACLs: deny TCP 23 from any source |
| Time-based | Administrators | **Time of day or day of week**, added to another model | Contractors may log in only weekdays 08:00–18:00; a router ACL entry active only during business hours |
| Attribute-based (ABAC) | Administrators, by writing policies | **Attributes** of the subject, the object and the **environment** combined | Allow if department = Finance **and** document label = Internal **and** device is managed **and** location = HQ |

Details behind the table:

- **DAC.** The owner grants rights at their discretion and can pass them on. It is flexible but weak against malware: a process running as the user inherits all the user's rights, and the owner can over-share.
- **MAC.** NIST (SP 800-44) describes it as restricting access "based on the sensitivity (as represented by a label) of the information contained in the system resource and the formal authorization (i.e., clearance) of users to access information of such sensitivity." Users cannot change labels; only the security administrator can. A Secret-cleared user cannot read a Top Secret file, whoever owns it. The classic confidentiality model behind MAC (Bell-LaPadula) is summarized as "no read up, no write down."
- **Nondiscretionary.** The term groups the models where the owner does **not** decide: a central authority applies an organization-wide policy, most often by role. Sources differ on the edges: NIST's glossary lists nondiscretionary access control as another name for MAC (decisions by a central authority, not the owner), and SP 800-53 Rev. 5 calls MAC "a type of nondiscretionary access control", while most course material presents RBAC as its typical form. In an item, "the administrator, not the data owner, controls access based on job function" points to nondiscretionary (and RBAC as its usual form).
- **RBAC.** Permissions attach to roles; users get permissions only through role membership. Moving an employee to another department means changing their role, not editing dozens of ACLs. RBAC supports least privilege and separation of duties.
- **Rule-based.** Global rules evaluated for every request, regardless of who sends it. Firewalls and router ACLs are the standard example.
- **Time-based.** A condition rather than a full model: it restricts **when** access is allowed and is combined with RBAC, rule-based or ABAC.
- **ABAC.** NIST SP 800-162: "subject requests to perform operations on objects are granted or denied based on assigned attributes of the subject, assigned attributes of the object, environment conditions, and a set of policies that are specified in terms of those attributes and conditions." ABAC is the most granular model and the basis of context-aware and zero trust policies (device posture, location, risk score).

> **Exam trap.** "RBAC" can mean role-based or rule-based. Look at the basis of the decision: a **job function** is role-based; a **condition applied to all traffic or users** (address, port, protocol) is rule-based.

> **Exam trap.** A policy with several conditions (role **and** device health **and** location **and** time) is ABAC, not RBAC. RBAC alone looks only at the role.

<!-- section: choosing-a-model | objectives: 1.6.1 -->
## Choosing the model from a requirement

| Requirement in the stem | Model |
| --- | --- |
| Users share their own files with colleagues they choose | DAC |
| Access depends on clearance level and data classification; users cannot change it | MAC |
| Access is set centrally by job function; new hires get rights by being placed in a group for their position | RBAC (nondiscretionary) |
| The same rule applies to every packet or user: deny Telnet from the guest network | Rule-based |
| Remote access is allowed only during business hours | Time-based |
| Access depends on user department, data sensitivity, device compliance and location together | ABAC |
| Log which commands each administrator ran on a router | AAA accounting |
| Restrict which commands a junior administrator may run | AAA authorization |
| Verify the administrator's identity with a password and a hardware token | AAA authentication (MFA) |

Analyst view: the model explains the logs. A DAC environment produces many "permission changed by owner" events to review; MAC produces denials when a process tries to read above its label; RBAC investigations ask "who added this account to the Domain Admins group?"; ABAC denials carry the attribute that failed (device not compliant, location outside policy).

> **Exam tip.** An account compromise does more damage under DAC (the attacker can change permissions on everything the user owns) than under MAC (the labels still apply). When the question asks which model "prevents users from changing permissions on data they create", answer MAC.

<!-- section: key-points -->
## Key points

- Defense in depth = multiple, **diverse** layers integrating people, technology and operations; the failure of one layer must not expose the asset.
- Least privilege and separation of duties limit the damage of a compromised account; monitoring at each layer turns a bypass into a detection.
- AAA: authentication = who you are; authorization = what you may do; accounting = what you did.
- RADIUS: UDP 1812/1813, password attribute hidden, authentication and authorization combined, network access. TACACS+: TCP 49, body obfuscated, AAA separated, device administration.
- DAC = owner decides; MAC = labels and clearances enforced by the system; nondiscretionary = central authority decides, typically RBAC.
- RBAC = job role; rule-based = global rules on every request (firewall ACLs); time-based = when; ABAC = combination of subject, object and environment attributes.
- MFA requires factors from different categories (know, have, are).
