Kestrel Theatres runs twelve small theatres. This month, four requests reach the collaboration team. The marketing manager wants to connect a survey tool to Webex. A trainee developer wants to test an API request. The security officer asks who allowed an application that nobody knows. And every backstage room wants one button on its device that calls the helpdesk. Each request has its own place: a catalogue, a portal for developers, a portal for devices, or Control Hub. This chapter helps you to choose the right door, then to read and write a **macro**.

<!-- section: three-portals | objectives: 7.1.1, 7.1.2, 7.1.3 -->
## Three portals, three jobs

| Portal | For whom | What you do there |
| --- | --- | --- |
| **Webex App Hub** (`apphub.webex.com`) | Users and administrators | Find an application that *already exists*, read what it does and who publishes it |
| **Webex Developer Portal** (`developer.webex.com`) | Developers | Register an application, read the reference of the cloud APIs, try a request |
| **RoomOS portal** (`roomos.cisco.com`) | Developers and integrators of Board, Desk and Room devices | Read the device API (**xAPI**), take macro examples, design buttons and wallpapers |

None of the three *decides* for your organization. An administrator decides in **Control Hub**.

| Request | Door |
| --- | --- |
| "Is there a ready-made survey tool for our meetings?" | App Hub |
| "Which fields does the request to create a space need?" | Developer Portal |
| "Which command changes the volume of a Room Bar?" | RoomOS portal |
| "Who allowed this application, and how do we stop it?" | Control Hub |

> **Exam trap.** The "Room OS Portal" of the exam documents the devices. You don't register them there (chapter 36), and you don't create a bot there.

<!-- section: app-hub | objectives: 7.1.1 -->
## App Hub: a catalogue, not a permission

You can filter the catalogue by product, type of application and category. The page of an application names its developer, often another company with its own terms and privacy policy.

Three steps are separate, and the exam likes to mix them:

1. **Registration**: the developer creates the application in the Developer Portal.
2. **Publication**: the App Hub team reviews the submission, then lists it. For example, the name must not begin with "Webex" or "Cisco", the page that presents the application must be readable without signing in, and a bot must answer a first message such as `help`.
3. **Authorization**: the customer accepts the application. A listing never replaces this step.

The authorization depends on the type of application:

| Type | What it is | Who authorizes it |
| --- | --- | --- |
| **Integration** | Calls the APIs in the name of a signed-in user | The user consents, within the policy of the organization |
| **Bot** | A separate member that people add to a space | Nobody consents. The organization's bot policy allows or denies it |
| **Embedded app** | A web application shown inside a meeting or a space | The administrator allows it for all users, selected groups or no users |
| **Service app** | Automation with a machine account, without a user | A **full administrator** authorizes it in Control Hub |
| **Workspace integration** | A cloud service that works with your devices | An administrator activates it in Control Hub |

One product can combine two types, for example a bot and an integration. Each part keeps its own authorization: adding the bot to a space doesn't allow the integration to act for the user.

**Publication isn't always necessary.** A bot or an integration that isn't in the catalogue can still be used by your own people. A private embedded app stays inside the organization, and the administrator approves it. A service app for your *own* organization needs only the request to your administrator. For *another* organization, it must first be submitted to App Hub and reviewed.

> **Exam trap.** A supplier's service app works in the supplier's organization, but your administrator can't find it in Control Hub. The supplier hasn't finished the App Hub submission. After the authorization, the supplier obtains the tokens itself: a customer never sends a token or a secret by email, chat or support ticket.

<!-- section: admin-control | objectives: 7.1.1 -->
## What the administrator controls

By default, users can authorize any integration. Each type has its setting:

- **Integrations**: allow or block all of them, then make exceptions. An administrator can also **revoke** the access that users have already given.
- **Bots**: the global policy is allowed or denied. To accept only a few, set the policy to denied, then put the address of each accepted bot in the allow list.
- **Embedded apps**: one decision for each application.
- **Service apps**: authorize or remove the authorization. Removing it deletes the machine account, and its tokens stop working.

> **Exam trap.** The administrator denies bots on Monday. On Tuesday, a bot still answers in an old space. The policy doesn't remove a bot from the spaces that it has already joined.

<!-- section: developer-portal | objectives: 7.1.2 -->
## Developer Portal: register, read, try

The portal gives you five tools.

