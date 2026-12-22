With a controller, Day-0 provisioning stops being a script that each device downloads: the device finds its controller, proves its identity, and receives the image and configuration that somebody planned for its serial number. Topic 3.1 asks you to construct that solution for three platforms: Catalyst Center with **Plug and Play (PnP)**, Catalyst SD-WAN Manager with WAN Edge onboarding, and the Meraki dashboard with claiming. The calls below assume a client that is already authenticated; authentication is in chapter 32, ZTP without a controller in chapter 25.

<!-- section: compare-day-0 | objectives: 3.1.1 -->
## Four ways to reach Day 1

| | ZTP | Catalyst Center PnP | SD-WAN onboarding | Meraki |
| --- | --- | --- | --- | --- |
| How the device finds its source | DHCP option 67: script URL | DHCP option 43, then DNS, then the cloud | PnP or ZTP cloud service, or a bootstrap file | Built in: the Meraki cloud |
| What runs on the device | Python in Guest Shell | PnP agent | PnP agent, then control connections | Meraki firmware |
| Identity prepared in advance | Not needed | Serial number and product ID | Chassis and serial numbers in the WAN Edge list | Order number or serial |
| Intended configuration | The script | Site, image, onboarding template | Configuration group or device template | Network settings or configuration template |
| Result | Configured device | Device in inventory, assigned to a site | Device in the overlay | Device in a network |

The pattern is the same for the three controllers: **register the identity, prepare the configuration, associate the two, then wait for the device**. The API calls can all be made before the hardware is unpacked.

> **Exam trap.** Option **67** with a script URL is ZTP. Option **43** with a string that starts with `5A1N` is Plug and Play. A PnP agent does not use the Python script of a ZTP server.

<!-- section: pnp-discovery | objectives: 3.1.1 -->
## Catalyst Center: how the PnP agent finds the controller

A device without startup configuration starts its PnP agent, which tries in order:

1. **DHCP option 43** from the DHCP server. The device identifies itself with option 60, `ciscopnp`.
2. **DNS**: it resolves `pnpserver` in the domain received from DHCP, for example `pnpserver.example.com`.
3. **Plug and Play Connect**, the Cisco cloud service at `devicehelper.cisco.com`, which redirects it to the controller of your Smart Account.

```text
ip dhcp pool PNP
 network 192.0.2.0 255.255.255.0
 default-router 192.0.2.1
 option 43 ascii "5A1N;B2;K4;I198.51.100.20;J80;"
```

| Field | Meaning |
| --- | --- |
| `5A1N` | PnP option, active |
| `B2` | Address type: `B1` host name, `B2` IPv4, `B3` IPv6 |
| `K4` | Transport: `K4` HTTP, `K5` HTTPS |
| `I...` | Address of Catalyst Center (the virtual IP address of a cluster) |
| `J80` | Port |

Three prerequisites cause most failures:

- The Catalyst Center certificate must contain, in its **subject alternative name**, the address or name that the device uses. With DNS discovery, that is `pnpserver.` followed by the DHCP domain, for each domain.
- If the management VLAN is not VLAN 1, configure `pnp startup-vlan 50` on the **upstream** switch, which announces the VLAN to the new device.
- The device must be in factory state. On a used one, `pnpa service reset` erases the configuration and restarts the process. `show pnp profile` shows the profile and its failure counters.

<!-- section: pnp-workflow | objectives: 3.1.1 -->
## Catalyst Center: planning and claiming through the API

| Step | Call (prefix `/dna/intent/api/v1`) | You keep |
| --- | --- | --- |
| Find the site | `GET /sites?nameHierarchy=Global/Lyon/Branch-12` | Site `id` |
| Create the Day-0 template in the project **Onboarding Configuration** | `POST /template-programmer/project/{projectId}/template` | Template ID, from the task |
| Commit it | `POST /template-programmer/template/version` | |
| Link the template to the site | Network profile, assigned to the site | |
| Register the device | `POST /onboarding/pnp-device/import` | Device `id` |
| Preview (optional) | `POST /onboarding/pnp-device/site-config-preview` | Rendered configuration |
| Claim | `POST /onboarding/pnp-device/site-claim` | |
| Follow | `GET /onboarding/pnp-device?serialNumber=...` | `state` |

The import body is a JSON **array**, even for one device. The claim joins the four identifiers:

```python
API = "https://catalyst.example.com/dna/intent/api/v1"


def call(session, method, path, **kwargs):
    response = session.request(method, f"{API}{path}", timeout=60, **kwargs)
    response.raise_for_status()
    return response.json()


def register(session, serial, pid, hostname):
    known = call(session, "GET", "/onboarding/pnp-device",
                 params={"serialNumber": serial})
    if known:
        return known[0]["id"]
    body = [{"deviceInfo": {"serialNumber": serial, "pid": pid,
                            "hostname": hostname}}]
    result = call(session, "POST", "/onboarding/pnp-device/import", json=body)
    if not result.get("successList"):
        raise RuntimeError(f"{serial} was not imported: {result}")
    return result["successList"][0]["id"]


def claim(session, device_id, site_id, image_id, template_id, hostname):
    body = {
        "deviceId": device_id,
        "siteId": site_id,
        "type": "Default",
        "hostname": hostname,
        "imageInfo": {"imageId": image_id, "skip": False},
        "configInfo": {
            "configId": template_id,
            "configParameters": [{"key": "HOSTNAME", "value": hostname}],
        },
    }
    return call(session, "POST", "/onboarding/pnp-device/site-claim", json=body)
```

- `type` is `Default` for a standalone switch or router; other values include `StackSwitch`, `AccessPoint` (with `rfProfile`) and `CatalystWLC`.
- `configParameters` supplies the template variables. The keys must match the variable names in the template.
- Reading the device first makes the script **idempotent**: a second run finds the record instead of importing the serial number again.
- In each record, `id` is at the top level, but `serialNumber`, `pid` and `state` are inside `deviceInfo`.

| State | Meaning | Action |
| --- | --- | --- |
| Unclaimed | The device contacted Catalyst Center, or was imported, without a plan | Claim it |
| Planned | Claimed before its first contact | Connect the device |
| Onboarding | The workflow is running | Wait |
| Provisioned | Finished; the device is in the inventory | Continue with Day-N templates |
| Error | A step failed | Read the history, correct, then **reset**: the device returns to *Unclaimed* |

After the claim, Catalyst Center upgrades the image if necessary, sends the system configuration (credentials, SSHv2), applies the onboarding template, and adds the device to the inventory.

> **Exam trap.** A Day-0 template must be in the **Onboarding Configuration** project and **committed**. A saved but uncommitted template is not offered to the claim. The onboarding template also cannot contain interactive commands.

> **Exam trap.** The PnP list starts at `offset=0` and returns a bare array. Most other Catalyst Center lists start at `offset=1` and wrap the data in `response`. Reusing the same pagination function skips or repeats a record.

<!-- section: sdwan-onboarding | objectives: 3.1.1 -->
## SD-WAN Manager: WAN Edge onboarding

A WAN Edge router joins the overlay only if the controllers know its **chassis number and serial number**. All paths start with `/dataservice`.

| Step | Call | Notes |
| --- | --- | --- |
| Load the WAN Edge list | `POST /system/device/smartaccount/sync`, or `POST /system/device/fileupload` with the `.viptela` file | The sync is asynchronous |
| Send the list to the controllers | `POST /certificate/vedge/list?action=push` | Without it, the Validator and Controllers refuse the device |
| Read the devices | `GET /system/device/vedges` | Gives the `uuid` |
| Associate a configuration group | `POST /v1/config-group/{id}/device/associate` | |
| Give the device values | `PUT /v1/config-group/{id}/device/variables` | One object per device |
| Deploy | `POST /v1/config-group/{id}/device/deploy` | Returns `parentTaskId` |
| Bootstrap file, if needed | `GET /system/device/bootstrap/device/{uuid}` | Software devices, or sites without ZTP |

Associating, giving values and deploying take three short bodies:

```python
MANAGER = "https://manager.example.com/dataservice"


def onboard_edge(session, group_id, uuid, values):
    base = f"{MANAGER}/v1/config-group/{group_id}/device"
    device = {"devices": [{"id": uuid}]}
    variables = {
        "solution": "sdwan",
        "devices": [{
            "device-id": uuid,
            "variables": [{"name": k, "value": v} for k, v in values.items()],
        }],
    }
    session.post(f"{base}/associate", json=device, timeout=60).raise_for_status()
    session.put(f"{base}/variables", json=variables, timeout=60).raise_for_status()
    response = session.post(f"{base}/deploy", json=device, timeout=60)
    response.raise_for_status()
    return response.json()["parentTaskId"]
```

Follow the returned task with `GET /device/action/status/{id}`.

How the router then reaches the overlay depends on its type:

| Router | Method |
| --- | --- |
| Hardware, DHCP and Internet on the WAN port | **PnP Connect**: `devicehelper.cisco.com` redirects it to the Validator defined in the controller profile of the Smart Account |
| Hardware without DHCP on the WAN | Bootstrap file `ciscosdwan.cfg` on bootflash or USB. It contains the UUID, but no one-time password |
| Virtual (Catalyst 8000V) | Bootstrap `ciscosdwan_cloud_init.cfg` with UUID, one-time password, organization name and Validator address |

An exception exists without DHCP: ISR 1000, ISR 4000, Catalyst 8200 and 8300 routers can **detect their IP address** from the ARP packets of the provider router, then continue with PnP. This works on `GigabitEthernet0/0/0` only, on a /30 link.

The Validator authenticates the device, then gives it the addresses of SD-WAN Manager and the Controllers. SD-WAN Manager finally sends the configuration prepared for that UUID.

> **Exam trap.** The router reaches the Validator but never appears in the overlay: check that its serial number is **valid** in the list and that the list was **sent to the controllers**, before you look at the configuration group.

<!-- section: meraki-onboarding | objectives: 3.1.1 -->
## Meraki: claim, network, template

A Meraki device needs no discovery option: at its first Internet connection, it contacts the cloud and downloads the configuration of the network that contains it. The Day-0 work is therefore entirely in the dashboard.

| Step | API operation | SDK method |
| --- | --- | --- |
| Claim an order into the inventory | `POST /organizations/{organizationId}/inventory/claim` | `organizations.claimIntoOrganizationInventory` |
| Create the network | `POST /organizations/{organizationId}/networks` | `organizations.createOrganizationNetwork` |
| Add devices to the network | `POST /networks/{networkId}/devices/claim` | `networks.claimNetworkDevices` |
| Bind it to a template | `POST /networks/{networkId}/bind` | `networks.bindNetwork` |
| Name and locate each device | `PUT /devices/{serial}` | `devices.updateDevice` |

```python
import meraki

dashboard = meraki.DashboardAPI(suppress_logging=True)


def open_branch(org_id, template_id, name, devices):
    network = dashboard.organizations.createOrganizationNetwork(
        org_id, name, ["appliance", "switch", "wireless"],
        timeZone="Europe/Paris", tags=["branch"])
    dashboard.networks.claimNetworkDevices(network["id"], list(devices))
    dashboard.networks.bindNetwork(network["id"], template_id, autoBind=True)
    for serial, hostname in devices.items():
        dashboard.devices.updateDevice(serial, name=hostname)
    return network["id"]
```

- `autoBind=True` binds the switches to the switch profiles of the template. The default is **false**: the network is bound, but its switches have no profile. The option needs at least one switch profile, and at most one per switch model.
- Add the switches **before** you bind with `autoBind`: this is the order that Meraki documents.
- After the claim, requests about a device can fail for a few minutes. Retry `updateDevice` instead of stopping the script.
- A bound network inherits the template. Port changes made locally are kept as overrides, so a later change in the template does not reach those ports.

> **Exam trap.** `inventory/claim` puts devices in the **organization** only: they have no network and receive no configuration. `networks/{networkId}/devices/claim` places them in a **network**.

<!-- section: day-0-troubleshooting | objectives: 3.1.1 -->
## Which step failed?

| Symptom | Probable cause |
| --- | --- |
| Device absent from the PnP list | Option 43 string, DNS record, certificate name, or a device that is not in factory state |
| Stays *Unclaimed* | Imported or discovered, never claimed |
| *Error* during configuration | Template variable without a value, or interactive command; preview, correct, reset |
| WAN Edge without control connections | Serial number not valid, list not sent, wrong organization name |
| WAN Edge connected, not configured | Configuration group not deployed, or a variable without a value |
| Meraki device online, no settings | Claimed in the inventory, not in a network |

> **Exam tip.** Keep Day 0 small: reachability, identity, credentials, image. Send the rest as Day-N configuration, when the device is managed and each change can be verified and repeated.

<!-- section: key-points -->
## Key points

- Same pattern everywhere: register the identity, prepare the configuration, associate, wait.
- PnP discovery: option 43, then `pnpserver` in the DHCP domain, then Plug and Play Connect. `K4` is HTTP, `K5` HTTPS.
- Catalyst Center: import (array), `site-claim` with device, site, image and template IDs; states Unclaimed, Planned, Onboarding, Provisioned, Error.
- Day-0 templates: project Onboarding Configuration, committed, no interactive commands.
- SD-WAN: WAN Edge list, send to controllers, associate, variables, deploy, follow the task; bootstrap file without PnP.
- Meraki: inventory claim is not a network claim; create the network, add the devices, then bind it to the template with `autoBind` (false by default).
