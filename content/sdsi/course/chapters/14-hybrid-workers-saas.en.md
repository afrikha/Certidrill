Many security architectures still assume that people sit in the office and applications sit in the data center. When users work from anywhere and applications become SaaS, both assumptions fail together, and the same change answers both: move the control from the edge of the office to the user's session and to the SaaS tenant. This chapter shows how to modify the architecture, which approach meets which requirement, and what each one leaves open. Device protection is in chapter 11, identity in chapter 12.

<!-- section: what-breaks | objectives: 1.2.1, 1.2.3 -->
## What breaks in the perimeter design

NIST's [guide to the enterprise network landscape](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-215.pdf) (SP 800-215) describes the weak points. A remote user's VPN ends at the edge of the corporate network. Traffic to a cloud service therefore enters the company, is checked, and goes back out to the internet. NIST calls this **hair-pinning**: more distance, more latency, and a bottleneck.

A simple calculation shows the scale:

```text
Remote users at peak                       720
SaaS download per user at peak             2 Mbit/s
SaaS traffic                               720 x 2 = 1,440 Mbit/s
Full tunnel, load on the HQ internet link  1,440 Mbit/s in  (from SaaS)
                                           1,440 Mbit/s out (to the users)
```

The second weak point is the scope of access. A VPN that only authenticates the user, then gives a route to the whole internal network, lets one stolen laptop reach every server. The third is blindness: if the traffic no longer crosses the office, the office firewall sees nothing.

| Assumption that fails | Consequence | Change in the architecture |
| --- | --- | --- |
| Users are inside | Office filtering doesn't follow them | Enforce the policy near the user, wherever the user is |
| Being inside means trusted | One device reaches everything | Grant access per application, not per network |
| Applications are inside | Hairpin through the data center | Send SaaS traffic by a direct, controlled path |
| Data is on our servers | Files are shared outside our network | Control the SaaS tenant itself |

> **Exam trap.** "Buy a larger VPN concentrator" solves capacity. It doesn't solve hairpin latency, access that is too broad, or files shared inside a SaaS tenant.

<!-- section: access-options | objectives: 1.2.1 -->
## Access options for hybrid workers

| Approach | Requirement it meets | What it doesn't protect | Limit or failure mode |
| --- | --- | --- | --- |
| **Full-tunnel VPN** | All traffic crosses the company's controls; any IP application works | Lateral movement, if the user receives broad network access | Hairpin to SaaS; the gateway is a bottleneck and an exposed service |
| **Split-tunnel VPN** | Direct path to SaaS; less load on the gateway | The traffic outside the tunnel: the company doesn't see it | Needs another control for internet traffic |
| **Zero trust network access (ZTNA), with a client** | One user reaches one application; device posture is checked | Internet and SaaS traffic, unless another service covers it | Some protocols don't fit; depends on the broker and the identity provider |
| **ZTNA in a browser** | Contractors and personal devices, nothing to install | The state of the device, known only partly | Web and a few remote protocols only |
| **Remote or virtual desktop** | Data stays on a controlled host | The desktop itself, which reaches the internal network | Capacity; a poor link makes it unusable |
| **Cloud-delivered security service (SSE)** | Same web, SaaS and data policy at home and in the office | Traffic that isn't steered to it | Depends on the service and on steering |

NIST's [telework guide](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-46r2.pdf) (SP 800-46) states the split-tunnel compromise: it reduces load, but the organization can't examine or protect much of the user's traffic. NIST asks organizations to consider disabling it on untrusted networks such as wireless hotspots. The guide also recommends placing the VPN gateway so that firewalls and IPS can examine the decrypted traffic, and giving personal devices in the offices a separate external network, with no more access than they have from home.

Split tunneling is still acceptable when the traffic outside the tunnel has its own control: a cloud web gateway, DNS filtering and endpoint protection. Without one, a requirement such as "same filtering at home as in the office" isn't met.

**ZTNA doesn't replace every VPN.** Cisco's [Zero Trust Access module guide](https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/zta-module.html) says that all connections must be started by the client application, and that some applications don't work: those whose server sends data first (such as MySQL), those that rely on ICMP, and protocols that need a unique client address at the server. A help desk that opens sessions **to** laptops therefore needs something else, for example a VPN limited to that team and those flows.

