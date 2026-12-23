An Enterprise Agent is Linux software that you run inside your own network. It tests from there all the time, for you alone. The product is the same everywhere; what changes is the **form**: a package on a server, a container, an appliance, or an application on a Cisco switch, router or Meraki MX. This chapter compares the forms, installs an agent on a server and on a Catalyst device, and shows how to check it. Chapter 11 says where to place agents; chapters 23 to 25 give them tests.

<!-- section: choose-form | objectives: 2.1.1 -->
## Choose the form

| Form | Runs on | Choose it when | Limits |
|---|---|---|---|
| **Linux package** | A supported 64-bit distribution, such as Red Hat Enterprise Linux or Ubuntu | You already manage Linux servers and their security policy | You maintain the operating system |
| **Docker container** | A Linux host with Docker | The team works with containers | Docker on Windows or macOS isn't supported |
| **Kubernetes** | A cluster, from a YAML manifest | Agents are managed like other workloads | No BrowserBot |
| **Virtual appliance** | A hypervisor such as VMware ESXi or Hyper-V | You want a ready virtual machine with a web console | One virtual machine to host |
| **Physical appliance** | A dedicated small device, such as an Intel NUC | The site has no server and no suitable Cisco device | Hardware to buy, ship and power |
| **Cisco device** | Catalyst or Nexus switch, router, Meraki MX | The device is already on site | Depends on model, release, memory and storage |

There is no native version for Windows or macOS. On a Windows server, host a virtual appliance in a hypervisor. (The agent that installs on Windows is the *Endpoint* Agent, a different product: chapter 22.)

**BrowserBot is the first filter.** This component runs a Chromium browser for **page load and transaction tests**. HTTP server tests don't need it.

| Form | BrowserBot |
|---|---|
| Linux package | Optional, `-b` flag; x86_64 only. On Ubuntu, the [documentation](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents) requires a Docker container |
| Docker | Optional, chosen when you create the agent |
| Virtual appliance | Included, enabled by default |
| Kubernetes, Meraki MX | Not supported |
| Catalyst 9000 switch | Needs SSD storage in the switch |

The [common requirements](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents) are 2 CPUs and 20 GB of disk, with 1 GB of memory, or **2 GB with BrowserBot**.

> **Exam trap.** "The branch has a Catalyst 9300, so we run the transaction test there." Look for the SSD in the stem. Without it, the switch hosts the agent for network, DNS and HTTP server tests, but not for browser tests.

**A case.** A manufacturer needs one agent in each of these places:

| Place | Tests needed | Form |
|---|---|---|
| Data center, on a Linux application server | Page load of the intranet, and agent-to-agent from the plants | Linux package with `-b` |
| Plant with a Catalyst 9300, no SSD, no server | Loss and latency to the data center | Application hosting on the switch |
| Shop with a Meraki MX | HTTP server test of a SaaS application | Agent on the MX |
| Remote depot with no server and no suitable Cisco device | DNS and HTTP server tests of the order portal | Physical appliance on an Intel NUC |

On a server shared with an application, count the requirements of the agent **in addition** to those of the application.

<!-- section: before-install | objectives: 2.1.1 -->
## Before the installation: token and firewall

Each installation uses the **account group token**. It registers the agent in one account group, so copy it while you work in the right group. The token is like a password: anyone who has it can add agents to your account.

The agent opens the connections itself, from inside to outside. Prepare these rules (addresses are in the [firewall guide](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/firewall-configuration-for-enterprise-agents)):

| Traffic | Protocol and port | Direction |
|---|---|---|
| ThousandEyes platform (registration, configuration, results) | TCP 443 | Outbound |
| Name resolution | UDP and TCP 53 | Outbound |
| Time | UDP 123 | Outbound |
| Package or image repositories | TCP 80 or 443 | Outbound |
| Tests | Those of each test: target and port | Outbound |
| Agent-to-agent test, when this agent is the target | TCP or UDP 49153 by default | **Inbound** |
| Web console and SSH of an appliance | TCP 443 and 22 | **Inbound** |
| ICMP error messages (type 11 for the path trace) | ICMP | **Inbound**, if the firewall doesn't link them to the test |

