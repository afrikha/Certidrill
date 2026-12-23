Priya works for Ostrava Press, a publisher. She writes "The Larsen manuscript is ready" in a space of the Webex App, attaches a file and presses Enter. One second later, a colleague reads it. In that second, the message met five services: one knows who Priya is, one holds the keys, one prepares the search, one checks the rules, and one stores the result. None of them has everything. Follow the message, and you learn what each **realm** knows. Chapter 64 then moves some of them into your own data center.

<!-- section: why-realms | objectives: 6.2.1, 6.2.2, 6.2.3, 6.2.4, 6.2.5 -->
## Why divide the cloud into realms

If one system held the names, the keys and the content, one intrusion would reveal everything. Webex divides these functions into separate areas, called *realms* or *security domains*.

| Realm | What it knows | What it doesn't hold |
| --- | --- | --- |
| **Identity** | Who the user is, with the email address and the organization | Keys and content |
| **Key management** | The encryption keys, and who may ask for them | The messages |
| **Indexing** | One-way values made from the words, for search | A readable copy of the message |
| **Compliance** | The content that it checks, at the moment of the check | A permanent readable copy |
| **Content server** | The encrypted messages and files | The keys |

Identity and the content server are each separate from the security services: key management, indexing and compliance. Remember this group of **three**. It is the one that moves with Hybrid Data Security.

The same encryption also covers whiteboards, recordings and other stored content. This is the *Webex End-to-End Encryption* of chapter 62: the services of the organization can use the keys for defined functions. It isn't the Zero-Trust encryption of a meeting.

> **Exam trap.** "The content is encrypted, so the storage service can read it when it needs to." No. The content server holds locked boxes and no key. Ask about each service: does it have the box, the key, or the name on the label?

<!-- section: identity | objectives: 6.2.1 -->
## Step 1, identity: who is Priya?

The Webex App connects to the **identity service**. Priya gives her email address, the service finds her organization, and sends her to its identity provider if single sign-on is configured (chapter 11). The same address tells the app which key service it must trust.

After the sign-in, her client receives access tokens. Two uses are kept apart:

| Token | Used with |
| --- | --- |
| For key management | The KMS **only** |
| For the cloud | The other Webex services |

Why two? A messaging service that receives the second token can't use it to ask for keys in Priya's name.

The identity service is the only place that directly links a user to personal information, such as the email address. The other services work with an **identifier** that has no meaning by itself.

For a fault, remember two symptoms. A user who can't sign in: look at identity. A user who *is* signed in, but sees messages that can't be decrypted: look at the keys.

<!-- section: keys | objectives: 6.2.2 -->
## Step 2, key management: one key per space

Before sending, the client needs a key. It opens a protected channel to the **KMS** (Key Management Service). The two sides agree on a temporary secret with an **ECDH** exchange, inside the TLS connection. So even the Webex services that carry this traffic can't see the key.

The KMS does four things: it creates keys, stores them, delivers them, and checks who asks.

- A **space** has its own key. Each **file** has another one, and that key travels inside an encrypted message of the space.
- The KMS keeps the keys in its database, encrypted with a **main key**.
- For each space, a list says who may receive the keys. This list is an *authorization* object: the KMS doesn't trust the client's word.
- An encrypted message carries the **address** of its key, not the key itself.

Then the client encrypts the message **on Priya's computer**. It leaves already locked.

| Event | Effect on the keys |
| --- | --- |
| A new member enters the space | Added to the list. The person can also read the earlier messages |
| A member is removed | Can't download the keys of the space any more |
| The client already has the key | It keeps it in a cache, and doesn't ask each time |

The last line explains a strange symptom. If the KMS becomes unreachable, the people who already use a space continue to read it. A **new** member, or the same user on a **new** computer, can't.

> **Exam trap.** "Some users read the space, others see messages that can't be decrypted: the content server is damaged." Look at *who* fails: new members and new clients. They have no cached key, so the KMS is the first suspect.

<!-- section: three-kms | objectives: 6.2.2 -->
## Who controls the main key?

Who controls the key that protects the other keys? There are three answers.

| Option | Where the KMS runs | Who controls the main key |
| --- | --- | --- |
| **Webex KMS**, the default | In the Webex cloud | Cisco |
| **Customer main key** (*bring your own key*, BYOK) | In the Webex cloud, with a hardware security module | The **customer** supplies it, and can replace or revoke it |
| **Hybrid Data Security** (HDS) | In the **customer's** data center | The customer |

With BYOK, the hierarchy has levels: the main key protects intermediate keys, and these protect the keys of the content. The customer creates the main key, encrypts it with the public key of the security module, and uploads it. A key held in a cloud key service such as AWS KMS is the other possibility.

Two words of its life matter:

- **Rotate**: a new key replaces the old one, as an ordinary precaution.
- **Revoke**: for a *compromised* key only. Content can't be decrypted any more, and new spaces can't be created. It isn't a maintenance action. If a key was revoked by mistake, **reactivate** it, then rotate.

| State of a key | Use |
| --- | --- |
| Pending | Stored, not used yet |
| Active | The only key that encrypts |
| Rotation | An old key that still decrypts until the re-encryption is complete |
| Retired | Not used any more |

Keep a protected copy of the key.

> **Exam trap.** Read the requirement word by word. "We must **supply and revoke** the key, without servers to manage": BYOK. "The keys must be **stored in our data center**": HDS. Both give control of a key, but only one moves the KMS.

