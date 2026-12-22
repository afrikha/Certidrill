Topic 2.5 asks you to construct a solution for Day-0 deployment of IOS XE devices: how a router or a switch that leaves its box without configuration obtains an address, an image and its first configuration without a technician typing commands. The exam gives a DHCP pool, a Python script or a boot log, and asks which option, line or step is missing. This chapter covers Zero-Touch Provisioning (ZTP) with DHCP and Guest Shell, then Secure ZTP, for IOS XE 17.18.x. Plug and Play with a controller is chapter 31; Guest Shell and on-box Python after Day 0 are chapter 27.

<!-- section: ztp-workflow | objectives: 2.5.1 -->
## How ZTP works

ZTP needs no command on the device: it starts by itself when the device boots **without a startup configuration**.

1. The device finds no startup configuration.
2. It sends DHCP requests on its connected ports, and receives an address, a gateway, a DNS server and the location of a **Python script**.
3. It enables **Guest Shell**, the Linux container of IOS XE, and downloads the script over HTTP or TFTP.
4. Guest Shell runs the script, which configures the device through the `cli` module.

| Point | Rule |
| --- | --- |
| Ports | Management port and data (in-band) ports. Catalyst 9500X: management port only |
| Unsupported | Catalyst 9200L |
| Resources | Guest Shell needs 1,100 MB of free flash on Catalyst 9300 and 9500 |
| If ZTP fails | The device falls back to AutoInstall, which looks for a configuration file |

A reused device has a startup configuration, so ZTP does not start. Return it to the factory state first: erase the startup configuration and reload.

> **Exam trap.** Typing on the console during the boot stops the automatic process, and entering enable mode stops the discovery. A technician who "just checks" the console can be the reason why the device was not provisioned.

> **Exam trap.** ZTP expects a **Python script**. A bootfile that points to a plain IOS configuration belongs to AutoInstall, the older method.

<!-- section: dhcp-options | objectives: 2.5.1 -->
## DHCP server configuration

| Option | Content | Used by |
| --- | --- | --- |
| 67 (DHCPv4 bootfile name) | Path of the script on the server, or the full HTTP URL | ZTP |
| 150 (DHCPv4) | IP addresses of the TFTP or HTTP servers; optional | ZTP |
| Bootfile URL (DHCPv6) | Full URL of the script, `http://` or `tftp://` | ZTP |
| 143 (DHCPv4), 136 (DHCPv6) | URIs of the bootstrap servers | **Secure ZTP** |

The same service on an IOS XE DHCP server, first with TFTP, then with HTTP:

```text
ip dhcp pool ZTP-TFTP
 vrf Mgmt-vrf
 network 192.0.2.0 255.255.255.0
 default-router 192.0.2.1
 option 150 ip 192.0.2.50
 option 67 ascii /ztp/day0.py
!
ip dhcp pool ZTP-HTTP
 vrf Mgmt-vrf
 network 198.51.100.0 255.255.255.0
 default-router 198.51.100.1
 option 67 ascii http://203.0.113.50:8000/ztp/day0.py
```

With TFTP, option 150 gives the server and option 67 the path. With HTTP, option 67 contains the whole URL and option 150 is not needed. The `vrf` line is present because this server receives the requests on its own management interface. On an ISC DHCP server, the equivalent of the last line is `option bootfile-name "http://203.0.113.50:8000/ztp/day0.py";`.

The default gateway matters: the new device has no other route to reach a script server in another subnet. The DHCP server itself must be on the same network as the new device, according to Cisco's guide.

The device also identifies itself in its DHCP requests: product ID in option 124, serial number or MAC address in option 61. A DHCP server can use them to return a different script to each model or device.

> **Exam trap.** Option 43 is the vendor option used by Plug and Play to find a controller. In a ZTP question, the script location is option **67**; options **143** and **136** mean Secure ZTP.

<!-- section: python-script | objectives: 2.5.1 -->
## Writing the Day-0 script

One script serves every device. It reads the serial number, checks the software version, fetches the configuration of that serial number, applies it and saves it:

```python
import re
from urllib.request import urlopen

import cli

SERVER = "http://203.0.113.50:8000/ztp"
TARGET = "17.18.01"
IMAGE = f"{SERVER}/cat9k_iosxe.{TARGET}.SPA.bin"


def find(pattern, text):
    match = re.search(pattern, text)
    if match is None:
        raise RuntimeError(f"pattern not found: {pattern}")
    return match.group(1)


def main():
    version_output = cli.execute("show version")
    serial = find(r"Processor board ID (\S+)", version_output)
    version = find(r"Cisco IOS XE Software, Version (\S+)", version_output)
    print(f"*** Day 0: serial {serial}, version {version} ***")

    if version != TARGET:
        print("*** Installing the target image, the device will reload ***")
        cli.executep(f"install add file {IMAGE} activate commit prompt-level none")
        return

    with urlopen(f"{SERVER}/configs/{serial}.cfg", timeout=30) as response:
        config = response.read().decode()
    cli.configure(config)
    cli.execute("write memory")
    print("*** Day 0 complete ***")


main()
```

The order is deliberate. If the version is wrong, the script installs the image and **saves nothing**. After the reload the device still has no startup configuration, so ZTP starts again, and this time the version test passes. Saving the configuration before the upgrade would end ZTP for good at the first reload.

| Function of the `cli` module | Use | Result |
| --- | --- | --- |
| `cli.execute(command)` | **One** exec command | Returns the text |
| `cli.cli(command)` | Exec or configuration commands, separated by ` ; ` | Returns the text of `show` commands, an empty string for configuration |
| `cli.configure(commands)` | Configuration lines: a list, or one multi-line string | Returns a list with one `ConfigResult` per line; a syntax error raises an exception (`CLISyntaxError`) |
| `cli.executep`, `cli.clip`, `cli.configurep` | Same work | **Prints** the result and returns `None` |

Four rules for Day-0 scripts:

- **Python 3.** Guest Shell in 17.18.1 has Python 3.9. Older scripts, written with `print "text"`, stop with a syntax error before their first line runs.
- **Standard library first.** A new device may not reach a package repository.
- **Print each step.** The output appears on the console, and it is the only trace if the device never becomes reachable.
- **Configuration content.** Give the device what the next tool needs: hostname, management address and route, local user, SSH, and `netconf-yang` or `restconf`. Ansible, ncclient or RESTCONF then manage it from Day 1.

> **Exam trap.** `version = cli.executep("show version")` displays the right text on the console, but `version` is `None`, and the regular expression fails. Functions ending in `p` print; use `execute` to process the output.

> **Exam trap.** Commands sent through the `cli` module change the **running** configuration. Without `write memory`, the device works until its first reload, then starts ZTP again.

<!-- section: verification | objectives: 2.5.1 -->
## Reading the boot log

A successful ZTP run on the console, simplified:

```text
No startup-config, starting autoinstall/pnp/ztp...
Autoinstall will terminate if any input is detected on console
Acquired IPv4 address 192.0.2.101 on Interface GigabitEthernet0/0
Received following DHCPv4 options:
        bootfile         : /ztp/day0.py
        tftp-server-ip   : 192.0.2.50
Attempting bootfile tftp://192.0.2.50/ztp/day0.py
Guestshell enabled successfully
*** Day 0: serial FOC0000X0AA, version 17.18.01 ***
*** Day 0 complete ***
Script execution success!
```

Find the last line that appeared, and look at the next step:

| Last sign | Probable cause |
| --- | --- |
| Setup dialog, or a prompt with an existing hostname | A startup configuration exists, or somebody used the console |
| No address acquired | DHCP scope, no DHCP server on this network, wrong VLAN, or unsupported port |
| Address, but no `bootfile` in the options | Option 67 missing from the pool |
| `Attempting bootfile`, then nothing | Wrong path, server down, or no route to it: check option 150 and the gateway |
| Guest Shell does not start | Not enough flash space or memory |
| Script output, then a Python error | Python 2 syntax, unknown serial number, missing configuration file, invalid command |

After provisioning, check from the management station: SSH or NETCONF answers, the hostname is right, `show startup-config` is not empty, and `show version` displays the target release. An Ansible play that runs `ios_facts` on the new inventory automates this check.

<!-- section: secure-ztp | objectives: 2.5.1 -->
## Secure ZTP

Classic ZTP trusts the network. Any DHCP server on the segment can give a new device a script, which then runs with full rights; the download is not encrypted, and the server does not know which device is asking. **Secure ZTP** (RFC 8572, since IOS XE 17.11.1) closes these gaps. It is enabled by default, cannot be disabled, and coexists with classic ZTP: the DHCP option received decides which one runs.

