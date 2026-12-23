"The site is slow" can mean a slow name lookup, a slow server, a heavy page or a broken step in a login. Each web test isolates a different part. Meraki Insight answers the same complaint in another way: it watches the traffic of real users as it crosses the MX appliance. This chapter shows how to choose and configure a web test, how to read its times, and what Meraki Insight can and can't see. The limits of synthetic tests are in chapter 27, authentication in chapters 28 and 29, and browser waterfalls in chapter 36.

<!-- section: web-tests | objectives: 2.3.4 -->
## Five web tests, from one request to a user journey

| Test | What it does | Choose it when |
| --- | --- | --- |
| **HTTP Server** | [One HTTP or HTTPS request](https://docs.thousandeyes.com/product-documentation/tests/http-server-tests), without a browser | You need availability and response time of a site or an endpoint |
| **Page Load** | A Chromium browser [loads one page](https://docs.thousandeyes.com/product-documentation/browser-synthetics/page-load-tests/when-to-use-a-page-load-test) with all its objects | You need to know which object makes the page slow |
| **Transaction** | A script plays [several pages and actions](https://docs.thousandeyes.com/product-documentation/browser-synthetics/transaction-tests) in the browser | Login, search, order: the journey matters |
| **API** | [One or more API calls](https://docs.thousandeyes.com/product-documentation/tests/api-tests), with checks and variables passed between steps | A workflow of API calls, without a page to display |
| **FTP Server** | Download, upload or list a directory with FTP, FTPS or SFTP | File exchange services. In **List** mode, **Verify content** checks that a file is present |

The tests include each other. A page load or transaction test also gives [HTTP server, agent-to-server and BGP results](https://docs.thousandeyes.com/product-documentation/tests/web-layer-tests). You don't need to create a separate network test to the same target for correlation.

Page load and transaction tests need **BrowserBot**, the browser component of the agent. HTTP server tests don't. API tests are being moved out of BrowserBot: the change needs Enterprise Agent version 1.242.0 or later and arrives progressively, so older agents still need the component for them.

> **Exam trap.** An HTTP server test at 100 % availability only proves that the server answered with an accepted code. JavaScript errors, missing images or a failing login button don't appear. "Users can't complete the order although the home page is up" calls for a transaction test.

<!-- section: http-server-times | objectives: 2.3.4 -->
## Reading an HTTP server test

The request goes through [phases](https://docs.thousandeyes.com/product-documentation/tests/http-server-tests), and an error names the phase that failed: DNS, Connect, SSL, Send, Receive, HTTP or Content. An `HTTP` error means that the network worked and that the server returned an unwanted code.

The [times](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean) add up:

- **Response Time** = DNS + Connect + SSL + Wait. This is the time to the first byte.
- **Total Time** = Response Time + Receive.

This course follows the metrics page. The [HTTP server page](https://docs.thousandeyes.com/product-documentation/tests/http-server-tests) counts the whole request, receive included, in the response time. Look at the phases, and the difference disappears.

| Agent | DNS | Connect | SSL | Wait | Response time | Receive | Total time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Madrid | 12 ms | 20 ms | 45 ms | 60 ms | 137 ms | 30 ms | 167 ms |
| Oslo | 15 ms | 24 ms | 52 ms | 1,480 ms | 1,571 ms | 33 ms | 1,604 ms |
| Seoul | 14 ms | 240 ms | 490 ms | 300 ms | 1,044 ms | 260 ms | 1,304 ms |

Oslo and Seoul are both slow, for different reasons. In Oslo, Connect is short, so the network is fast; **Wait** is long, so the server, or what is behind it, takes its time. In Seoul, Connect is long. A TCP connection takes one round trip, so the distance or the path costs about 240 ms, and every later phase pays it again. The first case goes to the application team, the second to the network or content delivery team.

**Redirect Time** is a separate metric. The test follows up to 10 redirects in a row.

> **Exam tip.** Connect tells you about the network, Wait about the server, Receive about the size of the response and the transfer rate.

<!-- section: http-server-settings | objectives: 2.3.4 -->
## Settings that change the verdict

| Requirement | [Setting](https://docs.thousandeyes.com/product-documentation/tests/http-server-tests) |
| --- | --- |
| A `401` or `404` is the healthy answer | **Desired status code** |
| The server returns `200` with an error message in the page | **Verify content**, on a text that must be present or absent |
| Test one server behind a load balancer, or a site before its DNS change | **Override DNS** |
| Check the redirect itself, not the final page | Turn off **Follow redirects** |
| Detect an expired or untrusted certificate | Keep **Verify SSL Certificate** on |
| The server requires mutual TLS | **Add client certificate**, in PEM format |
| Follow one request through back-end services | **Enable distributed tracing** |
| Avoid downloading a large file at each round | **Limit download size** |

**Timeout** and **Target response time** are different. The timeout (5 seconds by default, 60 at most) makes the test fail. The target only marks the round as slow, which [can also trigger alerts](https://docs.thousandeyes.com/product-documentation/tests/web-layer-tests). A server that answers in 7 seconds is *unavailable* with the default timeout, though it does respond. Raise the timeout if the real users wait longer.

**Verify content** reads the body of the response only, and doesn't run JavaScript. (On an Endpoint Agent, it searches the headers too.) If the text appears only after a script runs, use a transaction test.

<!-- section: browser-tests | objectives: 2.3.4 -->
## Page load and transaction tests

A page load test gives a [waterfall](https://docs.thousandeyes.com/product-documentation/browser-synthetics/page-load-tests) of the objects and these main metrics:

| Metric | Meaning |
| --- | --- |
| **DOM Load Time** | The document structure is built (`DOMContentLoaded` event) |
| **Page Load Time** | The page is fully loaded (`load` event); generally higher than DOM Load Time |
| **Component Errors** | Objects that failed, such as a missing image |

If DOM Load Time is 1.1 seconds and Page Load Time 9 seconds, the HTML isn't the problem: images, scripts or third parties are. [Exclude domains](https://docs.thousandeyes.com/product-documentation/tests/web-layer-tests) lets you load the page without a third party and compare. **Page Loading Strategy** defines when the browser considers the page ready: **Normal** waits for everything, **Eager** stops at the DOM.

A transaction test runs a script in JavaScript. For a new test, record the journey with [Google Chrome Recorder](https://docs.thousandeyes.com/product-documentation/browser-synthetics/transaction-tests/getting-started) and import it; the former Recorder IDE has reached its end of life. In the script:

- **Markers** time a part of the journey, for example "login" or "payment".
- **Assertions** check a condition. A failure is counted in **Assert Errors**, apart from page errors and timeouts.
- **Screenshots** show the state of the page at a chosen step.
- Passwords belong in the credentials repository, not in the text of the script.

**Several agents, one account.** If the application refuses simultaneous logins, use [round-robin scheduling](https://docs.thousandeyes.com/product-documentation/browser-synthetics/using-round-robin-test-scheduling), available for browser tests. With an interval of 15 minutes and a subinterval of 5 minutes, there are three subintervals. Three agents then run one at a time.

<!-- section: api-tests | objectives: 2.3.4 -->
## API tests

An [API test](https://docs.thousandeyes.com/product-documentation/tests/api-tests) builds a chain of calls with the **Step Builder**: get a token, read an order, check its status. A value from one response becomes a variable for the next call; this works best with JSON. **Assertions** validate each response.

The result gives the time of each step, the total transaction time and the completion. Two settings look alike:

- **API Transaction Timeout**: maximum time for the whole sequence. Beyond it, the test fails.
- **API Target Time for View**: a color in the display. It doesn't trigger alerts. To be warned, use an alert rule on the metric [API Transaction Time](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/alert-metrics-reference).

With network measurements on, there is **one** measurement per round, to the target of the test. The steps that call another host have no network data of their own.

<!-- section: proxy-network | objectives: 2.3.4 -->
## Behind a proxy

Web tests from an Enterprise Agent can go [directly, use the agent's proxy, or use a specific proxy](https://docs.thousandeyes.com/product-documentation/tests/http-server-tests/proxy-metrics). [Cloud Agents](https://docs.thousandeyes.com/product-documentation/global-vantage-points/cloud-agents) can't run web tests through a proxy.

With a proxy, the proxy resolves the name of the target. An agent-to-server test for the same name relies on the agent's own resolver, so it can fail on DNS while the web test succeeds. Turn on **Perform network measurements to the proxy** to get proxy loss, latency and jitter. Bandwidth isn't measured behind a proxy.

<!-- section: meraki-insight | objectives: 2.3.4 -->
## Meraki Insight: real traffic seen by the MX

[Meraki Insight](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/Product_Information_and_Configuration/Meraki_Insight_Introduction) (the exam topics write "Meraki Insights") has four parts:

| Part | What it does | Method |
| --- | --- | --- |
| **Web App Health** | Scores the web applications you select, per network | Passive: the MX analyzes users' HTTP and HTTPS flows |
| **WAN Health** | Shows uplinks that are offline, performing poorly or [highly used](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_WAN_Health_Overview): from 80 % of the bandwidth configured for the uplink | Uplink statistics: probes to an address, 8.8.8.8 by default |
| **VoIP Health** | Estimates voice quality from each uplink to the VoIP servers | [Active: ICMP probes every second](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_VoIP_Health_Overview) |
| **Internet Outages** | Shows provider outages in the world | [Data from ThousandEyes Internet Insights](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_Internet_Outages_Overview) |

**Web App Health.** You choose the applications, from the list or as custom ones by hostname. The [score](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_Web_App_Health_Overview) rests on two thresholds per application: the minimum **goodput per flow** (160 kbps by default) and the maximum **application response time** (3 seconds by default), which excludes network latency. Goodput per flow is the maximum amount of data that one flow could transmit, predicted from latency and loss. It isn't the free bandwidth of the link: 3 % loss can lower it on an almost empty uplink. The indicator turns red below 80 %, separately for **LAN**, **WAN** and **server**. For an application with long polling or WebSockets, set the response time to **Ignore**: its long responses are normal.

One manual threshold applies to all networks. A site on a cellular uplink then raises false alarms. [Smart Thresholds](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/Smart_Threshold_in_Meraki_Insight) learn a value per application **and** per network. You can't mix manual and smart thresholds for the same application.

**VoIP Health.** You enter the addresses of the SIP servers. The link is good above a MOS of 4, moderate from 3.5 to 4, and bad below 3.5. If the server doesn't answer ICMP, **Ping Nearest Hop** measures the last hop that does. It never measures real calls.

**What Insight can't see:**

- Traffic that doesn't cross the MX, for example between VLANs routed by a switch.
- Spoke traffic arriving on an MX that acts as an **Auto VPN hub**: enable Insight on the spoke.
- Traffic that starts from the WAN, towards a web server on site.
- An application that nobody uses at that moment: no flow, no data.

<!-- section: choosing | objectives: 2.3.4 -->
## Choosing between the two

| Need | Tool |
| --- | --- |
| Know about a failure at 3 a.m., before users arrive | Synthetic web test |
| Know how many real users are affected at a site, on the LAN or the WAN side | Web App Health |
| See the path across the internet, hop by hop, to the application | ThousandEyes test with network measurements |
| Validate a login or an order | Transaction test |

**Case.** A chain of clinics has an MX in each site and uses a booking service on the internet. In one clinic, Web App Health is red on **server** and green on LAN and WAN. An HTTP server test from an Enterprise Agent in that clinic shows Connect 18 ms and Wait 4,200 ms. The two sources agree: the network is fast and the service is slow. The team opens a case with the provider, with the Wait times as evidence, instead of changing the uplink.

<!-- section: key-points -->
## Key points

- HTTP Server: one request. Page Load: one page in a browser. Transaction: a scripted journey. API: a chain of calls.
- Response Time stops at the first byte; Total Time adds Receive. Connect points to the network, Wait to the server.
- The timeout fails a test; a target time only marks it as slow. The API target time never triggers an alert.
- Verify content doesn't run JavaScript. A code 200 doesn't prove a correct page.
- Browser tests need BrowserBot, and can use round-robin scheduling.
- Web App Health is passive and sees only HTTP and HTTPS flows that cross the MX. VoIP Health sends ICMP probes.
- On an Auto VPN design, enable Insight on the spokes.
- Smart Thresholds adapt per application and per network.
