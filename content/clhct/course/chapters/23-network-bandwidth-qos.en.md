Webex is in the cloud, but most of its faults are on the way to it: a firewall that blocks a port, a proxy that some devices ignore, a full internet link, a marking that the operator erases. The theory of loss, jitter and queues is in CLCOR (chapters 61 to 63); chapter 31 reads one call hop by hop, and chapter 35 one meeting.

<!-- section: flows | objectives: 2.2.1 -->
## Know the flows before you suspect them

All the connections start **inside** the company and go out. No inbound port has to be opened for the app or the phones. The flows depend on the service:

| Flow | Transport and destination port | Filter by |
| --- | --- | --- |
| App and room devices: sign-in, messages, control of meetings | HTTPS, TCP 443 | Domain names, such as `*.webex.com` |
| Media of **meetings** | **UDP 5004 and 9000**; if not possible, TCP 5004; if not possible, TLS on 443 | IP subnets of the media |
| **Webex Calling** signaling of phones, app and registration-based trunks | SIP over TLS, **TCP 8934** | IP subnets of Webex Calling |
| **Webex Calling** media | SRTP over **UDP**: 5004, 9000, 8500–8699 and 19560–65535 | IP subnets of Webex Calling |
| Configuration and upgrade of phones | HTTPS mainly | Domain names |
| Name and time | DNS (53), NTP (UDP 123) | Your servers, or the internet |

Two rules explain many partial failures.

**HTTPS signaling is filtered by name, not by address.** The addresses of these services can change at any time: a list of them in the firewall works for months, then fails one morning. Permit the names of the content delivery networks too, such as `*.akamaiedge.net`.

**The media subnets must be allowed completely.** If you open only those of your region, the app still tests nodes in the others, and the best node for a meeting may be blocked.

> **Exam trap.** "Registration works, so the firewall is correct." Registration uses TCP 8934, voice uses UDP. A phone can register, ring and connect a call without any sound: look at the UDP rule.

<!-- section: udp-blocked | objectives: 2.2.1 -->
## UDP is blocked: two services, two symptoms

The same firewall rule gives two different complaints.

| | Meeting in the Webex App or on a room device | Call with Webex Calling |
| --- | --- | --- |
| UDP blocked | The client falls back to **TCP 5004**, then to **TLS 443** | **No fallback** supported in production |
| What the user notices | Sound and picture work, but with delay, freezes, a lower quality | The call connects, without audio |
| What the administrator sees | **Transport** of audio and video: `TCP` or `xTLS` instead of `UDP` | No media on the hop toward the cloud |

TCP is bad for media: it sends the lost packets again, and the following ones wait. A small loss becomes delay.

TLS is worse. If the client has a proxy configured, the media then go **through the proxy**, which wasn't sized for hours of video.

> **Exam trap.** Users of one site complain about frozen pictures in meetings, but nobody is disconnected. The details of the participants show `xTLS`. The answer isn't "more bandwidth" or "QoS": open UDP 5004 and 9000 toward the media subnets.

<!-- section: proxy | objectives: 2.2.1 -->
## Proxy: who uses it, who ignores it

A proxy carries **HTTP and HTTPS**. The SIP signaling of Webex Calling and all its media don't go through it.

A company publishes a proxy on every computer and phone:

```text
Firewall, site Porto
 10  permit  proxy 192.0.2.10      -> any                       tcp 443
 20  permit  any                   -> Webex media (meetings)    udp 5004, 9000
 99  deny    any                   -> any                       log

Log   deny  phone 198.51.100.25  -> Webex Calling  tcp 8934
```

Messages and meetings work. The desk phones download their configuration through the proxy, but don't register: SIP never goes to it. The firewall must allow the phones **directly** toward Webex Calling, on TCP 8934 for the signaling *and* on UDP for the media. With 8934 only, the next ticket will be "no audio".

**Authentication** methods:

| Client | Basic | Digest | NTLM |
| --- | --- | --- | --- |
| Webex App on Windows or Mac | Yes | No | Yes (on Windows, the computer must be in the domain) |
| Room devices and Cisco desk phones | Yes | Yes | **No** |

With an NTLM-only proxy, the computers work and the room devices stay offline. Exempt the devices, or give them a method they support.

**TLS inspection.** The proxy decrypts the traffic and shows its own certificate. The client accepts it only if it trusts the authority that signed it:

- **Webex App**: the company's root certificate must be in the trust store of the operating system.
- **Phones and room devices**: they need it too; Cisco support installs it.
- **Hybrid connectors**: not supported. Exempt them.

Even with the certificate, the app doesn't support the inspection of **meeting media**, and inspection can break its WebSocket connections. The simple solution is to exempt `*.webex.com`.

<!-- section: nat | objectives: 2.2.1 -->
## The firewall that knows SIP too well

Three settings create faults that come and go:

| Setting | Symptom | Correction |
| --- | --- | --- |
| **SIP ALG** (the firewall rewrites SIP messages) | Registrations or calls that fail without a clear reason | Turn it off, as Cisco recommends |
| **UDP or TCP timeout too short** | A phone makes calls but doesn't receive any after some minutes of silence | Keep the translation longer than the interval between two registration messages |
| **NAT pool too small**, or source port kept by force | In the busiest hours, *some* phones can't connect | Add public addresses, and let the firewall change the source port |

Phones use the same small range of SIP source ports. If two of them share a public address and the firewall must preserve the source port, one of them loses.

<!-- section: bandwidth | objectives: 2.2.1 -->
## Bandwidth: count the legs, not the calls

A call between two colleagues in the same office can use the internet link **twice**: up to the cloud from the first phone, and back down to the second. The media stay on the local network only if the path optimization with **ICE** succeeds. A **recorded** call is never optimized.

