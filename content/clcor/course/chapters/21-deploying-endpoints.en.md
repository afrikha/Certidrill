A hospital receives 600 phones on pallets. An administrator can type each one into the system, let the users do it, or load a file. This chapter covers the three methods on Cisco Unified Communications Manager (Unified CM) and their equivalent for Webex Calling. The fourth method, activation codes, is in chapter 22.

<!-- section: choosing-method | objectives: 2.1.1, 2.1.2, 2.1.3 -->
## Choosing the method

| Method | Who works | Must be known in advance | Fits |
| --- | --- | --- | --- |
| **Manual** | The administrator, phone by phone | MAC address and extension | A few phones, a special case, a replacement |
| **Autoregistration** | Nobody: the phone gets the next free number | Nothing | A short installation period; base of self-provisioning |
| **Self-provisioning** | The user or a technician, at the phone | The user, with a primary extension | Many offices, users with an account and a PIN |
| **Bulk** | The administrator, with a file | Extensions, and MAC addresses if they are real | Hundreds of similar phones |
| **Activation code** | The administrator, then the user types a code | The user and the settings, not the MAC address | Phones delivered to many places or to homes |

> **Exam trap.** Autoregistration gives **a** number, not **the** number of the user. If the stem says that each nurse must get a personal extension without an administrator at the phone, choose self-provisioning or an activation code.

<!-- section: manual | objectives: 2.1.1 -->
## Manual: the phone, the line, the user

A phone in Unified CM is a record in a database. Three objects work together:

| Object | Main settings | Question it answers |
| --- | --- | --- |
| **Phone** (device) | Device name, **device pool**, phone button template, device security profile, owner | Which hardware, with which common settings? |
| **Directory number** (line) | The number, its **partition**, its calling search space | Which number rings, and what may it call? |
| **End user** | User ID, PIN, controlled devices, primary extension | Who uses it? |

- The device name of a desk phone is `SEP` followed by the 12 hexadecimal characters of the MAC address, for example `SEP001A2B3C4D5E`. One wrong character creates a phone that never registers, while the real phone is unknown.
- The **device pool** is a set of common settings: group of Unified CM servers, region, date/time group, media resources. Change the pool, and every phone in it changes.
- The **phone button template** decides how many buttons are lines, speed dials or features.
- The **partition** and the **calling search space** decide who can call the number and what the phone can call (chapter 32).
- Some settings exist in several windows. The phone record then has priority over the common phone profile, and this profile over the enterprise phone configuration.

Add the phone, choose its model, fill the required fields and save. Then select **Line [1] - Add a new DN**, enter the number and save again. Finally, apply the configuration.

> **Exam trap.** The phone is registered, but it shows `Unprovisioned` and can't be called. The device exists, the **line** doesn't. Registration belongs to the device; the number belongs to the line.

**Three buttons apply a change:**

| Action | Effect |
| --- | --- |
| **Apply Config** | Resets only the settings that have changed since the last reset |
| **Restart** | Resets the phone without a power cycle |
| **Reset** | Power cycle: the phone starts again from the beginning |

Saving isn't enough. After a change in a device pool, the phones that are already registered must receive it by one of these actions. The same is true for **Device Defaults**, the values per phone model, such as the firmware: a reset icon on this page serves all the phones of the model.

<!-- section: autoregistration | objectives: 2.1.2 -->
## Autoregistration: the door that must close again

With autoregistration, an unknown phone that contacts Unified CM is added to the database and receives the next free number of a range. It is set on a Unified CM server, with a **universal device template**, a **universal line template**, a starting and an ending directory number. The group of Unified CM servers that the phones use must allow it.

It is a security risk: anyone who plugs in a phone gets a line. Cisco's advice:

- enable it only for short periods, for example during an installation;
- give the phones a separate partition, calling search space and device pool that allow internal calls only;
- disable it afterwards. The same starting and ending number also disables it.

| Symptom | Cause to check |
| --- | --- |
| The phone is never added | Autoregistration disabled, or not allowed for the server group of the phone |
| The first phones work, the next ones don't | No free number left in the range |
| The phone works but can't call outside | This is the restricted calling search space, as planned |

<!-- section: self-provisioning | objectives: 2.1.2 -->
## Self-provisioning: the user calls a number

The phone first registers with a temporary number. Then the user dials the number of an interactive voice response system (IVR: recorded prompts that the caller answers with the keypad). The user enters a **self-service user ID**, then a PIN. The phone restarts with the user's own extension.

Four templates and profiles prepare this result:

| Object | Role |
| --- | --- |
| **Universal device template** | Settings of the new phone |
| **Universal line template** | Settings of a new number: partition, calling search space |
| **User profile** | Joins the two templates for a group of users; contains **Allow End User to Provision their own phones** and the limit of phones per user |
| **Feature group template** | Gives the user profile, and other settings, to new users, for example from an LDAP synchronization |

The administrator does this work once:

1. Activate the **Self-Provisioning IVR** and **Cisco CTI Manager** services. Both must run. CTI is the interface by which an application controls a phone.
2. Enable autoregistration with the universal templates.
3. Create a **CTI route point**, a virtual device controlled by an application, and give it a directory number: the number to dial.
4. Create an **application user**, an account for a program, that controls this route point.
5. On the self-provisioning page, choose the route point, the application user and the authentication: none, the user's password or PIN, or a common authentication code.
6. Enable self-provisioning in the user profile.