Two points cause many tickets.

- **Clock.** Results are correct only with an accurate time. A container can't set the clock: it uses the clock of its host, so configure NTP on the Docker host or on the switch.
- **Proxy.** The agent can use a static proxy or a PAC file. If the proxy decrypts TLS, its CA certificate must be added to the agent. Network-layer measurements reach the proxy, not the server behind it. The package manager has its own proxy setting: an agent can work and still fail to update. This matters with a [PAC file](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/proxy/configuring-an-enterprise-agent-to-use-a-proxy-server): the package manager can't read it and needs a static proxy. The agent then also ignores its own bypass list, so write the exceptions in the PAC file.

<!-- section: server-install | objectives: 2.1.1 -->
## On an application server: Linux package or container

The platform shows the commands with your token. For the Linux package, with BrowserBot:

```bash
curl -Os https://downloads.thousandeyes.com/agent/install_thousandeyes.sh
chmod +x install_thousandeyes.sh
sudo ./install_thousandeyes.sh -b <account-group-token>
sudo systemctl status te-agent
```

The agent starts alone, and normally appears in the list of agents within a minute. To add BrowserBot later, run the same script again with the token and `-b`.

For Docker, the platform generates a longer `docker run` command. Know the parts that matter:

| Element | Effect |
|---|---|
| `TEAGENT_ACCOUNT_TOKEN` | Registers the agent |
| Volumes on the host | Keep the identity and data of the agent |
| `--restart=unless-stopped` | Restarts the agent with the host |
| `seccomp` and AppArmor profiles | Needed for BrowserBot |
| Published ports | Needed if the agent is the **target** of agent-to-agent tests, because Docker translates addresses by default |

If you replace the container but keep the same name and the same volumes, the agent keeps its identity. If you delete the volumes, it registers as a **new** agent.

The virtual appliance has no script. Import the image, connect the virtual machine to a **bridged** network, open its web page, change the default password, paste the token and run the diagnostics.

<!-- section: catalyst-install | objectives: 2.1.1 -->
## On a Catalyst switch: application hosting

IOS XE runs the agent as a Docker container in **IOx**, with reserved CPU and memory, apart from the switching functions. On a Catalyst 9000, the container reaches the network through the internal port **AppGigabitEthernet**, which must carry the VLAN of the agent. Here, VLAN 30:

```text
SW1(config)# iox
SW1(config)# interface AppGigabitEthernet1/0/1
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk allowed vlan 30
SW1(config-if)# exit
SW1(config)# app-hosting appid te_agent
SW1(config-app-hosting)# app-vnic AppGigabitEthernet trunk
SW1(config-config-app-hosting-trunk)# vlan 30 guest-interface 0
SW1(config-config-app-hosting-vlan-access-ip)# guest-ipaddress 10.20.30.50 netmask 255.255.255.0
SW1(config-config-app-hosting-vlan-access-ip)# exit
SW1(config-config-app-hosting-trunk)# exit
SW1(config-app-hosting)# app-default-gateway 10.20.30.1 guest-interface 0
SW1(config-app-hosting)# name-server0 10.20.0.53
SW1(config-app-hosting)# app-resource docker
SW1(config-app-hosting-docker)# prepend-pkg-opts
SW1(config-app-hosting-docker)# run-opts 1 "-e TEAGENT_ACCOUNT_TOKEN=<token>"
SW1(config-app-hosting-docker)# run-opts 2 "--hostname branch12-te"
```

The proxy, if there is one, is another `run-opts` line. The application then moves through states, with one command for each step:

| Command (privileged EXEC) | State after it |
|---|---|
| `app-hosting install appid te_agent package flash:<file>.tar` | DEPLOYED |
| `app-hosting activate appid te_agent` | ACTIVATED |
| `app-hosting start appid te_agent` | RUNNING |
| `app-hosting stop appid te_agent` | STOPPED |
| `app-hosting deactivate appid te_agent` | DEPLOYED |

To change `run-opts` on a running agent, go down and up again: **stop, deactivate, change, activate, start**.

