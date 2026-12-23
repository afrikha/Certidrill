A synthetic web test is a robot visitor. It opens the same page, or follows the same steps, from the same places, at the same rhythm, whether customers are there or not. This chapter explains why teams want such a visitor, how to build one that can be trusted, and what it can't tell you. Chapter 25 describes each web test type and its metrics; chapters 28 and 29 cover the login.

<!-- section: purpose | objectives: 2.5.1 -->
## Purpose: what a robot visitor gives

Real users are a poor measuring instrument. They sleep, use different devices, open different pages and don't report every problem. A synthetic test removes these variables. When its result changes, the service or the path changed, not the visitor.

| Question | Why a synthetic test answers it |
|---|---|
| Is the shop usable at 03:00, before the first customers? | It runs without users |
| Is checkout slower than last month? | Same steps each time, so results can be compared: a baseline (chapter 12) |
| Is the problem only in Asia? | Several agents run the same test |
| Does the new version work before we open it? | It can test a site that has no users yet |
| Does the provider keep its availability promise? | Regular, dated measurements |
| Which third-party object delays the page? | A browser loads everything and times each object |

**Browser synthetics** is the ThousandEyes name for the two test types that drive a real browser: **page load** and **transaction** tests. Both also contain lower-level tests, so that a slow page can be compared with the network path.

The other approach is **real user monitoring**: observe what people actually do. In ThousandEyes, this is the real user test of the Endpoint Agent (chapter 26).

| | Synthetic test | Real user data |
|---|---|---|
| Works without traffic | Yes | No |
| Same conditions each time | Yes | No |
| Shows the variety of devices and home networks | No | Yes |
| Covers pages that you didn't think of | No | Yes, inside the monitored domains |
| Finds a fault before a user does | Often | No |
| RFC 7799 view (chapter 12) | Active: it generates its own traffic | Observes the user's own page visits |

The two complete each other. The robot says *when* and *where* a service changed; the real data says *who* suffers.

> **Exam trap.** A green synthetic test doesn't prove that users are happy. It proves that this path, from these agents, worked in this round.

<!-- section: choose-depth | objectives: 2.5.1 -->
## Choose the smallest test that answers the question

Each level sees more, and costs more time, resources and maintenance.

| Level | Test | It proves | It misses |
|---|---|---|---|
| 1 | HTTP server | The server answers one request with the expected code or text | Everything that a browser would load afterwards |
| 2 | Page load | One page and its objects load in a browser | What happens after a click or a login |
| 3 | Transaction | A whole journey works, step by step | Journeys that aren't scripted |
| – | API | A chain of API calls returns the right data | The user interface |

Suppose that the login page of a portal loads, but the service that returns customer data is down. Levels 1 and 2 stay green, because the login page is fine. Only a transaction that signs in and waits for the customer's name turns red.

The opposite error is just as common: a transaction test for a static page. If one request answers the question, use the HTTP server test. If the journey contains only API calls, use the API test rather than a browser.

A page load test can also give a false green. Its **Verify content** option checks the server's response and doesn't execute JavaScript. If the text appears only after scripts have run, use a transaction test to check it.

<!-- section: implementation | objectives: 2.5.1 -->
## Implementation: from recording to scheduled test

Take a shop: open the page, sign in, search for a product, add it to the cart. The work has seven steps.

1. **Choose the journey.** Take the few steps that carry the business. Decide where it must stop: an order that is really placed creates data, stock movements and e-mails.
2. **Prepare an account.** Use a dedicated test user with minimal rights, agreed with the owner of the application.
3. **Record.** Use the **Google Chrome Recorder** in the browser's developer tools, and export the recording as JSON. (The former ThousandEyes Recorder IDE reached its end of life in July 2026.)
4. **Import and clean.** ThousandEyes turns the recording into a JavaScript script, based on Selenium. Replace every password with a reference to the credentials repository: a recording can contain it in clear text.
5. **Add checks and markers** (below).
6. **Run an instant test** on the *same agents* that will run the schedule. A script that works on your laptop may fail on an agent with another window size, language or source address.
7. **Schedule it**, then add the alert rules (chapter 44).

A cleaned step looks like this. The script waits for an element that exists only after a successful login:

```text
import { By, until } from 'selenium-webdriver';
import { driver, markers, credentials } from 'thousandeyes';

markers.start('Login');
await typeText(credentials.get('shop-probe'), By.id('password'));
await click(By.id('sign-in'));
await driver.wait(until.elementLocated(By.id('account-name')), 10 * 1000);
markers.stop('Login');
await driver.takeScreenshot();
```

(`typeText` and `click` are helper functions that ThousandEyes adds to the generated script.)

| Element | Role | Good practice |
|---|---|---|
| Marker | Times one step, visible in the waterfall, usable in alerts and dashboards | One per business step; keep screenshots outside |
| Wait condition | Continues as soon as the element is there | Prefer it to a fixed sleep, which distorts the timing |
| Assertion | Fails the test if the result is wrong | Check a text such as the account name |
| Selector | Finds the button or field | Choose a stable, readable identifier: not a generated one, and not a visible text that the site translates for another country |
| Screenshot | Shows the state of the page | One is taken automatically when an error occurs |