**Portals see less.** In NIST's [zero trust architecture](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf) (SP 800-207), access through a portal needs no software on the device. In return, the device can be examined only while it is connected, and only partly. Compensate: publish only low-risk applications, block downloads, or isolate the browser session.

> **Exam trap.** Read who the users are. "Contractors, personal devices, no software may be installed" excludes every option that needs a client, even the strongest one.

<!-- section: modify-design | objectives: 1.2.1 -->
## Modifying the design step by step

A reasonable order, which keeps people working:

1. **List applications and flows.** Who uses what, from where, and which side starts the connection.
2. **Unify identity.** All applications, internal and SaaS, use the same identity provider with strong MFA (chapter 12). Without this, no per-user policy is possible.
3. **Move internet and SaaS traffic** to a controlled direct path.
4. **Publish private applications one by one** through ZTNA, starting with web applications and contractors.
5. **Reduce the VPN** to the flows that its logs still show and that need it, then remove its broad routes.
6. **Apply the same policy in the office.** Otherwise the campus stays a trusted zone for a device infected at home.

Step 5 is often forgotten. If the old VPN with full network access stays open "just in case", an attacker with stolen credentials uses it, and the new design protects nothing.

SP 800-207 lists the steps of a move to zero trust in this order: identify the actors, the assets, then the processes and their risks; write the policies; choose candidate solutions; deploy a first process, at first mostly in reporting mode; then extend. The product comes after the policy.

**Failure modes to plan.** SP 800-207 warns that if users can't reach the policy enforcement point or the policy engine, operations stop. Ask for several locations, and define an emergency path that is narrow, logged and tested. Decide also what the client does when the service can't be reached:

- **fail open**: people keep working, without protection;
- **fail closed**: the policy holds, and work stops.

The requirement decides. A call center that must never stop and a team with secret designs need different answers.

<!-- section: saas-control-points | objectives: 1.2.3 -->
## SaaS: which part is still yours

With SaaS, the provider runs the application, the servers and the network. You can't place a firewall or an agent there. The customer keeps identities, access rights, sharing settings, connected applications and data. The design therefore uses four control points:

| Control point | Requirement it meets | Limit |
| --- | --- | --- |
| **Identity provider** (single sign-on, conditional access) | Only our users, on acceptable devices, enter our tenant | Doesn't see what users do after sign-in, nor applications that don't use it |
| **Inline control** (web gateway, inline CASB) | Find and block unapproved applications; block an upload as it happens | Only traffic that crosses it; needs decryption (chapter 22) to see content |
| **API connection to the tenant** (API-based CASB) | Find files already stored or shared, risky settings and third-party applications | Only tenants you administer; acts after the event |
| **Tenant settings** (sharing, administrators, logs) | Prevent public sharing at the source | Different in each application; drifts if nobody checks |

SP 800-215 describes a cloud access security broker (**CASB**) in the same way: first the discovery of unapproved applications (**shadow IT**), then data protection, detection of abnormal account activity, and detection of misconfigurations in IaaS and cloud servers.

Five needs that single sign-on alone doesn't cover:

