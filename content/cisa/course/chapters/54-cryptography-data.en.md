Cryptography, data leakage controls and media sanitization answer one question: can someone who should not have the data read it, change it or recover it? The auditor does not choose algorithms or hold keys. The auditor checks that the mechanism matches the risk, that the keys deserve the trust placed in them, and that data is still protected when it leaves the systems that were designed to guard it.

<!-- section: crypto-services | objectives: 5.4.1 -->
## Which mechanism gives which protection

[SP 800-175B Rev. 1](https://csrc.nist.gov/pubs/sp/800/175/b/r1/final) separates the services that cryptography can support. Most mistakes come from expecting a service that the mechanism does not give.

| Mechanism | Keys | Confidentiality | Integrity | Authenticity of the source | Non-repudiation |
| --- | --- | --- | --- | --- | --- |
| Symmetric encryption | One secret key, shared | Yes | Not by itself | Not by itself | No |
| Asymmetric encryption | Recipient's public key encrypts, recipient's private key decrypts | Yes, in practice for small data such as keys | Not by itself | No: anyone can use a public key | No |
| Hash alone | None | No | Against accidental change only | No | No |
| Message authentication code | One secret key, shared | No | Yes | Yes, among the holders of the key | No: every holder could have produced it |
| Digital signature | Signer's private key signs, signer's public key verifies | No | Yes | Yes | Supported |

Three consequences matter in an audit:

- **A hash is not encryption.** It has no key and is not meant to be reversed. It also proves little if the attacker can replace the file **and** the hash next to it. The reference value must be protected separately, or be signed.
- **A signature hides nothing.** A signed contract is readable by everyone who receives it. If it must also be secret, encrypt it too.
- **Non-repudiation is a legal conclusion, not a technical feature.** The signature supports it only if the signer alone controlled the private key. A key shared by a team, or held by an administrator, weakens the evidence.

Remember the direction: to restrict reading, encrypt with the **recipient's public** key; to prove origin, sign with the **sender's private** key. If both are required, sign and encrypt, with separate key pairs.

> **Exam trap.** Encrypting with the recipient's public key says nothing about the sender. If the concern is a forged order or a customer who denies having sent an instruction, the answer is a digital signature, not stronger encryption.

<!-- section: crypto-in-practice | objectives: 5.4.1 -->
## Judging encryption in a real system

Symmetric algorithms are much faster, but the shared secret must reach every party safely, and the number of keys grows quickly with the number of parties. Asymmetric algorithms solve the distribution problem but are slow. Most systems therefore combine them: a key pair authenticates the parties and establishes a symmetric key, which then protects the data. This **hybrid** approach is what happens when a browser opens a protected session.

"The data is encrypted" is a statement, not a conclusion. Ask against whom:

| Where the data is encrypted | Threat it addresses | Threat that remains |
| --- | --- | --- |
| Whole disk of a laptop or server | Theft or loss of the switched-off device | Anyone signed in, malware, a stolen account |
| Database files | Copied files or backups | A user or administrator who queries the database |
| Selected fields, encrypted by the application | Database administrators and stolen dumps | Abuse of the application itself, theft of its key |
| Network session | Interception between the two ends | Data in clear at each end, and at any point where the session is decrypted |

Then test the design: approved and current algorithms with sufficient key lengths, modules that were validated independently ([FIPS 140-3](https://csrc.nist.gov/pubs/fips/140-3/final) is the US standard for them), no home-made algorithm, old protocol versions disabled. After the design, inspect configurations or observe a session to confirm that the documented setting is really in force.

Long-lived secrets raise one more question. A sufficiently powerful quantum computer would break the asymmetric algorithms in common use, and NIST has published replacements such as [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final). A reasonable expectation is an inventory of the cryptography in use and a plan to replace it by priority, not an immediate change everywhere.

> **Exam tip.** When every option improves encryption, look at the weakness that the stem describes. Excessive rights for an administrator are not corrected by disk encryption, and a key stored beside the data cancels a strong algorithm.

<!-- section: key-management | objectives: 5.4.2 -->
## Following the life of a key

A sound algorithm fails when its keys are poorly managed. Stealing a key is usually cheaper than breaking the mathematics. [SP 800-57 Part 1 Rev. 5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) describes the life of keys, and each step can be tested:

| Step | Good practice | Finding to look for |
| --- | --- | --- |
| Generation | Strong random source, inside a protected module, one purpose per key | The same key in test and production, or a key derived from a word |
| Distribution | Protected channel, or key encrypted under another key | Key sent by e-mail |
| Storage | Hardware module or vault, never readable by people, access recorded | Key in source code, a script or the database that it protects |
| Change | Planned replacement, and at once after a suspected compromise | Keys unchanged since installation, no tested procedure |
| Backup and recovery | Copies protected as strongly as the original, recovery tested | No copy of the key of encrypted backups |
| Revocation | Quick, with notice to those who rely on the key | Key of a departed employee still accepted |
| Destruction | All copies, once no data depends on them | Old keys left on retired servers |

**Separation of duties.** The person who administers the encrypted data should not also control its key, or encryption no longer protects against that person. For the most sensitive keys, **split knowledge** means that each person holds a share that reveals nothing alone, and **dual control** means that two people must act together. Both answer the same risk: a single person able to use or copy the key.

**Rotation in proportion.** The right period depends on the sensitivity, the volume, the environment, the number of copies and staff turnover. Shorter is generally safer, but frequent manual changes, badly controlled, can expose keys more than they protect them. Do not report "not changed every year" as a finding in itself. Compare with the approved policy and the risk.

**Loss against theft.** For an encryption key, losing every copy means losing the data, so a controlled backup is needed. For a private **signature** key, a copy usually does more harm than good: someone else could sign, and non-repudiation is in doubt. A lost signature key is simply replaced, and the old public key still verifies earlier signatures. Keys of certificate authorities are a usual exception and are backed up under strict control.

> **Exam trap.** After a confirmed key compromise, changing the key is not enough. Stop using it to protect data, revoke it, inform those who rely on it, replace it, and assess what was exposed: everything encrypted under that key may already have been read.

<!-- section: certificates | objectives: 5.4.2 -->
## Certificates: trust, expiry and revocation

A certificate binds a public key to an identity. A **certificate authority** signs it after checking the applicant, a task that a separate registration function may perform. A party that receives the certificate should check the signature chain up to a trusted root, the name, the validity dates and the revocation status.

| Event | What it means | Control to test |
| --- | --- | --- |
| Expiry | Planned end of validity | Central inventory, named owner, alerts sent to more than one person, renewal well before the date |
| Revocation | Early end: compromise, departure, change of name or of use | Request procedure, publication in a revocation list or by an online status service, and clients that really **check** it |
| Renewal | New certificate, preferably with a new key pair | The certificate is installed and tested, on standby systems too |
| Compromise of the authority | Every certificate that it issued becomes doubtful | Recovery plan, protected root key, control of the list of trusted roots |

Two situations return often. First, a critical service stops because a certificate expired. Often nobody had a complete inventory, or the alerts went to a person who had changed jobs. Renewing the certificate corrects the symptom, while the audit finding concerns ownership and monitoring. [SP 1800-16](https://csrc.nist.gov/pubs/sp/1800/16/final) builds the whole process on a central inventory, filled by automated discovery because declarations by the teams miss certificates.

Second, an administrator who could copy a server's private key leaves the organization. Closing the account does not cancel the copy. The key pair should be replaced and the old certificate revoked, unless automated management and recorded access show that the person never had access to the key.

> **Exam trap.** Expired is not the same as revoked. An expired certificate may cause an outage, but does not show an attack. A certificate whose key was stolen can still be within its dates and look perfectly valid to a client that does not check revocation. The second is the greater concern.

<!-- section: data-leakage | objectives: 5.4.3 -->
## Preventing and detecting data leakage

Data leaves by mistake or by malice, through e-mail, web uploads, personal cloud storage, removable media, printing and supplier connections. A data loss prevention tool monitors these paths and warns or blocks according to rules. It is only one layer of the control.

The order of the audit questions matters:

1. **Is the data known?** Without classification and an inventory of locations, the tool has nothing reliable to look for.
2. **Who decided the rules?** Data owners say what may leave, to whom and how. The security team configures the tool.
3. **What is covered?** Compare the paths in use with the paths monitored: endpoints, mail, web, cloud services, and staff working outside the network.
4. **Does it work?** Ask for an authorized test with harmless data that matches a rule. [SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) also expects regular exfiltration tests.
5. **Who follows the alerts?** Sample alerts and trace each to a decision. A tool in "monitor only" mode whose reports nobody reads is not an operating control.

| Limit of the tool | Complementary control |
| --- | --- |
| Encrypted or disguised content cannot be read | Inspection at the endpoint, traffic volume analysis |
| Strict rules stop legitimate work | Tuning with the owners, an approved way to share files |
| A person photographs or memorizes the data | Least privilege, fewer people with access, training |
| Monitoring touches personal data of staff | Legal review, transparency, limited access to the alerts |

Reducing the data also helps: mask it in test environments and delete it at the end of its retention period.

> **Exam tip.** If the organization is about to buy a leakage prevention tool and has never classified its data, the best recommendation is to identify and classify the sensitive data first.

<!-- section: media-sanitization | objectives: 5.4.3 -->
## Sanitizing media before reuse or disposal

Deleting files or formatting a disk usually removes the references, not the content. [SP 800-88 Rev. 2](https://csrc.nist.gov/pubs/sp/800/88/r2/final), of September 2025, defines three methods:

| Method | Principle | Resists | Media afterwards |
| --- | --- | --- | --- |
| Clear | Overwrite or reset through the normal interface | Simple recovery with ordinary tools | Reusable |
| Purge | Dedicated device commands, cryptographic erase, or degaussing of suitable magnetic media | Laboratory techniques | Potentially reusable |
| Destroy | Incinerate, melt, disintegrate, and for the least sensitive data shred or pulverize | Laboratory techniques | Unusable |

The choice depends on the **confidentiality of the data**, the **type of media** and what happens next: internal reuse, sale, return to a lessor, disposal.

- **Flash storage** keeps spare areas that ordinary overwriting does not reach, and magnetism has no effect on it. A degaussed solid-state drive still holds its data.
- **Paper** can only be destroyed.
- **Broken drives** cannot be overwritten, so destruction may be the only option.
- **Cloud storage** gives no access to the physical media. Erasing the key (**cryptographic erase**) may be the only possibility, so it has to be planned before the data is stored there.
- **Cryptographic erase** is fast, but requires strong encryption from the first sensitive data written, and control of **every** copy of the key, including backups and escrow.
- **Forgotten equipment**: printers, copiers, phones and network devices also store data.

What evidence supports the control? A signed certificate for each item, with serial number, method, tool, date, and the people who performed and verified the work. But certificates cover only the items that were processed. Reconcile the asset register, the list of retired equipment and the certificates to find the media that **disappeared before** sanitization. When a contractor does the work, the organization remains accountable: look at the contract, the custody during transport and the checks made on the contractor.

Also confirm that retention duties and legal holds were checked before destruction. This step cannot be undone.

> **Exam trap.** A complete file of destruction certificates is attractive evidence, but it does not prove completeness. The greatest concern is retired equipment that appears on no certificate.

<!-- section: decide-crypto-data | objectives: 5.4.1, 5.4.2, 5.4.3 -->
## Choosing between two good answers

| Situation | Best answer | Why the tempting answer loses |
| --- | --- | --- |
| Database encrypted, key in a file on the same server | Report the key storage as the main weakness | A longer key would be stolen in the same way |
| One administrator manages both the backups and their keys | Separate the two roles, or require two people for the keys | More frequent rotation leaves the same person in control |
| Outage caused by an expired certificate, now renewed | Examine the inventory and the ownership of certificates | The renewal corrected one case, not the cause |
| Leased solid-state drives returned after a simple overwrite | Assess whether the method suits this media and data | Counting the certificates does not show that the data is gone |
| Payment files altered between two systems | Recommend a signature or an authentication code | Encryption alone hides the content without reliably revealing a change |

<!-- section: key-points -->
## Key points

- Encryption gives confidentiality, a hash alone detects accidental change, an authentication code adds integrity among key holders, and a signature supports non-repudiation.
- Encrypt with the recipient's public key, sign with the sender's private key.
- Ask which threat each layer of encryption stops. Disk encryption does not stop a signed-in user.
- The key deserves more attention than the algorithm: storage, separation of duties, planned change, tested recovery, quick revocation, destruction.
- Back up encryption keys under control. Do not normally copy private signature keys.
- Certificates need an inventory, an owner, alerts and clients that check revocation.
- Leakage prevention begins with classification and with rules decided by data owners, and works only if alerts are handled.
- Match sanitization to data, media and destination, and reconcile certificates with the asset register.
