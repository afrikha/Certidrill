The whole configuration of an ACI fabric is one tree of managed objects held by the APIC cluster, so it can be exported, compared and restored as a unit. This chapter covers the two places where a backup can live (a snapshot on the controllers or an archive on a remote server), rollback between snapshots, the import types and modes, and AES encryption, without which a backup contains no passwords.

<!-- section: snapshot-export | objectives: 5.3.1 -->
## Snapshot or remote export

Both are produced by the same object, the **configuration export policy** (`configExportP`). It collects the user-configurable object trees from all the shards of the APIC database and writes one compressed archive, in JSON or XML. One option decides where it goes:

| | Snapshot | Remote export |
| --- | --- | --- |
| Export policy setting | **Snapshot** selected (`snapshot="true"`) | Snapshot cleared, **remote location** selected |
| Stored on | The APIC cluster, replicated between controllers | An external server (FTP, SFTP or SCP) |
| Usable for rollback | Yes | Not directly: import it as a snapshot first |
| Survives the loss of the cluster | **No** | Yes |
| Typical use | Safety point before a change | Disaster recovery, copy for another fabric |

If `snapshot` is true, any remote location in the policy is ignored.

A backup holds **configuration**, not state: endpoints, faults, statistics and logs are not in it. Technical support files, statistics and core files have their own export policies; do not confuse them with a configuration backup.

> **Exam trap.** Snapshots are stored on the controllers that they protect. A plan that must survive the loss of the whole APIC cluster needs a **remote location**, on demand or scheduled.

<!-- section: export-policy | objectives: 5.3.1 -->
## Creating export policies

First create the **remote location** (`fileRemotePath`) under **Admin > Import/Export > Remote Locations**: host, protocol, directory (not a file name), credentials and the management EPG used to reach the server. The password must be entered again whenever the object is modified.

Then create the policy under **Admin > Import/Export > Export Policies > Configuration**:

| Field | Meaning |
| --- | --- |
| Format | JSON or XML |
| Start Now | Yes for a one-time export, No to use a scheduler |
| Target DN | Empty for the **full configuration**; the DN of a tenant, `uni/infra` or `uni/fabric` for part of it |
| Snapshot | Selected: store on the controllers. Cleared: use the export destination |
| Scheduler | A trigger scheduler with recurring or one-time windows |
| Encryption | Reflects the global AES setting (see below) |

Two policies are already there: **defaultOneTime** for manual exports and **defaultAuto**, which holds the **recurring snapshots**. The same payload can be posted to `uni/fabric`:

```json
{
  "configExportP": {
    "attributes": {
      "name": "nightly", "format": "json", "targetDn": "",
      "snapshot": "false", "adminSt": "triggered"
    },
    "children": [
      { "configRsRemotePath": { "attributes": { "tnFileRemotePathName": "backup-srv" } } },
      { "configRsExportScheduler": { "attributes": { "tnTrigSchedPName": "every-night" } } }
    ]
  }
}
```

`adminSt` set to `triggered` runs the policy at once; the scheduler relation runs it at each window. Every run creates a **job** with a state (success, failed, success-with-warnings) and details. Only the last **five** jobs of a policy are kept. "Success with warnings" deserves a look: something was exported or imported incompletely.

If two export policies share a scheduler whose **Maximum Concurrent Nodes** is 1, only one of them runs and the other fails. Increase the value or use two schedulers.

<!-- section: rollback | objectives: 5.3.1 -->
## Comparing and rolling back

**Admin > Config Rollbacks** lists the snapshots. Select a snapshot, choose another one in **Compare with Previous Snapshot**, and the APIC shows the differences. From there you can undo the changes. The rollback object is `configRollbackP`, with the DNs of the two snapshots; its **preview** option generates the differences without changing anything.

A rollback is a **reversal of the differences** between snapshot one (earlier) and snapshot two (later):

| Between the two snapshots, an object was… | Rollback… |
| --- | --- |
| Deleted | Recreates it |
| Created | Deletes it, unless it **or one of its descendants** was modified after the second snapshot |
| Modified | Restores the earlier values, unless it was modified after the second snapshot |

This differs from an import with replace: the rollback touches only what changed between the two snapshots and leaves later, unrelated work alone.

Two operations of the snapshot manager (`configSnapshotManagerP`) move archives between the two worlds:

- **Upload**: copies a snapshot to a remote location (right-click the snapshot, **Upload to Remote Location**).
- **Download**: brings a remote archive in as a snapshot. This is the step required before a remote archive can be used for rollback.

> **Exam tip.** Safe change procedure: take a snapshot, make the change, take a second snapshot, verify. If something is wrong, compare the two and undo. Limit the snapshot to a tenant with the target DN when only that tenant changes.

<!-- section: import-modes | objectives: 5.3.1 -->
## Import types and modes

An import policy (`configImportP`, under **Admin > Import/Export > Import Policies > Configuration**) restores an archive from a remote location or from a snapshot. Two settings decide the result.

**Import type** decides what happens to existing objects:

- **Merge**: the archive is added to the current configuration. Nothing that is absent from the archive is deleted.
- **Replace**: the archive becomes the configuration. Objects that are absent from the archive are **deleted**.

**Import mode** decides what happens on an error:

- **Best-effort**: works **object by object**; an invalid object is skipped and the rest is imported. The children of an object that failed are not configured either.
- **Atomic**: works **shard by shard**; one error in a shard rolls back that whole shard, and the import continues with the others.

