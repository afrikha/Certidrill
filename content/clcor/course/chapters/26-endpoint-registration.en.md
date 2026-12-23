A phone has power, but its screen says that it is registering, and this never ends. A phone goes through many steps before it registers, and each one leaves evidence. This chapter covers objective 2.3.1 on premises: SIP phones on Unified CM 15, then the two forms of registration on CUBE. See chapters 21 and 22 to add a device, 18 for network services, 16 for certificates and 23 for SIP.

<!-- section: sequence | objectives: 2.3.1 -->
## What a phone does before it registers

Registration is the **last** step. Until then, call control doesn't know the phone.

| Step | What happens | If it fails |
| --- | --- | --- |
| 1. Power and VLAN | The switch supplies power and announces the voice VLAN by CDP or LLDP | No power, or an address from the data VLAN |
| 2. DHCP | Address, mask, gateway, DNS, and the TFTP server in option 150 | No address, or no TFTP server |
| 3. CTL file | The phone asks TFTP for a certificate trust list. In a non-secure cluster the answer is **404 Not Found** | The 404 is normal in a non-secure cluster |
| 4. ITL file | It asks for the identity trust list, which says whose signature it can trust | *Verification Failed* if the list comes from an unknown signer |
| 5. Configuration file | It asks for `SEP` + MAC address + `.cnf.xml`, signed if it has a trust list | File not found, or signature refused |
| 6. Registration | SIP REGISTER to the first Unified CM server of the list in this file | No answer, or a refusal |

The configuration file contains the ordered list of servers, the ports (**5060** for SIP, **5061** for SIP over TLS) and the settings of the phone. So a phone that has never received its file doesn't know where to register.

The order in a capture of a healthy phone:

```text
GET CTLSEP001122334455.tlv            404 Not Found
GET ITLSEP001122334455.tlv            200 OK
GET SEP001122334455.cnf.xml.sgn       200 OK
SIP REGISTER to 10.20.1.11            100 Trying, 200 OK
```

> **Exam trap.** Don't look for a certificate problem because the CTL request gives 404. Only a cluster in mixed mode, where devices can use encryption, has a CTL file. Look at the **next** requests.

<!-- section: register | objectives: 2.3.1 -->
## The REGISTER exchange

REGISTER tells the server: "for calls to 2145, use this address, for this time".

```text
REGISTER sip:10.20.1.11 SIP/2.0
From: <sip:2145@10.20.1.11>;tag=8c1f
To: <sip:2145@10.20.1.11>
Call-ID: 6d3e90aa@10.20.10.21
CSeq: 101 REGISTER
Contact: <sip:2145@10.20.10.21:5060;transport=tcp>
Expires: 3600

SIP/2.0 200 OK
Contact: <sip:2145@10.20.10.21:5060;transport=tcp>
Expires: 120
```

- `To` is the address to register, and `Contact` is where the phone can be reached.
- The phone asks for 3600 seconds, but **the server decides**: 120 seconds, the default keepalive interval of SIP phones on Unified CM.
- If no REGISTER arrives in time, Unified CM unregisters the phone. Calls to and from it are then impossible.
- A REGISTER with `Expires: 0` removes the registration.

| Response | Meaning | What to check |
| --- | --- | --- |
| 401 Unauthorized | Request for digest authentication. **Normal once**, if the phone then sends its credentials and gets 200 | Repeated 401: user name or password |
| 403 Forbidden | The server understood and refuses | Account, permission, policy of the registrar |
| 404 Not Found | The user or the device isn't known | Device and user ID in the configuration |
| 423 Interval Too Brief | The requested duration is too short; `Min-Expires` gives the minimum | Expiry timer of the client |
| 503 Service Unavailable | The server can't serve the request now | Service, overload, missing registrar |
| No response | The request or the answer is lost | Route, firewall, port, transport, service stopped |

**Digest authentication** proves that the client knows a password without sending it in clear text. It doesn't encrypt the signaling.

> **Exam trap.** A capture with one 401 followed by 200 OK is a success. The credentials are wrong only if a REGISTER that **contains** an `Authorization` header is refused again.