| Tool | Use | Attention |
| --- | --- | --- |
| **API reference** | Method, path, parameters, scopes and example of every request | The reference page decides, not a blog or an old script. Check there that an operation accepts service apps, and which role it needs |
| **Try It** | Send a request from the page | It is a *real* request, with the token of the account that is signed in to the portal. A deletion really deletes |
| **My Webex Apps** | Create a bot, an integration or a service app | Secrets appear here |
| **Sandbox** | A licensed test organization in which you are an administrator | To use **Try It** there, sign in to the portal with the administrator account of the sandbox |
| **Changelog** | Recent and future changes of the APIs | Read it before a change breaks a script |

With a free Webex account, you need a sandbox to test embedded apps, integrations that call administrator or compliance APIs, and bots in moderated spaces.

Two secrets need care:

- **Bot token.** The portal shows it once, when you create the bot. If you lose it, you can't read it again: generate a new one.
- **Client secret** of an integration or a service app. After one regeneration, the previous secret still works, to give you time. So if the *newest* secret is stolen, regenerate twice: the second regeneration invalidates it. If the stolen secret is the one *before* the newest, one regeneration is enough, and the newest still works while you install the next one.

> **Exam trap.** An application has a scope added in the Developer Portal, but its requests are still refused. A token keeps the scopes that were accepted when it was created, even after a refresh. The user must consent again. For a service app, the administrator must authorize it again.

<!-- section: roomos-portal | objectives: 7.1.3 -->
## RoomOS portal: the language of the devices

RoomOS is the operating system of the Board, Desk and Room devices. Its programming interface is the **xAPI**. The portal lists every element and lets you filter by software release, product, user role and type. The type tells you what you can do:

| Type | Meaning | Example |
| --- | --- | --- |
| **Command** | Do something now | `Dial`, `Standby.Activate` |
| **Configuration** | A setting that stays after a restart | `HttpClient.Mode` |
| **Status** | The current state, read only | `Audio.Volume` |
| **Event** | Something happened at this moment | A button was touched |

You can subscribe to a status, a configuration or an event. The device then informs you of each change. You can't subscribe to a command.

The page of an element also gives the **products** that support it, the **role** that it needs, and the **back-end**: cloud, on premises, or both. Some elements are marked *privacy impacting*: a workspace integration can't invoke these commands on a device in personal mode. Before an upgrade, the **comparison tool** of the portal shows what changes in the xAPI between two releases.

A button on the touch panel is a **UI extension**. You draw it in the **UI Extensions Editor**. Alone, it only produces an event with its identifier when somebody touches it. A program, often a macro, must listen to this event.

<!-- section: where-code-runs | objectives: 7.2.1, 7.1.3 -->
## Macro, or something else?

A **macro** is a small JavaScript program that runs **on the device itself**. All the macros of a device share one process, called the Runtime. No server is necessary, and the reaction is immediate. But a macro can't read files, open network connections of its own, or receive a webhook.

| Requirement | Solution |
| --- | --- |
| A button, a sensor or a call state must cause an action on the *same* device | **Macro** |
| A program in the cloud must send a command to a device far away, and needs no notification | **Cloud xAPI**, with the device identifier |
| A cloud service must follow hundreds of devices and receive their notifications | **Workspace integration** |
| The administrator must limit the program to a fixed list of xAPI elements | **Workspace integration**. A macro has no such limit |
| A program in the same network must drive the device, or combine several devices without the cloud | Local connection: SSH, HTTP or WebSocket |

Cloud xAPI is a set of HTTPS requests:

```text
POST https://webexapis.com/v1/xapi/command/Audio.Volume.Set
Authorization: Bearer <token>
Content-Type: application/json

{ "deviceId": "<deviceId>", "arguments": { "Level": 50 } }
```

The scope is `spark:xapi_commands`. Reading a state uses `GET /xapi/status`, with `deviceId` and `name`, and the scope `spark:xapi_statuses`. A **bot** can send these requests, but only to devices of its own organization, and only after an administrator gives it access to the **workspace** of the device. **Read Only** lets the bot read details and states. **Full Access** also lets it send commands. The level applies to all the devices of the workspace.

**A macro can call out.** The xAPI has an `HttpClient` command that sends a web request, for example to open a ticket. It works only if the setting `HttpClient Mode` is `On`, and it is `Off` by default. The macro can ask, but nobody can call it. Two causes make a request fail:

- **Several requests at the same time.** The device refuses those for which it has no free connection, and doesn't repeat them. Put `await` before each request.
- **A server with a self-signed certificate.** The device refuses it by default. To accept it, set `AllowInsecureHTTPS` to `True` twice: in the configuration of the device, and as a parameter of the command.

