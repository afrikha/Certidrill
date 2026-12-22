Topic 3.3 asks you to **construct** templates: read a data structure, write the loops, conditions and filters that turn it into IOS XE commands, and predict the exact output, blank lines included. The same Jinja language runs in three places: a Python script that pushes the result with Netmiko, an Ansible playbook, and the Catalyst Center template editor, which stores the template, asks for the variables and deploys the result. The package is `Jinja2` on PyPI (3.1 series); every output below was rendered with it.

<!-- section: jinja-environment | objectives: 3.3.1 -->
## Rendering a template and handling undefined variables

| Delimiter | Role |
| --- | --- |
| `{{ ... }}` | Expression: its value is printed |
| `{% ... %}` | Statement: `for`, `if`, `set`, `macro`, `include`, `import` |
| `{# ... #}` | Comment, never rendered |
| `{% raw %}` ... `{% endraw %}` | Text copied as it is, delimiters included: use it to generate a template with a template |

```python
import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined

env = Environment(
    loader=FileSystemLoader("templates"),
    undefined=StrictUndefined,
    trim_blocks=True,
    lstrip_blocks=True,
)
with open("sw1.yml") as handle:
    data = yaml.safe_load(handle)
config = env.get_template("access.j2").render(**data)
commands = config.splitlines()   # ready for Netmiko send_config_set()
```

| `undefined=` | `vlan {{ vlan_id }}` when `vlan_id` is missing |
| --- | --- |
| `Undefined` (default) | Prints an empty string: the device receives `vlan` and rejects it |
| `StrictUndefined` | Raises `UndefinedError` before anything is sent; only the `defined` test and `default` are allowed |
| `DebugUndefined` | Prints the expression itself, `{{ vlan_id }}` |

Even the default class raises an error for an attribute **of** an undefined variable: `{{ site.mgmt.vlan }}` fails if `site` does not exist. Ansible behaves like the strict class: an undefined variable fails the task.

> **Exam trap.** A script that renders without error and then gets `% Incomplete command` from the switch used the default `Undefined`. Render with `StrictUndefined`; do not hide the problem with `default('')`, which produces the same broken line.

<!-- section: loops-conditionals | objectives: 3.3.1 -->
## Loops and conditionals

The data, then the template and its output:

```yaml
ports:
  - {name: GigabitEthernet1/0/1, role: access, vlan: 10, desc: printer}
  - {name: GigabitEthernet1/0/2, role: unused}
  - {name: GigabitEthernet1/0/48, role: trunk, vlans: [30, 10, 20]}
```

```text
{% for port in ports if port.role != "unused" %}
interface {{ port.name }}
 description {{ port.desc | default("NOT-SET") | upper }}
  {% if port.role == "access" %}
 switchport mode access
 switchport access vlan {{ port.vlan }}
  {% elif port.role == "trunk" %}
 switchport mode trunk
 switchport trunk allowed vlan {{ port.vlans | sort | join(",") }}
  {% endif %}
{% else %}
! no port to configure
{% endfor %}
```

```text
interface GigabitEthernet1/0/1
 description PRINTER
 switchport mode access
 switchport access vlan 10
interface GigabitEthernet1/0/48
 description NOT-SET
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
```

| Construct | Behaviour to know |
| --- | --- |
| `for x in list if condition` | Skips items **and** keeps `loop.index`, `loop.first` and `loop.last` correct for the items kept |
| `for` ... `else` | The `else` block renders when there was **no iteration** (empty or fully filtered list) |
| `for key, value in d.items()` or `d \| dictsort` | Loops over a dictionary; `dictsort` gives a stable order, so two runs produce the same text |
| `loop.index`, `loop.index0` | Counter from 1, from 0 |
| `loop.last` | Avoids the final separator: `{% if not loop.last %},{% endif %}` |
| `loop.previtem`, `loop.changed(x)` | Detect a new group without another variable |
| Nested loops | `loop` is the inner loop. Save the outer counter first: `{% set n = loop.index %}`. `loop.depth` is the level of a **recursive** loop only |
| `break`, `continue` | Do not exist, unless the application loads the loop controls extension |

**Scope.** A `set` inside a loop is lost at the end of each iteration; an `if` block creates no scope. To carry a value out of a loop, use a `namespace` object:

```text
{% set ns = namespace(voice=false) %}
{% for v in vlans if v.voice %}
{% set ns.voice = true %}
{% endfor %}
{% if ns.voice %}
lldp run
{% endif %}
```

> **Exam trap.** With `{% set voice = false %}` before the loop and `{% set voice = true %}` inside it, the test after the loop still sees `false` and `lldp run` never appears. The template raises no error.

