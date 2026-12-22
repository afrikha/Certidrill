The enterprise controllers already contain AI: some functions detect anomalies, some adjust radio settings, some answer questions in plain language. Topic 5.1 asks you to describe these capabilities on Catalyst Center, SD-WAN Manager and the Meraki dashboard. Topic 5.2 asks you to describe AI-assisted code development, that is, an assistant that writes automation code with you. The exam angle is the same for both: what the function really does, which data it needs, and whether it **recommends** or **acts**. Features and licenses in this area change with each release, so check the documentation of your version before a purchase or a design decision.

<!-- section: two-families | objectives: 5.1.1 -->
## Two families of AI in the controllers

| | Predictive and analytic AI | Generative and agentic AI |
| --- | --- | --- |
| Technique | Machine learning on telemetry: baselines, anomalies, forecasts | Language model that understands a question and calls functions |
| Input | Metrics, events, history of your network | Your question, documentation, data read from the controller |
| Output | An issue, a trend, a radio plan, a path recommendation | A text, a table, a configuration proposal |
| Typical limit | Needs history: useless on the first day | Can be wrong with confidence: verify |
| Example | AI-driven issue "excessive association time" | "Which sites had the most critical alarms this week?" |

A third function is often confused with both: the **Machine Reasoning Engine** of Catalyst Center. It runs troubleshooting workflows built from a knowledge base of Cisco experts. It follows expert steps; it doesn't learn a baseline and doesn't generate text. It works on the topology that Catalyst Center knows: it can't find a loop caused by an unmanaged device.

A fixed threshold isn't AI. "CPU above 80 percent" is a rule. "Association takes much longer than usual at this site for this hour" needs a learned baseline.

<!-- section: catalyst-center-ai | objectives: 5.1.1 -->
## Catalyst Center

| Function | What it does | Who applies the change |
| --- | --- | --- |
| **AI Network Analytics** | Learns the normal behavior of each site, raises AI-driven issues on connection (association, DHCP, AAA) and throughput, compares sites and peers | You: it reports |
| **AI-Enhanced RRM** | Calculates channel, width and power plans from the **history** of the RF environment, in the cloud | Catalyst Center pushes the plan to the Catalyst 9800 controllers. RF setting insights wait for your decision |
| **AI Endpoint Analytics** | Classifies endpoints, detects those that imitate another type, and gives a **trust score** from 1 (low) to 10 | Cisco ISE can use the result in its authorization policy |
| **AI Assistant** | Answers questions on the inventory, issues and documentation. A deep reasoning mode correlates devices and time for several minutes | You: the assistant **can't modify the network** |

Points that questions use:

- **Cloud dependency.** AI Network Analytics and AI-Enhanced RRM use a Cisco cloud. Catalyst Center needs outbound HTTPS, directly or through a proxy. AI Network Analytics removes identifying data before it sends events. If security forbids any cloud connection, these functions are not available, but classic Assurance still works. The AI Assistant needs a cloud registration too.
- **Delay.** AI-driven issues are processed in batches in the cloud and can appear up to **5 hours** later. An empty list for the last hour proves nothing.
- **RRM on two time scales.** Classic RRM decides on the last minutes seen by the wireless controller. AI-Enhanced RRM uses long-term data and avoids changes during the **busy hour**. With **low** sensitivity, only crucial changes occur in the busy hour, such as a DFS radar detection; **high** allows every improvement. The function requires device controllability and an AI RF profile assigned to the building, and its insights need about a week of data.
- **Automation can read the result.** The issues API has an `aiDriven` parameter:

```python
from catalystcentersdk import CatalystCenterAPI

api = CatalystCenterAPI(verify="/etc/ssl/certs/lab-ca.pem")
reply = api.issues.issues(ai_driven="YES", issue_status="ACTIVE")
for issue in reply.response:
    print(issue.priority, issue.name, issue.siteId)
```

> **Exam trap.** "The Catalyst Center AI Assistant corrected the VLAN configuration" is false: it explains and suggests, and an engineer applies the change. AI-Enhanced RRM, in contrast, does change radio settings, within the limits of the RF profile.

<!-- section: sdwan-meraki-ai | objectives: 5.1.1 -->
## SD-WAN Manager and Meraki

