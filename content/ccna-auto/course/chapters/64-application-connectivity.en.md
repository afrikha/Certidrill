A script that worked in the lab fails at a customer site, a webhook never arrives, an API call works from the office but hangs from home: most such failures come from the network between client and API, not from the code. The exam gives a symptom (an error, a timeout, a status code, a topology with NAT, a proxy or a VPN) and asks for the cause, then asks how latency, bandwidth and loss shape the way an application is written.

<!-- section: layered-diagnosis | objectives: 6.8.1 -->
## Locating the failure layer by layer

An HTTPS API call goes through steps in a fixed order, each with its own failure signature. Find the **first** step that fails:

1. **Name resolution**: the name in the URL resolves to an address (DNS, `hosts` file).
2. **Path**: packets reach that address (routing, VPN, NAT).
3. **Transport port**: a TCP connection opens on the destination port (firewalls, ACLs, a listening service).
4. **TLS**: the handshake succeeds and the certificate is trusted (proxies that inspect TLS, name mismatch, clock).
5. **HTTP**: the server answers with a status code (authentication, authorization, the resource).

| Symptom | Python `requests` | `curl` exit code | Meaning |
| --- | --- | --- | --- |
| Name not resolved | `ConnectionError` (name resolution failure) | 6, could not resolve host | DNS problem: no request was sent |
| Connection **refused** | `ConnectionError` (connection refused) | 7, failed to connect | Host reached; nothing listens on that port, or a device answered with a reset |
| Connection **timed out** | `ConnectTimeout` | 28, operation timeout (with `--connect-timeout`) | Packets silently dropped: firewall, no route, VPN down, missing NAT entry |
| Certificate rejected | `SSLError` | 60, certificate not OK | TLS-inspecting proxy, wrong name in the URL, self-signed certificate, wrong clock |
| Proxy can't be reached or rejects | `ProxyError` | 5 (proxy name not resolved) or 7 | Wrong proxy address in the configuration or environment |
| Proxy answers 407 | `ProxyError` for an HTTPS URL (tunnel refused), a 407 response for HTTP | 56 for HTTPS (tunnel refused) | The proxy requires authentication |
| Status 401, 403, 404, 429 | Response with that status | 0 (without `--fail`) | The network works: the problem is in the request or the account |
| Connects, then hangs on large responses | `ReadTimeout` | 28 (with `--max-time`) | Slow server, or an MTU problem on a tunnel (see VPN) |

```python
import socket
import requests

HOST, PORT = "controller.example.com", 443

try:
    address = socket.getaddrinfo(HOST, PORT, proto=socket.IPPROTO_TCP)[0][4][0]
    print("1. DNS ok:", address)
    with socket.create_connection((HOST, PORT), timeout=5):
        print("2-3. TCP connection to port", PORT, "ok")
    response = requests.get(f"https://{HOST}/", timeout=(3.05, 10))
    print("4-5. TLS ok, HTTP status", response.status_code)
except socket.gaierror:
    print("Name does not resolve: DNS server, hosts file, VPN DNS")
except ConnectionRefusedError:
    print("Refused: host reachable, service not listening or connection rejected")
except TimeoutError:
    print("Timeout: packets dropped (firewall, routing, VPN down, NAT)")
except requests.exceptions.SSLError:
    print("TLS failure: inspecting proxy, certificate name, clock")
```

From the command line, the same checks: `nslookup` or `dig` for step 1, `ping` and `traceroute` for step 2 (ICMP is often filtered, so a failed ping alone proves little), `nc -zv controller.example.com 443` on Linux and macOS or `Test-NetConnection controller.example.com -Port 443` on Windows for step 3, `curl -v` for steps 4 and 5.

> **Exam trap.** **Refused** and **timed out** are different answers. Refused means a host answered (with a TCP reset): the path works and the port is closed, or the service is not enabled. Timed out means nothing answered: something drops the packets on the way. Any HTTP status code, even 401 or 500, proves that DNS, routing, the port and TLS all work.

<!-- section: nat-problems | objectives: 6.8.1 -->
## NAT problems

NAT lets private hosts open connections to the outside, and nothing else unless configured. Typical failures:

| Situation | What happens | Fix |
| --- | --- | --- |
| A cloud service must call an application on a private address (a webhook receiver, a callback URL such as `http://192.168.1.50:8080/events`) | The private address is not routable on the internet; the sender can't deliver | Publish the receiver on a public address: static NAT or port forwarding to it, or host it in the cloud or behind a reverse proxy |
| Port forwarding exists, but on the wrong port or inside address | Inbound connections time out or reach the wrong host | Correct the static PAT entry (public port to private address and port) |
| The API restricts access by source IP address | The API sees the **public** (inside global) address, not the host's private address; the allow list holds the private one and the call gets 403 or no answer | Allow the NAT public address |
| Long idle sessions (NETCONF, SSH, persistent connections) | The NAT or firewall mapping expires; the next packet is dropped and the session hangs | Keepalives, or reconnect logic |

