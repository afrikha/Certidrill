Topic 3.2 asks you to construct a Day-0 solution with PowerOn Auto Provisioning (POAP): a new Nexus 9000 leaves its box, boots, and ends with the right image and the right configuration without a console session. The exam shows a DHCP entry, a script extract, a file listing or a boot log, and asks which piece is missing or what happens next. Facts come from the POAP chapter of the NX-OS 10.6(x) Fundamentals Configuration Guide; script details come from the reference Python script that Cisco publishes.

<!-- section: boot-sequence | objectives: 3.2.1 -->
## What happens from power-up to production

POAP starts when the switch finds **no startup configuration**. It is enabled by default and needs no license.

1. **Power-up.** The preinstalled image boots. A console prompt offers to abort POAP and go to the normal setup; no answer is needed to continue.
2. **USB discovery.** The switch looks for the script, the configuration and the images on a USB device. If the script is there, no DHCP or file server is needed.
3. **DHCP discovery.** Otherwise it sends DHCP requests on mgmt0 and on the front-panel ports, with its serial number as client identifier. Among valid offers, the first to arrive is used.
4. **Script execution.** The switch downloads the script, checks its MD5 line and runs it. The script fetches the image and the configuration. The configuration is **not applied yet**.
5. **Post-installation reload.** The switch reboots on the new image, replays the configuration and copies the running configuration to the startup configuration.

If discovery fails, POAP alternates between USB and DHCP until it succeeds or someone aborts it. If the switch loses connectivity while the script runs, it reloads its original image and boot variables.

The downloaded configuration must contain a user name and a password. POAP locks the console when it ends, so without this user nobody can log in.

> **Exam trap.** The configuration is applied after the reload, not by the script, because the factory image may not know some commands of the target release. A switch that runs the new image with an empty configuration right after the script has therefore not failed: the replay comes next.

| Need | Command |
| --- | --- |
| Run POAP on a switch that was already used | `write erase`, then `reload` |
| Run POAP at each reload, even with a startup configuration | `boot poap enable` (perpetual POAP) |
| Never run POAP | `system no poap`; back with `system poap` or `write erase poap` |
| Check the system-wide setting | `show system poap` |

<!-- section: dhcp-design | objectives: 3.2.1 -->
## Building the DHCP side

The server must give the switch an IP address, a gateway and, if names are used, a DNS server, then say **where the script is** and **what it is called**. Example for ISC DHCP:

```text
default-lease-time 7200;

subnet 192.0.2.0 netmask 255.255.255.0 {
  option routers 192.0.2.1;
  option domain-name-servers 192.0.2.53;
}

host leaf-101 {
  option dhcp-client-identifier "\000FDO00000001";
  fixed-address 192.0.2.101;
  option host-name "LEAF-101";
  option bootfile-name "poap_nexus_script.py";
  option tftp-server-name "http://192.0.2.20";
}
```

| Element | Rule |
| --- | --- |
| Client identifier | The switch sends its **serial number**; the sample in the guide writes it with a leading `\000` |
| Lease | At least 3600 seconds, otherwise POAP does not complete the DHCP exchange |
| Option 66 `tftp-server-name`, option 67 `bootfile-name` | Script server and script name for IPv4 |
| Option 66 with the prefix `http://` | Script downloaded over HTTP instead of TFTP |
| Option 77 (DHCPv4), option 15 (DHCPv6) | User class `Cisco-POAP` sent by the switch: the server can recognize a POAP client |
| Option 43 (IPv4), option 17 (IPv6) | Secure POAP, see the last section |

An HTTP server can also recognize the switch. From release 10.2(1), its GET requests carry headers such as `X-Vendor-ModelName`, `X-Vendor-Serial` and `X-Vendor-SoftwareVersion`.

DHCP servers and file servers can be the same machine. The switch may use mgmt0 or an in-band port; the guide recommends the management port when a front-panel port receives heavy traffic, because the DHCP exchange can fail there. On vPC links towards a new switch, use LACP rather than static port channels, with `no lacp suspend-individual` on the neighboring Nexus: otherwise the new switch may attract traffic before it is ready.

