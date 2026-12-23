A large quantum computer doesn't exist yet, but its impact on design has begun: data recorded today can be decrypted later, and equipment bought today will still be in service then. Topic 2.3 asks you to describe the design policies that address this. The subject needs no physics. You must know what is at risk, what isn't, which system to move first, and what a migration can break. The algorithms themselves belong to the SCOR level; this chapter uses them to decide.

<!-- section: what-breaks | objectives: 2.3.2 -->
## What a quantum computer threatens, and what it doesn't

| Cryptography | Examples | Effect of a large quantum computer | Design policy |
| --- | --- | --- | --- |
| **Key establishment** with public keys | Diffie-Hellman, elliptic curves, RSA | Broken: the session key can be found | Replace, first where data stays confidential for long |
| **Digital signatures** | RSA, ECDSA, EdDSA | Broken: signatures can be forged | Replace; plan early, because many parties are involved |
| **Symmetric encryption** | AES | Much less vulnerable | Keep; NIST plans no replacement |
| **Hash functions** | SHA-2, SHA-3 | Much less vulnerable | Keep the strong variants |

The consequence surprises many people. A tunnel protected by AES-256 is at risk if its key was agreed with a classical exchange. The attacker doesn't break AES: they recover the key from the recorded exchange.

NIST has published three main standards to replace what breaks: **ML-KEM** (FIPS 203) for key establishment, **ML-DSA** (FIPS 204) and **SLH-DSA** (FIPS 205) for signatures. They run on ordinary computers. **Post-quantum cryptography** (PQC) means algorithms that resist a quantum computer, not algorithms that need one.

> **Exam trap.** "Move from AES-128 to AES-256" doesn't answer the quantum threat to a VPN. The weak point is the key exchange, not the encryption of the packets.

<!-- section: two-clocks | objectives: 2.3.2 -->
## Two clocks: confidentiality and authenticity

**Harvest now, decrypt later.** An adversary records encrypted traffic today, keeps it, and decrypts it when the technology is ready. The damage is prepared **now**. Every day of delay adds data that no later migration can protect.

**Forged signatures.** A signature must resist at the moment when it is **verified**. Recording today's login exchange gives nothing for a login that ended years ago. NIST IR 8547 therefore says that signatures aren't vulnerable to "harvest now, decrypt later". It adds at once that their migration is **also urgent**: it is longer, more complex, and depends on more parties. One case can't wait at all: a device whose verification code **can't be updated**. If it will still be in service when such computers exist, it must require quantum-resistant signatures from its manufacture.

| Fact in the stem | Consequence |
| --- | --- |
| Medical, legal or state data, secret for decades | Key establishment first |
| Traffic without value after a few minutes | Later, with normal renewals |
| Device with a long life and fixed verification code | Quantum-resistant code signing at design time |
| Public key infrastructure used by many partners | Start planning now, even if the change comes later |

> **Exam trap.** Don't answer "signatures can wait" as a general rule. Look for the fact that decides: how long the data stays secret, or how long the device lives without an update.

<!-- section: when-to-start | objectives: 2.3.2 -->
## When must you start?

A simple comparison, called Mosca's theorem, gives the order of priority:

- **X**: how many years the data must stay secret;
- **Y**: how many years the migration takes;
- **Z**: in how many years a sufficient quantum computer may exist.

Start before **X + Y** exceeds **Z**. Nobody knows Z: it is an assumption that management accepts, not a measurement. The example takes 12 years.

```text
Assumption: Z = 12 years
System                              X      Y      X + Y    Result
Exchange of medical records        20      3        23     Already late: first
Design files sent to factories      8      5        13     Late by one year: second
Card payments, key per session      0      2         2     Can follow normal renewals
```

Medical records are first even though their migration is short: the life of the data decides. A smaller Z changes the results, so repeat the calculation when the assumption changes.

<!-- section: migration-policy | objectives: 2.3.2 -->
## The migration policy, step by step

NIST describes a repeated cycle in its [guide on crypto agility](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf). For a design, keep five steps:

1. **Govern.** Name a responsible person, write the cryptographic policy, include suppliers.
2. **Inventory.** Find where cryptography is used: applications, libraries, protocols, certificates, hardware, firmware. Note the algorithm, the data protected and its life. Then identify what your management tools can't discover or follow, and close these gaps before you rank.
3. **Prioritize** by the life and value of the data, exposure, and the possibility of an update.
4. **Migrate or compensate.** Replace what can be replaced; protect the rest in another way.
5. **Measure and repeat.** Verify what is really negotiated, and look for forgotten systems.

If a stem describes a company that "wants to begin" and doesn't know where it uses RSA, the next step is the **inventory**, not the purchase of new equipment.

**Crypto agility** is the ability to change algorithms without rebuilding the system or interrupting the service. It matters beyond this migration: a new algorithm may also reveal a weakness one day. In practice:

- no algorithm written permanently in the code; a central library and configuration;
- protocols that negotiate, with a minimum that you control;
- signed updates for devices, with room in memory and processor for larger keys;
- a purchasing rule: every new product must have a documented path to PQC.

Outside the technical work, authorities publish transition schedules. NIST will first deprecate, then disallow, the vulnerable algorithms, and the most sensitive US federal systems must move earlier. The stem gives the obligation that applies; you don't have to know dates.

> **Exam tip.** The purchasing rule costs little and acts at once. It is often the right first measure for equipment that will stay ten years or more.

<!-- section: options | objectives: 2.3.2 -->
## Options to protect traffic

