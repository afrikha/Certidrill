Chapter 24 used Ansible against IOS XE devices over SSH. With a controller, Ansible no longer talks to the devices at all: it calls a REST API, the controller applies the change, and the playbook must wait for that work to finish. Topic 3.4 asks you to **construct** such a solution. This chapter gives the common design, then the collections for Catalyst Center, Meraki and ISE, the `ansible.builtin.uri` method for SD-WAN Manager, and the differences in idempotency that cause most wrong answers.

<!-- section: execution-model | objectives: 3.4.1 -->
## The execution model with a controller

| Point | IOS XE collection (chapter 24) | Controller collections |
| --- | --- | --- |
| Where the module works | Control node, through a persistent SSH connection to the device | Control node, through HTTPS to the controller |
| `hosts` | The switches | `localhost`, or one host that represents the controller |
| `ansible_connection` | `ansible.netcommon.network_cli` | `local`: no Ansible connection plugin is involved |
| Credentials | `ansible_user`, `ansible_password` | Module parameters or environment variables |
| Python requirement | SSH library | The product's **SDK**, in the right Python environment (see below) |
| Unit of work | Commands on one device | An object of the controller (site, template, network, security group) |

| Product | Collection | SDK to install | Prefix of the connection options |
| --- | --- | --- | --- |
| Catalyst Center | `cisco.dnac`, now **deprecated in favour of `cisco.catalystcenter`** | `dnacentersdk` for `cisco.dnac` | `dnac_` |
| Meraki | `cisco.meraki` | `meraki` | `meraki_` |
| ISE | `cisco.ise` | `ciscoisesdk` | `ise_` |
| SD-WAN Manager | None used here: `ansible.builtin.uri` | None | Not applicable |

The Catalyst Center examples use the documented `cisco.dnac` options; the design is the same with its successor. `cisco.ise` is considered **unmaintained**. Recent versions of the `ansible` package no longer include these two collections: install them with `ansible-galaxy collection install`.

Looping over 200 switches in the inventory with a controller module repeats the same API call 200 times. Write **one** task on `localhost` that receives the list, or add `run_once: true`.

Which Python needs the SDK? Meraki, ISE and `cisco.dnac` resource modules run as **action plugins**: the Python that runs `ansible-playbook` imports the SDK. The `*_workflow_manager` modules run like normal modules, with `ansible_python_interpreter`. The simplest design is one virtual environment for both.

> **Exam trap.** `ModuleNotFoundError` or "SDK is not installed" although `pip install` succeeded: the package is in another Python environment than the one that runs the module. Reinstalling the collection does not help.

<!-- section: shared-options | objectives: 3.4.1 -->
## Connection options, secrets and check mode

`module_defaults` avoids repeating the connection options in every task, and the secrets come from the environment or Ansible Vault:

```yaml
- name: Read the Catalyst Center inventory
  hosts: localhost
  connection: local
  gather_facts: false
  module_defaults:
    cisco.dnac.network_device_info: &dnac
      dnac_host: catc.example.com
      dnac_username: "{{ lookup('ansible.builtin.env', 'DNAC_USERNAME') }}"
      dnac_password: "{{ vault_dnac_password }}"
      dnac_verify: true
      dnac_version: 2.3.7.9
    cisco.dnac.template_workflow_manager: *dnac
  tasks:
    - name: List the first 500 devices
      cisco.dnac.network_device_info:
        offset: 1
        limit: 500
      register: devices
```

| Option | Point to know |
| --- | --- |
| `dnac_version` | API version the SDK must speak. The default depends on the module and is old (2.2.3.3 in `template_workflow_manager`). A value that does not match the controller produces unknown methods or rejected parameters |
| `dnac_verify`, `ise_verify` | True by default. Trust the internal CA; do not disable the check |
| `dnac_api_task_timeout`, `dnac_task_poll_interval` | How long (1200 s) and how often (2 s) a workflow module polls the controller's task |
| `meraki_api_key` | Can come from `MERAKI_DASHBOARD_API_KEY` |
| `meraki_simulate` | Simulates POST, PUT and DELETE calls instead of sending them |
| `ise_uses_api_gateway` | True: everything through port 443. False: the port of each service (9060 for ERS) |

