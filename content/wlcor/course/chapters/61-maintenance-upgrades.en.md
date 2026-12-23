A controller upgrade touches everything at once: the controller restarts, and every access point must run the matching image. Done badly, the building has no Wi-Fi for an hour. Topic 6.1 asks you to manage the maintenance of a wireless network. This chapter covers the kinds of software package on a Catalyst 9800, the normal upgrade with access point pre-download, the two ways to upgrade without a general outage (ISSU and N+1), and firmware on the Meraki dashboard. High availability appears only as far as maintenance needs it.

<!-- section: packages | objectives: 6.1.1 -->
## Choosing the package: image, SMU, APSP or APDP

Not every problem needs a new release. Cisco publishes four kinds of package:

| Package | What it brings | Effect |
| --- | --- | --- |
| **Full image** | A new IOS XE release for the controller and the access points | Controller restart, new image on all access points |
| **SMU**, software maintenance upgrade | A fix for the **controller** in the release that you run | **Hot patch**: no restart. **Cold patch**: the controller reloads |
| **APSP**, AP service pack | Fixes for **access points** | Controller keeps running; the affected access points restart in groups |
| **APDP**, AP device pack | Support for a **new access point model** in the current release | Hot patch on the controller, no restart |

An APDP lets a new model join, but the model gets only the features that the current release has.

A single controller goes down for a cold patch. An SSO pair doesn't: the standby is patched and reloaded first, a switchover follows, then the other one is patched.

An APSP can be limited to some sites with a **site filter**, and it concerns only the models that it contains. Test it on one site, then extend it: the keyword `clear` of `ap image site-filter` opens the pack to all sites. All sites must be back at the same level before you roll out the next service pack to a subset. A **deactivation ignores the filter** and removes the pack everywhere. During a test, give each access point a primary controller. Otherwise it can move back and forth between a controller with the pack and one without it.

> **Exam trap.** Read what is broken. "Access points of one model restart" calls for an APSP. "A new model doesn't join, and the release can't change" calls for an APDP. "A controller process has a defect" calls for an SMU. A full upgrade would also work in many cases, but it doesn't meet a "smallest impact" requirement.

<!-- section: install-mode | objectives: 6.1.1 -->
## Install mode and the add, activate, commit cycle

A 9800 starts in one of two modes. In **bundle mode**, it runs from a single `.bin` file. In **install mode**, the file is expanded into packages, and the controller boots from `bootflash:packages.conf`. Install mode is the recommended one. Pre-download, patches (SMU) and ISSU **require** it. Before you add a file, `verify /sha512` lets you compare its hash with the value that Cisco publishes.

Every operation follows the same cycle:

| Step | Command | Result |
| --- | --- | --- |
| Add | `install add file bootflash:<image>` | Package copied and expanded, **inactive** |
| Activate | `install activate` | New software runs, **not permanent** |
| Commit | `install commit` | The change survives later reloads |

After activation, an **auto-abort timer** runs, six hours by default. Without a commit in that time, the controller goes back to the last committed software. The same rule applies to `install deactivate`: a patch that you deactivate without a commit comes back. This protects you if the new release cuts your access.

`show install summary` shows the state of each package. This output comes some 18 minutes after an activation:

```text
WLC-1# show install summary
[ Chassis 1/R0 ] Installed Package(s) Information:
State (St): I - Inactive, U - Activated & Uncommitted,
            C - Activated & Committed, D - Deactivated & Uncommitted
--------------------------------------------------------------------------------
Type  St   Filename/Version
--------------------------------------------------------------------------------
IMG   U    17.18.2.0.1234
--------------------------------------------------------------------------------
Auto abort timer: active on install_activate, time before rollback - 05:41:49
--------------------------------------------------------------------------------
```

The letter **U** and the running timer say the same thing: the job isn't finished. `install commit` turns U into C and stops the timer.

> **Exam trap.** "The upgrade worked, and the next morning the old version was back." Nobody committed. A reload isn't needed to explain it: the timer is enough.

