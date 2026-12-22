Encryption protects data only against the parties that do not hold the key. For each requirement, ask two questions: **where** can the data be read, on the network path, on the disk, or at the provider? And **who holds the key**? This chapter applies them to data in transit (TLS, IPsec, tunnels and private links) and to data at rest (server-side and client-side encryption, key management) in public clouds. The algorithms themselves are assumed from the SCOR level; the parameters of Secure Access tunnels are in chapter 45, and decryption by the secure web gateway in chapter 42.

<!-- section: scope | objectives: 3.1.1 -->
## Data in transit and data at rest

| | In transit | At rest |
| --- | --- | --- |
| Data is | Moving between two systems | Written on disks, in objects, databases, snapshots |
| Typical threat | Interception or modification on the path | Access to the storage medium, or to a copy of the data |
| Methods | TLS, IPsec, MACsec | AES encryption by the storage service or by the client |
| Ends when | The packet reaches the end of the protected section | The service decrypts the data for an authorized request |

Neither covers the other. A file sent over TLS is stored in clear unless the storage encrypts it, and an encrypted disk does nothing for a file downloaded over plain HTTP.

Both stop at the same place: an **authorized** request. A storage service decrypts the object for any identity that has the permission to read it (and to use the key, when you manage the key). A bucket opened to the public by mistake, or a stolen account, is a problem of access control, not of encryption.

> **Exam trap.** "The storage is encrypted by default, so the exposed bucket is not a risk" is wrong. Server-side encryption protects against access to the physical disks. It is transparent to every request that the access policy allows.

<!-- section: tls | objectives: 3.1.1 -->
## TLS: protection of one connection

TLS works between two applications. It gives confidentiality, integrity and authentication of the server by its certificate.

| Property | Consequence for a cloud design |
| --- | --- |
| The server is always authenticated, the client only **optionally** | For service-to-service traffic where both sides must prove their identity, require **mutual TLS** |
| The network is not modified | Works over the internet, for any user, without a tunnel |
| Protects one connection | Each application must use it; other traffic from the same host stays as it is |
| Ends at the device that terminates it | A load balancer or a proxy that terminates TLS sees clear content; the next section needs its own TLS connection. With a TCP listener, a load balancer passes the encrypted traffic through without decrypting it |

**Versions.** SSL 3.0, TLS 1.0 and TLS 1.1 must not be used. TLS 1.2 is the minimum. TLS 1.3 is preferred: its public-key exchanges all provide forward secrecy, and the handshake is encrypted after the `ServerHello`, so a passive sensor no longer sees the certificate of the server, only the server name sent by the client. Its early data (**0-RTT**) is the exception: it has no forward secrecy guarantee and can be replayed. In TLS 1.2, avoid the `TLS_RSA_WITH_*` suites: without forward secrecy, whoever obtains the private key of the server can decrypt recorded sessions.

