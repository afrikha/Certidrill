A hospital opens a new building. A script must create 900 phones, a web page must let each employee forward their own calls, a screen must show the phones that lost their registration, and the patient software must dial at a click. All four talk to the same Cisco Unified Communications Manager (Unified CM), but through four different interfaces. This chapter covers objectives 3.5.1 to 3.5.3, on premises, with Unified CM 15. The APIs of the cloud are in chapter 57.

<!-- section: families | objectives: 3.5.1, 3.5.3 -->
## The family of Unified CM APIs

| API | Type | Made for |
| --- | --- | --- |
| **AXL** (Administrative XML) | SOAP, XML | Reading and changing the **configuration** database |
| **UDS** (User Data Services) | REST, XML | What **one user** may see and change; directory search |
| **Serviceability** APIs (RisPort70, PerfMon, Control Center, Log Collection, CDRonDemand) | SOAP, XML | The **state** of the system: registrations, counters, services, logs, call records |
| **WebDialer** | SOAP, or an HTML page | **Click to dial** from a web page or a directory |
| **JTAPI** | Java library, on top of CTI | **Controlling calls** and following their events |

Two words separate the types:

- **SOAP** sends an XML envelope, always with `POST`, to one address. The name of the operation is **inside** the envelope. A **WSDL** file describes the operations and their fields, and tools generate code from it.
- **REST** gives an address to each resource. The HTTP method says what to do: `GET` reads, `PUT` changes, `POST` creates, `DELETE` removes.

> **Exam trap.** REST doesn't mean JSON. UDS is a REST API and supports **only XML**, in requests and in responses.

<!-- section: axl | objectives: 3.5.1, 3.5.3 -->
## AXL: the configuration

AXL does by program what an administrator does on the configuration pages: phones, users, partitions, translation patterns, route lists. The operations are named with a verb and an object: `addPhone`, `getPhone`, `listUser`, `updatePhone`, `removeUser`. The answer has the same name plus `Response`, such as `getPhoneResponse`.

A request that lists the users whose ID starts with `ward3`:

```text
POST /axl/ HTTP/1.1
Host: ucm-pub.example.com:8443
Content-Type: text/xml;charset=UTF-8
SOAPAction: "CUCM:DB ver=15.0 listUser"
Authorization: Basic <user:password in Base64>

<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:ns="http://www.cisco.com/AXL/API/15.0">
  <soapenv:Header/>
  <soapenv:Body>
    <ns:listUser>
      <searchCriteria><userid>ward3%</userid></searchCriteria>
      <returnedTags><userid/><firstName/><lastName/></returnedTags>
    </ns:listUser>
  </soapenv:Body>
</soapenv:Envelope>
```

- The address ends with `/axl/`, on port 8443. Send the requests to the **publisher**, the node that holds the writable database.
- `%` is the wildcard. `returnedTags` limits the answer to the fields that you need.
- The **schema version** appears twice, in `SOAPAction` and in the XML namespace, and must be the same in both.

**Versions.** A release of Unified CM accepts several schema versions, its own and older ones. A script that states its version therefore continues to work after an upgrade, as long as this version is still supported. If a request names no version, the **oldest** supported schema is applied, not the newest.

The WSDL is in the AXL toolkit, which you download from the plugins page of your own Unified CM.

**Direct SQL.** `executeSQLQuery` and `executeSQLUpdate` reach the database without the normal operations. The tables can change with any release without notice, so Cisco advises the normal operations whenever possible.

<!-- section: axl-limits | objectives: 3.5.3 -->
## What AXL doesn't do

**AXL isn't a real-time API.** It knows that a phone is configured. To learn whether the phone is registered at this moment, or which calls are in progress, use another interface.

**AXL protects the cluster.** Calls come before scripts:

| Situation | Reaction of AXL | What the script must do |
| --- | --- | --- |
| Too many changes are waiting in the database | New **write** requests get `503 Service Unavailable`; read requests continue | Wait a few seconds, then try again |
| The answer to a read is too large | An error that suggests a number of rows | Split the query, ask for fewer fields |
| Each request opens a new session | More load on the server | Reuse the session cookie |

The queue of changes is shared: a bulk administration job started by a colleague can also cause the `503`.