> **Exam trap.** Two protocols, two settings. DHCP decides how the **script** is downloaded (TFTP or HTTP). The `transfer_protocol` option inside the script decides how the **image and configuration** are copied (`scp` by default). A switch that gets the script but no image points to the script options or the file server account, not to DHCP.

<!-- section: script-options | objectives: 3.2.1 -->
## Adapting the reference script

You normally edit only the `options` dictionary:

```python
options = {
   "username": "poap",
   "password": "<password>",
   "hostname": "192.0.2.20",
   "transfer_protocol": "scp",
   "mode": "serial_number",
   "config_path": "/srv/poap/configs/",
   "target_image_path": "/srv/poap/images/",
   "target_system_image": "nxos64-cs.10.6.4.M.bin",
}
```

`username`, `password` and `hostname` (the file server) are required, and so is `target_system_image`, except in `personality` mode. The script rejects an option that it does not know, so a misspelled key stops POAP with "Invalid option detected". The script checks the options before it opens its log file, so look for this message in syslog, on the console.

`mode` decides which configuration file each switch asks for:

| `mode` | File name on the server | Use |
| --- | --- | --- |
| `serial_number` (default) | `conf.FDO00000001` | One file per chassis, known from the delivery note |
| `mac` | `conf_7426CC5C9180.cfg` | One file per MAC address |
| `hostname` | `conf_LEAF-101.cfg` | Name received from DHCP (`option host-name`) |
| `location` | `conf_SPINE-1_Eth1_8.cfg` | CDP neighbor and its port: any spare switch gets the configuration of the **position** |
| `raw` | The name given in the options | Same file for all, for example in a lab |
| `personality` | A tar archive | Restores a saved switch, with its configuration, image and patches |

> **Exam trap.** The serial number pattern is `conf.` followed by the serial number, without `.cfg`. The other generated names use an underscore and end in `.cfg`. A file called `conf_FDO00000001.cfg` is never requested in the default mode.

POAP passes facts to the script through environment variables. The reference script reads, among others, `POAP_SERIAL`, `POAP_PHASE` (`USB` or not), `POAP_VRF`, `POAP_INTF`, `POAP_HOST_NAME` and `POAP_MGMT_MAC`. Your own script can use the same values:

```python
import os

from cli import cli

serial = os.environ["POAP_SERIAL"]
vrf = os.environ["POAP_VRF"]
role = "spine" if serial in ("FDO00000011", "FDO00000012") else "leaf"

cli("terminal dont-ask ; copy http://192.0.2.20/%s.cfg bootflash:day0.cfg vrf %s" % (role, vrf))
cli("copy bootflash:day0.cfg scheduled-config")
```

The last command is the one the reference script uses to hand the configuration to the switch: it is **scheduled** for replay after the reload. The reference script also checks free space (`required_space`, 100,000 KB by default), verifies checksums, and stops with exit code 1 on any error after it has removed the files it downloaded.

<!-- section: checksums | objectives: 3.2.1 -->
## Checksums, the most frequent failure

Two independent checks exist.

| File | Where the checksum is | Who checks |
| --- | --- | --- |
| The script | `#md5sum="..."` line at the top of the script itself | The switch, before it runs the script |
| Configuration, image, personality archive | Companion file, same name plus `.md5`, same directory | The script, unless `disable_md5` is `True` |

The script cannot contain the hash of itself, so the hash is computed on the text **without** the `#md5sum` line. This server-side script refreshes everything after an edit:

```bash
#!/bin/bash
# Run in the root directory of the POAP server after every edit.
set -eu
s=poap_nexus_script.py
sed '/^#md5sum/d' "$s" > "$s.md5"
sed -i "s/^#md5sum=.*/#md5sum=\"$(md5sum "$s.md5" | sed 's/ .*//')\"/" "$s"
for d in configs images; do
  ( cd "$d"
    for f in *; do
      case "$f" in *.md5) ;; *) md5sum "$f" > "$f.md5" ;; esac
    done )
done
sed -n 2p "$s"
```

The last command prints the new line, for example:

```text
#md5sum="efd68e1aa54267f8caca7d4fb2bf6e9d"
```