| Combination | Supported | Use it when |
| --- | --- | --- |
| Merge + best-effort | Yes | Adding configuration, or importing an archive from another release: what can be applied is applied |
| Merge + atomic | Yes | Adding configuration, but never half of a shard |
| Replace + atomic | Yes | **Returning to a known state**, with the removal of everything created since the backup |
| Replace + best-effort | **No** | Replace works only in atomic mode |

Shards are applied in a fixed order: **infra, fabric, tenant common, then all the others**. Tenants refer to objects of the first three, so these must exist first.

If the release of the archive is incompatible with the running one, an atomic import terminates, while best-effort skips the incompatible shards and imports the rest. A configuration exported by an older release can be imported in a newer one; an archive with AES-encrypted fields cannot be imported in an older release.

```json
{
  "configImportP": {
    "attributes": {
      "name": "restore", "fileName": "ce2_nightly-backup.tar.gz",
      "importType": "replace", "importMode": "atomic",
      "snapshot": "false", "failOnDecryptErrors": "true", "adminSt": "triggered"
    },
    "children": [
      { "configRsRemotePath": { "attributes": { "tnFileRemotePathName": "backup-srv" } } }
    ]
  }
}
```

> **Exam trap.** Tenant `Dev` was created after last night's backup. **Merge** leaves it in place; **atomic replace** deletes it. "Restore exactly the backup" means replace; "without affecting what was added since" means merge.

<!-- section: aes-encryption | objectives: 5.3.1 -->
## AES encryption of secure properties

Passwords, certificates and other **secure properties** (VMM credentials, RADIUS and TACACS+ keys, local user passwords) are exported **only if AES encryption is enabled**. The encryption protects these fields; it is not a password on the whole file.

| AES encryption at export | Archive contains | Consequence of a restore |
| --- | --- | --- |
| Enabled | Secure fields, encrypted with AES-256 | Complete, if the importing fabric has the same passphrase |
| Disabled | **No** secure fields | vCenter, AAA and other integrations lose their credentials; a replace can lock out every user |

Rules:

- The setting is **global**: **System > System Settings > Global AES Passphrase Encryption Settings**. It cannot be enabled for one tenant or one policy only.
- The **passphrase** has 16 to 32 characters. The APIC derives the keys from it, does not store it and never exports the keys: keep it in a safe place. If it is lost, configure a new one and **export again**; the old archives can then no longer be decrypted.
- The same passphrase always gives the same keys. To import the archive in a **replacement cluster or another fabric**, configure the same passphrase there **before** the import. The GUI shows a hash that lets you compare the two fabrics.
- **Fail Import if secure fields cannot be decrypted** is selected by default: an archive encrypted with another passphrase is rejected before any shard is applied. Leave it selected. Clearing it imports blank passwords and can lock out the administrators.
- An archive exported without secure properties must be imported with **merge**, which keeps the existing passwords.
- An export limited to a subtree through the REST API (a tenant, for example) does not include the secure properties.

Exporting without encryption has one legitimate use: giving the configuration to someone else, such as Cisco support, for troubleshooting.

> **Exam trap.** After a restore, all policies are back but the VMM domain cannot log in to vCenter. The export was made without AES encryption, so the credentials were never in the archive. Reimporting the same file does not help; re-enter the credentials, enable encryption and take a new backup.

<!-- section: recovery-plan | objectives: 5.3.1 -->
## Which tool for which situation

| Situation | Answer |
| --- | --- |
| Undo this morning's change in one tenant | Rollback between two snapshots |
| Recover after the loss of all controllers | Remote archive, same AES passphrase, import with replace and atomic |
| Copy a tenant to a lab fabric | Export with the tenant as target DN, import with merge |
| Import an archive in which some objects no longer exist on this release | Merge with best-effort |
| Roll back, but the only backup is on the SCP server | Download it as a snapshot, then roll back |
| Check what a rollback would do | Preview |
| Job reports a download failure | Reachability, remote location credentials and path |
| Job reports a parse error | The archive was edited by hand or is damaged |

After an import on a freshly initialized fabric, check the time zone of the cluster: it returns to UTC. Set it again if needed.

<!-- section: key-points -->
## Key points

- One export policy, two destinations: a snapshot stays on the APIC cluster, a remote location survives its loss.
- `defaultOneTime` for manual exports, `defaultAuto` for recurring snapshots; an empty target DN exports everything.
- Rollback works between two **snapshots** and reverses only their differences; a remote archive must first be downloaded as a snapshot; preview changes nothing.
- Merge adds, replace deletes what is not in the archive; best-effort skips objects, atomic rolls back shards; replace requires atomic.
- Import order: infra, fabric, common, other shards.
- AES encryption is global, uses a passphrase of 16 to 32 characters that cannot be recovered, and is the only way to have passwords in the backup; the importing fabric needs the same passphrase.

Sources: Basic Configuration Guide 6.2(x): [Configuration backup and recovery](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/configuration-backup-and-recovery.html), [Controller Configuration Backup, Restore, and Rollback](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/controller-configuration-backup-restore-and-rollback.html); [Management Tools, ACI Fundamentals 6.2(x)](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/management-tools-62x.html), [Cisco ACI Configuration Files: Import and Export](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/kb/b_KB_Using_Import_Export_to_Recover_Config_States.html), [ACI Best Practices Quick Summary](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-best-practices-quick-summary.html).
