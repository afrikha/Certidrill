A provider sells Internet access to small companies. Now it wants to add a firewall as an option. With appliances, each new customer means an order, a delivery, a rack and cables. With software on standard servers, it means starting a program. This chapter describes the infrastructure that runs these programs, the functions themselves, containers, and the applications that you can host on a router.

<!-- section: nfv-idea | objectives: 1.3.1, 1.3.2 -->
## The idea of NFV and its three domains

**Network functions virtualization** (NFV) separates a network function from the box that contains it. The function becomes software, and the hardware becomes ordinary servers. ETSI, the European standards body, published the reference architecture. It has three domains:

| Domain | What it is | In the firewall example |
| --- | --- | --- |
| **VNF** (virtualized network function) | The software version of a network function | The firewall of one customer |
| **NFVI** (NFV infrastructure) | All the hardware and software on which the VNFs run | The servers, their storage, the network between them, the hypervisors |
| **MANO** (management and orchestration) | What creates, watches, changes and removes the rest | The tools that start the firewall and connect it |

ETSI calls the classic appliance a **PNF**, a physical network function. The behavior and the external interfaces of a VNF should be the same as those of the PNF. So the neighbor of a virtual router doesn't need to know that it is virtual: it sees a BGP session or an OSPF adjacency as usual.

NFV isn't **SDN** (software-defined networking), which moves control decisions to a controller. NFV moves a function from an appliance to a server. Each one can exist without the other.

> **Exam trap.** NFV doesn't remove the hardware. It replaces dedicated hardware with standard hardware, and the function no longer depends on a specific box.

<!-- section: nfv-infrastructure | objectives: 1.3.1 -->
## The NFV infrastructure

The NFVI has three layers. From bottom to top:

```text
 +-----------------------------------------------------+
 | Virtual resources: virtual compute, storage, network|  offered to the VNFs
 +-----------------------------------------------------+
 | Virtualization layer: hypervisor, virtual switch    |  separates software from hardware
 +-----------------------------------------------------+
 | Hardware: servers, storage, switches, routers, links|
 +-----------------------------------------------------+
```

- **Hardware.** The servers are commercial off-the-shelf (COTS), not built for one function.
- **Virtualization layer.** It divides the hardware and presents virtual resources. A **hypervisor** does this for virtual machines. The VNF doesn't know which server provides them.
- **Virtual resources.** A VNF receives a part of the pool, and this part can grow or shrink.

**Several sites.** An **NFVI-PoP** (point of presence) is a site where the infrastructure hosts VNFs. A provider can have a few central sites and many small ones near its customers. According to ETSI, the network that connects these sites is a part of the NFVI too.

> **Exam trap.** The NFVI isn't only the servers. The virtualization layer and the network, including the links between the sites, belong to it. The VNFs run on the NFVI but aren't a part of it.

<!-- section: mano-roles | objectives: 1.3.1, 1.3.2 -->
## Who manages what

MANO contains three blocks. Questions often ask which one does a task, so learn the object that each one handles:

| Block | Object | Tasks |
| --- | --- | --- |
| **NFVO**, NFV orchestrator | The network **service**, made of several VNFs | Accepts new service and VNF descriptions, creates the service, coordinates resources across several VIMs, authorizes resource requests |
| **VNFM**, VNF manager | One or several **VNFs** | Life cycle: create, update, scale, heal, terminate |
| **VIM**, virtualized infrastructure manager | The **resources** of the NFVI | Inventory and allocation of compute, storage and network; faults and performance of the infrastructure |

One more block is beside MANO: the **element management** (EM). It handles the function inside the VNF, for example the firewall rules. The VNFM starts the firewall; the EM configures what it does.

Follow one event. The customer's traffic doubles, and the firewall reaches its limit:

1. The VNFM sees the performance alarm of this VNF and decides to add an instance, as the VNF's description allows.
2. The NFVO checks the request against its policies and authorizes the resources.
3. The VIM allocates the processor, the memory and the network connections.
4. The new instance starts, and the VNFM follows its life.

The rules come from a template, the **VNF descriptor** (VNFD). It says what the VNF needs and how it can grow. The VNFM uses it to create each instance.

Remember the roles, not product names: Cisco Virtualized Infrastructure Manager, for example, is retired.

> **Exam tip.** Look at the noun in the question. "A service made of a router and a firewall" points to the NFVO. "This virtual router must be healed" points to the VNFM. "Which server has free memory" points to the VIM.

<!-- section: vnf-workloads | objectives: 1.3.2 -->
## VNF workloads

Many provider functions can run as a VNF: a firewall, a DHCP server, a NAT function, a virtual router, a route reflector, elements of the mobile core. They don't load the infrastructure in the same way:

| Workload | What it consumes | Consequence |
| --- | --- | --- |
| Control function: route reflector, DHCP server | Processor and memory; little traffic crosses it | A good candidate for a virtual machine |
| Forwarding function: virtual router, firewall, NAT | Every packet of the customer crosses it | The path between the network card and the VNF decides the performance |

A VNF can be one virtual machine, or several components (**VNFC**) that each run in their own virtual machine.

**Scaling** has two directions:

| Term | Meaning | Example |
| --- | --- | --- |
| Scale **up** or down | More or less resources for the same instance | The virtual router receives four more virtual processors |
| Scale **out** or in | More or fewer instances | A second firewall shares the load |