| Option | Requirement it meets | Limit |
| --- | --- | --- |
| **Hybrid key establishment** (a classical exchange and ML-KEM together) | Protect traffic against recording, and keep protection if one of the two is broken | Both ends must support it; more complexity; larger messages |
| **ML-KEM alone** | Simpler final state, with only quantum-resistant algorithms | Depends on one recent algorithm; incompatible with old peers |
| **Additional preshared key in IKEv2** (RFC 8784) | Protect an IPsec tunnel without a new public-key algorithm | A random secret to distribute and protect for each pair: at least 256 bits of entropy, never derived from a password ([RFC 8784](https://www.rfc-editor.org/rfc/rfc8784.txt), section 6) |
| **Cryptographic gateway** in front of an old system | Protect a system that can't change | Traffic between the system and its gateway remains as before |
| **Less data, kept or sent for less time** | Reduce what an attacker can record | Doesn't suit records that must circulate |

Hybrid exchanges are standardized for TLS 1.3 (RFC 10024), and IKEv2 can combine several key exchanges (RFC 9370). NIST expects hybrids to be a temporary stage in general, and leaves the choice to each application.

A hybrid exchange protects **confidentiality**. It doesn't make the authentication of the peers quantum-resistant: with classical certificates, that part still has to migrate. For the requirement "traffic recorded today must stay secret", this is acceptable now.

> **Exam trap.** The ordinary preshared key that authenticates an IKEv2 peer isn't the additional key of RFC 8784. The first doesn't enter the calculation of the encryption keys, so it doesn't protect recorded traffic.

<!-- section: failure-modes | objectives: 2.3.2 -->
## How a migration fails

- **Silent return to the old method.** During a migration, new and old equipment must talk, so protection is often negotiated as **optional**. One peer without support, and the session uses the classical exchange, without any visible error. Monitor what is negotiated. When all peers are ready, make it **mandatory**, and accept that an old peer no longer connects.
- **Larger messages.** The new keys and signatures are bigger. In IKEv2, the exchange can exceed the size of a packet; Cisco recommends the fragmentation provided by IKEv2 itself. Test the paths and the filters that block fragments.
- **The chain has one old link.** If a proxy or a load balancer ends the TLS session (chapter 22), each side of it is a separate session. A post-quantum client side with a classical server side leaves half of the path exposed.
- **Order of the upgrade.** In a star network, upgrade the hub first, with optional protection, then the sites, then make it mandatory. RFC 8784 describes the same two phases for its additional key.
- **The past stays exposed.** Migration protects future traffic. What was recorded before remains decryptable later.

<!-- section: worked-example | objectives: 2.3.2 -->
## Worked example: a laboratory group

A group of medical laboratories exchanges results between sites through IPsec tunnels, and sells connected sensors.

```text
R1  Results exchanged today must stay confidential for 25 years,
    even if the traffic is recorded
R2  At the end of the project, no tunnel between sites may use a
    classical key exchange alone
R3  Sensors sold from next year stay in service for 15 years; their
    verification code can't be updated, and they must refuse forged firmware
R4  The certificate infrastructure can't be replaced this year
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. AES-256 on all tunnels, same key exchange | **Fails** | **Fails** | **Fails** | Met |
| B. Quantum-resistant certificates everywhere first | **Fails**: the key exchange doesn't change | **Fails** | Not covered by itself | **Fails** |
| C. Hybrid key exchange, left optional; sensors with classical signatures | Only when both peers support it | **Fails** | **Fails** | Met |
| D. Hybrid key exchange, optional during the change and then mandatory; sensors that verify quantum-resistant signatures from manufacture | Met | Met | Met | Met |

**D** is the answer. It treats the two clocks separately: confidentiality for the tunnels, authenticity for the sensors.

**What remains open in D.** The tunnels still authenticate with classical certificates: plan their migration. Results sent before the project may have been recorded; no later measure repairs that. Until protection is mandatory, a site without support sends traffic at risk: migrate first the sites that send the most sensitive results.

**Change one requirement.** If one site's old router could support only the additional preshared key of RFC 8784, this key would protect its tunnel until the router is replaced. If the sensors could receive signed updates of their verification code, their migration could be planned later, with a tested update path.

<!-- section: decision-table | objectives: 2.3.2 -->
## Requirement to policy

| Requirement | Policy | Tempting but insufficient |
| --- | --- | --- |
| Traffic recorded today must never be readable | Quantum-resistant or hybrid key establishment | Longer AES key, or new certificates |
| Begin a migration with no overview | Inventory of cryptography | Buying new routers |
| Replace an algorithm later without rebuilding | Crypto agility | Choosing the "best" algorithm now |
| An old system can't be modified | Cryptographic gateway | Waiting for its replacement |
| Keep protection if ML-KEM shows a weakness | Hybrid | ML-KEM alone |
| Long-lived device without update of its verification code | Quantum-resistant code signing from the start | Plan to migrate signatures later |

<!-- section: key-points -->
## Key points

- Public-key algorithms are broken by a large quantum computer; AES and strong hashes are much less affected.
- "Harvest now, decrypt later" threatens key establishment today. Signatures don't suffer from it, but their migration is urgent too.
- Priority: X + Y against Z. The life of the data often decides.
- Govern, inventory, prioritize, migrate or compensate, measure; then repeat.
- Crypto agility and purchasing rules prepare the next change.
- A hybrid exchange protects confidentiality, not authentication. Optional protection can fall back without a sound: make it mandatory at the end.
