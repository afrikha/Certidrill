Before you choose a tool, choose what it talks to: a platform that knows the whole infrastructure, or each device in turn. This chapter evaluates Cisco Intersight as an automation entry point (objective 4.1.1), then REST APIs and the two faces of NX-API, with JSON or XML (objective 4.1.2). Chapter 42 compares the YANG interfaces, chapter 43 the tools that call these APIs, chapter 46 the workflows of Intersight and chapter 47 Nexus Dashboard.

<!-- section: where-to-automate | objectives: 4.1.1, 4.1.2 -->
## Platform API or device API

| | API of a platform (Intersight, Nexus Dashboard, APIC) | API of a device (NX-API) |
| --- | --- | --- |
| Endpoints to know | One | One per switch |
| Unit of work | A policy, a profile, a fabric | A command or an object of one switch |
| Accounts and audit | Central | On each switch, or through its AAA servers |
| Consistency between devices | The platform's job | The script's job |
| When it fails | No automated change anywhere until it returns | Only that switch is out of reach |
| Fits | Many similar devices, templates, several teams | A few switches, a function that the platform doesn't cover, data collection |

Two consequences for the design:

- **One owner for each device.** If a platform manages a switch and a script also changes it, the platform sees a difference, and may overwrite it at the next deployment. Decide who writes; the other only reads.
- **The API of a platform is a dependency.** Plan its availability, its backup and an emergency access to the devices (chapter 111).

> **Exam trap.** A platform API doesn't make an operation "all or nothing" across devices. Read what the documentation promises: often one request, or one object.

<!-- section: intersight | objectives: 4.1.1 -->
## What Intersight covers, and how to deploy it

