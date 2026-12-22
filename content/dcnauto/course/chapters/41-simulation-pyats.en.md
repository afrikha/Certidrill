Two topics share this chapter because they answer the same question at different moments: is this change safe? Topic 4.1 asks you to describe network topology simulation for data center operations, before the change reaches a real switch. Topic 4.2 asks you to implement change validation with the pyATS command line, around the change itself. Cisco names no simulator in the topic; its training uses Cisco Modeling Labs (CML) and the Cisco ACI Simulator. The pyATS commands and sample outputs are those of pyATS 26.11.

<!-- section: why-simulate | objectives: 4.1.1 -->
## What a simulated topology is for

A simulated topology runs the network operating system in virtual machines, connected by virtual links. The control plane and the management plane are real software. The forwarding hardware is not there.

| Operation | What the simulation gives you |
| --- | --- |
| Test automation | A playbook, a Terraform plan or a NETCONF script runs against real NX-OS interfaces, with real error messages |
| Rehearse a change | The same sequence of steps, the same prompts, and a rollback you can practice |
| Validate a design | Protocol behavior: vPC roles, OSPF or BGP adjacencies, spanning-tree topology |
| Reproduce an incident | The state is saved, and you can break it again |
| Test in a pipeline | A lab is created from a file, tested, then destroyed at each merge request |

People also say **digital twin**. The term promises more than a lab: the copy must follow production, with the same software release, the same configuration and the same topology. A lab built once and never updated isn't a twin. It answers questions about a network that no longer exists.

> **Exam trap.** Simulation comes before the change and doesn't replace validation on the real network. "All tests passed in the lab" says nothing about a cable, an optic, a TCAM limit or a manual change made in production last week.

<!-- section: simulation-tools | objectives: 4.1.1 -->
## Nexus 9000v, Cisco Modeling Labs and the ACI Simulator

| Tool | What it runs | Use it for |
| --- | --- | --- |
| Cisco Nexus 9000v (9300v, 9500v) | The Nexus 9000 software image in a virtual machine, on ESXi or KVM | NX-OS switches in a lab you assemble |
| Cisco Modeling Labs | A server that builds topologies from many node types, including the **NX-OS 9000** node, with a web interface and a REST API | Complete, repeatable topologies with switches, hosts and external connections |
| Cisco ACI Simulator | Real APIC software, with simulated leaf and spine switches in one server | The APIC REST API, `cisco.aci` playbooks, Terraform on ACI |

The Nexus 9300v simulates a fixed switch with one supervisor and 64 interfaces. The 9500v simulates a modular chassis with up to 16 line cards. Each needs at least 10 GB of memory, and 12 GB is recommended. For the 9500v, the 10 GB include one line card, and each additional card needs 1.2 GB. These numbers size a lab quickly: ten switches need more than 100 GB. The first network adapter of the virtual machine is mgmt0, and the following ones are Ethernet1/1, Ethernet1/2 and so on. On ESXi 8.0 or later, the host setting `Net.BlockGuestBPDU` must be changed from 1 to 0, otherwise LACP doesn't work. A **lite** image reduces the memory and also the feature set, so check that the feature you test is in it.

The set of images depends on the edition of CML: check that yours includes the NX-OS 9000 node.

In the ACI Simulator, you create tenants, VRFs, bridge domains, EPGs and contracts exactly as on a production APIC. The simulator also generates statistics and the faults that depend on them, but the traffic behind them is simulated. The virtual shell (VSH) doesn't work on its switches, because NX-OS isn't there. The MP-BGP route reflector and the OSPF external routed networks don't work either.

> **Exam trap.** An ACI playbook that succeeds on the ACI Simulator proves that the objects are accepted by the APIC. It doesn't prove that two endpoints can talk: the simulator has no data path. For a contract that "exists but blocks traffic", you need a real fabric.

<!-- section: simulation-limits | objectives: 4.1.1 -->
## What a simulation can't tell you

