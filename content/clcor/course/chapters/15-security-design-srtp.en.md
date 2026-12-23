Encrypted calls need several mechanisms that depend on each other: certificates prove who is there, TLS protects the signaling, SRTP protects the voice. When one is missing, the call often still works, but in the clear. This chapter covers objective 1.1.8, the security design, and objective 1.4.5, the diagnosis of SRTP. Chapter 16 opens the certificates and the TLS handshake, chapter 17 single sign-on and OAuth. Unless stated otherwise, the platform is Unified CM 15 on premises.

<!-- section: protection-map | objectives: 1.1.8 -->
## Six protections, six different questions

The exam topic names six subjects. Confusing them is the main trap, so start with what each one answers and what it doesn't do.

| Protection | Question it answers | What it doesn't do |
| --- | --- | --- |
| **X.509 certificate** | Is this server or phone who it says it is? | Encrypts nothing by itself |
| **TLS** | Can someone read or change the signaling? | Doesn't protect the voice packets |
| **SRTP** | Can someone listen to the media or change it? | Doesn't hide who calls whom |
| **SSO (SAML)** | Can the user sign in once, with the company account? | Doesn't decide what the user may do |
| **OAuth** | Does this application or phone hold a valid permission? | Doesn't check a password at each request |
| **Default security** | Does this phone accept only files from its own cluster? | Doesn't encrypt calls |

Remember that a call has two paths. The **signaling** goes from phone to Unified CM. The **media** goes from phone to phone, in most calls without crossing Unified CM. TLS works hop by hop on the first path, SRTP on the second.

Cisco's Preferred Architecture gives these design rules:

- Sign server certificates with a CA. Use a **public CA** for Expressway-E, and multi-server certificates for a cluster.
- Encrypt SIP trunks, web access and the LDAP connection (ports 636 or 3269, not 389 or 3268).
- Use **SIP OAuth** on every endpoint that supports it. Use **mixed mode** for the others.
- Enable SSO with an identity provider that asks for a second factor.
- Don't disable the default security features.

<!-- section: default-security | objectives: 1.1.8 -->
## Default security: what a phone checks from the first day

**Security by default** works on a new cluster without any setting. A phone downloads its configuration and firmware from the cluster's TFTP server. Without a check, a false server could send it a false configuration. Two elements prevent this:

- The **Initial Trust List (ITL)** is a signed file that the phone downloads. It contains the certificates that the phone trusts at the start: those of the TFTP server, of the Trust Verification Service and of CAPF (see below), and the recovery certificate, *ITLRecovery*.
- The **Trust Verification Service (TVS)** runs on Unified CM nodes. When a phone meets a certificate that it doesn't know, it asks TVS. The phone has little memory, so it trusts TVS instead of storing every certificate.

A phone with no trust list accepts the first ITL that it receives. After that, a new ITL or a configuration file must be signed by a certificate that the phone already has, or that TVS can confirm. This explains two classic faults:

| Situation | What happens | Repair |
| --- | --- | --- |
| Phones move from cluster A to cluster B | They refuse the ITL and the configuration of B: the signer is unknown | Prepare the move before it (certificates of both clusters, or the rollback parameter that empties the ITL). Afterwards, delete the ITL on each phone |
| The certificates that sign and confirm files are all replaced together | The phone has no known signer and no TVS that it trusts | Replace one, let the phones register, then the next (chapter 16) |

The rollback parameter, *Prepare Cluster for Rollback to pre-8.0*, is for a move only: while it is True, the phones accept unsigned files.

If many phones have lost their trust, `utils itl reset` on the publisher is the recovery command.

> **Exam trap.** New phones register normally, and phones brought from another cluster don't, on the same switch and VLAN. This isn't the network. The old phones still hold the ITL of their former cluster.

<!-- section: encrypting-endpoints | objectives: 1.1.8 -->
## Encrypting phones: mixed mode or SIP OAuth

After installation, a cluster is in **non-secure mode**: no secure signaling, no secure media. Two methods change this.