This is why cloud-managed designs work behind NAT: Meraki devices always initiate their management tunnel **outbound** to the Meraki cloud. A webhook receiver on a laptop, during development, needs a tunnel or forwarding service that gives it a public URL.

> **Exam trap.** "The webhook was created successfully but no notification arrives" with a `targetUrl` on a private address (`10.x`, `172.16–31.x`, `192.168.x`) is a **NAT and reachability** problem: the API that registered the webhook accepted the URL, but its notifications can't reach it.

<!-- section: blocked-ports | objectives: 6.8.1 -->
## Blocked transport ports

A port is "blocked" when something between the client and the service, or on the server itself, stops the connection: a network firewall, an ACL on a router or switch, the host firewall of the server, or a service that isn't running or isn't enabled.

| Observation | Likely cause |
| --- | --- |
| SSH to the device on TCP 22 works; the NETCONF client times out on TCP 830 | A firewall or ACL in the path permits 22 but not 830 |
| NETCONF on TCP 830 is refused by the device itself | NETCONF is not enabled (`netconf-yang` missing on IOS XE) |
| RESTCONF on TCP 443 refused | The HTTPS server is off (`ip http secure-server` missing) |
| HTTPS from the office times out, from home works | The office firewall blocks the destination or the port; or the office requires a proxy |
| The API listens on 8443; the client calls `https://host/` | The client uses the default 443: put the port in the URL |
| A service is running but refuses remote clients | It listens on `127.0.0.1` only; check with `ss -tln` on Linux |

```bash
nc -zv sw1.example.com 830
ss -tln
```

Firewalls that **drop** produce timeouts; firewalls that **reject** produce a refusal or an ICMP "administratively prohibited" message. The fix is a rule that permits the protocol and destination port from the client's address; a stateful firewall lets the return traffic back.

> **Exam tip.** When one management interface works and another fails to the same device, compare their ports (SSH 22, RESTCONF 443, NETCONF 830, SNMP 161 and 162): the question usually asks which port the firewall misses.

<!-- section: proxies | objectives: 6.8.1 -->
## Proxies

Many enterprises send web traffic through an explicit **forward proxy**, which connects to the destination for the client. Python `requests` reads the standard environment variables `http_proxy`, `https_proxy`, `no_proxy` and `all_proxy` (uppercase variants too) unless a `proxies` argument is passed per request.

```bash
export HTTPS_PROXY="http://proxy.example.com:3128"
export NO_PROXY="localhost,127.0.0.1,10.0.0.0/8,.example.com"
```

```python
import requests

proxies = {"https": "http://proxy.example.com:3128"}
r = requests.get("https://api.meraki.com/api/v1/organizations",
                 headers={"Authorization": "Bearer <api-key>"},
                 proxies=proxies, timeout=(3.05, 27))
```

| Symptom | Cause | Fix |
| --- | --- | --- |
| Internet APIs time out from the corporate network, work from home | Direct outbound HTTPS is blocked; a proxy is required | Configure the proxy (environment variables or `proxies`) |
| **407 Proxy Authentication Required** from the proxy | The proxy wants credentials | `http://user:password@proxy:port` syntax, from a secret store, not a file in Git |
| Calls to internal devices or controllers fail once the proxy is set | Internal traffic is sent to the proxy, which can't reach it or refuses it | Add the internal names and subnets to `NO_PROXY` |
| `SSLError: CERTIFICATE_VERIFY_FAILED` behind the proxy only | The proxy inspects TLS and re-signs certificates with an enterprise CA | Trust that CA: `verify="/path/to/ca.pem"` or `REQUESTS_CA_BUNDLE` |
| NETCONF or SSH automation can't reach the internet through the proxy | An HTTP proxy relays HTTP and HTTPS, not raw SSH | Use a jump host or a permitted direct path |

> **Exam trap.** `verify=False` hides a certificate error but disables certificate checking entirely: the client accepts any certificate, including an attacker's (man-in-the-middle). The right answer for a TLS-inspecting proxy is to trust its CA bundle, not to turn verification off.

<!-- section: vpn | objectives: 6.8.1 -->
## VPN issues

A remote-access VPN puts the laptop on the corporate network; a site-to-site VPN joins two sites with IPsec. Both change routing, DNS and packet sizes.

| Symptom | Cause |
| --- | --- |
| Private addresses of the lab or the controller time out; internet APIs work | The VPN is not connected, or **split tunneling** doesn't include that subnet in the tunnel routes |
| Internal names don't resolve, addresses do | The internal DNS servers are only reachable or only used when the VPN is up |
| Internal addresses unreachable from home only | The home LAN uses the same private subnet as the corporate one: the local route wins |
| Internet APIs fail or are slow once the VPN is connected | **Full tunnel**: all traffic goes through the corporate network, its proxy and firewall |
| Small requests succeed, large responses hang, TLS handshakes stall | MTU: tunnel overhead makes full-size packets too big, and the ICMP "fragmentation needed" messages that path MTU discovery relies on are blocked |
| A site-to-site tunnel is up but one subnet can't reach the other | The traffic is not in the tunnel's protected networks, or NAT translates it before it is encrypted |

