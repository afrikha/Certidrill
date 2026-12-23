A security feature that works too well looks like a network fault: a server loses its gateway, a port goes down, a link carries nothing. The opposite also happens: traffic flows, but it isn't encrypted. This chapter covers Nexus 9000 switches with NX-OS 10.6(x): DHCP snooping, Dynamic ARP Inspection (DAI), Ethernet port security and MACsec. Port security on Fibre Channel is a different feature (chapter 56).

<!-- section: fhs-evidence | objectives: 5.3.3 -->
## Which feature dropped the traffic?

In the normal state, DHCP snooping builds a table of bindings (MAC address, IP address, VLAN, interface). DAI checks the ARP packets of untrusted ports against it. Port security works alone: it limits the MAC addresses of an interface. The three leave different traces:

| Feature | State of the port | Where to look | What proves it |
| --- | --- | --- | --- |
| DHCP snooping | Up | `show ip dhcp snooping`, then `show ip dhcp snooping binding` | The server's port is untrusted, or the binding is missing |
| DAI | Up | `show ip arp inspection statistics vlan 100` | `ARP Req Dropped` grows, and the sender has no binding |
| IP Source Guard | Up | `show ip ver source` | The IP traffic of a host without a binding is dropped, not only its ARP |
| Port security, action shutdown | Err-disabled | `show port-security` | `SecurityViolation` isn't zero |
| Port security, action restrict | Up | `show port-security` | `SecurityViolation` grows |

Three rules explain most DHCP snooping and DAI tickets:

- Every interface is **untrusted** by default, for both features. The two trust commands are separate.
- An untrusted port drops the server's messages (DHCPOFFER, DHCPACK, DHCPNAK). On a vPC pair, both peers need the same DHCP configuration.
- Only a DHCPACK creates a dynamic binding. A host with a fixed address never gets one, and neither does a host on a port **trusted** for DHCP snooping.

> **Exam trap.** DAI inspects ARP, not DHCP. Its statistics contain a counter `DHCP Drops`, but Cisco's guide shows it only in sample outputs, without a definition: prove a missing binding with the binding table. The checks added by `ip arp inspection validate` have their own counters: `SMAC Fails`, `DMAC Fails` and `IP Fails`.

<!-- section: dai-case | objectives: 5.3.3 -->
## Worked case: one server loses its gateway

DHCP snooping has run in VLAN 100 of N9K-1 for a month. Last night, an engineer enabled DAI. This morning, the DHCP clients work, but the database server on Ethernet1/11 (10.1.100.50, address typed by hand) can't reach its gateway. Its port is up.

```text
N9K-1# show ip arp inspection statistics vlan 100
ARP Req Forwarded  = 18
ARP Res Forwarded  = 6
ARP Req Dropped    = 42
ARP Res Dropped    = 0
DHCP Drops         = 42
DHCP Permits       = 24
SMAC Fails-ARP Req = 0
SMAC Fails-ARP Res = 0
DMAC Fails-ARP Res = 0
IP Fails-ARP Req   = 0
IP Fails-ARP Res   = 0

N9K-1# show ip dhcp snooping binding
MacAddress         IpAddress    LeaseSec  Type           VLAN  Interface
00:00:5E:00:53:01  10.1.100.21  6943      dhcp-snooping  100   Ethernet1/10
```

1. DAI drops 42 ARP requests. The validation counters are at zero, so an added check isn't the cause.
2. 24 ARP packets passed (18 + 6): DAI itself works.
3. The table has no line for 10.1.100.50 on Ethernet1/11: the binding is missing.

The fix is a static entry:

```text
N9K-1(config)# ip source binding 10.1.100.50 0000.5e00.5302 vlan 100 interface ethernet 1/11
```

`ip arp inspection trust` on Ethernet1/11 would also bring the server back, but the port would then skip every check. Trust is for links to switches that run DAI.

A missing log message proves nothing, because Cisco's guide contradicts itself on this point: read the counters and `show ip arp inspection log`.