Intersight manages the life cycle of Cisco UCS: discovery, profiles and policies, firmware, monitoring. Other targets can be claimed too, such as storage arrays, hypervisors, and **Nexus and MDS switches**. For Ethernet switches, the [Help Center](https://intersight.com/help/saas/operate/network) describes inventory, ports, VLANs, health and alarms, for switches claimed through **Intersight Assist**, a virtual appliance on site. A switch [claimed directly](https://intersight.com/help/saas/getting_started/claim_targets) gives no basic inventory: it only serves the Connected TAC function. To deploy a VXLAN EVPN fabric, use Nexus Dashboard instead.

| Form | Meets | Costs and limits |
| --- | --- | --- |
| **SaaS** | No server to run; always the current version; [filter on client addresses](https://intersight.com/help/saas/getting_started/supported_features_matrix) | Targets need outbound HTTPS to the Internet, directly or by proxy |
| **Connected Virtual Appliance** | You control which details leave the site; Cisco's updates arrive automatically; login with a traditional LDAP directory | A virtual appliance to size and back up, and a connection to Cisco |
| **Private Virtual Appliance** | Air-gapped site: no details leave; login with LDAP too | A virtual appliance to size, back up and update, without a connection to Cisco |

Both appliances [include the Assist services](https://intersight.com/help/appliance/getting_started/overview). Only SaaS needs a separate Assist appliance.

Targets connect through the **Device Connector** in their management controller. It opens the session outward on TCP 443, so the firewall needs no inbound rule. The program that calls the API needs access only to Intersight, not to the servers.

Fabric interconnects run in UCSM Managed Mode or in Intersight Managed Mode. Going from one to the other [erases the configuration](https://intersight.com/help/saas/getting_started/claim_targets) and restarts from the initial setup: plan it as a migration, not as a setting.

Intersight offers four ways to automate:

| Way | For |
| --- | --- |
| Profile templates and policies | The same configuration on many servers (chapter 44) |
| Workflow designer | Ordered tasks on several systems, without code (chapter 46) |
| REST API and SDK | Inventory, reports, links with other systems |
| Ansible collection and Terraform provider | Configuration kept as files (chapter 43) |

An [**emulator**](https://intersight.com/help/saas/intersight_emulator/overview) can also represent fabric interconnects, chassis and servers, to test profiles and automation before the hardware arrives. Cisco says that it doesn't reproduce every behavior of the hardware, nor its performance. One emulator appliance holds at most 20 servers, without a virtual KVM.

> **Exam trap.** "Manage UCS servers on a site with no Internet access" doesn't eliminate Intersight. It eliminates SaaS and the Connected appliance.

<!-- section: intersight-api | objectives: 4.1.1, 4.1.2 -->
## Properties of the Intersight API that shape a design

The [Intersight API](https://intersight.com/apidocs/introduction/overview/) uses REST over HTTPS and accepts and returns **JSON**. It follows the OpenAPI specification, from which the SDKs are generated.

| Property | Design consequence |
| --- | --- |
| [**API keys**](https://intersight.com/apidocs/introduction/security/) sign each request; no password is sent. A key has the role of the user who creates it | One key for each application, with a limited role. Revoke one without touching the others |
| The private key is shown **once** | Store it in a secret manager when it is created |
| [**Each request is one transaction**](https://intersight.com/apidocs/introduction/runtime/), independent of the others | A script of ten requests can stop after the sixth. Make it safe to run again |
| **Eventual consistency**: a search may not show a new object immediately | Read the object by its identifier, or wait and try again; don't create it a second time |
| Methods GET, POST, PATCH and DELETE; no PUT | Don't copy a client written for NX-API REST |
| Filters in the URL (`$filter`, `$select`) | Ask for what you need, rather than download the inventory and sort it |
| [**Pages**](https://intersight.com/apidocs/introduction/query/): 100 objects by default, 1,000 at most with `$top` | Read the following pages with `$skip`, or the inventory is silently incomplete |
| Webhooks go only to an address whose certificate is signed by a trusted root authority | No self-signed certificate on the server that receives them |

A POST to the address of an existing object is an update. With a **partial** document, it changes only the properties that it contains. Arrays are the exception: the new array replaces the old one entirely.

```json
{
  "Tags": [
    { "Key": "Environment", "Value": "Production" }
  ]
}
```

Sent to a server profile that also had the tags `Site` and `Owner`, this request deletes both. Either send the three tags, or use PATCH with the JSON Patch format, which can change one element.

<!-- section: nx-api | objectives: 4.1.2 -->
## NX-API: commands or objects

`feature nxapi` starts a web server on the Nexus switch. It serves two interfaces on the same port:

| | NX-API CLI | NX-API REST |
| --- | --- | --- |
| You send | Commands, in one POST to `/ins` | Objects, to a URL for each object |
| Methods | POST only | GET, POST, PUT, DELETE |
| Encodings | JSON-RPC, JSON, XML | JSON, XML |
| The team must know | The CLI | The object model (DME) |
| Error in the middle of a change | Option for configuration commands: stop, continue, or roll back | Depends on the request; read the result back |
| Fits | Existing command sets, `show` output as data | Tools that compare and correct a state, such as Terraform |
| Risk | Text commands: the script must know the previous state | A PUT replaces the subtree, and resets what the payload omits |

NX-API CLI isn't REST in the strict sense: a single address, a single method, and the action is in the body. The exam topic groups them under "REST API", so read what the stem asks: "reuse the commands" or "work with objects".

RESTCONF is a third interface, based on YANG. It uses the same web server but has its own feature (chapter 42).

**Limits to include in the sizing**, from the [NX-OS 10.6(x) guide](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html):

- at most **10** consecutive show commands in a request: the switch ignores the following ones;
- **20** command sessions on the switch at one time;
- 5 minutes for a command by default;
- one cookie, valid for 600 seconds, which avoids a complete authentication at each request and relieves the AAA servers.

```text
Collector: 120 switches, 25 show commands each, every 60 seconds

Requests per switch     25 / 10 = 2.5  -> 3
Requests per cycle      120 x 3        = 360
Measured time           2 s per request
One client, in series   360 x 2        = 720 s   too slow for a 60 s cycle
Clients in parallel     720 / 60       = 12      no margin; plan 16 or more
```

Twelve clients that work on different switches don't approach the limit of 20 sessions, which applies to each switch. If the interval must fall to 10 seconds, don't multiply the clients: move to telemetry, where the switch sends the data (chapter 42).

<!-- section: encodings | objectives: 4.1.2 -->
## JSON or XML

Both encode the same data. The choice depends on the program that reads it:

| | JSON | XML |
| --- | --- | --- |
| Size and reading | Shorter; maps to the types of most languages | Longer; tags, attributes, namespaces |
| Validation | JSON Schema, OpenAPI | XML Schema |
| Intersight | The only one | Not accepted |
| NX-API | Yes, **converted on the switch** from XML | Native |
| NETCONF | Not used | The only one |
| Choose it for | New scripts, web tools, Python | An existing XML tool chain, very large answers |

Two behaviors of NX-API CLI matter. First, an answer above **1 MB** comes back in XML even if the client asked for JSON. A collector that reads large tables must check the content type, or ask narrower commands. Second, some commands have no structured output: only text is available, and the script must parse it.

> **Exam trap.** The encoding isn't a security choice or a transport. HTTPS protects JSON and XML in the same way, and both work with NX-API CLI and NX-API REST.

<!-- section: decision | objectives: 4.1.1, 4.1.2 -->
## Decision table

| Requirement in the stem | Choice |
| --- | --- |
| Same configuration for 200 UCS servers in five sites | Intersight, with templates |
| UCS servers on an isolated site | Intersight Private Virtual Appliance |
| Deploy and check a whole VXLAN fabric | Nexus Dashboard (chapter 47) |
| Ten standalone switches, team with tested CLI commands | NX-API CLI |
| Correct one property without writing commands | NX-API REST with POST |
| The program reads large tables and already handles XML | NX-API with XML |
| Inventory of all servers for a CMDB, by a program outside the data center | Intersight REST API |

<!-- section: worked-example | objectives: 4.1.1, 4.1.2 -->
## Worked example: one inventory, two technologies

```text
300 UCS servers in 4 sites, 24 standalone Nexus 9000 switches

R1  A nightly job writes the servers and the VLANs of the switches
    to an asset database that accepts JSON only
R2  The security team refuses any inbound session from the Internet
R3  The job must not be able to change anything
R4  No new appliance to operate on site
R5  Server configuration and inventory come from one system
```

| Option | Result |
| --- | --- |
| A. SSH scripts to each server controller and switch | Fails R1 without a parser for the text, and R5 |
| B. Intersight Private Virtual Appliance and NX-API | Fails R4: an appliance to operate |
| C. Intersight SaaS for both, with the switches claimed through Intersight Assist | Fails R4: Assist is an appliance |
| D. Intersight SaaS with a key created by a read-only user, and NX-API CLI in JSON with a read-only account, from an existing server on site | Meets all |

Why D respects R2: the Device Connectors and the job open outbound sessions only. For 24 switches, one request each and 2 seconds per request, the switch part takes 48 seconds in series, so parallel clients are useless. The job uses the JSON format, not JSON-RPC, which enters configuration mode before the commands and needs the right to do so.

**Costs.** One key and one account to renew, 24 certificates to verify, and a job to supervise. **Failure mode.** Without the Internet connection, the job loses the server part. It must then keep the previous data, instead of recording that 300 servers have disappeared.

<!-- section: key-points -->
## Key points

- A platform API gives one endpoint, templates and audit, and becomes a dependency. A device API is direct, and leaves consistency to the script.
- One writer for each device; the others read.
- Intersight: SaaS, Connected or Private appliance. Targets connect outward on TCP 443.
- Its API uses JSON, OpenAPI and signed requests. Each request is a transaction, and an array in a POST replaces the whole array.
- NX-API CLI carries commands to one URL. NX-API REST works on objects, and PUT replaces a subtree.
- 10 show commands per request, 20 sessions per switch, XML above 1 MB.
- JSON for new programs, XML for NETCONF and existing XML tools.