MTU fixes: let ICMP "fragmentation needed" through, lower the MTU on the tunnel, or clamp the TCP maximum segment size on the router (`ip tcp adjust-mss` on the tunnel or LAN interface on IOS XE).

> **Exam trap.** "Works on the office network, fails from home over the VPN, only for large outputs" is the MTU signature, not an authentication or API problem: the connection opens and small exchanges complete.

<!-- section: network-constraints | objectives: 6.9.1 -->
## How network constraints shape applications

| Constraint | Impact on the application | Design response |
| --- | --- | --- |
| **Bandwidth** (bits per second) | Bulk transfers take long: a 200 MB image over a 10 Mbps link needs at least 160 s (200 × 8 = 1,600 Mb, divided by 10) | Compression, delta transfers, local caches or file servers near the devices, transfers off-peak |
| **Latency** (round-trip time) | Every sequential request costs at least one round trip, plus new TCP and TLS handshakes per connection: 500 sequential calls at 100 ms RTT take at least 50 s whatever the bandwidth | Fewer, larger requests (bulk endpoints, bigger page sizes, filters on the server), connection reuse (`requests.Session` keeps connections alive), parallel calls within the rate limit, running the script near the devices |
| **Jitter** (variation of delay) | Real-time media (voice, video, Webex meetings) needs packets at a steady pace | Jitter buffers, QoS priority for media |
| **Packet loss** | TCP retransmits and slows down; UDP media loses data | Retries with backoff for API calls, QoS, a better link |
| **MTU** | Oversized packets dropped on tunnels | Path MTU discovery, MSS clamping |
| **Rate limits and congestion** (API side) | Status 429 Too Many Requests, usually with a `Retry-After` header | Honor `Retry-After`, exponential backoff, spread calls |
| **Firewalls, NAT, proxies** | Some directions and ports are impossible | Outbound connections from the managed side, webhooks to public receivers, proxy-aware clients |

Code that survives real networks:

```python
import time
import requests

url = "https://api.example.com/v1/devices"
session = requests.Session()                      # reuses TCP and TLS connections
for attempt in range(5):
    try:
        r = session.get(url, timeout=(3.05, 30))  # connect and read timeouts
    except (requests.exceptions.ConnectionError, requests.exceptions.Timeout):
        time.sleep(2 ** attempt)                  # exponential backoff
        continue
    if r.status_code == 429:
        time.sleep(int(r.headers.get("Retry-After", 2 ** attempt)))  # seconds form
        continue
    break
```

- **Always set timeouts.** By default `requests` doesn't time out: without `timeout`, a call to an unreachable or silent server can hang for minutes. A single number applies to both the connect and read timeouts; a tuple sets them separately.
- **Retry only what is safe.** Retrying a GET, PUT or DELETE (idempotent) is safe; a retried POST can create a resource twice.
- **Prefer push to polling** on slow links or with many devices: webhooks and model-driven telemetry send changes when they happen.
- **Asynchronous operations**: long controller jobs return 202 Accepted and a task to check later, instead of holding a connection open.

> **Exam trap.** More bandwidth doesn't fix a latency-bound script. If the script makes hundreds of sequential calls and each one waits for a round trip, the fix is fewer round trips (bulk calls, pagination with larger pages, concurrency, connection reuse), not a faster link.

> **Exam tip.** Match the constraint to the symptom: slow bulk transfer means bandwidth, slow chatty script means latency, choppy voice or video means jitter or loss, 429 means the API rate limit, large responses hanging over a tunnel means MTU.

<!-- section: key-points -->
## Key points

- Diagnose in order: DNS, path, TCP port, TLS, HTTP. Any HTTP status code proves the network path works.
- Refused (reset) means the host answered and the port is closed or the service is disabled; timed out means packets are dropped on the way.
- NAT: no inbound connection to a private address without static NAT or port forwarding; webhooks need a public receiver; APIs see the public address.
- Blocked ports: check the port (22, 443, 830) in the path and on the device (`netconf-yang`, `ip http secure-server`); test with `nc -zv` or `Test-NetConnection -Port`.
- Proxies: `HTTPS_PROXY`, `NO_PROXY` for internal destinations, 407 means proxy credentials, TLS inspection needs the enterprise CA (`verify=` path or `REQUESTS_CA_BUNDLE`), never `verify=False`.
- VPN: not connected or missing split-tunnel routes, internal DNS, overlapping subnets, MTU (small works, large hangs).
- Constraints: bandwidth limits bulk transfers, latency limits chatty scripts, jitter and loss hurt real-time media; use timeouts, backoff, `Retry-After`, sessions, bulk calls and push instead of polling.