| | Mixed mode | SIP OAuth mode |
| --- | --- | --- |
| Enabled with | `utils ctl set-cluster mixed-mode` | `utils sipOAuth-mode enable` |
| How the phone proves itself | Its certificate: **LSC**, or MIC | An **OAuth token** (its MIC or LSC must still be valid) |
| What the phone must trust | **CTL**, the certificate trust list | The Tomcat certificates of Unified CM |
| CAPF needed for each phone | Yes, to issue the LSC | No |
| Usual SIP port | 5061 | 5090 on premises, 5091 through Expressway |
| Useful for | Phones without OAuth support | Phones and Webex App, also remote |

The **MIC** is the certificate installed by the manufacturer. The **LSC** is issued by the company's own cluster, through the **Certificate Authority Proxy Function (CAPF)**. Cisco recommends the LSC, and the MIC only for the installation of the LSC.

"Mixed" means that secure and non-secure phones live together. Enabling the mode encrypts no phone. The **phone security profile** decides, with its *Device Security Mode*:

| Device Security Mode | Signaling | Media |
| --- | --- | --- |
| Non Secure | TCP or UDP | RTP |
| Authenticated | TLS that checks integrity but **doesn't encrypt** (NULL cipher) | RTP |
| Encrypted | TLS with encryption | SRTP, when the other side can do it |

Two details: the *Authenticated* mode has no place in TLS 1.3, so these phones don't register when the cluster's minimum version is 1.3. And **digest authentication**, a password check in SIP, doesn't bring integrity or confidentiality.

The secure methods also need a cluster registered in Cisco's licensing with the export-controlled functions allowed.

> **Exam trap.** The administrator enabled mixed mode, and the calls still show no lock. The profile of the phones is still *Non Secure*. With mixed mode and with SIP OAuth, the cluster setting makes encryption possible and the profile applies it.

<!-- section: trunk-security | objectives: 1.1.8, 1.4.5 -->
## Trunks: two settings that look like one

A call to the outside crosses a SIP trunk to CUBE, to another cluster or to Unity Connection. Two independent settings protect it:

- The **SIP trunk security profile** protects the signaling. In *Encrypted* mode, the transport is TLS and the usual incoming port is 5061. The profile also contains the name expected in the certificate of the other side.
- The **SRTP Allowed** check box on the trunk permits encrypted media. "Allowed" is exact: secure and non-secure calls are both accepted.

| Trunk profile | SRTP Allowed | Result |
| --- | --- | --- |
| Non Secure | No | Signaling and media in the clear |
| Encrypted | No | Signaling hidden, **media in the clear** |
| Non Secure | Yes | SRTP works, but its **keys travel in readable SIP messages** |
| Encrypted | Yes | Signaling and media protected |

The third row is the worst design, because it looks safe. Whoever captures the signaling has the keys of the media.

<!-- section: srtp-keys | objectives: 1.4.5 -->
## How SRTP gets its keys

**SRTP** (RFC 3711) encrypts the content of an RTP packet and adds an **authentication tag**. The RTP header stays readable, so routers and capture tools still see sequence numbers and timestamps. SRTP doesn't create its first keys. On Unified CM and CUBE, they travel in the session description (SDP) inside the SIP messages, a method called **SDES** (RFC 4568):

```text
Offer from Unified CM
m=audio 24580 RTP/SAVP 0 101
a=crypto:1 AEAD_AES_128_GCM inline:grcO7n8aUDm+8H7CNH8GbtCPXcdRJEfjQEMAAg==
a=crypto:2 AES_CM_128_HMAC_SHA1_80 inline:a25UVZSgZWhdZMSYC7jUVEqHIamaAa0hnrWc9qFe

Answer from CUBE
m=audio 8126 RTP/SAVP 0 101
a=crypto:2 AES_CM_128_HMAC_SHA1_80 inline:9vFaHYMLt84J1rvABOcXXGQ8feywtYDsN7yXEt0u
```

Read it in this order:

1. **Profile**: `RTP/SAVP` announces SRTP. `RTP/AVP` is ordinary RTP.
2. **Choice**: the answer takes exactly one line of the offer, with the same number and the same suite. When CUBE answers, it takes the offered suite that is highest in **its own** list. With the list below, this is line 2, although line 1 comes first in the offer.
3. **Keys**: each side sends **its own** key, for the media that **it sends**. The two keys are different, and this is normal.
4. **No match**: if no suite is common, the stream is refused. A SIP device that rejects the offer in an INVITE normally answers `488 Not Acceptable Here`.