| Question | Simulated? | Why |
| --- | --- | --- |
| Does the script build the vPC, and do both peers agree? | Yes | Control plane |
| Does the BGP session come up with this configuration? | Yes | Control plane |
| Does the YANG path exist in this release? | Yes, with the same release | Same software image |
| Can the fabric carry 25 Gbit/s without drops? | No | The data plane is software, far slower than an ASIC |
| Does the ACL fit in the TCAM? Is the QoS buffer deep enough? | No | No ASIC is emulated |
| Is the upgrade nondisruptive? | No | Nondisruptive ISSU isn't supported on the Nexus 9000v |
| Does the hardware match the software tables? | No | The hardware consistency checker isn't supported |
| Does the link go down when the neighbor stops? | Not reliably | The carrier state depends on the hypervisor |

Cisco adds a rule for the Nexus 9000v: a command that the switch accepts isn't proof that the virtual data plane supports the feature. VXLAN EVPN works, for example, but Tenant Routed Multicast doesn't.

A production configuration rarely loads unchanged. Interface names, breakout commands and hardware profiles differ. Keep these differences in variables, so that the same templates produce the lab and the production configuration.

> **Exam tip.** Classify the question first. Configuration, protocol state, API and automation logic: simulate. Throughput, latency, buffers, ASIC resources, optics: test on hardware.

<!-- section: validation-workflow | objectives: 4.2.1 -->
## Change validation with the pyATS commands

The method is a comparison: snapshot, change, second snapshot, difference, decision. pyATS connects to the switches listed in a **testbed** file.

```yaml
testbed:
  name: dc1
  credentials:
    default:
      username: "%ENV{PYATS_USERNAME}"
      password: "%ENV{PYATS_PASSWORD}"
devices:
  N9K-1:
    os: nxos
    platform: n9k
    type: switch
    connections:
      cli:
        protocol: ssh
        ip: 192.0.2.11
```

`os: nxos` selects the NX-OS parsers. With a wrong value, the connection or the parser fails even though SSH works. The device name should match the hostname of the switch, because pyATS looks for it in the prompt. Without `--connect`, `pyats validate testbed` checks the file only and can't find a wrong name.

```bash
pyats validate testbed testbed.yaml --connect
pyats parse "show vpc" "show vlan" "show interface" --testbed-file testbed.yaml --output pre
ansible-playbook -i inventory.yml add_vlan_30.yml
pyats parse "show vpc" "show vlan" "show interface" --testbed-file testbed.yaml --output post
pyats diff pre post --output diff
```

| Command | Input | Result |
| --- | --- | --- |
| `pyats validate testbed` | The testbed file | Syntax and content check; `--connect` also tries to log in |
| `pyats learn` | Feature names: `vlan`, `interface`, `bgp`, `ospf`, `vxlan`, `config` | One structure per feature, the same for every operating system |
| `pyats parse` | Show commands, in quotes | One structure per command, specific to the operating system |
| `pyats diff` | Two files or two directories | One `diff_...` file for each pair that differs |
| `pyats run job` | A job file that starts test scripts | Passed or failed, with an exit code |

Cisco's Genie pages write the same commands `genie learn`, `genie parse` and `genie diff`. Both forms are correct.

In pyATS 26.11, there is no `vpc` feature model. `pyats learn vpc` answers `Could not learn feature 'vpc'`, then `Feature not yet developed for this os`. vPC is read with `pyats parse "show vpc"`.

> **Exam trap.** Use the same commands, the same devices and the same scope before and after. If `pre` contains `show vpc` and `post` doesn't, there is nothing to compare. And take the first snapshot before the change: no option rebuilds it later.

<!-- section: reading-diff | objectives: 4.2.1 -->
## Reading a difference on a vPC pair

The change request says: create VLAN 30 (`STORAGE`) and carry it on vPC 20, which already carries VLANs 10 and 20. The playbook runs without an error. The summary of `pyats diff` is:

```text
|  File: N9K-1_show-vpc_parsed.txt                                             |
|   - Diff can be found at diff/diff_N9K-1_show-vpc_parsed.txt                 |
|------------------------------------------------------------------------------|
|  File: N9K-1_show-vlan_parsed.txt                                            |
|   - Diff can be found at diff/diff_N9K-1_show-vlan_parsed.txt                |
|------------------------------------------------------------------------------|
|  File: N9K-1_show-interface_parsed.txt                                       |
|   - Identical                                                                |
```

The VLAN file shows only `+` lines: VLAN 30 exists, as requested. The vPC file shows the problem:

```text
--- pre/N9K-1_show-vpc_parsed.txt
+++ post/N9K-1_show-vpc_parsed.txt
 peer_link:
  1:
-  peer_up_vlan_bitset: 10,20
+  peer_up_vlan_bitset: 10,20,30
 vpc:
  20:
-  up_vlan_bitset: 10,20
+  up_vlan_bitset: 30
```

`-` is the old value, `+` the new one. On the peer link, VLAN 30 was added. On vPC 20, it **replaced** the other two. The template sent `switchport trunk allowed vlan 30` instead of `switchport trunk allowed vlan add 30`, and the servers behind vPC 20 lost VLANs 10 and 20. The vPC itself is still up.

`pyats learn vlan` would have missed this: its difference contains the new VLAN and nothing else. Choose the snapshots from what the change can break, not only from what it adds.

The interface file is `Identical` although packets kept flowing. By default, `diff` ignores keys that always move, such as counters and the time of the last flap. For `show interface`, this list contains `in_crc_errors`, so new CRC errors don't appear.

| Option of `pyats diff` | Effect |
| --- | --- |
| `--exclude "key"` | Ignores more keys, in addition to the default list |
| `--no-default-exclusion` | Compares everything: counters and timers appear |
| Both together | Ignores only the keys that you name |

> **Exam trap.** A difference isn't a failure, and `Identical` isn't a success. After this change, an identical `show vlan` would mean that nothing was created. Compare the result with the intent of the change.

<!-- section: pass-fail | objectives: 4.2.1 -->
## From a difference to a decision

A person can read a difference. A pipeline needs a verdict. `pyats diff` reports differences and doesn't judge them. The verdict comes from `pyats run job`: it returns 0 only if the success rate is 100%. `Passed`, `Passx` and `Skipped` count as success, so a job whose checks were skipped can also return 0: read the summary.

```python
from pyats import aetest

REQUIRED = {20: {10, 20, 30}}  # vPC ID: VLANs that must be active after the change


def expand(bitset):
    """'1,100-102' -> {1, 100, 101, 102}"""
    vlans = set()
    for part in bitset.split(","):
        if part not in ("", "-"):
            first, _, last = part.partition("-")
            vlans.update(range(int(first), int(last or first) + 1))
    return vlans


class VpcVlans(aetest.Testcase):
    @aetest.setup
    def connect(self, testbed):
        self.device = testbed.devices["N9K-1"]
        self.device.connect(log_stdout=False)

    @aetest.test
    def vlans_active(self):
        output = self.device.parse("show vpc")
        for vpc_id, required in REQUIRED.items():
            active = expand(output["vpc"][vpc_id]["up_vlan_bitset"])
            if required - active:
                self.failed(f"vPC {vpc_id}: VLANs {sorted(required - active)} not active")
```

`required - active` finds the missing VLANs only. If the request gives the complete list, `active != required` also finds the unexpected ones.

The job file, `vpc_job.py`, contains a `main(runtime)` function that calls `run(testscript="vpc_checks.py", runtime=runtime)`. After the faulty change, `pyats run job vpc_job.py --testbed-file testbed.yaml` reports the reason `vPC 20: VLANs [10, 20] not active`, then:

```text
Task-1: vpc_checks                                                        FAILED
`-- VpcVlans                                                              FAILED
    |-- connect                                                           PASSED
    `-- vlans_active                                                      FAILED
```

The exit code is 1, so the pipeline stops or starts the rollback. The expected values come from the change request or from a source of truth (chapter 44), never from the state after the change. Run the same job first in the simulated topology, then in production: only the testbed file changes.

<!-- section: key-points -->
## Key points

- Simulation runs real control and management planes without hardware: good for automation, protocols and rehearsal, not for throughput, TCAM, buffers or nondisruptive upgrades.
- Nexus 9000v: 10 GB of memory minimum per switch. CML builds the topology. The ACI Simulator has a real APIC but no data path.
- Validation: `pyats parse` or `pyats learn` before and after, with the same scope, then `pyats diff`.
- `learn` takes features and gives the same structure on every operating system; `parse` takes show commands. vPC has no `learn` model: use `pyats parse "show vpc"`.
- `-` old value, `+` new value; counters and timers are excluded by default, `--no-default-exclusion` brings them back.
- `diff` informs, `pyats run job` decides with its exit code: 0 for a success rate of 100%, in which skipped tests count as success.
