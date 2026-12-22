Every control connection in Cisco Catalyst SD-WAN is authenticated twice: by a certificate that chains to a trusted root, and by a list of authorized serial numbers. Objective 2.3 asks you to configure both, the certificate authority settings and the device allow lists in SD-WAN Manager. Objective 2.4 asks you to troubleshoot what happens when either check fails, or when the network itself blocks the DTLS or TLS sessions. Most failures leave an error code in `show sdwan control connection-history`, so learning the codes is the fastest way to answer these questions.

<!-- section: auth-sequence | objectives: 2.3.1, 2.4.1 -->
## What is checked when a WAN Edge joins

The onboarding guide describes this sequence:

1. The WAN Edge opens a DTLS session to the **SD-WAN Validator**. The Validator sees the outer (possibly translated) address and port of the edge.
2. The edge checks the Validator certificate: it must chain to a trusted root and carry the **same organization name** as the edge.
3. In parallel, the Validator sends a 256-bit random challenge. The edge answers with its serial number, chassis number, board ID certificate and the signed challenge. The Validator checks the serial and chassis numbers against the **WAN Edge authorized list**.
4. The Validator gives the edge the addresses of the SD-WAN Manager and Controllers and the Controllers' serial numbers, tells the Controllers about the edge, then tears down the Validator session.
5. The edge connects to **SD-WAN Manager**, which pushes its configuration. If no configuration (template or configuration group) is attached, the result is the `NOVMCFG` error.
6. The edge connects to each **SD-WAN Controller**. It checks the Controller serial number against the list it received, and the organization name. The DTLS session stays up and OMP starts.

The Validator also gives the Controllers the WAN Edge list and the Controller serial numbers, which it receives from SD-WAN Manager. Controllers discover each other through the Validator and form a full mesh.

Each WAN Edge has a serial number in its certificate (in a hardware router, the board ID chip) and a chassis number. The two are mapped one to one.

> **Exam trap.** The Validator session is temporary by design. A WAN Edge with permanent connections to the Manager and the Controllers and no Validator in `show sdwan control connections` is healthy.

<!-- section: certificates | objectives: 2.3.1 -->
## Certificate authorities

Choose the certificate authority under **Administration > Settings > Certificate settings**, separately for each device class:

| Device class | Options |
| --- | --- |
| Control components | Cisco PKI, or Enterprise |
| WAN Edge cloud (virtual routers) | Cisco PKI, Enterprise, or Automated (signed by SD-WAN Manager; offered only to deployments that upgraded to 20.18.1) |
| Hardware WAN Edge | Cisco PKI (the factory SUDI certificate), or Enterprise |

**Cisco PKI** is tied to your Smart Account and Virtual Account: requests are approved automatically, with a limit of 100 certificates per Virtual Account. Since 20.18.1 it is the default for virtual routers and control components.

**Enterprise certificates** come from your own CA:

- Enrollment is manual, by EST, or by SCEP (reached through VPN 0 or VPN 512).
- Certificates are Base64 encoded, with RSA keys from 2048 to 4096 bits.
- Install the enterprise root under **Administration > Root CA Management**. A device reset removes it.
- The certificate's organizational unit (OU) is the organization name, unless you run 20.12.2 / 20.13.1 or later, where it no longer has to match.

For a WAN Edge with an enterprise certificate, the IOS XE commands are:

```text
Edge1# request platform software sdwan root-cert-chain install bootflash:root-chain
Edge1# request platform software sdwan csr upload bootflash:cert.csr
Edge1# request platform software sdwan certificate install bootflash:cert.crt
```

Check the result with `show sdwan certificate installed`, `root-ca-cert`, `serial` and `validity`.

```text
Edge1# show sdwan certificate validity
The certificate is valid from Aug 5 14:19:01 2025 GMT (Current date is Mon Dec 14 22:01:08 GMT 2026) & valid until May 14 20:25:41 2035 GMT
```

> **Exam trap.** The validity check uses the router clock. A router whose clock is years behind sees a valid certificate as not yet valid, and control connections fail. Check `show clock` and NTP before you reinstall certificates.

<!-- section: device-lists | objectives: 2.3.1 -->
## Device allow lists

Two lists decide which devices may join:

| List | Source | Where you manage it |
| --- | --- | --- |
| WAN Edge authorized serial number list | Provisioning file downloaded from the Plug and Play portal (Control Components, formerly Controllers, then Provisioning File), or Smart Account sync | Configuration > Certificates > WAN Edge List |
| Control component serial numbers | Learned by SD-WAN Manager when each component's certificate is installed | Configuration > Certificates > Control Components (named Controllers before 17.13.1a / 20.13.1) |

On the **WAN Edge List** tab, each device has a Validate state:

| State | Effect |
| --- | --- |
| Valid | Control and data planes come up |
| Staging | Control connections come up, but no data plane traffic is forwarded; use it to configure and test a device before it carries traffic |
| Invalid | The device cannot join |

After any change, click **Send to Controllers** so that the Validators and Controllers get the new list. On the Control Components tab, **Send to Validator** pushes the Controller serial numbers. After adding devices in the PnP portal, sync the Smart Account again, or upload a new file.

An expired certificate can also put a device into staging, when the optional quarantine is enabled. Renewing the certificate takes the device out of it. The quarantine applies to devices with hardware certificates and to software devices, not to TPM/SUDI devices or control components. Since 20.18.1, SD-WAN Manager stages a new edge certificate (`show sdwan certificate staged`) and tests it with the Validator before it installs it.