**Following changes.** An application that keeps a copy of the configuration, such as an inventory, needn't read everything every hour. The operation `listChange` returns the list of recent additions, updates and removals. The application calls it regularly, gives the number of the next change that it expects and the **queue ID** of the last answer, and then reads only the objects that changed. After a restart of the AXL service, the queue ID is different and changes may be lost: a complete read is necessary. AXL doesn't call the application: there is no webhook here.

> **Exam trap.** "Show the phones that are unregistered now" isn't AXL, although the list of phones comes from AXL. The state comes from **RisPort70**.

<!-- section: uds | objectives: 3.5.1, 3.5.3 -->
## UDS: what a user may do

UDS is installed and active on all the nodes. Its addresses start with `/cucm-uds/`, on port 8443:

```bash
# Information about the cluster: no password needed
curl --cacert ucm-ca.pem https://ucm1.example.com:8443/cucm-uds/version

# Personal data: the user signs in
curl --cacert ucm-ca.pem -u alopez https://ucm1.example.com:8443/cucm-uds/user/alopez
curl --cacert ucm-ca.pem -u alopez https://ucm1.example.com:8443/cucm-uds/user/alopez/devices
```

What it offers:

- search for users in the directory;
- find the home cluster of a user, when a company has several clusters. This search needs no sign-in, and any cluster can answer: it also asks the remote ones;
- read and change personal settings: call forwarding, speed dials, do not disturb, language, remote destinations (for example a mobile phone that rings with the desk phone);
- subscribe to phone services, change a password or a PIN.

To forward the main line, the application sends a `PUT` with only the fields to change:

```text
PUT /cucm-uds/user/alopez HTTP/1.1
Host: ucm1.example.com:8443
Content-Type: application/xml

<user>
  <primaryExtension>
    <callForwardAllDestination>
      <destination>2150</destination>
    </callForwardAllDestination>
  </primaryExtension>
</user>
```

A field that is **absent** isn't changed. A field that is present but **empty** goes back to its default value. This difference explains settings that "disappear" after an update.

A **plural** resource gives a list, a **singular** one gives one object: `devices`, then `device/{id}`.

UDS doesn't create a phone or a route pattern. A user who comes from LDAP can't change their password through UDS either: it belongs to the directory (chapter 310).

<!-- section: serviceability | objectives: 3.5.1, 3.5.3 -->
## Serviceability: state, counters, logs and records

These SOAP interfaces give a program what the monitoring tool RTMT (chapter 36) shows to a person.

| API | Question answered |
| --- | --- |
| **RisPort70** | Is this phone registered, on which node, with which IP address and model? |
| **PerfMon** | What are the values of the performance counters: processor, memory, registered phones, calls? |
| **Control Center Services** | Is this service started or stopped? It can also start, stop, restart and activate it |
| **Log Collection** | Which log files exist? Send them to an SFTP server |
| **CDRonDemand** | Which call detail records (CDR) files cover this hour? Send me this file |

A **call detail record** describes a finished call: numbers, start, duration, cause of the end. Billing applications use them. For one missing file, CDRonDemand is right. To receive **all** the files **all** the time, configure the **CDR Repository Manager** of Unified CM to push them to the billing server instead.

RisPort70 limits the requests per minute. Ask for many phones in one request, with the wildcard `*`, rather than one at a time. Two traps in the answer:

- it contains **2,000 devices** at most, and nothing says that it was cut. For more phones, send several requests with lists of names;
- a phone that has registered with several nodes can appear once for each of them. Keep the element with the latest time stamp.

The older RisPort is deprecated.

<!-- section: call-control | objectives: 3.5.1, 3.5.3 -->
## Making calls: WebDialer and JTAPI

**WebDialer** places a call from the phone of the user: the user clicks a number on a page, and the desk phone dials it. It has two forms:

- the **HTML** form opens a small page of Unified CM, which asks for the sign-in and the choice of the line. There is almost nothing to program;
- the **SOAP** form is for an application that shows its own screens. The operation is `makeCallSoap`; `endCallSoap` ends the call. From release 15SU6, the WSDL has a new address, and the former ones are no longer supported.

If the route pattern requires an authorization code (chapter 35) and the code is missing or wrong, the call fails, but WebDialer still reports a success.

