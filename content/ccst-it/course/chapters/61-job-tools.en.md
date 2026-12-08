Much of first-line support happens at a distance: the technician connects to the user's screen, sees the problem and fixes it while the user watches. The rest of the job is research: finding the cause of an error the team has never seen, then writing down the answer so that the next technician finds it in seconds. This chapter covers the remote access tools the exam names, how to run a remote session safely, and the research tools: AI assistants, search engines, technical forums and knowledge bases.

<!-- section: remote-tools | objectives: 6.1.1 -->
## Remote access tools

| Tool | Platform | How it works | User present? | Notes for the exam |
| --- | --- | --- | --- | --- |
| **Remote Desktop** (RDP) | Windows host; clients for Windows (Remote Desktop Connection), macOS and iOS (Windows App), Android | Opens a desktop session on the remote computer over the Remote Desktop Protocol, TCP port **3389** by default | No: the technician enters the PC name and signs in with an account; Microsoft's procedure has no step for anyone at the remote PC, so it suits work on an unattended computer or server | The host must run a **Pro** edition; Windows Home must be upgraded to be a host. Turned on in Settings > System > Remote Desktop |
| **Remote Assistance** | Windows | The user asks for help and the helper sees the user's own session, then may control it with permission | Yes | Older built-in tool for attended help |
| **Quick Assist** | Windows (macOS only with Microsoft Support) | The helper signs in and gets a **time-limited security code**; the user enters it, **allows** screen sharing, then allows or denies **control**; works over HTTPS port 443 | Yes | The helper needs a Microsoft account or Microsoft Entra ID; the sharer does not sign in |
| **Webex** (the topics' "Cisco Webex") | Windows, macOS, mobile | During a meeting, the sharer shares the screen; a participant requests control and the sharer grants it | Yes | Control comes only from the sharer giving it or accepting a request; the host or cohost can turn remote control off for attendees |
| **Remote Management** | macOS; also management platforms | On a Mac, the **Remote Management** setting (System Settings > General > Sharing) lets Apple Remote Desktop manage it; remote monitoring and management (RMM) platforms and Microsoft Intune **Remote Help** do the same for managed fleets | Not always | Screen Sharing and Remote Management cannot both be on |
| **TeamViewer** | Windows, macOS, Linux, mobile | Cross-platform remote control through TeamViewer's servers; TCP/UDP **5938** first, then TCP 443, then TCP 80 | Depends on how the organization deploys it | Outgoing connections only, no inbound port to open |
| **VNC** (Virtual Network Computing) | Any (many clients and servers) | Shares the screen with the **RFB** protocol (RFC 6143), TCP port **5900** | Attended or unattended | RFB alone has only a weak password check and does not protect the data stream: tunnel it through SSH or a VPN. macOS Screen Sharing is VNC-compatible |
| **pcAnywhere** | — | Symantec's former remote control product | — | **Discontinued**: never the answer for a current deployment |

> **Exam trap.** Remote Desktop and Remote Assistance are not the same. Remote Desktop lets the technician use the computer as if sitting in front of it, with no acceptance step at the other end; Remote Assistance and Quick Assist **share the session of a user who is present** and who must accept. When the user wants to watch and learn, choose an attended tool.

<!-- section: remote-session | objectives: 6.1.1 -->
## Running a remote support session safely

A Quick Assist session, as Microsoft documents it, follows this order:

1. Helper and user open Quick Assist (search "Quick Assist", or Ctrl+Windows logo key+Q).
2. The helper selects **Help someone**, signs in and receives a time-limited security code.
3. The helper gives the code to the user by phone or chat.
4. The user enters it under **Get help** and selects **Submit**.
5. The user selects **Allow** to share the screen.
6. The helper selects **Request control**; the user allows or denies it.

With control, the helper has the **same permissions as the user** who shares the screen on that device; in some cases the user must answer application permission prompts (**User Account Control**) for the helper.

Good practice for every tool:

- **Start from a ticket** and verify who you are talking to. Only connect when the user contacted the company's IT team, never after an unsolicited call: tech support scammers use the same tools.
- **Ask for consent** and explain what you will do; ask the user to close confidential documents and email before you see the screen.
- Use **company-approved tools** only, with MFA on the technician's account.
- **Do not expose RDP** directly to the internet: reach it through the company VPN or a remote access gateway. Encrypt VNC with SSH or a VPN.
- **End the session** at the end, confirm with the user that it is closed, and **document** in the ticket what you changed.

> **Exam tip.** If a user says "someone from support called me and wants me to open Quick Assist", the answer is to refuse the session, end the call and report it to security. Microsoft states that it never contacts users unsolicited to request access to their device.

<!-- section: ai-research | objectives: 6.2.1 -->
## Researching with AI

AI tools come in two families:

| | Predictive AI | Generative AI |
| --- | --- | --- |
| Purpose | Finds patterns in historical data to classify, detect or forecast | Creates new content (text, images, audio, code) in response to a request |
| Output | A prediction, a score, a category, a recommendation | An answer, a summary, a script, a draft article |
| Support examples | Warning that a disk is likely to fail; routing a ticket to the right queue; flagging an unusual sign-in | Explaining an error message; drafting the reply to a user; summarizing a long ticket history |

**Querying AI well.** Give the context and the facts, never the secrets:

```text
Weak prompt:  my laptop wifi doesn't work fix it
Better prompt: A Windows 11 laptop connects to the office Wi-Fi but shows
"No internet, secured". Other laptops on the same network work. I already
restarted the laptop and forgot and re-added the network. What are the
likely causes, in order, and how do I check each one?
```

**Limitations.** Generative AI can state wrong facts with confidence (hallucinations, which NIST calls confabulation), may not know recent products or updates, does not know your environment, and can give a different answer to the same question. Verify each step against vendor documentation and test on one device before applying a fix widely.

**Ethical considerations.** Cisco's responsible AI principles are transparency, fairness, accountability, privacy, security and reliability. For a technician this means: the technician stays **accountable** for any fix applied, whether or not AI suggested it; say when a text was AI-generated if policy requires it; and watch for **bias**, since a model trained on unrepresentative data can produce discriminatory content.

**Privacy and security risks.** Never paste into a public AI tool passwords, keys, PII, customer data, proprietary code or internal network details: the data leaves the company's control. Use the **AI tools the company has approved**, read AI-generated commands and scripts before running them, and never run one with administrator rights without understanding it.

> **Exam trap.** "The AI answer looked correct, so the technician applied it to every computer" is wrong. AI output is a lead to verify, not an authoritative source; the verified fix is then documented in the knowledge base.

<!-- section: search-engines | objectives: 6.2.2 -->
## Using search engine results

Search for the **exact error text** and code, with the product and version. Google documents these operators (no space between the operator and the term):

| Operator | Effect | Example |
| --- | --- | --- |
| `"…"` | Exact phrase | `"The trust relationship between this workstation and the primary domain failed"` |
| `site:` | Results from one site or domain | `site:support.microsoft.com bitlocker recovery key` |
| `-` | Excludes a word | `printer offline -hp` |
| `after:` and `before:` | Results after or before a date | `outlook crash after:2026-01-01` |
| `filetype:` | One file type | `docking station user guide filetype:pdf` |

How to judge the results:

- Prefer **official sources** (vendor documentation and support articles) to blogs and videos.
- Check the **date and the version**: a fix for Windows 10 or an old macOS may not apply.
- Beware of sponsored results and of "fix" downloads: they are a common way to spread malware.
- Never run a script or registry change from a web page without understanding it and following the change procedure.

<!-- section: forums | objectives: 6.2.3 -->
## Technical forums

Vendor communities (Microsoft Q&A and Microsoft Community, Apple Support Communities, Cisco Community) and independent forums collect real cases, workarounds and known bugs, often before an official article exists.

- Favour threads with an **accepted answer** or a reply from the vendor or a recognized expert, and check that the version matches yours.
- Several users confirming the same fix is a good sign; one unverified reply is not.
- When you post: describe the symptom, the environment and what you already tried, and **remove** company names, user names, IP addresses, host names, serial numbers and log lines that reveal internal details.
- Come back to mark the solution: the next person benefits, as with an internal knowledge base.

> **Exam tip.** A forum answer is a lead. If the official documentation contradicts it, the documentation wins.

<!-- section: knowledge-base | objectives: 6.2.4 -->
## Knowledge base articles

A **knowledge base** (KB) is a library of articles that describe a problem and its solution.

| Kind | Written by | Content | Example |
| --- | --- | --- | --- |
| **Industry** | Vendors | Known issues, fixes and workarounds for their products, update notes | A Microsoft support article for a Windows update, an Apple support article, a Cisco tech note |
| **Internal** | Your support team | How-tos and fixes for **your** environment: approved software, printers, VPN, escalation contacts | "Reconnect the finance mapped drive after a password change" |

Search the **internal KB first**: it knows your configuration and your procedures. Then use vendor articles. After resolving a new issue, **update internal documentation with the findings** (the second half of objective 6.2): link the article to the ticket, and write it so that another technician can follow it without you. Cisco's general troubleshooting model asks for the same thing: document every solved problem with its solution, so that a database of problems and answers builds up.

```text
Title: Outlook asks for password repeatedly after password change
Applies to: Windows 11 laptops, Microsoft 365 Apps
Symptom: Credential prompt loops after the user changes the domain password.
Cause: Old credentials cached in Credential Manager.
Resolution:
  1. Close Outlook.
  2. Remove the old Microsoft 365 entries in Credential Manager.
  3. Open Outlook and sign in with the new password.
Escalate if: the prompt continues after step 3 (Messaging team).
Related tickets: 50112, 50187 - Last reviewed: 2026-12-01 - Owner: Service Desk
```

Keep articles **current**: review them after changes in the environment, and retire the ones that no longer apply. An outdated article sends technicians in the wrong direction.

<!-- section: key-points -->
## Key points

- Remote Desktop: RDP, TCP 3389, Pro edition host, no acceptance step at the remote PC. Remote Assistance and Quick Assist: attended, the user accepts; Quick Assist uses a time-limited code and HTTPS 443, and the helper gets the sharer's permissions (the sharer may have to answer UAC prompts).
- Webex: the participant requests control and the sharer grants it. TeamViewer: 5938, then 443, then 80, outgoing only. VNC: RFB, TCP 5900, weak security, tunnel it. pcAnywhere is discontinued.
- Remote sessions: ticket, verified identity, consent, approved tools, session closed and documented; unsolicited "support" calls are scams.
- Predictive AI classifies and forecasts; generative AI creates content. Verify AI answers, stay accountable, and never put confidential data or PII into unapproved AI tools.
- Search engines: exact error text in quotes, `site:`, `-`, official sources first, check date and version.
- Forums: accepted answers, matching versions, sanitized posts. Knowledge base: internal first, then vendor; update it with every new fix.