**SD-WAN Manager and SD-WAN Analytics:**

| Function | What it does | Limit |
| --- | --- | --- |
| **AI Assistant** | Searches documentation, summarizes the health of the network and applications, explains policies, helps to prioritize alarms | Suggestions to validate. An on-premises Manager needs cloud services enabled, and troubleshooting answers need Analytics |
| **Predictive Path Recommendations** | Uses history to forecast which path will give an application the best quality, and recommends it | Applied by an administrator: edit of the application-aware routing policy, or **Apply** in Analytics, which updates the policy in SD-WAN Manager; the administrator then previews and activates it |
| **Bandwidth forecasting** | Predicts the use of a circuit for the next weeks | Needs 12 weeks of daily data; changes nothing |
| **Anomaly detection** | Reports unusual loss, latency or jitter | Reports only |

Don't confuse predictive path recommendations with application-aware routing. AAR **reacts**: it measures tunnels now and moves traffic when an SLA class is violated. The recommendation **anticipates**: it uses weeks of data to suggest a better preferred path, before users complain.

**Meraki dashboard:**

| Function | What it does | Limit |
| --- | --- | --- |
| **AI Assistant** | Answers and troubleshoots, and can also run **configuration workflows**, such as creating a network or securing an SSID | Same permissions as the signed-in administrator, who authorizes and checks the change. Its **Deep Reasoning Mode** takes minutes for a complex problem, and never changes the network |
| **AI-RRM** | Plans channels from RF history, keeps a list of channels to avoid, respects a busy hour that it can determine alone | Acts without approval of each change once enabled. Radar events and some power changes still occur in the busy hour. The automatic busy hour is **one per network**: put sites of different time zones in different networks |
| **AI Optimizations** | Proposes configuration changes, with the reason and the expected impact, for example WPA3 when at least 95% of the clients support it | Recommendation; Advanced licensing |
| **Smart thresholds** | Alerts on wireless onboarding, compared with up to 6 weeks of history | Alerts only. Without it, you choose a fixed sensitivity |

> **Exam tip.** Classify each function with one question: does it observe, recommend or act? Then ask who authorized the action. The administrator who enabled AI-RRM authorized its future radio changes; nobody authorized a chat assistant to change a firewall in advance.

Cisco also offers MCP servers, so that **your** AI agent can use a platform. The one for Meraki gives read-only access to the Dashboard API, with the rights of the API key. The one for ThousandEyes also has tools that create or delete tests and alert rules. See chapters 52 and 53.

<!-- section: choosing | objectives: 5.1.1 -->
## Choose the function for the requirement

| Requirement | Function |
| --- | --- |
| Find sites where Wi-Fi onboarding is slower than usual, without setting thresholds | AI Network Analytics |
| Reduce channel changes during office hours, on Catalyst wireless | AI-Enhanced RRM with a busy hour |
| Know when the link of a branch will be too small | Bandwidth forecasting in SD-WAN Analytics |
| Prefer the path that will probably be best for a voice application next week | Predictive Path Recommendations |
| Ask in plain language which alarms to treat first in the SD-WAN fabric | SD-WAN Manager AI Assistant |
| Create a branch network from a conversation in the dashboard | Meraki AI Assistant |
| Apply the same change every night, with the same result | **None**: a script, an Ansible playbook or a template |

A language model isn't deterministic: the same request can give two different answers. A repeated change belongs in tested code, which an assistant may help you write.

<!-- section: assisted-code | objectives: 5.2.1 -->
## AI-assisted code for the enterprise platforms

| Mode | Use | Control |
| --- | --- | --- |
| Completion in the editor | Finish a function or a repeated block | You read each suggestion |
| Chat | Explain a YANG module, draft a script, translate a playbook | You copy, so you decide |
| Agent | Read the repository, edit files, run the tests | Sandbox, branch, no production credentials, review of the diff **and of the tests**: an agent can weaken a test to make it pass |

An instruction file shared in the repository guides every later answer of the assistant. Review its changes like code.

The quality depends on the context you provide. A model has seen many examples of older products, so an open request for "a script for Catalyst Center" often returns an old SDK or an invented method. Give it:

1. The **exact reference**: the OpenAPI extract, the `pyang` tree of the module or the documentation page of the Ansible module.
2. The **versions**: IOS XE release, controller release, SDK version.
3. The **constraints**: secrets from the environment, certificate verification on, a timeout for each request, an end to each loop.
4. The **expected result**: a sample reply (with fictitious data) and the tests that must pass.

The benefits are real: faster first drafts, tests and documentation that would otherwise not be written, explanation of old scripts. The risks are data sent to the AI service, uncertain ownership or license of the generated code, code that looks correct and isn't, and packages that don't exist or that an attacker published under a plausible name.

Never paste a real `show running-config`, an API key or a client list in a prompt. Remove secrets, public addresses and names first, and use only a service that your organization approved.

<!-- section: review | objectives: 5.2.1 -->
## Review a generated script

The request was: "deploy the template on the switch, then list the Meraki devices that are offline". This is the answer of an assistant, and it contains **seven defects**:

```python
import meraki
import requests

s = requests.Session()
s.verify = False
s.headers["Authorization"] = "Bearer 5f1c0e..."
r = s.post("https://catalyst.example.com/dna/intent/api/v2/"
           "template-programmer/template/deploy", json=body)
if r.status_code == 202:
    print("Template deployed")

dashboard = meraki.DashboardAPI("9a7b2d...")
rows = dashboard.organizations.getOrganizationDevicesAvailabilities(org_id)
print([d["name"] for d in rows if d["status"] == "down"])
```

| Defect | Correction |
| --- | --- |
| `verify = False` | CA bundle of the organization |
| Token and key in the code (two places, one defect) | Environment or vault, and revoke what was exposed |
| `Authorization: Bearer` | Catalyst Center expects `X-Auth-Token` |
| No timeout | `timeout=(5, 30)` on each `requests` call: a session has no general timeout |
| 202 read as success | 202 means accepted: follow the `taskId` until `SUCCESS` or `FAILURE`, then read the device |
| No `total_pages="all"` | The SDK returns only one page by default |
| `"down"` | The API uses `online`, `alerting`, `offline`, `dormant`. The list is always empty, without an error |

The script has valid syntax, and the last two defects raise **no exception**. They give a wrong answer that looks right, so a test that only checks "it runs" isn't enough.

Other signs of code generated from old or mixed examples:

| Platform | Look for |
| --- | --- |
| IOS XE | YANG **prefix** in a RESTCONF URI where the **module name** is required; a leaf from another release; `PUT` where `PATCH` was intended |
| Catalyst Center | `dnacentersdk`, or the deprecated `cisco.dnac` collection where `cisco.catalystcenter` is the successor; a loop on a task without a deadline |
| SD-WAN Manager | Write without `X-XSRF-TOKEN`; login considered successful because the status is 200, when the body is an HTML page |
| Meraki | API v0 paths; no handling of 429 in code without the SDK |

Validate in order, and stop at the first failure:

1. Compare each endpoint, field and package with the official documentation.
2. Run the linter, a secret scan and the unit tests with recorded replies. A `MagicMock` accepts an invented method; `create_autospec` refuses it.
3. Run in dry mode: `--check --diff` with Ansible, or a preview of the template.
4. Run against a sandbox or CML, with a lab account.
5. Read the state back from the device, not from the script's message.
6. Have a colleague review the merge request, as for any other code.

> **Exam trap.** Asking the same assistant "is this code correct?" isn't validation. It can repeat the same error. Only the documentation, a test and a real reply of the platform are independent evidence.

<!-- section: key-points -->
## Key points

- Predictive AI learns from telemetry and needs history. Generative AI answers questions and must be verified. The Machine Reasoning Engine follows expert workflows.
- Catalyst Center: AI Network Analytics reports against a learned baseline, AI-Enhanced RRM changes radio settings, the AI Assistant can't change the network.
- SD-WAN: the assistant explains, Analytics forecasts and recommends a path, an administrator activates it. AAR reacts to current measurements.
- Meraki: the AI Assistant can run configuration workflows with the rights of the signed-in administrator; AI-RRM acts once enabled.
- Repeated changes need deterministic code, not a conversation.
- Generated code: give the exact reference and versions, keep secrets out, then check documentation, tests, sandbox and the real state. The person who merges is responsible.
