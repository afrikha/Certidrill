Chapter 35 explained what a Nexus Dashboard template is for; this one builds one. A template is a text file with three blocks: properties that classify it, variables that become the form an operator fills in, and content that becomes the configuration. The chapter goes through the blocks in that order, then covers logic inside the content, reuse, Python content and the errors to look for. It follows the Nexus Dashboard 4.3.x article on the template library.

<!-- section: structure | objectives: 3.5.1 -->
## The three blocks of a template

This policy template creates a VLAN and puts a range of ports in it:

```text
##template properties
name = rack_access_vlan;
description = One VLAN and its access ports;
tags = ;
userDefined = true;
supportedPlatforms = N9K;
templateType = POLICY;
templateSubType = DEVICE;
contentType = TEMPLATE_CLI;
published = false;
##
##template variables
@(DisplayName="VLAN ID", Description="Access VLAN of the rack")
integer VLAN_ID {
min = 2;
max = 3967;
};
@(DisplayName="VLAN name")
string VLAN_NAME {
minLength = 1;
maxLength = 32;
};
@(DisplayName="Access ports")
interfaceRange PORTS;
@(DisplayName="Edge ports")
boolean EDGE_PORT {
defaultValue = true;
};
##
##template content
vlan $$VLAN_ID$$
  name $$VLAN_NAME$$
foreach port in $$PORTS$${
interface @port
  switchport access vlan $$VLAN_ID$$
  if($$EDGE_PORT$$ == "true"){
  spanning-tree port type edge
  }
  else {
  }
  no shutdown
}
##
```

With `VLAN_ID` 50, `VLAN_NAME` web, `PORTS` eth1/10-11 and `EDGE_PORT` true, the content resolves to:

```text
vlan 50
  name web
interface eth1/10
  switchport access vlan 50
  spanning-tree port type edge
  no shutdown
interface eth1/11
  switchport access vlan 50
  spanning-tree port type edge
  no shutdown
```

Each block opens with `##template` and its name, and closes with `##` alone on a line. Properties and variable declarations end with a semicolon. The lines of the content are NX-OS commands, without semicolon, written as you would type them from global configuration mode: do not start with `configure terminal`.

<!-- section: properties | objectives: 3.5.1 -->
## Properties

| Property | Role | Values |
| --- | --- | --- |
| `name` | Mandatory; validation fails without it | Text |
| `description`, `tags` | Search and classification | Text |
| `userDefined` | `true` for a template that is not Cisco's | `true`, `false` |
| `supportedPlatforms` | Mandatory; the switches that can use it | `All`, or a list such as `N9K, N9K-9000v` |
| `templateType` | What the template is | `POLICY`, `PROFILE`, `FABRIC`, `REPORT`, `SHOW`, `CLI`, `ABSTRACT`, `POAP` |
| `templateSubType` | Where it is offered | For a policy: `DEVICE`, `VLAN`, `INTERFACE_ETHERNET`, `INTERFACE_VPC`, `INTERFACE_PORT_CHANNEL`... |
| `contentType` | How the content is interpreted | `TEMPLATE_CLI`, `PYTHON`... |
| `implements` | The abstract template it implements | Text |
| `dependencies` | Selects a specific switch feature | Text |
| `published` | `true` makes the template read-only | `true`, `false` |
| `imports` | Other templates that it reuses | Names separated by commas |

Three values decide whether the operator finds and can use the template:

| Symptom | Property to check |
| --- | --- |
| Not offered for a Nexus 9000 switch | `supportedPlatforms` |
| Offered among the device policies instead of on interfaces | `templateSubType` |
| Python code sent to the switch as if it were commands, or the opposite | `contentType` |

> **Exam trap.** `published = true` does not make a template available to users. It locks it: a published template cannot be edited. Leave it at `false` while you work on it.

<!-- section: variables | objectives: 3.5.1 -->
## Variables: types and limits

A declaration is a type, a name, and optional **meta properties** in braces. The type is the first control: Nexus Dashboard rejects a value of the wrong type before any command reaches a switch.