<!-- section: unified-cm-reasons | objectives: 2.3.1 -->
## What Unified CM says about a refused phone

Unified CM writes an alarm when a phone fails, with a reason. Two alarms are easily confused:

- **EndPointTransientConnection**: a connection started and was cut **before** the registration was complete. The phone never got in.
- **EndPointUnregistered**: a phone that **was** registered isn't any more.

The most useful reasons of the first alarm:

| Reason | Meaning | Correction |
| --- | --- | --- |
| DatabaseConfigurationError | The device isn't in the database, and autoregistration is disabled or not possible | Add the device with the right MAC address |
| DeviceTypeMismatch | The model that registers isn't the configured product type | Delete the entry and add the right model |
| ProtocolMismatch | SIP on one side, SCCP on the other | Protocol and firmware load of the device |
| AuthenticationError | TLS or digest authentication failed | Digest user and credentials, certificate |
| InvalidX509NameInCertificate | The name in the peer's certificate isn't the configured one | X.509 subject name |
| SecurityMismatch | The security settings of the phone and of Unified CM differ | Security profile, then reset the phone so that it takes its new file. With a non-secure profile, a third-party phone must use UDP or TCP, not TLS |
| UniqueDeviceForUserNotFound | Two third-party SIP devices have the same digest user. Unified CM finds such a device by this user, not by a MAC address | One digest user per device |
| ExpiresTimeTooSmall | Duration under the minimum; answer 423 | Timer of the device |
| ConnectivityError | The connection was cut before the end | Network, power, load of the server |
| DBAccessError | Error while Unified CM built the registration profile of the device | Database replication: `utils dbreplication runtimestate` |

A database problem can also give good phones other reasons of this table.

For a phone that was registered, separate normal events from faults:

| Normal | To investigate |
| --- | --- |
| CallManagerReset, CallManagerRestart, CallManagerApplyConfig: an administrator's action | KeepAliveTimeout: no REGISTER in time, thus network, power or server load |
| DeviceInitiatedReset: the phone restarted | ConnectivityError: connection interrupted |
| FallbackInitiated: the phone went back to a server with a higher priority | DuplicateRegistration, if it returns: check the phone's IP address |

> **Exam trap.** The **number** of a reason depends on the alarm. In release 15, 28 is SecurityMismatch in EndPointTransientConnection, but FallbackInitiated in EndPointUnregistered. Read the name of the alarm first.

**Autoregistration** (chapter 21) is disabled if the first and the last number of its range are equal. When the range is used up, new phones can't register any more, although nothing has changed on the network.

<!-- section: trust-lists | objectives: 2.3.1 -->
## When the phone refuses the server

With a trust list, the phone checks the signature of its files. If it doesn't trust the signer, it shows *Verification Failed*. It asks the **Trust Verification Service** (TVS) of the cluster, on TCP 2445, whether an unknown signer is good. Two situations break this chain:

- the phone comes from **another cluster** and still has the ITL file of the old one;
- both certificates, that of the CallManager and TFTP services and that of TVS, were regenerated **at the same time**. The phone can check neither the new signature nor the service that would confirm it.

The classic symptom: a changed setting never appears on the phone, because the phone refuses each new file.

Compare the list on the phone with that of the server, shown by `show itl` on the command line of Unified CM. If the phone really trusts neither of the two, there are two ways out:

- **Phones of this cluster**: `utils itl reset localkey` on the publisher signs the list again with the recovery key (*ITLRecovery*). Then reset the phones. Their old list must already contain this key.
- **A phone from another cluster**, or without this key: delete the ITL file **on the phone**.

To keep the trust, regenerate one certificate (CallManager first, chapter 16), restart TVS and TFTP, reset the phones, wait until they have returned, and only then regenerate the other.

<!-- section: cube | objectives: 2.3.1 -->
## Registration and CUBE

Registration concerns CUBE in two ways.

**1. CUBE registers itself** with a provider that requires it. The router is the client:

```text
voice class tenant 200
 registrar dns:sip.example.com expires 240 refresh-ratio 50
 credentials number 15550100 username clinic01 password 0 EXAMPLE realm example.com
 authentication username clinic01 password 0 EXAMPLE realm example.com
```

- `registrar`: where to register. With 240 seconds and a ratio of 50 %, CUBE refreshes every 120 seconds.
- `credentials`: the number to register, and the answer to the challenge of the registration. A number that belongs to no POTS (telephone port) dial peer needs this line.
- `authentication`: the answer to the challenge of the **calls**.
- `realm` must be the one in the server's 401. If it is different, CUBE has no credentials for this server.

`show sip-ua register status` lists each number (`Line`), the seconds left (`expires(sec)`) and the state (`registered`). `no` says that the registration isn't active. `debug ccsip messages` shows why: no response, a repeated 401 or a 403.

**2. Phones register through CUBE** with a hosted call control: **registration pass-through**, with two modes:

| | End-to-end | Peer-to-peer |
| --- | --- | --- |
| Address of the registrar | From the URI in the phone's request | From the configuration of CUBE |
| Challenge 401 or 407 | Passed to the phone, which answers | Answered by CUBE with its own credentials |
| CUBE can challenge the phone | No | Yes |
| No `registrar` command on CUBE | No effect | The phone receives **503** |

This service needs the local registrar of CUBE (`registrar server` under `voice service voip` and `sip`), and dial peers, as calls do. The dial peer toward the phones has `session target registrar`: CUBE sends each call to the address that the phone has registered. The mode is part of `registration passthrough`. Two functions protect the hosted platform:

- **`rate-limit`**: phones refresh often with CUBE, and CUBE refreshes less often with the registrar.
- **`registration spike`**: a maximum of pending registrations. Above it, a phone receives 503, for example when a whole site restarts after a power cut.

`show sip-ua registration passthrough status` lists the registrations, with the mode and the duration on each side.

> **Exam trap.** A 503 to a phone behind CUBE doesn't prove that the hosted platform is down. CUBE itself sends it if it has no registrar in peer-to-peer mode, if DNS fails, or if the limit of pending registrations is reached.

<!-- section: method | objectives: 2.3.1 -->
## A method, from the first question to the capture

First question: **one phone, one site or all phones?** One phone: its port, its entry, its trust list. One site: VLAN, DHCP scope, route, firewall. All phones: CallManager and TFTP services, certificates, database.

| Evidence | Look at |
| --- | --- |
| Address of the data VLAN | Voice VLAN of the port, CDP or LLDP |
| No request to TFTP | Option 150 of the scope |
| Request to TFTP, no answer | TFTP service, route, firewall |
| File received, no REGISTER sent | Name of the server not resolved by DNS |
| REGISTER sent, no answer | CallManager service, port 5060 or 5061 |
| REGISTER refused | The response, then the reason in the alarm |

On the phone, read the status messages and the network settings. On Unified CM, collect the CallManager and TFTP traces and the event log with RTMT, the monitoring tool (chapter 36).

**Concrete case.** A technician replaces a broken phone by a newer model, on the same port. Autoregistration is disabled. The new phone doesn't register, and the alarm gives the reason DatabaseConfigurationError. The network works, because the phone reached Unified CM, but the database still contains the MAC address of the old phone. The technician must add the new device; correcting only the MAC address of the old entry would then lead to DeviceTypeMismatch, because the model is different.

<!-- section: key-points -->
## Key points

- Order: VLAN, DHCP, CTL, ITL, configuration file, REGISTER. Find the last step that worked.
- A CTL 404 in a non-secure cluster and one 401 are normal.
- The server sets the duration in its 200 OK; a phone that doesn't refresh in time is unregistered.
- EndPointTransientConnection: never registered. EndPointUnregistered: registered, then lost. The reason gives the cause.
- *Verification Failed*: the phone doesn't trust the signer. Don't regenerate the CallManager and TVS certificates together.
- CUBE registers itself (`registrar`, `credentials`) or passes the registration of phones, end-to-end or peer-to-peer.
