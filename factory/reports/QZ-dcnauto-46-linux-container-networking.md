# QZ-dcnauto-46-linux-container-networking — 10 questions (4.7.1), 2026-12-22

Check: `npx tsx factory/check-quiz.ts dcnauto 46-linux-container-networking` → 0 problem(s), 0 warning(s).
Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. The correct option is the longest in 2 of 6 `single` questions (46-02 by tie, 46-05 by one character).

## How the facts were checked

- Run in a virtual machine with Linux 6.8 (bond in 802.3ad, VLAN-aware bridge, veth, namespaces). The switch side was a Linux namespace with LACP, **not a Nexus switch**. Checked there: `tcpdump` with and without `-e` (46-01), the four pings and the correction on the switch side (46-06), the tag before and after the bridge (46-07), the four capture results (46-08), the bond state and the captures with a silent server (46-09), `bond0.30` attached to the wrong bridge, the useless `bridge vlan add`, and the missing VLAN on the switch (46-10).
- Exhibits are shortened. In 46-06, the names `eth0@if2` and `eth1@if3` of the virtual machine became `eth0` and `eth1`; in 46-09, times and MAC addresses were removed. The leaf configurations of 46-10 follow the syntax of the guide.
- Documentation opened today: man7 (`bridge`, `ip-neighbour`), tcpdump.org, docs.kernel.org (bonding, bridge), docs.docker.com (macvlan), and four chapters of the NX-OS Interfaces Guide 10.6(x): basic parameters, port channels, vPC, Layer 2 interfaces.

## Doubts

- 46-05: `macvlan` was not run (the module is missing in the virtual machine). The Docker page states the restriction.
- 46-10: that two different vPC numbers give a bond with one active port was not tested. The guide says that the vPC number must be identical on both peers; the chapter says the same.
- 46-07: the order (VLAN list of the input port, lookup, flag of the output port) follows from the roles in the man page: the output flag belongs to the port that the lookup selects. No page lists these steps in one place.
- 46-06: the guide page read describes the MTU of Layer 2 interfaces and says that changes on a port channel apply to its members. It has no sentence on the MTU of a Layer 2 port channel itself.

No site refused access.

## Chapter to complete / correct

No error found in the chapter or in the mock-exam questions of 4.7.1. Possible additions to `46-linux-container-networking.en.md`:

- Section `mtu-routing`, sentence "The MTU must be consistent on veth, bridge, bond, its members **and** the switch ports.": add that a Layer 2 interface of NX-OS has 1500 bytes by default, accepts only the default or the system jumbo value (9216), and drops larger frames. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_basic_interface_parameters_93x.html
- Section `vlan-fault`: add that on the leaf a VLAN is added with `switchport trunk allowed vlan add 30`, because the command without `add` replaces the list. The guide states this, which settles doubt 2 of C-dcnauto-7. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_layer_2_interfaces_9x.html