> **Exam trap.** Changing the password, the image name or even a comment in the script changes its hash. If a script that worked yesterday is refused after a one-word edit, regenerate the `#md5sum` line. If the script runs but aborts on the configuration, the `.md5` file of the **configuration** is missing or older than the file.

<!-- section: software-packages | objectives: 3.2.1 -->
## Licenses, RPMs and certificates

POAPv3 extends the script with `install_path`. Under it, a folder named after the serial number holds `<serial-number>.yaml` (or `.yml`), with its MD5 file unless the check is disabled:

```yaml
Version: 1
Target_image: nxos64-cs.10.6.4.M.bin
License:
  - FDO00000001/FDO00000001_1.lic
RPM:
  - rpms/monitoring-agent-1.0.0.rpm
Trustpoint:
  NXAPI_TP:
    FDO00000001/nxapi.pfx: example-passphrase
```

`Version` is mandatory. Paths are relative to `install_path`, except the image, which stays in `target_image_path` and overrides `target_system_image` for this switch only. Without a YAML file for the serial number, POAP continues and installs no license, RPM or certificate: missing licenses with a correct configuration point here.

<!-- section: secure-poap-troubleshooting | objectives: 3.2.1 -->
## Security and troubleshooting

Classic POAP trusts the first DHCP offer: a rogue server can deliver a hostile script that runs with full rights, and the MD5 line does not help, because an attacker computes it too. Secure POAP downloads the script over **HTTPS** and verifies the server, through a CA list or the server's Cisco SUDI certificate.

| Option 43 suboption (IPv4) | Role |
| --- | --- |
| `poap.version` (code 1) | Mandatory |
| `poap.url` (code 2) | Mandatory: `https://` address of the script |
| `poap.ntp` (code 3) | Time source, useful since certificate validity depends on the clock |
| `poap.ca_list` (code 50) | Address of the CA files |
| `poap.debug` (code 51) | Debug setting |
| `poap.flag` (code 52) | Can skip the validation of the server certificate: avoid it |

For IPv6, option 17 has the same role with other names: `poap_v6.version` (code 1), `poap_v6.url` (code **3**, not 2), `poap_v6.ca_list` (code 50). It has no NTP suboption. Options 66 and 67 can stay as a fallback for switches whose factory image does not support secure POAP. Add DHCP snooping and filters against unknown DHCP servers, and treat the script as a secret: it contains the file server password, so give that account read-only access to one directory.

| Symptom | Look at |
| --- | --- |
| No POAP on a switch without configuration | POAP was aborted, which opens the normal setup dialog, or disabled (`show system poap`) |
| No address received | Relay or VLAN, server scope, lease shorter than 3600 seconds |
| Address received, no script | Options 66 and 67, file name, TFTP or HTTP service |
| Script downloaded, not run | `#md5sum` line |
| Script starts, then aborts | Syslog on the console for an invalid option; log on bootflash for the account, the file name for the `mode`, the `.md5` file, the free space |
| Image installed, configuration incomplete | Commands rejected during the replay |

Logs are written to bootflash as `<date-time>_poap_<PID>_script.log` for the script and `<date-time>_poap_<PID>_init.log` for the process; after an abort, `show tech-support poap` collects the rest.

> **Exam tip.** In "put the steps in order" items: power-up without startup configuration, USB discovery, DHCP discovery, script download and MD5 check, image and configuration download, reload, configuration replay, copy to startup.

<!-- section: key-points -->
## Key points

- POAP needs an empty startup configuration, or `boot poap enable`; USB comes before DHCP.
- DHCP gives address, gateway, script server (option 66) and script name (option 67); client identifier = serial number; lease of 3600 seconds or more.
- Default mode asks for `conf.<serial number>`; `location` follows the CDP neighbor, so it suits replacements.
- Recompute the `#md5sum` line after every edit of the script; give each image and configuration its `.md5` file.
- The configuration is scheduled by the script and replayed after the reload on the new image.
- DHCP options choose the script transport, `transfer_protocol` chooses the one of images and configurations.
- Secure POAP: option 43 (IPv4) or 17 (IPv6), HTTPS, server certificate verified.