**JTAPI** goes further. It is a Java library that uses **CTI** (computer telephony integration), the service of Unified CM that lets an application watch and control phones. An application can receive call events, answer, transfer and end calls, and own virtual phones and entry points for incoming calls.

> **Exam trap.** "The application must react when any agent's phone rings" needs events, thus JTAPI. "The user clicks a number in the directory" needs only WebDialer.

<!-- section: authentication | objectives: 3.5.2 -->
## Authentication and rights

| API | How it signs in | What gives the right |
| --- | --- | --- |
| AXL | HTTP **Basic** | The role **Standard AXL API Access** (read and write). To read only: **Standard AXL API Users** and **Standard AXL Read Only API Access** together |
| UDS | HTTP **Basic**, or single sign-on | Being this **end user**: personal data only |
| RisPort70 | User name and password | A serviceability role; read-only is enough |
| WebDialer | The user's credentials, or those of an application acting for users | The proxy role **Standard EM Authentication Proxy Rights** for an application |

**Basic authentication** puts the name and the password in the `Authorization` header, coded in Base64. Base64 is **not encryption**: anybody can decode it. Only HTTPS protects it. Two consequences:

- the client must check the certificate of Unified CM. If it is self-signed, load it into the trust store of the client. Don't disable the check in production;
- the password must not be written in a shared script.

**The right account.** For AXL, create an account used by this application only:

1. Create an **application user** (chapter 310).
2. Create an access control group for the application.
3. Give the group the AXL role that it needs: read-only for an inventory, read and write for provisioning.
4. Add the user to the group.

Without the role, a correct password isn't enough. The **user rank** (chapter 310) also applies to the account: AXL refuses to remove a user who has a higher rank (1 is the highest). The answer is then a `500`, not a `401`.

**Sessions.** The first answer contains the cookie `JSESSIONIDSSO`. Send it back in the next requests, in place of the password. Without it, the server authenticates every request again, and a fast script can receive `503`. With UDS, the cookie is valid only for the node that returned it.

**Reading an error:**

| Answer | Likely cause |
| --- | --- |
| `401` from AXL | Wrong password, or a write with a **read-only** account |
| `401` from UDS | Wrong password, locked account, or a password that must be changed |
| `500` from AXL | The request arrived but the operation failed: read `faultstring` in the body |
| `405` from UDS | The resource exists but doesn't accept this method |
| `503` | Overload or throttling: wait, then try again |
| No HTTP answer, certificate error | The client doesn't trust the certificate |

> **Exam trap.** A read-only AXL account that sends `updatePhone` gets `401`, although its password is right and its `getPhone` worked a second before. Change the role, not the password.

<!-- section: choose | objectives: 3.5.3 -->
## Choosing the interface

| Requirement | Interface |
| --- | --- |
| Create 900 phones and their lines from an inventory application | AXL |
| Compare the partitions of two clusters every night | AXL, read-only account |
| A portal where employees change their own forwarding | UDS |
| A wall screen with registered and unregistered phones | RisPort70 |
| A graph of processor use and calls | PerfMon |
| Restart one service from an operations tool | Control Center Services |
| Dial a customer from the sales software | WebDialer |
| Queue calls and send them to agents | JTAPI |

**Case.** A developer gives the employee portal an AXL account with write access, because "AXL can change everything". It works, but a fault in the portal can now change any object of the cluster. With UDS, each employee signs in with their own account and reaches only their own settings. The smallest right that meets the need is the good answer.

**Second case.** An inventory application must list each phone with its owner and its present state. One API isn't enough: AXL gives the configured phone and its owner, RisPort70 the registration. The device name joins the two lists.

<!-- section: key-points -->
## Key points

- AXL: SOAP, configuration, publisher, port 8443, `/axl/`. Not real time.
- UDS: REST with XML only, one user's own data. An absent field is unchanged, an empty field returns to its default.
- RisPort70 gives registrations and addresses, PerfMon counters, Control Center services, CDRonDemand call records.
- WebDialer dials for a user; JTAPI follows and controls calls.
- Basic authentication needs HTTPS and a verified certificate. Base64 isn't encryption.
- AXL needs a role: read and write, or read-only. A write with a read-only account gives `401`.
- `503`: slow down and try again. `500`: read `faultstring`.