Each user needs a **primary extension** and a user profile with both templates.

**Where does it fail?** Follow the call.

| Symptom | Probable cause |
| --- | --- |
| The new phone gets no temporary number | Autoregistration |
| The number of the IVR doesn't answer | One of the two services is stopped, or the application user doesn't control the route point |
| The IVR can't be reached from the new phones only | The calling search space of the temporary line doesn't include the partition of the route point |
| The user is identified, but the phone is refused | Self-provisioning not allowed in the user profile, or the limit of phones reached |
| The phone already belongs to someone else | **Allow Provisioning of a phone already assigned to a different End User** is off, its default, in the user profile of the **present** owner |

> **Exam tip.** Self-provisioning **needs** autoregistration. A security team that closes autoregistration "because the project is finished" also stops the replacement of phones by the users.

<!-- section: bulk-unified-cm | objectives: 2.1.3 -->
## Bulk provisioning on Unified CM

The **Bulk Administration Tool (BAT)** is part of the administration pages of Unified CM. It adds, changes, exports or deletes many records in one job. Two sources are combined:

- a **template** holds what the phones have in common: model, device pool, button template, calling search space;
- a **CSV file** holds what is different: MAC address, description, directory number. For a field that is in both, the file wins. An empty field takes the value of the template.

A simplified file:

```text
MAC ADDRESS,DESCRIPTION,DIRECTORY NUMBER 1,DIRECTORY NUMBER 2
001A2B3C4D5E,Ward 3 desk,2310,
001A2B3C4D5F,Ward 3 office,2311,2390
```

The order of the work:

1. Activate the **Bulk Provisioning Service** on the publisher, the first server. It runs all the jobs.
2. Create the phone template, with its lines.
3. Prepare the CSV file, for example with the spreadsheet `BAT.xlt`, and upload it to the publisher.
4. **Validate** the phones.
5. **Insert** the phones, immediately or later. This creates a job.
6. Read the state of the job and its **log file**: number of records added, number of failures, error codes.

All the phones of a file have the same model as the template. The template must have **at least as many lines** as the longest record: in the example, a template with one line can't accept the office phone. A record with fewer lines is accepted. If one line of a record has an error, BAT doesn't add the phone at all.

**What validation doesn't see.** The spreadsheet checks only characters, data types and lengths. **Validate Phones** also compares with the database, for example that a partition exists. It doesn't check that the end user exists. So "validation passed" doesn't promise that every record will be inserted: read the log.

**No MAC addresses yet?** Let BAT create **dummy** (pseudo) MAC addresses. The device names then begin with `BAT` instead of `SEP`. The settings are ready, but no real phone matches. Two methods make the link later:

- **TAPS** (Tool for Auto-Registered Phones Support): the phone autoregisters, a person dials the TAPS number and enters the extension, and Unified CM writes the real MAC address. It needs autoregistration and an IVR on another server, Unified Contact Center Express. By default, it accepts only records with a dummy address. A service parameter opens it to all records, for example to replace a broken phone.
- **Activation codes**: no autoregistration and no IVR (chapter 22).

> **Exam trap.** To change 600 existing phones, for example their device pool, don't export, delete and insert them. Use an **update** job, with a query or a file that selects the phones. It changes only the fields whose update box is checked.

<!-- section: cloud | objectives: 2.1.1, 2.1.3 -->
## Webex Calling: the same ideas in Control Hub

The administrator works in Control Hub, without a TFTP server or device pool. A phone is assigned to a **user** or to a **workspace**: a place such as a reception desk, with its own number and calling license, but no person.

| Task | Unified CM | Webex Calling |
| --- | --- | --- |
| One phone, MAC address known | Phone record, then a line | Add the device to the user or workspace by MAC address |
| One phone, MAC address unknown | Activation code | Activation code |
| Many phones | BAT: template and CSV | One CSV file for all |
| Where the number comes from | The line of the phone | The number and extension of the user or workspace |

A shortened example of the CSV file, with an invented model (a workspace also needs the column of its subscription):

```text
Username,Type,Extension,Phone Number,Device Type,Model,MAC Address
ana@example.com,USER,,,IP,MODEL-A,
Reception,WORKSPACE,2100,+15550100,IP,MODEL-A,001A2B3C4D5E
```

- For a **user**, leave the number and the extension **blank**: they belong to the user, who must already exist. For a **workspace**, the row carries them. A workspace that doesn't exist is created.
- If the MAC address is blank, Control Hub creates an **activation code**. It puts the codes in a file, or sends them by email.
- To give a phone to someone else, delete it from the first user, make a **factory reset** if the phone wasn't online at that moment, then add it to the second user.

> **Exam trap.** The import of a user's phone fails because the administrator filled in the extension "to help". In Control Hub, the extension isn't a setting of the phone. It is a setting of the person.

<!-- section: key-points -->
## Key points

- A working phone on Unified CM = device record (`SEP` + MAC address, device pool) + line + user.
- Apply Config sends the changes; Restart keeps the power on; Reset is a full restart.
- Autoregistration: next free number, security risk, short periods only.
- Self-provisioning = autoregistration + two services + CTI route point + application user + user profile + primary extension.
- BAT = template for what is common, CSV for what differs. Validate, insert, read the log. Dummy MAC addresses need TAPS or activation codes.
- Control Hub: phone to a user or a workspace, by MAC address, activation code or CSV. A blank MAC address creates a code.