1. The device receives the URIs of the bootstrap servers in option 143 or 136.
2. It opens an **HTTPS** session with the bootstrap server, a RESTCONF server, and presents its **SUDI** certificate, installed by Cisco. The server now knows the genuine serial number.
3. It requests its data with `POST` and the `get-bootstrapping-data` RPC.
4. The server returns **redirect** information (other servers to contact) or **onboarding** information (image, scripts, configuration).
5. The device verifies the signatures, installs the image if needed, then runs the pre-configuration script, applies the configuration and runs the post-configuration script.
6. It reports its progress to the server, if that server is trusted.

| Artifact in signed data | What it proves |
| --- | --- |
| Ownership voucher | Signed by the Cisco MASA service, checked with the trust anchor in the device: this serial number belongs to the owner of this domain certificate |
| Owner certificate | Checked with the domain certificate pinned in the voucher |
| Conveyed information | The redirect or onboarding data itself, signed by the owner |

So the device authenticates to the server with SUDI, and the data authenticates to the device with the voucher chain. If the server certificate cannot be verified, the device still connects but marks the server as **untrusted**: it accepts **signed** data from it, or unsigned redirect information, never unsigned onboarding data.

In the onboarding information, the image comes with its version, URLs and hash. If the running version is different, **even newer**, the device installs the requested image, reloads and starts the process again. The configuration is in CLI or NETCONF `edit-config` format, and the scripts are Python only. If Secure ZTP fails, the device repeats it until it succeeds or a user interrupts it.

> **Exam trap.** HTTPS alone does not make classic ZTP "Secure ZTP". The defining elements are options 143 or 136, the SUDI certificate, and the ownership voucher obtained from Cisco MASA.

<!-- section: choosing | objectives: 2.5.1 -->
## Choosing a Day-0 method

| Requirement | Method |
| --- | --- |
| No controller, trusted staging network, full freedom in the script | ZTP with option 67 |
| No controller, devices installed on networks you do not control, proof of ownership | Secure ZTP with option 143 or 136 |
| Catalyst Center manages the site and assigns templates and images | Plug and Play |
| Old devices without Guest Shell | AutoInstall with a configuration file |

**iPXE** solves an earlier problem: loading the software image itself from the network. The bootloader sends DHCP requests through the management port and downloads the boot file named in the reply, over HTTP, FTP or TFTP. It is configured on a device in advance, and it applies no configuration:

| Command | If no DHCP server answers |
| --- | --- |
| `boot ipxe forever switch 1` | Repeats the requests until a valid reply arrives, and never starts from the local image |
| `boot ipxe timeout 200 switch 1` | Starts from the local device after 200 seconds |
| `default boot ipxe` or `no boot ipxe` | Default mode: starts from the local device, without iPXE |

Whichever method you choose, keep Day 0 small. The first configuration only makes the device reachable and identifiable; the full configuration comes from the tools of the previous chapters, which can check, repeat and roll back. With classic ZTP, assume that anyone on the staging network can read the files: use a dedicated VLAN, put no permanent password in the script or in the configuration files, and replace the Day-0 credentials at the first Ansible run.

> **Exam tip.** In "put the steps in order" items: no startup configuration, DHCP with option 67, script downloaded, script executed in Guest Shell, configuration saved, device managed by the Day-1 tools.

<!-- section: key-points -->
## Key points

- ZTP starts automatically when there is no startup configuration; console input interrupts it.
- Option 67 gives the script path or full URL; option 150 gives the TFTP or HTTP server addresses; DHCPv6 uses the bootfile URL.
- The script is Python 3, runs in Guest Shell and uses `cli.execute` (returns text), `cli.configure` (configuration lines) and the `p` variants (print only).
- Identify the device by serial number, upgrade before saving anything, then configure and run `write memory`.
- Read the boot log step by step: address, options, download, Guest Shell, script output.
- Secure ZTP: options 143 or 136, HTTPS to a RESTCONF bootstrap server, SUDI certificate, ownership voucher from Cisco MASA, owner certificate, signed conveyed information.
- ZTP needs only DHCP and a file server; Plug and Play needs a controller.