The site of Porto in the busiest hour, without ICE. The rates by call come from Cisco's Preferred Architecture for Webex Calling: 40 kbps for a call in Opus, 80 kbps in G.711, 1,500 kbps for video.

| Calls at the same time | Legs on the internet link | Calculation | Bandwidth |
| --- | --- | --- | --- |
| 20 inside the site (Opus) | 2 | 20 × 2 × 40 | 1,600 kbps |
| 30 to the PSTN through a cloud provider (G.711) | 1 | 30 × 80 | 2,400 kbps |
| 10 to the PSTN through the Local Gateway of the same site (G.711) | 2 | 10 × 2 × 80 | 1,600 kbps |
| 4 video calls with other sites | 1 | 4 × 1,500 | 6,000 kbps |
| **Total** | | | **11,600 kbps** |

Add the IP overhead, the signaling, the meetings and the rest of the internet traffic.

> **Exam trap.** The Local Gateway is in the same building, so its calls "stay local". Without optimization, they don't: the voice goes up to Webex Calling and comes back to the gateway.

With ICE, the first seconds still go through the cloud: the two sides exchange their addresses in SIP, test the pairs with STUN, then a re-INVITE moves the media. The link needs less, not zero.

**Not enough bandwidth, or a limit?** The app and the devices reduce the resolution first. A picture that is always poor, on *one* device, suggests a configured limit: on a room device, the **lowest** of several settings wins. A picture that is poor from 10 to 11, for the whole site, suggests a full link.

<!-- section: loss | objectives: 2.2.1 -->
## Loss, latency, jitter: with which threshold?

Control Hub uses these thresholds:

| Measured where | Good if |
| --- | --- |
| Webex Calling, at the **endpoint** (end to end) | Loss below 5%, round trip below 400 ms, jitter below 150 ms |
| Webex Calling, on **one hop** at the cloud | Loss below 2.5%, round trip below 200 ms, jitter below 75 ms |
| Meetings | Loss of 5% or less, latency of 400 ms or less |

The endpoint values grade the **call**, the hop values grade each **hop**: a good call can contain a poor hop. The targets for designing a network are stricter.

To place a fault, compare one thing at a time:

| Comparison | If the fault disappears |
| --- | --- |
| Same user, cable instead of Wi-Fi | Wireless network |
| Same computer, another internet access | Network or link of the site |
| Same site, outside the busiest hours | Full link |
| Other users of the same site are good | The device or the connection of this user |

**CScan**, Cisco's network test for Webex Calling, runs in a browser. It measures latency, bandwidth and, in the advanced test, loss and jitter, and checks some ports.

```text
CScan, site Porto, 10:20
Bandwidth        down 95 Mbps      up 3 Mbps
Latency          310 ms
Packet loss      down 0.1%         up 6%
TCP 8934         open
UDP              established
```

The ports are right. The loss is only on the way **up**, where the bandwidth is small: other people hear the site badly.

> **Exam trap.** A good CScan doesn't prove everything. It tests one moment, and doesn't check QoS markings, the proxy, DHCP or the wireless network.

<!-- section: qos | objectives: 2.2.2 -->
## QoS: is the marking right, and does it survive?

| Traffic of Webex Calling | DSCP | How to recognize it (source port) |
| --- | --- | --- |
| Audio of the Webex App | EF (46) | UDP 8500–8599 |
| Video of the Webex App | AF41 (34) | UDP 8600–8699 |
| Signaling of the **Webex App** | **CS0 (0)** | Destination TCP 8934 |
| Audio and video of desk phones and room devices | EF (46) and AF41 (34) | UDP 19560–19661 (for room devices, the port table of the same guide gives 52050–52099 and 52200–52299) |
| Signaling of these **phones and devices** | **CS3 (24)** | Destination TCP 8934 |

Phones and room devices mark their packets if QoS is enabled in their Control Hub settings. In Webex **meetings**, the app on Windows uses other source ports once the ranges are separated: 52000–52049 for audio, 52100–52199 for video.

Three classic faults:

1. **On Windows, everything leaves with 0.** A group policy (GPO) can mark packets by application and source port, but only if audio and video use **different port ranges**. Enable the separation of source ports first; then create one policy for each range, meetings included. A policy that names the application wins over one with ports only. If the GPO marks everything EF, video fills the voice queue.
2. **The switch erases the marking.** Its port doesn't trust the computer. Mark again on the switch, by source port.
3. **The router looks for other ports or values**, so voice falls into the default class.

A capture tells you which one it is. EF at the computer and 0 after the switch: the switch. 0 at the computer: Windows. EF everywhere, but drops in the priority queue: the class is too small.

**The limit of QoS.** On the internet, nobody has to respect your DSCP values. QoS helps on your networks and at the exit of your site, where your router chooses which packet leaves first. The download direction depends on the operator, or on a private connection: **Webex Edge Connect**.

> **Exam trap.** QoS shares a link, it doesn't enlarge it. If voice alone exceeds the upload, no marking will help. If a backup fills the link, QoS is the right answer.

<!-- section: key-points -->
## Key points

- Connections go outward. HTTPS is filtered by domain name, media by IP subnet.
- UDP blocked: meetings fall back to TCP or TLS and become poor; Webex Calling loses the audio.
- SIP and media ignore the proxy: open the firewall directly for them.
- Room devices don't support NTLM. Hybrid connectors don't support TLS inspection.
- Only some phones fail: check SIP ALG and the NAT pool.
- Without ICE, an internal call and a call through a local gateway use the link twice.
- Loss threshold: 5% at the endpoint, 2.5% on the hop.
- The app's signaling is CS0, the phones' signaling is CS3.
- QoS chooses who waits. It creates no bandwidth.