<!-- section: fhs-symptoms | objectives: 5.3.3 -->
## DHCP snooping and DAI symptoms

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No client gets an address after snooping was enabled | The uplink to the DHCP server has no `ip dhcp snooping trust` | The server's replies arrive on an untrusted port | Trust the uplink only |
| Same symptom, the trust is right | A VACL on the VLAN | It must permit DHCP | Permit it |
| One client gets no address | Its source MAC and the hardware address in the request differ | MAC verification is on by default, on untrusted ports | `no ip dhcp snooping verify mac-address`, if it is legitimate |
| A rogue server still answers | Snooping is on globally, but VLAN 100 isn't in the list | Snooping needs the feature, the global command **and** the VLAN | `ip dhcp snooping vlan 100` |
| Clients have addresses, the binding table stays empty | The same switch is the DHCP relay, or the VLAN is a VXLAN VLAN | Snooping doesn't work in these two cases | Move the function. From 10.1(1), the DHCP relay can build a binding database for DAI |
| Hosts behind a second switch fail when DAI starts | ARP drops on the inter-switch link | The link is untrusted, and the local table doesn't know these hosts | `ip arp inspection trust`, if the second switch runs DAI. On a port channel, the channel decides, not the member |
| The DAI commands are refused | The `arp-ether` TCAM region isn't in effect | The region must be carved first | Carve, save, reload |
| MAC checks stopped after a change | Only `validate ip` is left in the configuration | Each `validate` command replaces the previous one | One command with all the keywords |

> **Exam trap.** DAI checks incoming packets only. If a neighbor switch without DAI is behind a **trusted** link, its hosts can still poison the caches of the VLAN, and every local counter stays clean.

<!-- section: port-security | objectives: 5.3.3 -->
## Ethernet port security: count, move or restrict

A secure interface accepts **one** MAC address by default, and a violation shuts it down. The usual ticket: a server becomes a hypervisor, and the port goes down.

```text
N9K-1# show port-security
----------------------------------------------------------------------------
Secure Port    MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action
(Count)       (Count)          (Count)
----------------------------------------------------------------------------
Ethernet1/12         1             1              1              Shutdown
```

`CurrentAddr` equals `MaxSecureAddr`, and there is one violation: a second MAC address arrived. Set a realistic limit first (`switchport port-security maximum 10`), then enter `shutdown` and `no shutdown`. Automatic recovery (`errdisable recovery cause psecure-violation`, 300 seconds) is off by default.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Err-disabled, count **at** the maximum | Table above | Too many addresses | Raise the limit or remove the device |
| Err-disabled, count **below** the maximum | A secure MAC address was seen on another interface of the same VLAN | MAC move violation | Find the duplicate or the moved host |
| Violation on a trunk, count **below** the maximum | A VLAN maximum | The limit of one VLAN is reached | Raise it, within the interface maximum |
| Port up, old hosts work, new ones don't | Action `Restrict`, the violation count grows | Frames from unknown addresses are dropped | Raise the limit if the hosts are legitimate |
| Secure addresses are gone after a reload | Type `DYNAMIC` in `show port-security address` | Dynamic addresses live in memory | Sticky learning or static addresses |
| A static address, a maximum or an action has no effect on a vPC | It was entered on the secondary peer | The primary peer decides | Enter it on the primary |

A move appears in the log only if the L2FM logging level is 4 or 5. A MAC move err-disables the interface whatever action is configured, including restrict.

<!-- section: macsec-evidence | objectives: 5.3.4 -->
## Reading a MACsec session

In the normal state, each end shows one peer and the status `Secured`, and one of the two ends is the key server. Both ends need the same key ID, which is the name of the key (**CKN**), and the same octet string, which is the key itself (**CAK**).

| Command | What it settles |
| --- | --- |
| `show macsec mka session` | `Secured` or `Pending`, number of peers, primary or fallback key |
| `show macsec mka summary` | Which policy and keychains the interface uses, and the operational cipher |
| `show macsec mka session details` | CKN, `Peer CAK`, confidentiality offset, EAPOL address and EtherType |
| `show macsec mka statistics` | MKA packets sent and received, and the reason for the failures |

