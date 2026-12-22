Upgrading software by hand means copying a file, checking it, changing a boot variable and reloading, one device at a time. A controller does the same work from a repository, for many devices, with checks before and after. Topic 4.3 asks you to implement it: choose the right operations, in the right order, and read the result for each device. The three controllers use different words for the same steps, and the exam plays on those differences. This chapter uses the APIs of Catalyst Center 3.1.6 and Catalyst SD-WAN Manager 26.2, and Meraki Dashboard API v1.

<!-- section: common-model | objectives: 4.3.1 -->
## One process, three vocabularies

| Step | Catalyst Center | SD-WAN Manager | Meraki dashboard |
| --- | --- | --- | --- |
| Get the image | Import from Cisco.com, a URL or a file | Add it to the software repository, or point to a remote server | Nothing to do: Meraki hosts the firmware |
| Declare the target | **Golden** image per product, site and role | Version chosen in each job | Target version per **network** and product type |
| Copy to the device | **Distribute** | **Install** without reboot | Handled by Meraki |
| Run the new image | **Activate** (reload) | **Activate** (change partition, reload) | At the scheduled time |
| Go back | Activate another image | Activate the earlier installed version | **Rollback** |
| Follow | Task, then image updates per device | Job identifier | Upgrade status per device |

Copying is long but harmless. Activation is short but interrupts traffic. Good automation separates the two: distribute during the day, activate in the maintenance window.

> **Exam trap.** "Distributed" isn't "upgraded". After a distribution, the device has the file and still runs the old image. If the question says that the job succeeded and `show version` didn't change, the activation is missing.

<!-- section: catalyst-center-repository | objectives: 4.3.1 -->
## Catalyst Center: repository, golden image and compliance

Catalyst Center calls the feature software image management (SWIM). All the paths below start with `/dna/intent/api/v1`.

| Order | Call | Purpose |
| --- | --- | --- |
| 1 | `POST /images/ccoSync` | Refresh the list of images from Cisco.com |
| 2 | `POST /images/{id}/download`, or `POST /image/importation/source/url` | Import an image into the repository |
| 3 | `GET /images?imported=true` | Find the image `id`; check that `integrityStatus` is `VERIFIED` |
| 4 | `GET /siteWiseProductNames?siteId=...` | Find the `productNameOrdinal` of the device type |
| 5 | `POST /images/{id}/sites/{siteId}/tagGolden` | Tag the image as golden |
| 6 | `GET /networkDeviceImages?networkDeviceImageStatus=OUTDATED` | List the devices that don't run the golden image |

The golden tag is a statement of intent. It moves no file and reloads nothing: it only lets Catalyst Center decide whether a device is `UP_TO_DATE` or `OUTDATED`. The same comparison feeds the `IMAGE` type of the compliance API. The tag depends on the product, and optionally on the **device role** (`ACCESS`, `DISTRIBUTION`, `CORE`, `BORDER ROUTER`, `UNKNOWN`) or on device tags. Sites lower in the hierarchy inherit it.

A software maintenance update (SMU) can be golden only if its base image is golden, with the same scope: a base image tagged for the `ACCESS` role accepts add-ons tagged for `ACCESS` only.

> **Exam tip.** Recent versions of the Catalyst Center interface say **standard** image where the API and the exam vocabulary say **golden**. They are the same thing.

<!-- section: catalyst-center-upgrade | objectives: 4.3.1 -->
## Catalyst Center: check, distribute, activate

| Call | Effect |
| --- | --- |
| `POST /networkDeviceImages/{id}/readinessChecks` | Runs the prechecks on one device: free flash, file transfer over HTTPS or SCP, startup configuration, time |
| `POST /networkDeviceImages/distribute/bulk` | Copies the images listed in `distributedImages`, nothing more |
| `POST /networkDeviceImages/activate/bulk` | Distributes **and** activates the images listed in `installedImages` |
| `GET /networkDeviceImageUpdates?parentId={taskId}` | One record per device: `type` (`DISTRIBUTION` or `ACTIVATE`) and `status` |
| `GET /networkDeviceImages/validationResults` | Results of the pre- and post-validations |

In the body, `id` is the device, and the identifier inside `installedImages` is the image. This function upgrades every outdated device of a list; `api` is the SDK client of chapter 32:

```python
import time

swim = api.software_image_management_swim


def every(call, **filters):
    found, offset = [], 1
    while True:
        page = call(offset=offset, limit=500, **filters).response
        found += page
        if len(page) < 500:
            return found
        offset += 500


def follow(task_id, kind, timeout=7200):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        updates = every(swim.get_network_device_image_updates,
                        parent_id=task_id)
        mine = [u for u in updates if u.type == kind]
        if mine and all(u.status in ("SUCCESS", "FAILURE") for u in mine):
            return {u.networkDeviceId: u.status for u in mine}
        time.sleep(60)
    raise TimeoutError(f"{kind} {task_id} not finished")


def upgrade(image_id, wanted_ids):
    outdated = every(swim.get_the_list_of_network_devices_with_image_details,
                     network_device_image_status="OUTDATED")
    targets = [d.id for d in outdated if d.id in wanted_ids]
    copy = swim.bulk_distribute_images_on_network_devices(payload=[
        {"id": dev, "distributedImages": [{"id": image_id}]} for dev in targets])
    copied = follow(copy.response.taskId, "DISTRIBUTION")

    ready = [dev for dev, status in copied.items() if status == "SUCCESS"]
    run = swim.bulk_update_images_on_network_devices(payload=[
        {"id": dev, "installedImages": [{"id": image_id}]} for dev in ready])
    return follow(run.response.taskId, "ACTIVATE")
```

Both lists return at most **500** records per page, and `offset` starts at 1. Without `every`, the script would forget the devices of the next pages. One device can fail while the others succeed, so the script activates only the devices that received the image, and returns a status per device. In production, put the distribution and the activation in two separate jobs.

Custom checks are possible: `POST /networkDeviceImages/validations` stores show commands to run as `PRE_VALIDATION` or `POST_VALIDATION` of a distribution or an activation. Pass their identifiers in `networkValidationIds`. The `compatibleFeatures` list enables options such as in-service software upgrade (ISSU) on devices that support it.

An older set of calls still works and appears in many scripts:

| Older call | Body |
| --- | --- |
| `POST /image/importation/golden` | `imageId`, `siteId` (`-1` for Global), `deviceRole`, `deviceFamilyIdentifier` |
| `POST /image/distribution` | List of `deviceUuid`, `imageUuid` |
| `POST /image/activation/device` | List of `deviceUuid`, `imageUuidList`, `distributeIfNeeded` |

> **Exam trap.** After the activation, **only** the images listed in `installedImages` run on the device. To add an SMU, list the base image and the SMU together.

> **Exam trap.** The older activation call copies a missing image only when `distributeIfNeeded` is `true`. In the newer one, `installedImages` always includes the distribution.

With Ansible, `cisco.dnac.swim_workflow_manager` covers the same steps with four blocks in `config`: `import_image_details`, `tagging_details`, `image_distribution_details` and `image_activation_details`. The `cisco.dnac` collection is deprecated in favour of `cisco.catalystcenter`.

```yaml
config:
  - tagging_details:
      image_name: cat9k_iosxe.17.18.02.SPA.bin
      device_role: ACCESS
      device_image_family_name: Cisco Catalyst 9300 Switch
      site_name: Global/Europe/Paris
      tagging: true
    image_distribution_details:
      image_name: cat9k_iosxe.17.18.02.SPA.bin
      site_name: Global/Europe/Paris
      device_role: ACCESS
```

This task tags and distributes. No device reloads, because there is no `image_activation_details` block.

<!-- section: sdwan-manager | objectives: 4.3.1 -->
## SD-WAN Manager: install, then change partition

SD-WAN Manager keeps the images in its software repository, or registers a remote server from which the devices download. An SD-WAN device can hold several installed versions, and one of them is active. All the paths start with `/dataservice`.

| Call | Effect |
| --- | --- |
| `GET /device/action/software` | Images in the repository |
| `POST /device/action/install` | Installs a version; `reboot` decides if the device also activates it |
| `POST /device/action/changepartition` | Activates a version that is already installed: the device reboots on it |
| `POST /device/action/defaultpartition` | Makes a version the default one |
| `POST /device/action/removepartition` | Removes an installed version |
| `GET /device/action/status/{id}` | Progress and result of the job |

```json
{
  "action": "install",
  "input": {
    "vEdgeVPN": 0,
    "vSmartVPN": 0,
    "data": [{"family": "c8000v", "version": "17.18.02.0.1234"}],
    "versionType": "vmanage",
    "reboot": false,
    "sync": true
  },
  "devices": [
    {"deviceIP": "10.255.0.11", "deviceId": "C8K-1A2B3C4D-0000-0000-0000-000000000011"}
  ],
  "deviceType": "vedge"
}
```