- **Leavers.** Refuse the local passwords that remain in the application, and remove accounts automatically ([provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/user-provisioning)).
- **Settings that drift.** SaaS security posture management compares the settings of each tenant with a baseline, through API connections.
- **Unmanaged devices.** Give them [browser access without download, print or synchronization](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices).
- **Investigation.** Providers keep activity records for a [limited time](https://learn.microsoft.com/en-us/purview/audit-log-retention-policies). Export them to your own log platform.
- **A provider that must not read the data.** Encrypt with [a key that it doesn't hold](https://learn.microsoft.com/en-us/purview/double-key-encryption). The price is functions such as search or malware analysis on these files.

**Inline or API?** Look for the deciding words:

| Words in the requirement | Answer |
| --- | --- |
| "Prevent", "at the time of the upload", "unapproved application" | Inline |
| "Already stored", "shared last year", "files a partner added" | API |
| "Personal device that never crosses our network" | API for the data; identity policy for the access |
| "An external application was given access to mailboxes" | API: review and revoke its authorization |
| "Another company's tenant of the same application" | Inline tenant control; an API connection can't see that tenant |

Most real requirements need both. In Cisco's portfolio, [Secure Access](https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html) combines ZTNA, a VPN service, the web gateway, inline controls and API connections.

> **Exam trap.** An inline control sees a file that crosses it, not a file that a partner puts directly in a shared folder. An API connection sees that file, but it acts after the event.

<!-- section: saas-tenant-path | objectives: 1.2.3 -->
## Tenants and the network path

**Same application, other tenant.** SaaS customers share the same domain names. If you allow the application, you allow every tenant, including one an employee created to take files away. Blocking the domain stops legitimate work too. Microsoft documents a solution, [tenant restrictions](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tenant-restrictions): a proxy adds the list of permitted tenants to the sign-in request, and the identity service refuses the others. Decryption is needed only for the sign-in traffic, not for all the application's traffic. The limits: the client must be forced through the proxy, and partner tenants where your users are guests must be added to the list.

**Inspect or bypass?** Two valid requirements can conflict. Microsoft's [connectivity principles](https://learn.microsoft.com/en-us/microsoft-365/networking/microsoft-365-network-connectivity-principles) recommend direct local access to Microsoft 365, and even avoiding inspection for some of its traffic. A data protection policy may require inspection. A design can solve this conflict per flow:

| Flow | Path |
| --- | --- |
| Sign-in | Inspected, for the tenant control |
| Voice and video, sensitive to delay | Direct, no inspection |
| File transfer of regulated data | Inspected inline, plus the API connection |
| Unknown SaaS and general web | Inspected |

A bypass is an accepted risk. Write down which control covers it: endpoint, tenant settings, or API.

<!-- section: worked-example | objectives: 1.2.1, 1.2.3 -->
## Worked example: an engineering company

**Situation.** 1,200 employees, 720 of them remote at peak, and 80 contractors. Email and files are in a SaaS suite; two private applications are in the data center.

```text
R1  Contractors reach only the project web application; nothing is installed on their devices
R2  Employees have the same web filtering at home and in the office
R3  SaaS traffic doesn't cross headquarters
R4  Help desk opens support sessions from the office to employee laptops
R5  From company laptops, sign-in to other tenants of the SaaS suite is refused
R6  Files already shared publicly in the tenant are found, whoever shared them
```

| Option | Verdict |
| --- | --- |
| Larger full-tunnel VPN | Fails R1 (client), R3 (hairpin), R6 |
| Split-tunnel VPN alone | Fails R1, R2, R5, R6: nothing controls the direct traffic |
| ZTNA and an inline cloud security service | Fails R4 (session started by the office) and R6 (files at rest) |
| API-based CASB alone | Meets R6 only |
| **ZTNA with client for employees, browser access for contractors, inline service with tenant control, API connection, and a small VPN for support** | **Meets all six** |

**Why it holds.** Browser access answers R1. Steering all company laptops to the inline service answers R2, R3 and R5. The support VPN carries only the help desk flows, so it doesn't bring back broad access. The API connection answers R6, even for files shared from a personal device.

**What remains open.** R5 doesn't apply to contractors' own devices, which aren't steered. A contractor can still copy what the screen shows. The company limits the application to the files that contractors need, logs access, and accepts the rest.

**If one requirement changes.** Without R4, the VPN can disappear. If contractors must use a program that isn't web-based, browser access may not suffice: provide a managed or virtual desktop.

<!-- section: key-points -->
## Key points

- Control follows the user and the tenant, not the office.
- Full tunnel: visibility, but hairpin. Split tunnel: direct path, but the rest of the traffic needs its own control.
- ZTNA limits a user to an application. It doesn't suit connections started toward the client, and it doesn't protect SaaS by itself.
- Browser access suits unmanaged devices, with less knowledge of the device.
- Remove the old broad VPN, and apply the same policy in the office.
- Inline controls prevent on the path; API connections find what is already in your own tenant. Each misses what the other sees.
- Shared SaaS domains need tenant control, not a domain block.
- Every bypass and every fail-open choice is a written, accepted risk.