| Data | Type | Loop with `foreach` |
| --- | --- | --- |
| Number | `integer`, `long`, `float` | No |
| Numbers such as `1-10,15,18` | `integerRange` | Yes |
| Port | `interface` | No |
| Ports such as `eth10/1/20-25, eth11/1-5` | `interfaceRange` | Yes |
| Any IP address, or a list | `ipAddress`, `ipAddressList` | No, yes |
| IPv4 address, or with its mask as `192.168.1.1/24` | `ipV4Address`, `ipV4AddressWithSubnet` | No |
| Text, or several texts | `string`, `string[]` | No, yes |
| Choice | `enum` (with `validValues`), `boolean` | No |
| MAC address | `macAddress` | No |
| Several fields together | `struct` | Only when declared as an array |

| Meta property | Applies to |
| --- | --- |
| `defaultValue` | Most types |
| `min`, `max` | Numbers |
| `decimalLength` | `float` |
| `minLength`, `maxLength`, `regularExpr` | `string` |
| `minSlot`, `maxSlot`, `minPort`, `maxPort` | Interfaces |

A **structure** groups the values of one item. The article's example declares one instance and one array:

```text
struct interface_detail {
	string inf_name;
	string inf_description;
	ipAddress inf_host;
	enum duplex {
		validValues = auto, full, half;
	};
}myInterface, myInterfaceArray[];
```

The content reads a member with `$$myInterface.inf_name$$`.

> **Exam trap.** Choose the type from the use. A `string` accepts `eth1/10-11` too, but `foreach` cannot expand it into ports, and nothing rejects a typing error. `interfaceRange` does both.

<!-- section: annotations | objectives: 3.5.1 -->
## Annotations: the form around the variable

An annotation is written on the line **before** the declaration, as `@(Key=value, Key=value)`. It changes the form, not the type.

| Annotation | Effect |
| --- | --- |
| `DisplayName`, `Description` | Label and help text; quotes are needed when the text contains spaces |
| `IsMandatory` | Variables are mandatory by default; `false` makes one optional. It also accepts a condition, as in `@(IsMandatory="ipv6!=null")` |
| `IsShow` | Shows the field only if a condition is true |
| `Enum` | List of values to choose from |
| `AutoPopulate` | Copies the value of another field |
| `IsMultiLineString` | Text area, for freeform commands |
| `IsPassword`, `ReadOnly`, `IsInternal` | Password field, field that cannot be changed, hidden field |
| `Section` | Groups fields |

```text
@(Enum="Manual,Back2BackOnly,ToExternalOnly,Both")
string VRF_LITE_AUTOCONFIG;
@(IsShow="VRF_LITE_AUTOCONFIG!=Manual", Description="Target Mask")
integer DCI_SUBNET_TARGET_MASK;
boolean isVlan;
@(IsShow="isVlan==true")
integer vlanNo;
```

Here the mask is asked only when the automatic mode is not `Manual`, and the VLAN number only when the box is ticked. In a condition, the variable name is written **without** `$$`.

The article presents annotations as a POAP function, although its own examples are fields of LAN fabric settings. Learn what each key does rather than that label.

<!-- section: content-logic | objectives: 3.5.1 -->
## Content: substitution, conditions and loops

| Element | Syntax |
| --- | --- |
| Variable | `$$VLAN_ID$$` |
| Member of a structure | `$$myInterface.inf_name$$` |
| Loop variable | `@port`, inside its `foreach` only |
| Loop | `foreach port in $$PORTS$${ ... }` |
| Condition | `if(...){ ... }`, `else if(...){ ... }`, `else { ... }` |
| Assignment | `$$vlanName$$=@vlanID` |
| Function | `$$total$$ = evalscript(add, "100", $$VLAN_ID$$)` |

- The left side of an **assignment** is a template or loop variable. The value is checked against the declared type, and a value of the wrong type is not assigned, so the variable keeps the value that it had.
- `evalscript` calls a **JavaScript** function by name, followed by its arguments, for calculations and text operations.
- `LAST_CMD_RESPONSE` contains the answer of the switch to the last command, so the content can decide from the real state. It works only in an `if` block.
- An `if` block must be followed by an `else` block, on a new line. The `else` block can be empty:

```text
show vlan id $$vlan_id$$
if ($$LAST_CMD_RESPONSE$$ contains "not found") {
vlan $$vlan_id$$
}
else {
}
```

Readers of chapter 22 should not mix the two languages:

| Need | Nexus Dashboard | Jinja2 |
| --- | --- | --- |
| Insert a value | `$$vlan$$` | `{{ vlan }}` |
| Insert the loop item | `@port` | `{{ port }}` |
| Loop | `foreach port in $$PORTS$${` ... `}` | `{% for port in ports %}` ... `{% endfor %}` |
| Default value | `defaultValue` in the declaration | `default` filter in the text |
| Validation of the value | Type and meta properties | Done outside the template |

> **Exam trap.** In a `foreach`, `$$port$$` is not the loop item: `port` is not declared in the variables block. Use `@port`.

<!-- section: reuse-python | objectives: 3.5.1 -->
## Reuse and Python content

A template can insert another one. The base template is named in `imports`, and `substitute` marks the place of its content, whatever the order of the names in `imports`:

```text
##template properties
	name =a vlan extended;
	userDefined= true;
	supportedPlatforms = All;
	templateType = CLI;
	published = false;
	timestamp = 2015-07-14 16:07:52;
	imports = a vlan base,template2;
##
##template variables
	interface vlanInterface;
##
##template content
	<substitute a vlan base>
	interface $$vlanInterface$$
	<substitute a vlan base>
##
```

The base template contains `integer vlan_id;` and `vlan $$vlan_id$$`. The operator of the extended template must also give `vlan_id`: the variables of the base are part of the form.

With `contentType = PYTHON`, the properties and the variables stay the same but the content is code (Jython for fabric templates). A Python policy template normally produces no command itself: it creates instances of CLI policy templates and passes them their values, under one source.

| Requirement | Content type |
| --- | --- |
| A few commands with parameters on one switch | `TEMPLATE_CLI` |
| Consistent configuration on two vPC peers, removed together | `PYTHON` |
| Values that depend on calculations or on several objects | `PYTHON` |
| A report on the fabric | `PYTHON`, with type `REPORT` |

Keep the commands in CLI templates and the decisions in Python: each command then has one place to be corrected.

<!-- section: validate-use | objectives: 3.5.1 -->
## Validate, save, test

1. A Super Administrator allows the creation of templates, which is off by default since release 4.1.1.
2. In **Manage > Template Library**, create a template, or duplicate one that is close to the need.
3. Fill in the properties, then write the variables and the content.
4. **Validate**: **errors** must be corrected; **warnings** do not prevent saving. A click on the line number goes to the error.
5. Add a policy from the template to one test switch and read **Generated Config**.
6. Deploy, then check that the switch is In-Sync.

Validation checks the template, not the network: a wrong NX-OS keyword in the content can pass it. Step 5 shows wrong values, and step 6 shows commands that the switch refuses or displays differently.

| Fault | Correction |
| --- | --- |
| A difference remains after each deployment | Write the lines as `show running-config` displays them, with their leading spaces and full interface names (`Ethernet1/10`) |
| A variable is not replaced by its value | Check the two dollar signs on **both** sides and the exact name |
| The operator must fill in a field that is rarely used | `@(IsMandatory=false)` or `defaultValue` |
| VLAN 5000 was accepted | Add `min` and `max` |
| The template cannot be changed any more | It is published, or it has instances: duplicate it |

<!-- section: key-points -->
## Key points

- Three blocks: `##template properties`, `##template variables`, `##template content`, each closed by `##`.
- `templateType`, `templateSubType`, `contentType` and `supportedPlatforms` decide how and where the template is used; `published = true` locks it.
- Types and meta properties validate the values; annotations shape the form (`IsMandatory`, `IsShow`, `DisplayName`, `Enum`).
- `$$name$$` is a variable, `@name` a loop item, `$$struct.member$$` a member. Range, list and array types can be looped.
- `evalscript` calls JavaScript, `LAST_CMD_RESPONSE` reads the answer of the switch, `imports` and `substitute` reuse a template.
- CLI content writes commands; Python content combines CLI policies.