> **Exam tip.** "The device appears in SD-WAN Manager and has control connections but passes no user traffic" describes a device left in Staging. Set it to Valid and send the list to the Controllers. If an expired certificate put it there, renew the certificate.

<!-- section: control-prerequisites | objectives: 2.4.1 -->
## Troubleshooting method and ports

Before you read error codes, check the basics from Cisco's control connection tech note:

- A valid certificate and root chain are installed.
- `system-ip`, `site-id`, `organization-name` and `vbond` are configured.
- A VPN 0 interface has a `tunnel-interface`, and the TLOC is up in `show sdwan control local-properties`.
- The clock is correct (`show clock`).
- The Validator name resolves. When DNS fails, no connection attempt appears at all.

Ports used by the control plane:

| Item | Value |
| --- | --- |
| DTLS base port | UDP 12346 (`system port-offset`, 0 to 19, moves it) |
| Port hopping | After failures, the edge tries the next port in 20-port steps (12366, 12386, 12406, 12426); the cycle then returns to 12346; Cisco recommends `no port-hop` (or static entries) on data center devices; `request platform software sdwan port_hop color` forces a hop |
| Multi-core Manager and Controller | Each core uses its own port: DTLS 12346 plus 100 per core, TLS TCP 23456 plus 100 per core |
| Validator | UDP 12346 only; no port hopping |

<!-- section: error-codes | objectives: 2.4.1 -->
## Reading connection-history error codes

```text
Edge1# show sdwan control connection-history
Legend for Errors
CTORGNMMIS - Certificate Org name mismatch.   SSLNFAIL - Failure to create new SSL context.
...
                                                    PEER                 PEER
PEER   PEER      PEER       SITE  DOMAIN  PEER          PRIVATE  PEER          PUBLIC                                 LOCAL       REMOTE  REPEAT
TYPE   PROTOCOL  SYSTEM IP  ID    ID      PRIVATE IP    PORT     PUBLIC IP     PORT    LOCAL COLOR      STATE      ERROR       ERROR   COUNT   DOWNTIME
-----------------------------------------------------------------------------------------------------------------------------------------------------------
vbond  dtls      0.0.0.0    0     0       203.0.113.10  12346    203.0.113.10  12346   public-internet  tear_down  CTORGNMMIS  NOERR   14      2026-12-14T08:12:40+0000
```

Here the edge reaches the Validator but rejects it: the organization name in the Validator certificate differs from the one configured on the edge. The name is case-sensitive; fix `organization-name` on the edge.

Read the two error columns separately. LOCAL ERROR is the error raised by the router itself, and REMOTE ERROR is the error reported by the control component. A local `CRTVERFL` means that the router could not verify the peer: check the root certificates it holds with `show sdwan certificate root-ca-cert`. A remote `CRTVERFL` means that the control component could not verify the router, so the missing root certificate is on its side.

| Code | Meaning | Typical fix |
| --- | --- | --- |
| DCONFAIL | DTLS connection failure | Firewall, NAT, next hop or default route in VPN 0; test with ping, traceroute or a packet capture |
| CTORGNMMIS | Certificate organization name mismatch | Same organization name on every device |
| CRTVERFL | Failed to verify the peer certificate | Root chain missing or wrong, or wrong clock |
| CERTEXPRD | Certificate expired | Renew the certificate |
| VSCRTREV / VECRTREV | Controller certificate revoked, or WAN Edge serial invalidated | Check the device state in SD-WAN Manager (Configuration > Certificates) |
| SERNTPRES / CRTREJSER / BIDNTVRFD | Serial number not present, challenge rejected, board ID not verified | Add the device to the list and Send to Controllers; check the PID in the PnP portal; check `show orchestrator valid-vedges` on the Validator |
| NOVMCFG | No configuration for the device in SD-WAN Manager | Attach a template or configuration group |
| DISTLOC | TLOC disabled | Follows a clear, a color change or a system IP change |
| VB_TMO / VM_TMO / VS_TMO / VP_TMO | Validator, Manager, Controller or WAN Edge peer timed out | Reachability or packet loss |
| DUPSER / DUPSYSIPDEL | Duplicate serial number or duplicate system IP | Each device needs its own serial number and system IP |
| DISCVBD | Disconnect from the Validator after register reply | Normal: the Validator session is temporary |

`show sdwan control connections` lists the current peers, and `show sdwan control summary` counts Validators, Managers and Controllers. On the Validator, `show orchestrator valid-vedges` and `show orchestrator valid-vsmarts` show the allow lists it holds. `clear sdwan control connection-history` empties the history before a new test.

> **Exam trap.** `DISCVBD` with `tear_down` is not a fault. Look for a repeating error with a growing REPEAT COUNT instead.

<!-- section: key-points -->
## Key points

- Two checks: certificate (chain and organization name) and serial number allow list. Both must pass with the Validator, the Manager and each Controller.
- Certificate settings per device class: Cisco PKI (Smart Account, automatic) or Enterprise (manual, EST, SCEP); hardware routers use SUDI with Cisco PKI.
- WAN Edge List: Valid, Staging (control only), Invalid; always Send to Controllers after a change.
- Check basics first: certificate, system values, tunnel interface, clock, DNS.
- DTLS UDP 12346 plus port hopping; TLS TCP 23456; the Validator never hops.
- Key codes: CTORGNMMIS organization name, CRTVERFL root or clock, SERNTPRES serial missing, NOVMCFG no configuration, DCONFAIL reachability.