<!-- section: whitespace | objectives: 3.3.1 -->
## Controlling the output: whitespace

By default Jinja removes one trailing newline of the template and keeps everything else: a tag alone on its line disappears but leaves an empty line.

| Control | Effect |
| --- | --- |
| `trim_blocks=True` | Removes the first newline after a **block** tag, not after `{{ }}` |
| `lstrip_blocks=True` | Removes spaces and tabs from the start of the line to a block tag, if nothing else precedes it |
| `{%-` or `{{-` | Strips **all** whitespace before the tag, newlines included |
| `-%}` or `-}}` | Strips all whitespace after the tag |
| `{%+` and `+%}` | Disable `lstrip_blocks` or `trim_blocks` for this tag |

The two environment options are off in Python. The Ansible `template` module turns `trim_blocks` on and leaves `lstrip_blocks` off, so the same file can render differently in the two tools. In an editor where you cannot set the options, use the minus signs. This loop, rendered with default options:

```text
{% for v in vlans -%}
vlan {{ v.id }}
 name {{ v.name }}
{% endfor %}
```

gives `vlan 10`, ` name USERS`, `vlan 20`, ` name VOICE` with no blank line between them: `-%}` removes the newline after the `for` tag. Written `{%- endfor %}` instead, the newline after the name would go too, and the output would be ` name USERSvlan 20`.

> **Exam trap.** Blank lines are harmless to IOS XE; **joined commands** are not. A minus on both sides of a tag between two commands glues them. When an exhibit shows `name USERSvlan 20`, remove a minus sign, do not add one.

<!-- section: filters | objectives: 3.3.1 -->
## Filters and tests

A filter transforms the value on its left; filters chain from left to right. A test follows `is`: `{% if voice is defined %}`, `is none`, `is divisibleby 2`.

| Need | Expression | Result |
| --- | --- | --- |
| Value if the variable is undefined | `{{ mtu \| default(1500) }}` | `1500` |
| Value if undefined **or empty** | `{{ desc \| default("NONE", true) }}` | `NONE` for `""` |
| Allowed VLAN list | `{{ [30,10,20] \| sort \| join(",") }}` | `10,20,30` |
| IDs of the voice VLANs only | `{{ vlans \| selectattr("voice") \| map(attribute="id") \| join(",") }}` | `110,120` |
| Objects with one role | `ports \| selectattr("role", "equalto", "trunk") \| list` | list of ports |
| Arithmetic on a string | `{{ "10" \| int + 1 }}` | `11` |
| Concatenation | `{{ "Vlan" ~ 10 }}` | `Vlan10` |
| One block per site | `{% for site, devs in devices \| groupby("site") %}` | groups sorted by site |
| Replace characters | `{{ name \| replace(" ", "-") \| upper }}` | `HALL-2` for `hall 2` |
| Sort objects | `ports \| sort(attribute="name")` | list sorted by that key |
| First two items | `uplinks[:2]` | Python slice |
| Groups of a fixed size | `ids \| batch(3)` | lists of 3 items; `slice(3)` gives 3 lists |
| JSON text | `{{ body \| tojson }}` | `true`, `null` and double quotes |

`selectattr`, `map` and `unique` return iterators: end the chain with `join`, or with `list` when you need `length` or an index. `int` returns 0, without an error, when the conversion fails. Address filters such as `ansible.utils.ipaddr` belong to Ansible collections, not to Jinja: a template that uses them fails in plain Python with "No filter named". To add your own filter in Python, register a function before you load the template: `env.filters["netmask"] = netmask`.

<!-- section: reuse | objectives: 3.3.1 -->
## Macros, include and import

A **macro** is a function that returns text; it suits a repeated interface block.

```text
{% macro access_port(name, vlan, voice=none) %}
interface {{ name }}
 switchport mode access
 switchport access vlan {{ vlan }}
{% if voice is not none %}
 switchport voice vlan {{ voice }}
{% endif %}
 spanning-tree portfast
{% endmacro %}
{{ access_port("GigabitEthernet1/0/5", 10) }}
{{- access_port("GigabitEthernet1/0/6", 20, voice=120) }}
```

| Tag | Result | Access to the current variables |
| --- | --- | --- |
| `{% include "ntp.j2" %}` | Renders the other template in place | **Yes** (add `without context` to prevent it) |
| `{% import "macros.j2" as m %}` | Gives its macros: `{{ m.access_port(...) }}` | **No**: pass arguments, or add `with context` |
| `{% from "macros.j2" import access_port %}` | Imports one macro by name | No |

The default value of an argument applies only when the call **omits** the argument. If you pass an undefined variable, `voice` is undefined, not `none`, and the macro prints a broken line.