The second point explains many failures. On CUBE, the default list contains, in this order, `AEAD_AES_256_GCM`, `AEAD_AES_128_GCM`, `AES_CM_128_HMAC_SHA1_80` and `AES_CM_128_HMAC_SHA1_32`. A list reduced to the first two on one side, and an old device that knows only the last two on the other side, have nothing in common.

```text
voice class srtp-crypto 10
 crypto 1 AEAD_AES_256_GCM
 crypto 2 AES_CM_128_HMAC_SHA1_80
!
dial-peer voice 200 voip
 session protocol sipv2
 session transport tcp tls
 srtp
 voice-class sip srtp-crypto 10
```

With `srtp` on one dial peer and not on the other, CUBE translates between SRTP and RTP: encrypted inside, plain toward a provider that doesn't support it.

<!-- section: srtp-diagnosis | objectives: 1.4.5 -->
## Diagnosing SRTP: refused, downgraded or silent

Decide first which of three failures you have.

| Symptom | Meaning | Where to look |
| --- | --- | --- |
| The call fails, often with 488 | No common suite, or one side requires SRTP and the other offers RTP | `a=crypto` lines and the profile in offer and answer |
| The call works **without the lock** | It fell back to RTP | Each device and each media resource on the path |
| The call is up, SRTP on both sides, but one direction is **silent** | The receiver rejects the packets | Keys and suite of that direction |

**No lock.** Unified CM calls a call secure only if every element is. Look for:

- a phone whose profile isn't *Encrypted*, or a trunk without *SRTP Allowed*; on a shared line, every device that shares it needs the *Encrypted* profile;
- a trunk with **Media Termination Point Required**: the call is then classified as non-secure;
- a conference with one non-secure participant;
- a transfer, music on hold or a transcoder that caused a return to RTP during the call.

The lock appears for encrypted media. For a video call, audio **and** video must be secure.

**Fallback is a choice.** On CUBE, `srtp fallback` lets a call continue in RTP when the other side can't encrypt. Toward Unified CM, `srtp negotiate cisco` is needed too. Without fallback, the call fails. Fallback favors availability, refusal favors confidentiality: the requirement in the question decides.

**Silence.** A receiver checks the authentication tag before it decrypts, and drops the packet if the check fails. The user hears nothing, although the packets arrive. Compare the key that A **sent** in its SDP with the key that B holds as **remote** key. On CUBE, `show sip-ua calls` gives both:

```text
Local Crypto Suite       :  AES_CM_128_HMAC_SHA1_80
Remote Crypto Suite      :  AES_CM_128_HMAC_SHA1_80
Local Crypto Key         : 9vFaHYMLt84J1rvABOcXXGQ8feywtYDsN7yXEt0u
Remote Crypto Key        : a25UVZSgZWhdZMSYC7jUVEqHIamaAa0hnrWc9qFe
```

These values agree with the exchange above: local is the key of the answer, remote the key of line 2 of the offer. `show call active voice brief` shows `SRTP: on` or `SRTP: off` for each leg. If the packets don't arrive at all, it is a routing or firewall problem (chapter 61), not an SRTP one.

> **Exam trap.** The two keys of an SDP exchange differ, and someone calls this the fault. It isn't: there is one key per direction. The **suite** must be the same.

<!-- section: key-points -->
## Key points

- Certificate = identity, TLS = signaling, SRTP = media, SSO = sign-in, OAuth = permission, default security = signed files for phones.
- ITL and TVS work without configuration. A phone from another cluster refuses the new files until its ITL is deleted or the move was prepared.
- Mixed mode uses phone certificates, a CTL and CAPF; SIP OAuth uses tokens and needs no LSC. In both cases the phone security profile applies the encryption.
- *Authenticated* means integrity without encryption.
- Trunk: TLS profile for the signaling, *SRTP Allowed* for the media. SRTP without TLS exposes the keys.
- SDES: one common suite, one key per direction. No common suite gives a refusal, fallback gives RTP without a lock, a wrong key gives silence.
