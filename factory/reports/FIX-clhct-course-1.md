# FIX-clhct-course-1 — corrections, CLHCT chapters 11 to 17 and 21 to 23 and their quizzes

Everything stays `status: draft`. Headings, ids, objectives of the questions, types and difficulty are unchanged. Two section markers changed in chapter 23 (`bandwidth` and `loss`: 2.2.2 → 2.2.1). No bank question changed: none becomes wrong with these corrections.

`WX/` = `https://help.webex.com/en-us/article/`. PA = Cisco Preferred Architecture for Webex Calling, `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf`.

Checks: `npm run -s content:validate -- --cert clhct` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts clhct` → 0; `npx tsx factory/check-quiz.ts clhct` → 0.

## Errors corrected

- `14-registration-based-local-gateway`: Dual Identity Support says what Webex sends, not what the provider receives. The sentence "a provider that must receive the direct line needs the setting enabled" is replaced by the effect of `asserted-id pai` on CUBE (WX/jr1i3r).
- `22-control-hub-roles`: a location administrator can add any user to a call queue, but only users of the assigned locations to a hunt group; the example of Carla is now a hunt group (WX/760wbi). An external full administrator doesn't have the site role by default (WX/nk1ktdo). "Add him" → "Add Bruno".
- `23-network-bandwidth-qos`: markers above; source ports of the QoS table limited to calls, with the meeting ranges beside them (WX/3btu5u) and the other range for room devices (WX/b2exve).
- `12-directory-synchronization`: "becomes inactive" → "is deactivated" in the life-cycle table (WX/zqvufbb).

## Rules added (a quiz or bank question relies on them)

- `11-sso-saml`: trust anchors (WX/mfu88u), encryption certificate in the metadata (WX/lfu88u), AD FS claim rule and Integrated Windows Authentication (WX/nyx7kubb), `externalId` and the OpenID Connect values (WX/ngp4sr8).
- `12-directory-synchronization`: move between domains, expression operators, "Do not synchronize" and "Remove User Attribute Mapping" (WX/zqvufbb); licence template for existing users (WX/ndl247o); SAML SSO disabled before the wizard activates SSO (WX/heauzeb).
- `13-hybrid-calendar`: Privileged Role Administrator, `preferredWebExSite` (WX/n6cwujdb).
- `14-registration-based-local-gateway`: network condition of ICE Lite (WX/nt6eyxb, PA), loopback dial peers with an ISDN PRI, web proxy before the trustpool import (WX/jr1i3r), "Toll fraud call rejected" (WX/yp8gwt), fields of the type Registering (WX/n0xb944).
- `15-certificate-based-local-gateway`: 503 and 505 in the keepalive (WX/yp8gwt), same port behind an SRV name and deletion of a trunk (WX/n0xb944), CUBE high availability (WX/ndiofhf), `pass-thru headers unsupp` (WX/jr1i3r).
- `16-site-survivability`: wildcard certificate, trusted list, `asymmetric payload full`, softkeys, shared lines, IOS XE 17.18.2 and types of hunt group (WX/d68vi1), `show voice register webex-sgw users brief` (WX/yp8gwt), routing with a Local Gateway on the same router (WX/w0qmeu).
- `17-hot-desking-auto-attendant`: phone models, default passcode, three wrong PINs, short extensions, other lines (WX/eb1du4); licence of the user (WX/n6fhptq); Advance when busy (WX/o6rfjeb); order of the queue policies, stranded calls with Night Service, prerequisite of the call back (WX/nzkg083).
- `21-user-synchronization-failures`: incremental run unavailable, disabled user not deleted after 7 days (WX/zqvufbb); Sync children groups, manager on the contact card (WX/heauzeb); only a deletion renames the user (WX/d3p9vfb).
- `23-network-bandwidth-qos`: recorded calls and ICE steps (WX/nt6eyxb, PA), inspection of meeting media and names of the content delivery networks (WX/WBX000028782), grade of the call and of the hop (WX/frj1efb), QoS setting of the devices (WX/uil72l), Webex Edge Connect (PA), priority between Windows QoS policies (https://learn.microsoft.com/en-us/windows-server/networking/technologies/qos/qos-policy-manage).

Some sentences were shortened in chapters 16, 17 and 21 to 23 to stay near 2,200 words.

## Quizzes

- `12-directory-synchronization`: `clhct-qz-12-08`, "inactive" → "deactivated" in two items, as in the chapter (WX/zqvufbb); `clhct-qz-12-03`, neutral wording in the explanation.
- The other nine quizzes are unchanged. The rules missing behind 14-10, 15-04, 15-08, 16-06, 16-09, 17-07, 17-08, 17-09, 21-07, 21-08, 23-06, 23-09 and 23-10 are now in the chapters.

## Not confirmed / left as is

- Queue policies (WX/nzkg083): the page gives the order Holiday Service, Night Service, Forced Forwarding, Stranded Calls, and also says that Forced Forwarding is independent of the two others. The chapter gives the order as "documented".
- Room devices (WX/b2exve): the port table gives 52050–52099 and 52200–52299, the QoS table 19560–19661. The chapter gives both.
- JIT and groups (WX/nsjpi6h): the page says "a single group only" and shows an additive example. Left out.
- Consent for Hybrid Calendar: WX/n6cwujdb names two roles, WX/niqovwv only the Global Administrator. The chapter follows the first.
- User status: the connector guide uses "Inactive", the page of the user list (WX/nikzbgy) doesn't have this status.
- Left out for length, although the bank uses them or the reports name them: type 6 passwords after a router replacement, log levels, avatar cache, "matched users to be deleted", distribution groups and Migrate existing app in the wizard, schedule shared by several locations. To add if the human review wants them.
- `www.cisco.com`: one request (PA), alone in its message. No refusal on any site, no instruction to an AI seen in a page.

## Priority for the human review

1. Chapter 14, `asserted-id pai` and the identities that the provider receives.
2. Chapter 17, order of the queue policies.
3. Chapter 23, QoS table: source ports of the room devices and of the meetings.
4. Chapter 22, call queue and hunt group for the location administrator.