**Check mode is not supported** by the modules that write in these three collections: Ansible skips their tasks. Some `_info` modules support it, such as `network_device_info`, and read normally. `--check` is therefore not a dry run of the change. Alternatives: read with an `_info` module and compare, preview the template, `meraki_simulate: true`, or an unconfirmed Meraki action batch.

> **Exam trap.** An answer that promises a safe preview with `ansible-playbook --check --diff` is right for `cisco.ios.ios_config` and wrong for a controller module.

<!-- section: catalyst-center | objectives: 3.4.1 -->
## Catalyst Center: three families of modules

| Family | Example | Use |
| --- | --- | --- |
| `*_info` | `network_device_info`, `task_info` | Read only, never `changed` |
| Resource modules | One module per API resource | Thin wrapper of one call: you handle IDs and tasks |
| `*_workflow_manager` | `site_`, `inventory_`, `provision_`, `template_`, `swim_`, `pnp_`, `network_compliance_` | Intent in `config`, **names** instead of UUIDs, polls the task, `state: merged` or `deleted` |

Choose a workflow manager whenever one covers the need. This playbook creates a Jinja template and deploys it:

```yaml
    - name: Create or update the VLAN template
      cisco.dnac.template_workflow_manager:
        state: merged
        config_verify: true
        config:
          - configuration_templates:
              project_name: Campus
              template_name: access-vlan
              language: JINJA
              software_type: IOS-XE
              device_types:
                - product_family: Switches and Hubs
              version_description: Add VLAN template
              template_content: !unsafe |
                vlan {{ vlan_id }}
                 name {{ vlan_name }}

    - name: Deploy it to the access switches of one floor
      cisco.dnac.template_workflow_manager:
        state: merged
        config:
          - deploy_template:
              project_name: Campus
              template_name: access-vlan
              force_push: false
              template_parameters:
                - {param_name: vlan_id, param_value: "120"}
                - {param_name: vlan_name, param_value: CAMERAS}
              site_provisioning_details:
                - site_name: Global/Paris/HQ/Floor1
                  device_family: Switches and Hubs
```

- **`!unsafe`** stops Ansible from rendering the braces. Without it, Ansible evaluates `{{ vlan_id }}` itself, and the task fails because the variable is undefined in the play, or stores a template with the value frozen in it.
- **`config_verify: true`** reads the controller again after the change. It proves the state **in Catalyst Center**, not on the switch: add a check on the device or a compliance run.
- Targets are given by site (`site_provisioning_details`) or by device (`device_details` with `device_ips` or `device_hostnames`).

> **Exam trap.** "'vlan_id' is undefined" while creating a controller template is an **Ansible** error, raised before any API call. The fix is `!unsafe` (or a `raw` block), not a default value.

<!-- section: meraki | objectives: 3.4.1 -->
## Meraki: modules named after the API path

The current modules of `cisco.meraki` follow the Dashboard API: `/networks/{networkId}/appliance/vlans` becomes `networks_appliance_vlans`, and parameters keep the API spelling (`networkId`, `applianceIp`). The older `meraki_*` modules, such as `meraki_mx_vlan`, are deprecated.

```yaml
- name: Camera VLAN and ports in the Lyon branch
  hosts: localhost
  connection: local
  gather_facts: false
  vars:
    camera_ports: ["5", "6"]
  tasks:
    - name: VLAN on the security appliance
      cisco.meraki.networks_appliance_vlans:
        state: present
        networkId: "{{ lyon_network_id }}"
        vlanId: "120"
        id: "120"
        name: CAMERAS
        subnet: 10.20.120.0/24
        applianceIp: 10.20.120.1

    - name: Access ports on the switch
      cisco.meraki.devices_switch_ports:
        state: present
        serial: "{{ lyon_switch_serial }}"
        portId: "{{ item }}"
        type: access
        vlan: 120
      loop: "{{ camera_ports }}"
```

`state: present` reads the object, compares **only the parameters you gave**, and calls PUT only for a difference: a second run reports `ok`. `id` is the value in the body, and `vlanId` is the path parameter of an existing VLAN, used for an update or a deletion.

| Need | Module |
| --- | --- |
| Same configuration for many branches | `organizations_config_templates`, then `networks_bind` with `configTemplateId` |
| Many changes, all or nothing | `organizations_action_batches`: `confirmed` false by default (nothing runs), at most 20 actions with `synchronous: true` |
| Group devices by network, type or tag | Dynamic inventory plugin `cisco.meraki.meraki` with `keyed_groups` |