The security policy then decides what the user sees. With `should-secure`, the default, unencrypted packets pass while the session is pending. With `must-secure`, packets without a MACsec header are dropped, LLDP included; from 10.5(3)F, `no protocol lldp encrypted` lets LLDP pass on some 9300 switches.

> **Exam trap.** The same key error gives two different tickets. With `should-secure`, the link works and only an audit finds the problem. With `must-secure`, the link is up and carries no user traffic.

<!-- section: macsec-case | objectives: 5.3.4 -->
## Worked case: the link works, but in clear text

The link between leaf N9K-1 and spine N9K-9 must be encrypted. Routing is up and nobody complains. An audit asks for proof.

```text
N9K-1# show macsec mka session
Interface      Local-TxSCI          # Peers  Status   Key-Server  Auth Mode
-------------- -------------------- -------- -------- ----------- ------------
Ethernet1/49   2c33.11b8.7d14/0001  0        Pending  Yes         PRIMARY-PSK
-------------- -------------------- -------- -------- ----------- ------------
Total Number of Sessions : 1
Secured Sessions : 0
Pending Sessions : 1
```

Both ends use the system default policy, without a fallback keychain and without changes to EAPOL. The keychains read:

```text
N9K-1                              N9K-9
key chain KC-SPINE macsec          key chain KC-LEAF macsec
  key 1000                           key 1010
```

The two octet strings are identical, and neither key has a lifetime.

- The keychain **names** differ: no effect, a name is local.
- The **key IDs** differ, 1000 and 1010. The key ID is the CKN: this is the cause.

Traffic passes because the default policy is `should-secure`. The fix is a key 1000 with the same octet string on N9K-9. The proof is `Secured` with one peer, on both ends.

If only the octet string is wrong, you can't overwrite it: create a new key or a new keychain.

<!-- section: macsec-symptoms | objectives: 5.3.4 -->
## MACsec symptoms and causes

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Primary `Pending`, fallback `Secured` | Two lines for one interface | The primary key doesn't match or has expired; the link is still encrypted | Repair the primary key |
| Pending with one type of peer only | The policy has `cipher-suite enforce-peer`; the peer offers a cipher outside the list | The peer is refused | Complete the list; this switch must also be the key server |
| Pending, the keys are identical | `Eapol dest mac` or `Ether-type` differs; `Ethertype Mismatch` may grow | EAPOL was changed on one side | Same values on both ends |
| The session fails at a fixed date | `send-lifetime` of two keys without overlap | A period without an active key | Overlap the lifetimes, check the clocks (UTC by default) |
| Authorization pending after a keychain edit | A key without its octet string | Incomplete key | Complete it, leave with `exit` or `end`, then flap the port if needed |
| One end secured, the other pending | The cipher of the policy in use was changed | The port wasn't flapped | `shutdown`, `no shutdown` |
| Keys lost after an ASCII reload | `key-chain macsec-psk no-show` is configured | The key was hidden, so it wasn't replayed | Remove the command before the reload, then put it back |
| MACsec refused on a port channel | Command entered on the port-channel interface | MACsec goes on the member ports | Same configuration on every member |

- After a primary key change, a session secured on the **old** primary key doesn't move to the fallback. It stays on the old key and shows that it is rekeying.
- The fallback keychain has only **one** key, with an infinite lifetime and a CKN that differs from every primary CKN.

> **Exam tip.** Priority flow control and link-level flow control aren't supported with MACsec. On a lossless link, the keys aren't the first suspect.

<!-- section: key-points -->
## Key points

- Port up and ARP drops: DAI. Port err-disabled: port security. No address at all: look for the DHCP snooping trust.
- ARP drops, validation counters at zero, no line in the binding table: a fixed address needs `ip source binding`.
- Port security: count at the maximum means too many addresses; count below it points to a MAC move.
- MACsec: the key ID (CKN) and the octet string must match; the keychain name doesn't matter.
- `Pending` with working traffic means `should-secure`. `Pending` without traffic means `must-secure`.
- A fallback session that is `Secured` keeps the link encrypted, but the primary key needs repair.