<!-- section: predownload | objectives: 6.1.1 -->
## Access point pre-download

An access point runs the image that its controller gives it. Without preparation, each one joins the new controller software, sees another version, downloads its image, restarts and joins again. With hundreds of access points, the downloads last much longer than the restart of the controller.

An access point stores **two images**, primary and backup. **Pre-download** copies the new image to the backup position while the access point still serves clients. The order is:

1. `install add file bootflash:<image>`
2. `ap image predownload` (or `ap name AP1 image predownload` for one access point)
3. `show ap image`, until every access point has finished
4. `install activate`
5. `install commit`, after your checks

```text
WLC-1# show ap image
Total number of APs  : 120

Number of APs
        Initiated                  : 120
        Predownloading             : 7
        Completed predownloading   : 111
        Not Supported              : 0
        Failed to Predownload      : 2
```

Don't activate yet. Seven access points are still copying and two have failed (7 + 111 + 2 = 120). Those nine would have to download the image after the restart. Wait, look at the failures, and check in the detailed list that the backup image is the target version. If it isn't, reload that access point and repeat its pre-download.

The counters add up over several attempts: `clear ap predownload statistics` before a new pre-download keeps them readable.

<!-- section: issu | objectives: 6.1.1 -->
## ISSU: upgrading an SSO pair in service

In an **SSO** pair, two controllers act as one: an active controller, and a standby that holds the state of access points and clients. After a switchover, access points keep their CAPWAP tunnels, and clients in the **RUN** state stay connected. Clients that were still authenticating start again. If a replaced standby arrives with another release, the active controller can upgrade it automatically, but only when its own image is **committed**.

**ISSU** (in-service software upgrade) uses the pair to replace the software one controller at a time:

1. The new image is added on both controllers and pre-downloaded to the access points.
2. The **standby** reloads with the new image and joins the pair again.
3. A **switchover** makes it active. The old active reloads with the new image.
4. The access points restart in **groups** with the new image, so that neighbors cover for them.
5. The administrator commits.

```text
WLC-1# install add file bootflash:<image>
WLC-1# ap image predownload
WLC-1# install activate issu
WLC-1# show issu state detail
WLC-1# install commit
```

Conditions to check first:

| Condition | Reason or effect |
| --- | --- |
| SSO pair, both controllers up | One must serve while the other reloads |
| Install mode, booted from `packages.conf`, on both | ISSU works on packages |
| Pre-download complete | **Mandatory**: activation is refused without it |
| An upgrade, between releases that Cisco lists as compatible | **Downgrade isn't supported** |
| No configuration change meanwhile, stable power | The two controllers must stay in step |

Without the word `issu`, `install activate` reloads **both** controllers of the pair at the same time: Wi-Fi is down.

Before the commit, `install abort issu` returns to the old release, also one controller at a time. While the access points restart in groups, use this form: `install abort` alone isn't accepted. After the commit, a **rollback** is no longer in service: the access points reload all at once.

`install auto-abort-timer stop` gives more than six hours for tests. The commit remains necessary.

> **Exam trap.** ISSU reduces the interruption, but clients aren't frozen in place: each access point still restarts once, and its clients move to a neighbor. Where one access point covers an area alone, that area has a gap.

<!-- section: n-plus-1 | objectives: 6.1.1 -->
## Rolling upgrade with a second controller (N+1)

Without an SSO pair, or for a change of release that ISSU doesn't support, a second controller can carry the access points during the work. The **N+1 rolling upgrade** needs both controllers in install mode and in the same mobility group (chapter 55), with the target release already running on the second one.

1. On WLC-1, add the target image and pre-download it to the access points.
2. Move the access points in groups to WLC-2: `ap image upgrade destination WLC-2 10.20.0.5`. Each one restarts with the new image and joins WLC-2.
3. Activate and commit the new image on WLC-1, which now carries no access point.
4. Bring the access points back: `ap image move destination WLC-1 10.10.0.5`, entered on WLC-2. The version is the same, so no image is copied.