**Enforcement.** A service that *accepts* TLS may still accept HTTP. Amazon S3 supports both, so a policy must refuse the unprotected requests:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "DenyInsecureTransport",
    "Effect": "Deny",
    "Principal": "*",
    "Action": "s3:*",
    "Resource": ["arn:aws:s3:::example-reports", "arn:aws:s3:::example-reports/*"],
    "Condition": { "Bool": { "aws:SecureTransport": "false" } }
  }]
}
```

This policy refuses HTTP whatever the identity. It does not require a TLS version: another condition key, `s3:TlsVersion`, does. In Azure Storage, the **secure transfer required** setting of the account has the same purpose.

> **Exam trap.** "Encrypted from the user to the application" is not proved by a padlock in the browser. The padlock shows the first TLS connection. If it ends on a load balancer, ask what protects the section behind it.

<!-- section: ipsec | objectives: 3.1.1 -->
## IPsec in the cloud context

IPsec protects **IP packets**, whatever the application. IKE authenticates the two gateways and negotiates the keys; **ESP** then encrypts and authenticates the packets.

| | Tunnel mode | Transport mode |
| --- | --- | --- |
| Protects | The whole original packet, inside a new IP header | The payload of the packet |
| Used | As soon as one end is a **security gateway** acting for a network | Between two hosts, or to protect a tunnel that already exists, such as GRE |

In a cloud design, the usual IPsec connection is a **site-to-site** tunnel between a customer device and a cloud VPN gateway, or an IPsec tunnel to Cisco Secure Access. Its characteristics:

- Applications do not change: a database client without TLS support is protected on the path between the two gateways.
- The protection **ends at the gateways**. Between the cloud gateway and the virtual machine, the packet travels without this IPsec protection, and the same holds inside the branch.
- An IPsec association is one-way: a bidirectional tunnel uses a pair.

| Requirement | TLS | IPsec |
| --- | --- | --- |
| Public web application, unknown users | Yes | No |
| All traffic between a site and a cloud network, old protocols included | Application by application | Yes |
| Protection up to the application process | Yes, if it terminates TLS itself | No, it ends at the gateway |

The two combine: IPsec protects all the traffic between the sites, and TLS inside the tunnel continues the protection of one application up to its server.

> **Exam tip.** "Without changing the applications" and "all protocols between two networks" point to IPsec. "End to end, from the client to the service" points to TLS.

<!-- section: tunnels-links | objectives: 3.1.1 -->
## Tunnels and private links: private does not mean encrypted

A tunnel **encapsulates**; only some tunnels **encrypt**.

| Method | Encrypts | Notes |
| --- | --- | --- |
| GRE | No | IP protocol 47; add IPsec for confidentiality |
| IPsec tunnel | Yes | Layer 3, between gateways |
| MACsec (IEEE 802.1AE) | Yes | Layer 2, on **one physical link** |
| TLS or QUIC tunnel to a cloud service | Yes | For example zero trust access from Secure Client (chapter 49) |
| Dedicated connection (AWS Direct Connect, Azure ExpressRoute) | **No, not by default** | Private path, but the data is readable on it |

For a dedicated connection, two protections can be combined:

| | MACsec | IPsec over the connection |
| --- | --- | --- |
| Section protected | The link between your equipment and the provider's equipment | Between your gateway and the gateway of your virtual network |
| Availability | ExpressRoute Direct only, not a circuit provisioned by a provider; Direct Connect dedicated connections, their link aggregation groups and partner interconnects, not hosted connections | A VPN gateway on each side, reached through the private connection |

**Inside the provider's network**, the providers add their own protection. Azure uses MACsec for traffic between its datacenters, and Google Cloud encrypts traffic between virtual machines that use internal addresses. This does not cover traffic that leaves for the internet: Google states that the encryption of connections to external IP addresses is the customer's responsibility.

> **Exam trap.** "The company has a dedicated private connection, so the regulation on encryption in transit is met" is wrong. A private path reduces exposure; it does not encrypt. Add MACsec for the link, IPsec up to the virtual network, or TLS up to the application.

<!-- section: at-rest | objectives: 3.1.1 -->
## Encryption at rest: who encrypts

| Model | Who encrypts | Who can see clear data |
| --- | --- | --- |
| **Server-side**, provider's keys | The service, with keys it manages | The service, for authorized requests |
| **Server-side**, customer-managed keys | The service, with a key that you control in the key management service | The same, as long as you allow the use of the key |
| **Client-side** | Your application, **before** the upload | Only the holders of your key: the provider stores ciphertext |

Server-side encryption is now the default in the large clouds. Amazon S3 encrypts every new object, and Azure Storage and Google Cloud encrypt stored data without configuration. The real decision is therefore the **key**, not "on or off".

Client-side encryption is the answer when the provider must not be able to read the data. The cost is yours too: key storage, rotation and recovery. If you lose the key, nobody can recover the data. The service can no longer read the content either, for example to search in it.

**Changing the setting is not retroactive.** When you change the default encryption of an S3 bucket to a KMS key, existing objects keep their previous encryption until they are copied again.

**Disks.** The encryption of an Amazon EBS volume covers the data in the volume, the data moving between the volume and the instance, the snapshots, and the volumes created from them.

<!-- section: keys | objectives: 3.1.1 -->
## Keys: envelope encryption, ownership and rotation

Services use **envelope encryption**, with two levels of keys:

1. A **data encryption key (DEK)** encrypts the data. It is symmetric, usually AES-256, and there are many of them.
2. A **key encryption key (KEK)** encrypts (*wraps*) the DEKs. It stays in the key management service, often in a hardware security module.
3. The wrapped DEK is stored **beside** the data. To read, the service asks the key management service to unwrap the DEK.

The KEK gives central control of a large volume of data: remove access to the KEK, and no DEK can be unwrapped. Disabling it makes the data unreadable, although not always at once, because services may keep DEKs in a cache: an EBS volume continues to work while it stays attached, then its next attachment fails. A disabled key can be enabled again; destroying it makes the loss permanent. If you are not sure that a key is unused, disable it first and delete it later.

| | Provider-owned key | Customer-managed key |
| --- | --- | --- |
| Work for the customer | None | Policy, rotation, monitoring |
| Who decides on rotation and deletion | Provider | Customer |
| Audit of key use by the customer | No (for example, AWS owned keys) | Yes |
| Can be disabled by the customer | No | Yes |
| Fits | Encryption required, no requirement on the key | Control, audit, separation of duties, revocation |

An **AWS managed key** lies between the two: you can see it and audit its use, but you control neither its policy nor its yearly rotation.

**Rotation** creates new key material for the KEK. In AWS KMS, the earlier material is kept to decrypt older data. The rotation neither changes the data keys already created nor encrypts the data again.

> **Exam trap.** "A data key has leaked, so rotate the KMS key" does not solve the problem: the leaked key still opens the data that it encrypted. That data must be encrypted again with a new data key.

**Separation of duties.** The policy of a customer-managed key is separate from the permissions on the storage, so different teams can hold them. To download an S3 object encrypted with a KMS key, a user needs access to the object **and** `kms:Decrypt` on the key.

| Requirement | Answer |
| --- | --- |
| Encrypt stored data with no administration | Server-side, provider's keys |
| Prove who used the key, and be able to revoke it | Server-side, customer-managed key |
| The provider must never see clear data | Client-side encryption |
| Refuse unencrypted connections to storage | Policy that requires TLS |
| Encrypt a site-to-cloud connection for all protocols | IPsec tunnel |
| Encrypt the physical link of a dedicated connection | MACsec |

<!-- section: key-points -->
## Key points

- In transit and at rest are separate needs. Neither replaces access control: an authorized request receives clear data.
- TLS protects one connection up to the point that terminates it; mutual TLS also authenticates the client. TLS 1.2 is the minimum, 1.3 is preferred.
- IPsec protects all IP traffic between two gateways, without changing the applications; tunnel mode for gateways.
- GRE and dedicated connections do not encrypt. MACsec protects one link, IPsec goes up to the virtual network's gateway.
- Server-side encryption is the default; the choice is who controls the key. Client-side encryption hides the data from the provider.
- Envelope encryption: DEKs encrypt data, the KEK wraps DEKs. Disabling the KEK blocks access to the data, sometimes with a delay, and can be undone; deletion cannot.
- Rotating the KEK does not encrypt the data again, and does not repair a leaked data key.