`include` accepts a list, and renders the first template that exists: `{% include ["ntp_" ~ site ~ ".j2", "ntp.j2"] %}`. Macros whose name starts with an underscore cannot be imported.

<!-- section: catalyst-center-editor | objectives: 3.3.1 -->
## The Catalyst Center template editor

When you create a template you choose its language, **Jinja** or **Velocity** (Apache's Java-based engine), and it cannot mix them.

| Element | Jinja | Velocity |
| --- | --- | --- |
| Variable | `{{ vlan_id }}` | `$vlan_id` or `${vlan_id}` |
| Loop | `{% for i in list %}` ... `{% endfor %}` | `#foreach($i in $list)` ... `#end` |
| Condition | `{% if x %}` ... `{% elif y %}` ... `{% endif %}` | `#if($x)` ... `#elseif($y)` ... `#end` |
| Assignment | `{% set a = 1 %}` | `#set($a = 1)` |

A literal `$` is therefore a problem in Velocity only.

Rules of the platform that no Jinja documentation tells you:

- **Projects.** Day-0 templates live in the Onboarding Configuration project and are used by Plug and Play; Day-N templates live in your own projects, are attached to a **network profile**, and the profile is assigned to sites.
- **Commit.** Saving is not enough: only a **committed** version can be attached to a profile or provisioned.
- **Regular and composite.** A composite sequence groups several committed regular templates in order.
- **Variables.** Each one becomes a form field, or is **bound to a source** (network profile, common settings, inventory). Binding works for Day-N only.
- **Simulation** renders the template with test values before any device is touched.
- **Provisioning** sends lines in configuration mode: do not write `configure terminal`. The first rejected line stops the rest of the template, and commands already sent are **not rolled back**.

Commands that are not plain configuration lines need special keywords, supported in Day-N templates only:

```text
#MODE_ENABLE
clear mac address-table dynamic
#MODE_END_ENABLE
#INTERACTIVE
no crypto pki trustpoint server-CA<IQ>yes/no<R>yes
#ENDS_INTERACTIVE
<MLTCMD>banner motd ^
Authorized access only
^</MLTCMD>
```

<!-- section: template-api | objectives: 3.3.1 -->
## Creating and deploying a template through the API

| Step | Call (prefix `/dna/intent/api/v1/template-programmer`) |
| --- | --- |
| Create the draft | `POST /project/{projectId}/template`, with `language` (`JINJA`), `name`, `projectName`, `deviceTypes`, `softwareType`, `templateContent`, `templateParams` |
| Render without deploying | `PUT /template/preview` with `templateId`, `params`; read `cliPreview` and `validationErrors` |
| Commit | `POST /template/version` with `templateId`, `comments` |
| Deploy | `POST /dna/intent/api/v2/template-programmer/template/deploy` (v2, returns a task ID) |

```json
{
  "templateId": "2b1f0c5e-6a57-4a0e-9d3c-0f6a5f1d7b11",
  "forcePushTemplate": false,
  "targetInfo": [
    {
      "type": "MANAGED_DEVICE_UUID",
      "id": "7f3c9d1a-58e2-4b7e-8a41-6b0c2e9d5a10",
      "versionedTemplateId": "9c4e7a20-1d3b-4f58-b6c7-3e8f0a2d4c22",
      "params": {
        "hostname": "SW1",
        "vlans": [{"id": 10, "name": "USERS"}, {"id": 20, "name": "VOICE"}]
      }
    }
  ]
}
```

`versionedTemplateId` names the committed version. The task then has to be polled (chapter 36). If no target fits the template's device type, **nothing is provisioned and the task still succeeds**.

> **Exam tip.** Order of a safe pipeline: create or update the draft, preview, commit, deploy, poll the task, verify on the device. A change that "does not reach the switch" after an API update is usually an uncommitted draft.

<!-- section: key-points -->
## Key points

- `StrictUndefined` turns a missing variable into an error; the default prints an empty string.
- `for ... if` filters and keeps `loop` counters right; `for ... else` covers the empty list; no `break` or `continue` by default.
- A `set` in a loop does not survive it: use `namespace`.
- `trim_blocks` removes the newline after a block tag, `lstrip_blocks` the indentation before it; a minus sign strips every whitespace on its side and can glue commands.
- `default(x)` covers undefined only, `default(x, true)` empty values too; `selectattr`, `map`, `sort`, `join` build most IOS XE lists.
- `include` sees the current variables, `import` does not.
- Catalyst Center: Jinja or Velocity, commit before use, Day-0 without binding or special keywords, no rollback when a line fails, preview and deploy through the template API.