`networks_bind` wraps an **action**, not an object: there is no state to compare, so read the network first and add a `when` condition. Don't rely on its `changed` status either: check the network again. `meraki_wait_on_rate_limit` is true by default, so HTTP 429 is retried by the SDK. Raising `forks` cannot speed up an organization that is already at its limit.

> **Exam trap.** The playbook ends without error, the action batch exists, and no port changed: `confirmed: true` is missing.

<!-- section: ise | objectives: 3.4.1 -->
## ISE: objects first, then references

```yaml
    - name: Security group for cameras
      cisco.ise.sgt:
        ise_hostname: "{{ ise_hostname }}"
        ise_username: "{{ ise_username }}"
        ise_password: "{{ vault_ise_password }}"
        ise_verify: true
        state: present
        name: Cameras
        value: 120
        description: Managed by Ansible
      register: sgt_cameras
```

`sg_acl`, `network_device`, `egress_matrix_cell`, `anc_policy` and `network_access_authorization_rules` follow the same pattern. References are **IDs**, not names: `egress_matrix_cell` wants `sourceSgtId`, `destinationSgtId` and a list of security group ACL IDs. Create or read those objects first, register the results, then create the cell (chapter 35). Every write goes to the primary Policy Administration node, with the API service enabled.

<!-- section: sdwan-uri | objectives: 3.4.1 -->
## SD-WAN Manager with ansible.builtin.uri

```yaml
    - name: Log in to SD-WAN Manager
      ansible.builtin.uri:
        url: "https://{{ manager }}/jwt/login"
        method: POST
        body_format: json
        body:
          username: "{{ lookup('ansible.builtin.env', 'SDWAN_USER') }}"
          password: "{{ vault_sdwan_password }}"
          duration: 900
      register: login
      no_log: true

    - name: Read the current template values of the edge router
      ansible.builtin.uri:
        url: "https://{{ manager }}/dataservice/template/device/config/input"
        method: POST
        headers:
          Authorization: "Bearer {{ login.json.token }}"
          X-XSRF-TOKEN: "{{ login.json.csrf }}"
        body_format: json
        body:
          templateId: "{{ template_id }}"
          deviceIds: ["{{ edge_uuid }}"]
          isEdited: false
          isMasterEdited: false
      register: current
      no_log: true
```

The next tasks compare `current.json.data` with the intended values, call `.../config/attachfeature` with the edited rows only **when** something differs, and read `/dataservice/device/action/status/{id}` with `until`, `retries` and `delay` until the job is finished.

`uri` is a generic HTTP client, so you write what a real module does for you:

| Default of `uri` | Consequence | What to write |
| --- | --- | --- |
| `status_code: [200]` | A normal 201 or 202 **fails** the task | `status_code: [200, 201, 202]`, as documented for the call |
| Never `changed` after a POST | Handlers do not run, reports lie | `changed_when` based on the comparison |
| No idempotency | Each run sends the POST again | GET, compare, then `when:` |
| Skipped with `--check` | Later tasks that read `.json` fail | `check_mode: false` on GET and login tasks |
| `force_basic_auth: false` | Some servers never get the credentials | `true` for ISE and Catalyst Center token calls |

```text
fatal: [localhost]: FAILED! => {"changed": false,
  "msg": "Status code was 202 and not [200]: OK (27 bytes)", "status": 202}
```

Here the controller **accepted** the request: running the playbook again would submit it twice.

> **Exam tip.** The rest of the review is the same for every platform: `no_log: true` on tasks that carry credentials, certificate validation on, a bounded poll, and a last task that asserts the result.

<!-- section: key-points -->
## Key points

- Controller modules run on the control node, against `localhost`; no connection plugin. Install the SDK in the Python environment that runs the module.
- Catalyst Center, Meraki and ISE modules that write have no check mode: preview, compare or simulate instead.
- Prefer `*_workflow_manager` modules: names, polling and `config_verify` included; protect template braces with `!unsafe`.
- Meraki modules mirror the API path; action batches need `confirmed: true`.
- ISE references are IDs: create, register, then link.
- `uri` accepts only 200 by default, never reports `changed` for a POST and is not idempotent: add `status_code`, `changed_when`, `when` and a bounded `until`.