**Service chaining** sends the traffic through several functions in a fixed order: for example router, then firewall, then NAT. When the functions are virtual, the order is a configuration and not a cable.

**The path of a packet to the VNF.** By default, a software switch in the hypervisor, such as Open vSwitch, connects the virtual machines. It is flexible, but it uses the server's processors, and it can become the bottleneck when the rate rises. Three techniques help:

| Technique | Principle | Keep in mind |
| --- | --- | --- |
| **DPDK** | Libraries and drivers that accelerate the packet processing in software | The virtual switch stays; useful between VNFs of one server |
| **SR-IOV** | One physical card presents several light **virtual functions**, each given to a VNF | The card is shared, the software switch is avoided; suited to traffic that enters and leaves the server |
| **PCI passthrough** | A complete network card is given to one VNF | No sharing: with two cards, two VNFs at most |

> **Exam trap.** SR-IOV shares one card between several VNFs. PCI passthrough gives the whole card to one. If the stem says that four VNFs need direct access and that the server has one card, passthrough can't be the answer.

<!-- section: containers | objectives: 1.3.3 -->
## Containers

A virtual machine carries a complete operating system. A **container** doesn't: it is an isolated process that uses the **kernel of the host**.

| | Virtual machine | Container |
| --- | --- | --- |
| Operating system | Its own, with its own kernel | The host's kernel; it brings only its files and libraries |
| Isolation | Strong: another kernel | Lighter: separate processes, file system and network view, on one kernel |
| Size and start | Large; a system must boot | Small; a process starts |
| Different system from the host | Possible | No: a Linux container needs a Linux kernel |

On Linux, two kernel mechanisms do the work. **Namespaces** give each container its own view: its processes, its interfaces, its routing table. **Control groups** limit what it can consume: processor, memory. By default, a Docker container has no limit.

A container starts from an **image**: a read-only package made of layers, with the application and its files. One image can start many containers, and each one adds a thin writable layer. To update, you start a new container from a new image, so the data that must survive is stored outside the container.

Two names appear in Cisco's documentation. **LXC** (Linux container) looks like a small system with its own root file system. **Docker** packages one application in an image, which a registry distributes.

A network function that is divided into containers is often called a **cloud-native network function** (CNF). For many containers on many servers, an orchestrator such as Kubernetes places them, restarts them and adjusts their number.

> **Exam trap.** A container isn't a light virtual machine. If a function needs its own kernel, or another operating system than the host's, choose the virtual machine.

<!-- section: application-hosting | objectives: 1.3.4 -->
## Application hosting on the router

A router with a Linux base can run applications of others beside its own software, such as a delay probe or a monitoring agent. The site then needs no extra server.

**IOS XR** offers two ways:

| | Native | Container (LXC or Docker) |
| --- | --- | --- |
| How the application is prepared | An RPM package built for the Linux environment of IOS XR | With the Linux distribution of your choice |
| Where it runs | Beside the IOS XR processes | In its own process and file space |
| Resources | Shared with the IOS XR processes | Can be limited: processor, memory, number of processes |
| Dependencies | Must match what IOS XR provides | Packed in the image |

A hosted application can use the router's interfaces and routes, because it has access to an XR **network namespace**. On IOS XR, an application manager named App Manager (`appmgr`) activates a Docker application and passes its options, such as a memory limit.

**IOS XE** calls its framework **Cisco IOx**. The current programmability guide supports Docker applications. The application follows a life cycle, and each command moves it one step further:

| Step | State after the step | Meaning |
| --- | --- | --- |
| Install | DEPLOYED | The package is on the device |
| Activate | ACTIVATED | The resources are reserved; if they aren't available, the activation fails |
| Start | RUNNING | The application works |

To remove it, go back through the same steps: stop, deactivate, uninstall. A configuration change doesn't reach a running application: stop, deactivate, activate and start it again. An application in the state DEPLOYED is present, but it doesn't run.

**The rule to remember is protection.** The router's first job is to route. A hosted application must have limits, so that a defect in it doesn't take the processor from the routing protocols.

> **Exam trap.** Application hosting isn't NFV. In NFV, network functions run on standard servers. Here, a small application runs on the network device itself.

<!-- section: choose-hosting | objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4 -->
## Choose the right place

| Requirement in the stem | Answer |
| --- | --- |
| A firewall with its own operating system, started for each new customer | A VNF in a virtual machine |
| A function in small parts that must start in seconds and multiply | Containers |
| A light delay probe on each edge router, no server on the site | Application hosting, in a container |
| An IOS XR application that needs its own Linux distribution | LXC or Docker, not a native RPM |
| Several VNFs, one network card, traffic that enters and leaves the server | SR-IOV |

<!-- section: key-points -->
## Key points

- NFV has three domains: the VNFs, the infrastructure (NFVI) and management and orchestration (MANO).
- The NFVI contains hardware, virtualization layer and virtual resources, and the network between its sites.
- NFVO = service; VNFM = life cycle of a VNF; VIM = resources; EM = configuration of the function.
- Scale up adds resources to one instance; scale out adds instances.
- The software switch is flexible; DPDK accelerates it; SR-IOV shares a card; passthrough dedicates it.
- A virtual machine has its own kernel; containers share the host's kernel and start from an image.
- IOS XR hosts applications natively (RPM) or in LXC or Docker containers; IOS XE uses IOx with Docker.
- On IOS XE: installed is DEPLOYED, then ACTIVATED, then RUNNING. Limit the resources of every hosted application.