A click can also open a [new tab](https://docs.thousandeyes.com/product-documentation/getting-started/getting-started-with-transactions). The script keeps looking in the old one until it changes tab with `driver.switchTo`.

<!-- section: schedule-and-timeouts | objectives: 2.5.1 -->
## Interval, timeout and concurrent logins

The interval limits the time that a test may take:

| Test | Default timeout | Maximum timeout |
|---|---|---|
| Page load | 10 s | 0.25 × interval, at most 60 s |
| Transaction | 30 s | 0.5 × interval, at most 180 s |

At a 2-minute interval, a transaction can therefore have 60 s at most (0.5 × 120 s). A journey that needs 100 s requires at least a 5-minute interval, where the maximum is 150 s. ThousandEyes suggests 5 or 10 minutes for most transactions.

By default, all agents run the test within the same interval. If they share one account, the application may refuse the concurrent sessions, or one agent may empty the cart of another. **Round-robin scheduling**, available for page load and transaction tests, gives each agent a subinterval:

- number of subintervals = interval ÷ subinterval;
- agents per subinterval = agents ÷ number of subintervals, rounded up.

With a 30-minute interval and a 5-minute subinterval, there are 6 subintervals. Eight agents mean that up to 2 agents run together. To have one agent at a time, assign no more than 6 agents, or lengthen the interval.

> **Exam tip.** "The account allows a single session, and the test fails at random from several agents" calls for round-robin scheduling. A longer timeout doesn't change the overlap.

<!-- section: limits | objectives: 2.5.1 -->
## Limits to state before someone relies on the test

| Limit | Consequence | What to do |
|---|---|---|
| Needs a browser on the agent (BrowserBot) | Some agents can't run it, such as those on Meraki MX; others need more memory | Choose a Cloud Agent, or an Enterprise Agent with BrowserBot |
| Not available on Endpoint Agents | No scripted journey from a laptop | Real user test |
| Cloud Agents can't use a proxy for web tests, and see only public sites | An internal application is out of reach | Enterprise Agent inside the network |
| One browser family, Chromium | A fault that exists only in another browser stays invisible | Real user data, tests by the application team |
| Follows the script only | A broken page outside the journey stays invisible | Choose journeys by business value |
| Depends on the user interface | A redesign breaks the script while the application works | Update the script with each release |
| Chromium versions aren't compatible with one another | A browser upgrade can break a script | Duplicate the test and set **Chromium Version** to [Newer when available](https://docs.thousandeyes.com/product-documentation/browser-synthetics/dual-chromium-option/working-with-dual-chromium); the original stays on **Default** |
| Runs at intervals | A short fault between two rounds may not be seen | Shorter interval, more agents |
| Multi-factor authentication resists robots | Push approval, hardware keys and biometrics can't be scripted | Chapter 29 |
| Ordinary files can't be uploaded | The script must generate the file that it uploads | Generated content |
| Creates real traffic and data | Extra visits in statistics, test orders, locked accounts | Agree with the owner; identify the test traffic |

Two more points concern **confidentiality**. Agents send headers, addresses and timings to the platform, not the response bodies, and they mask cookies and authorization headers. But a screenshot shows whatever is on the screen, and script messages in the console logs may contain what you print. For an application with patient names, turn screenshots off for that test, and never print a token.

At most 12 screenshots are kept for a successful run: the last ones. If a run fails, the earlier ones are available too, together with one taken at the error.

> **Exam trap.** A transaction fails from every agent since this morning, but users don't complain, and the screenshot shows a redesigned page. The script is out of date. This is maintenance, not an outage.

<!-- section: read-the-result | objectives: 2.5.1 -->
## Reading the result

The transaction view separates the kinds of failure:

| Result | Meaning |
|---|---|
| Timeouts | A step took longer than allowed |
| Assert errors | The page answered, but a check of the script was not met |
| Page errors | An HTTP error such as 500, or a browser error |
| Other errors | For instance an error in the script itself |

If nothing fails but the journey is slow, compare the markers of two rounds. One agent, same script:

| Round | Login | Search | Add to cart | Transaction time |
|---|---|---|---|---|
| 10:00 | 2.4 s | 1.9 s | 3.1 s | 9.8 s |
| 10:10 | 2.5 s | 8.7 s | 3.0 s | 16.6 s |

The transaction grew by 6.8 s. The search marker alone also grew by 6.8 s, and the other two moved by 0.1 s in opposite directions. The rest of the journey, 2.4 s outside the markers, is unchanged. The search step is the one to open in the waterfall (chapter 36). If all steps had grown together, look first at something common: the path, the proxy or the agent.

Always read three things together: the round, the agent and the step. A failure on one agent suggests its location or its access. A failure on all agents at the same step suggests the application or the script; the screenshot separates these two.

<!-- section: key-points -->
## Key points

- Synthetic tests give constant conditions: availability without users, baselines, comparison between places, checks before opening.
- They don't replace real user data, which shows the variety of devices, networks and pages.
- Use the lowest level that answers the question: HTTP server, page load, transaction; an API test for API chains.
- Record with Chrome Recorder, then replace passwords, add waits, checks and markers, and validate on the real agents.
- The interval limits the timeout; round-robin scheduling separates agents that share an account.
- Main limits: Chromium only, scripted path only, sensitive to redesigns, no Endpoint Agent, some login methods impossible.