Two keywords change step 2. With `fallback`, you still activate the image on WLC-1 yourself, and the access points return after its restart. With `reset`, WLC-1 activates the new image and reloads by itself. Neither works with a site filter.

The same **rolling** mechanism serves ISSU, N+1 and service packs:

- `ap upgrade staggered` sets the share of access points in each round: 5, 15 or 25 percent, with 15 by default. A smaller share means better coverage and a longer job.
- The controller picks the access points from the neighbor information of RRM, so that neighbors don't restart together.
- Clients are first steered away with 802.11v. Those that stay are deauthenticated before the restart, unless you enter `no ap upgrade staggered client-deauth`.
- In N+1, an iteration succeeds if enough access points join the destination, 90 percent by default in the web interface. If not, **Terminate** ends the upgrade with a syslog message, and **Ignore** continues.
- **Mesh** access points aren't in the groups: they restart all together after the last iteration.
- `show ap upgrade summary` shows the progress.

| Situation | Method |
| --- | --- |
| SSO pair, compatible releases, no general outage | ISSU |
| Second controller available, releases that ISSU doesn't support | N+1 rolling upgrade |
| One controller, maintenance window accepted | Pre-download, then activate |
| Fault in one access point model, controller healthy | APSP, with a site filter |

<!-- section: dashboard-firmware | objectives: 6.1.1 -->
## Firmware on the Meraki dashboard

The cloud delivers firmware to the access points; there is no image to copy. The administrator decides **when** and **how**. An automated upgrade is announced by email, usually one to two weeks ahead, and takes place in the **maintenance window** of the network. It can be moved to another date, but you can't opt out of upgrades as such. With a template, each network is upgraded at the chosen hour in its own time zone.

Releases have three stages: **Beta** for tests, **Generally Available** for production, and **Recommended Release**, the most proven one. The firmware status is **Good**, **Warning** (end of maintenance in less than six months) or **Critical** (date passed).

For a wireless network, the **upgrade strategy** is the main choice:

| Strategy | Behavior |
| --- | --- |
| **Minimize total upgrade time** (generally the default) | All access points download and restart at almost the same time; clients lose the network for part of it |
| **Minimize client downtime** | The dashboard forms groups by itself and upgrades one after another; longer |

The dashboard forms the groups from its own data. It doesn't consider AP tags or the VLANs of the SSIDs, and you don't choose the groups. An access point that can't reach the cloud after its restart returns to the old firmware by itself.

**Rollback**: within 14 days, a network can return to the version that it ran before. Later, it goes to the last production-ready version. Beta firmware is installed only if the network accepts it (or already runs an older beta); try it on a small test network with your own devices.

<!-- section: before-after | objectives: 6.1.1 -->
## Before and after the change

A short checklist:

| When | Check |
| --- | --- |
| Before | Release notes: every access point model in service is still supported. A new release can drop old models, which then can't join |
| Before | Copy of the configuration outside the controller. If it uses password encryption, configure this encryption on a new controller **before** you import the copy |
| Before | Enough free space in flash (`install remove inactive` deletes packages no longer used) |
| Before | Number of access points and clients, to compare afterwards (`show ap summary`, `show wireless client summary`) |
| Before | Secondary controllers run the same release, otherwise an access point that changes controller downloads an image again |
| After | Same number of access points, test clients of each type connected, then `install commit` |

<!-- section: key-points -->
## Key points

- SMU: controller fix, hot or cold. APSP: access point fix. APDP: new access point model without a new release.
- Add, activate, commit. Without a commit, the software goes back after six hours.
- Pre-download fills the backup image while clients work. Check `show ap image` before you activate.
- ISSU: SSO pair, install mode, pre-download mandatory, upgrade only. Standby first, then switchover, then access points in groups.
- N+1: second controller in the same mobility group, access points moved there and back.
- Dashboard: maintenance window, two strategies, rollback to the previous version within 14 days.