With `"reboot": false`, the image is installed and the device keeps running its current version. In the window, activate it:

```python
def activate(manager, devices, version):
    job = manager.call("POST", "/device/action/changepartition", json={
        "action": "changepartition",
        "devices": [{"version": version, "deviceIP": d["deviceId"],
                     "deviceId": d["uuid"]} for d in devices],
        "deviceType": "vedge"})
    return job["id"]
```

`manager` is the session class of chapter 32, and `devices` comes from `GET /dataservice/device`. There, `deviceId` is the **system IP** and `uuid` the chassis identifier. In the action body, `deviceId` is the **UUID** and `deviceIP` the system IP. Exchanging them is a classic error.

Rules of the platform to respect in a script:

- Upgrade the control components before the edges: Validator, then Controller, then WAN Edge devices. SD-WAN Manager is upgraded separately, and before them: it can't be part of a group upgrade.
- After activation, the device must rebuild its control connection to SD-WAN Manager. If it can't, it returns to its previous image. A device that comes back with the old version points to a control-plane problem.
- If an activation fails, don't activate again: remove the image, install it again, then activate.
- Install accepts only a later release. To go back, activate an earlier version that is still installed.
- Set the default version only when the new release is proven.

<!-- section: meraki | objectives: 4.3.1 -->
## Meraki: schedule a version for a network

Meraki devices download their firmware from the cloud. You don't handle files or devices: you choose a **version** and a **time** for one product type of one **network**.

| Operation | Path |
| --- | --- |
| Current, available and scheduled versions | `GET /networks/{networkId}/firmwareUpgrades` |
| Schedule, move, or set the window | `PUT /networks/{networkId}/firmwareUpgrades` |
| Go back | `POST /networks/{networkId}/firmwareUpgrades/rollbacks` |
| Switches in stages | `POST /networks/{networkId}/firmwareUpgrades/staged/events` |
| History for the organization | `GET /organizations/{organizationId}/firmware/upgrades` |
| State of each device | `GET /organizations/{organizationId}/firmware/upgrades/byDevice` |

```python
def schedule(network_id, product, short_name, when):
    info = dashboard.networks.getNetworkFirmwareUpgrades(network_id)
    versions = info["products"][product]["availableVersions"]
    target = next(v for v in versions if v["shortName"] == short_name)
    return dashboard.networks.updateNetworkFirmwareUpgrades(
        network_id,
        products={product: {"nextUpgrade": {
            "time": when, "toVersion": {"id": target["id"]}}}},
    )


schedule("N_1234", "wireless", "MR 31.1.6", "2027-02-14T02:00:00Z")
```

`toVersion` takes the **id** of the version, not its name, so the script reads `availableVersions` first. If the target isn't in the list, the network may first need an intermediate version (an upgrade barrier). `upgradeWindow`, with `dayOfWeek` and `hourOfDay`, is a different element: it sets the preferred maintenance window of the network, not a target version.

For large switched networks, a **staged** upgrade divides the switches into groups and gives each stage its own `scheduledFor` time. Start with the access layer and end with the core. `POST .../staged/events/defer` postpones all pending stages by one week.

A rollback needs `reasons`, a list of objects with `category` and `comment`; in a combined network, `product` says what to roll back. The dashboard offers it for 14 days after the upgrade.

| Release type | Meaning |
| --- | --- |
| Beta | Early validation, opt-in for each network (`participateInNextBetaRelease`) |
| Generally Available | Ready for production |
| Recommended Release | The most proven version, default for new networks |

> **Exam trap.** A question that asks for the golden image of a Meraki network, or for the image upload before the upgrade, mixes platforms. Meraki has no image repository to fill and no distribution step to call.

<!-- section: key-points -->
## Key points

- Separate the copy (distribute, install) from the interruption (activate), and verify the running version afterwards.
- Catalyst Center: import, tag golden, list `OUTDATED` devices, check readiness, distribute, activate. The golden tag alone changes nothing on the devices.
- `distributedImages` only copies; `installedImages` distributes and activates. Follow each device with `networkDeviceImageUpdates?parentId=`.
- An SMU can be golden only with its base image. The interface now says "standard" for golden.
- SD-WAN Manager: `install` with `reboot` false, then `changepartition`; follow `/device/action/status/{id}`. In the body, `deviceId` is the UUID.
- Meraki: `PUT /networks/{id}/firmwareUpgrades` with `products.<type>.nextUpgrade` and a version `id`; staged events for switches; rollback with `reasons`.
- Report the result for each device: a finished job doesn't mean that every device succeeded.