> **Exam trap.** "The booking server must push a message to forty screens." A macro can't wait for a call from the server. The server uses the cloud xAPI or a workspace integration.

<!-- section: write-a-macro | objectives: 7.2.1 -->
## Read and write a macro

Here is the helpdesk button of Kestrel Theatres. The panel was drawn with the identifier `call_helpdesk`.

```text
import xapi from 'xapi';

const HELPDESK = 'helpdesk@example.com';

async function onPanelClicked(event) {
  if (event.PanelId !== 'call_helpdesk') return;
  try {
    await xapi.Command.Dial({ Number: HELPDESK });
  } catch (error) {
    console.error('The call failed:', error.message);
  }
}

xapi.Event.UserInterface.Extensions.Panel.Clicked.on(onPanelClicked);
```

Read it from the bottom. The last line subscribes to an event and gives the *name* of a function. The device calls it when any panel is touched, so the first test ignores the other panels. Then a command makes the call.

| Need | Syntax |
| --- | --- |
| Execute a command | `xapi.Command.Dial({ Number: '…' })` |
| Read a state once | `await xapi.Status.Audio.Volume.get()` |
| React to each change | `xapi.Status.Audio.Volume.on(handler)` |
| Read or change a setting | `xapi.Config.HttpClient.Mode.get()` and `.set('On')` |
| React to an event | `xapi.Event.….on(handler)` |
| Know whether this device has a function | `await xapi.doc('Command Dial')`, better than a list of models |

Three errors return often:

- **Parentheses.** `.on(onPanelClicked())` executes the function when the macro starts. `.on(onPanelClicked)` gives it to the device for later.
- **No waiting.** `.get()` returns a promise, not the value. Use `await` in an `async` function, or `.then()`.
- **Answers mixed up.** When a macro shows a question on the screen, the event `Prompt.Response` reports the answers to *all* the questions of the device. Give a `FeedbackId` to the question, and test it in the answer, like `PanelId` above.

Older examples use `require('xapi')`, which is deprecated: write `import`. A macro can also import functions that another macro exports, for example `import { dial } from './tools'`. The imported macro doesn't have to be enabled.

A second macro limits the volume. It uses a status, because the volume can change in several ways, not only with one button.

```text
import xapi from 'xapi';

const MAX_VOLUME = 80;

xapi.Status.Audio.Volume.on(async (volume) => {
  if (Number(volume) > MAX_VOLUME) {
    await xapi.Command.Audio.Volume.Set({ Level: MAX_VOLUME });
  }
});
```

<!-- section: deploy-macros | objectives: 7.2.1 -->
## Install, enable, stop

A macro is written in the **Macro Editor**, in the web interface of the device, with the **Admin** role. For devices in *shared* mode only, an administrator can also open the macros from Control Hub, after the setting **Allow Control Hub to manage macros** is on. The macros are then stored in the cloud, encrypted, but not with a key of the customer. If they contain confidential data, leave the setting off.

When the button "does nothing", follow this order:

| Check | Why |
| --- | --- |
| Is `Macros Mode` on? | It is `Off` by default. `Off` stops all the macros of the device |
| Did everything stop after a restart of the device? | `Macros AutoStart` must be `On`, the default value. Otherwise the Runtime doesn't start alone |
| Is *this* macro enabled? | Saving a macro doesn't enable it: each one has its own switch |
| Is the identifier the same in the panel and in the code? | One different letter, and the test ignores the touch |
| What does the log say? | It shows syntax errors and your `console` messages |
| Does the product support the command? | See the page of the element on the RoomOS portal |

A macro shouldn't trust its memory: the Runtime can be restarted, and variables start again. Read the status when you need it, for example the number of active calls.

<!-- section: key-points -->
## Key points

- App Hub: find an application. Developer Portal: create one and read the cloud APIs. RoomOS portal: xAPI and macros. Control Hub: decide.
- Registration, publication and authorization are three steps. A listing gives no access.
- A full administrator authorizes a service app. For another organization, it must first go through App Hub.
- Denying bots doesn't remove those already in a space.
- Try It sends real requests. A bot token is shown once. If the newest client secret is stolen, regenerate it twice.
- xAPI: command, configuration, status, event. You subscribe to the last three.
- A macro runs on the device and can't receive a webhook. From the cloud, use cloud xAPI or a workspace integration.
- A UI extension produces an event. The macro does the work.
- Pass the function without parentheses, use `await` with `.get()`, and enable the macro after saving.