<!-- section: indexing | objectives: 6.2.3 -->
## Step 3, indexing: search without reading

A week later, Priya searches for "manuscript". How can the cloud find a word in messages that it can't read?

The message was prepared when it was sent. The **indexing** service:

1. receives the encrypted message and asks the KMS for the key;
2. decrypts it, in memory and for a short moment;
3. divides it into words, removes the short ones, and reduces the others to their root;
4. transforms each word with a **one-way function** and a secret *search key*, different for each space;
5. sends these values to the search index, and forgets the text.

The index contains values such as these (invented for the example):

```text
Message M-204, space "Autumn list"
larsen       ->  9f3a61...
manuscript   ->  c07be2...
readi        ->  41d8f0...
```

Nobody can go back from `c07be2...` to *manuscript*. When Priya searches, her word follows the same path, with the same search key, and gives the same value. The service compares values, not words. The messages found are sent to her client still encrypted, and the client opens them with the key of the space.

The search key is different for each space, so the same word gives another value elsewhere.

> **Exam trap.** Indexing isn't storage. It must see the readable text for a moment, which is why it belongs to the *security* realm, near the keys. The **index** that results contains no readable word, so it can stay in the cloud.

<!-- section: compliance | objectives: 6.2.4 -->
## Step 4, compliance: the rules of the company

The message then passes to the **compliance** services. They apply the policies of the organization and serve the compliance officer: retention, legal hold, eDiscovery and events for data loss prevention. Chapter 62 explains how to use them. Here, the question is how they reach a content that is encrypted.

The answer is the same as for indexing: an authorized service asks the KMS for the key. It does this with a **machine account** and its own token, never with the account of an employee.

| Function that needs readable content | Why | Can run at the customer's site |
| --- | --- | --- |
| Search indexing | Extract the words | Yes |
| eDiscovery | Prepare the report of the compliance officer | Yes |
| Preview of documents | Convert the file into images, which are then encrypted too | No, Webex cloud |
| Bots, integrations and DLP tools | Read messages through the REST API, within their permissions | No, a Webex API server decrypts for them |

The rule is simple: the component that **gets the key** decrypts. With the REST API, it is a server of Webex, even if the bot runs in your building. A program that obtains the key itself decrypts on its own machine.

The table also shows the exact difference with a Zero-Trust meeting. There, no service can ask for the key, so none of these functions exists.

A search by a compliance officer therefore needs three realms: compliance organizes it, key management gives the keys, and the content server gives the boxes.

<!-- section: content-server | objectives: 6.2.5 -->
## Step 5, the content server: locked boxes

Finally, the encrypted message reaches the **content server**, and the encrypted file too. The disks are encrypted as well, but the content was already encrypted *before* it arrived.

When the colleague opens the space:

1. The content server sends the encrypted message.
2. The colleague's client reads the address of the key.
3. If the key isn't in its cache, the client asks the KMS, which checks the list of members.
4. The client decrypts the message, on the colleague's computer.

Notifications to applications follow the same principle. A **webhook** says that a message was created and gives its identifier, not its text. The application must then ask for the content, with its own permissions (chapter 74).

<!-- section: other-organizations | objectives: 6.2.2, 6.2.5 -->
## When two organizations share a space

Priya invites Tomas, an author's agent who works for another company, with its own KMS. Which key protects the space?

The rule is **ownership**. The space belongs to the organization of the person who **created** it, so its keys stay in the KMS of Ostrava Press. Tomas's client asks its *own* KMS. This one contacts the KMS of the owner, through the cloud, on another protected channel. The two KMS prove their identity with certificates. The owner's KMS checks that Tomas is in the list, then gives the key.

| Question | Answer |
| --- | --- |
| Whose key? | The key of the organization that owns the space |
| Whose retention? | The owner's policy |
| Does Tomas need an account in our organization? | No |
| Tomas is removed from the space | The list changes, and the agent's client can't download the keys |

> **Exam tip.** For any question about a shared space, first find its creator. The keys, the retention and most of the eDiscovery rights follow from there.

<!-- section: what-moves | objectives: 6.2.1, 6.2.2, 6.2.3, 6.2.4, 6.2.5 -->
## What moves with Hybrid Data Security

HDS brings to the customer the services that hold or *use* the keys.

| Realm | Default | With HDS |
| --- | --- | --- |
| Identity | Webex cloud | Webex cloud |
| **Key management** | Webex cloud | **Customer** |
| **Indexing** | Webex cloud | **Customer** |
| **Compliance** | Webex cloud | **Customer** |
| Content server | Webex cloud | Webex cloud |

So "with HDS, our messages are stored in our building" is false. The *keys* are in the building. The messages stay in the cloud, encrypted, and the cloud can't open them alone. By default, cloud services such as the previews can still ask your nodes for a key. An administrator can disable these *cloud agents* (chapter 64).

<!-- section: key-points -->
## Key points

- Five realms: identity, key management, indexing, compliance, content server. None has the name, the key and the content together.
- Only the identity service links a user directly to an email address.
- The client encrypts before sending, and decrypts after receiving.
- One key per space, one per file. The KMS checks the list of members before it gives a key.
- New members and new clients fail first when the KMS is unreachable.
- BYOK: the customer's main key, KMS in the cloud. HDS: the KMS at the customer's site.
- Search compares one-way values. The index contains no readable word.
- The content server stores encrypted content and holds no key.
- The creator's organization owns the space, its keys and its retention.
- HDS moves key management, indexing and compliance. Identity and content stay in the cloud.