**On a router**, the steps are the same, but the documented design is different. The container connects to a **VirtualPortGroup** interface, which is its default gateway, and NAT translates its private address toward the WAN interface. The management interface is the other option.

<!-- section: controllers | objectives: 2.1.1 -->
## Many devices: use the controller

The command line suits one device. For a fleet, use the platform that manages it:

| Fleet | Tool | You provide |
|---|---|---|
| Campus switches | **Catalyst Center** | Account group, switches, network and proxy settings of the agents |
| Catalyst SD-WAN routers | **SD-WAN Manager** (configuration group, template or workflow) | Token or account link, service VPN, agent address, DNS |
| Meraki MX | **Meraki Dashboard** | Account link and networks to monitor |

Chapter 14 describes these integrations. Remember the limits of the MX: NAT mode, no browser tests, and never the target of an agent-to-agent test.

An agent on a network device follows the routes of its VLAN or VPN. In a service VPN, it sees the network as the users do.

<!-- section: verify | objectives: 2.1.1 -->
## Verify and troubleshoot

Go from the device to the platform. First the state of the application, then its health probe, which runs every 60 seconds:

```text
SW1# show app-hosting list
App id                                   State
---------------------------------------------------------
te_agent                                 RUNNING

SW1# show app-hosting detail appid te_agent | section health
Application health information
  Status              : 1
  Last probe error    : Error calling createAgent: Curl error: Could not resolve host
  Last probe output   :
```

`RUNNING` means that the container runs, not that the agent is registered. Status 0 is healthy; any other value is an error. Here the agent can't resolve names: check `name-server0`, then the path from VLAN 30 to the DNS server. A wrong token isn't the cause yet, because the agent hasn't reached the platform.

| Symptom | Check first |
|---|---|
| State DEPLOYED | The application was never activated and started |
| RUNNING, but absent from the platform | DNS, default gateway, VLAN on the trunk, firewall, proxy, token |
| Agent in the wrong account group | Token copied from another group. No setting moves the agent: [reset it](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/managing/resetting-an-enterprise-agent) and enter the right token. It becomes a new agent, without its tests |
| Results with a wrong time, clock warning | NTP on the host device |
| Certificate errors behind a decrypting proxy | CA certificate missing in the agent |
| Gaps in the results of many tests | Utilization of the agent |

**Utilization isn't CPU load.** It is the share of time that the tests occupy in a queue before the next round. There are four queues: **Browser** (page load and transaction), **General** (network, DNS and HTTP server), **Bandwidth** (bandwidth and throughput metrics) and **Voice**. They are [independent](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/managing/enterprise-agent-utilization): a full Browser queue doesn't delay the DNS tests. At 100 %, some tests of the queue miss their round. More memory or CPU rarely helps: reduce the tests, lengthen the interval, or add an agent.

Agents that share one location can form a **cluster**. New tests go to the least used member. A cluster shares load, it isn't high availability: if a member stops, its tests stay with it until you remove it.

> **Exam trap.** On a Cisco device, the agent software inside the container updates itself, but the **container image** doesn't. Replace it with `app-hosting upgrade`; the device doesn't need a reload. The upgrade removes the CA certificates that you added: install them again.

Create an agent **notification rule** too: it warns you when the agent has lost contact, when its clock drifts or when its version is old. Otherwise, a dead agent looks like a quiet network.

<!-- section: key-points -->
## Key points

- Same agent, several forms: Linux package, Docker, Kubernetes, virtual or physical appliance, Cisco device. No native Windows or macOS version.
- Page load and transaction tests need BrowserBot: 2 GB of memory, an SSD on a Catalyst 9000, never on Kubernetes or a Meraki MX.
- The account group token decides the account group. The agent needs outbound TCP 443, DNS and NTP; agent-to-agent targets also need an inbound rule.
- On a Catalyst switch: `iox`, AppGigabitEthernet trunk, `app-hosting`, then install, activate, start. RUNNING doesn't prove registration.
- High utilization means too many or too slow tests, not a lack of CPU. A cluster shares load without high availability.
