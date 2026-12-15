# QZ-scor-61-identity-compliance-duo — report

Quiz `content/scor/quizzes/61-identity-compliance-duo.yaml`: 10 questions, English only.

| # | Objective | Type | Difficulty | Decision tested |
|---|---|---|---|---|
| 1 | 6.1.1 | single | 1 | ISE decides, the NAD (switch) enforces VLAN and dACL |
| 2 | 6.7.1 | single | 1 | Verified Duo Push vs Duo Mobile passcode (direction of the code), MFA fatigue |
| 3 | 6.2.1 | single | 2 | Network application control (Secure Firewall access control rule with application condition) for agentless devices |
| 4 | 6.1.1 | single | 2 | Device without browser or supplicant: My Devices portal by MAC (RegisteredDevices) |
| 5 | 6.7.1 | single | 2 | Risk-Based Remembered Devices (remembered devices with risk-based protection) |
| 6 | 6.7.1 | multi (2 of 5) | 3 | Trusted Endpoints Block + Duo Desktop BitLocker/FileVault checks; Allow all endpoints only reports; ISE posture does not cover off-network SaaS logins |
| 7 | 6.2.1 | dragdrop (reuse) | 3 | ISE rules with MDM attributes and posture states; application condition in Running state (installed but not running = compliant) |
| 8 | 6.1.1 | ordering (5 of 7) | 3 | BYOD dual SSID on iOS: OTA profile, CoA, manual connection to the secure SSID |
| 9 | 6.1.1 | multi (2 of 5) | 3 | Profiler CoA Port Bounce on single-session ports, Reauth when several sessions share the port |
| 10 | 6.7.1 | single + exhibit | 3 | Duo policy precedence resolved per setting (application-group only overrides what it configures) |

Check: `npx tsx factory/check-quiz.ts scor 61-identity-compliance-duo` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Sources read

Pages downloaded on 2026-12-15 through the agent proxy and read in full text (WebFetch also used on the Duo Risk-Based Authentication, Duo Trusted Endpoints and ISE 3.4 BYOD pages): ISE 3.4 admin guide chapters Asset Visibility, BYOD, Compliance, Guest, Segmentation, Secure Access; duo.com/docs policy, risk-based-auth, device-health, trusted-endpoints, sso, identity-security; FMC 10.x Application detection. Only these pages are cited.

## Doubts and unverified points

- Q7 exhibit: the endpoint identity group condition is written `IdentityGroup:Name EQUALS Endpoint Identity Groups:Corp-iPads`, built from the forms seen in the ISE 3.4 pages (`IdentityGroup Name Equals Endpoint Identity Groups:GuestEndpoints`, `... EQUALS Endpoint Identity Groups:Profiled:Cisco-IP-Phone`); no page shows a custom top-level group in exactly this form. The MDM and posture conditions are copied from the guides. No answer depends on the syntax.
- Q10 exhibit is a summary table of policy settings, not a Duo screen or command output. The setting labels (Allow all endpoints, Block endpoints that are not trusted, Block access, Allow access from anonymous networks) are those of duo.com/docs/policy and trusted-endpoints.
- Q3: "BitTorrent" is used only as an example of peer-to-peer traffic in the requirement; the name of the FMC application detector was not checked.
- duo.com/docs/verified-push answers 404; Verified Duo Push facts come from duo.com/docs/policy.
- Defensive content only: MFA fatigue and stolen remembered-device sessions are described as threats to recognize and stop; no attack procedure.

## Chapter 61 (for FIX-scor-course)

No answer relies on a fact the chapter gets wrong or on Trust Monitor. Points that are missing or imprecise:

- BYOD Lost vs Stolen (ISE 3.4 BYOD guide): both move the device to the Blocked List group, but only Stolen revokes the provisioned certificate; a Lost device (and a Stolen device onboarded without a certificate) keeps network access unless an authorization rule blocks the Blocked List group. The chapter's "a lost or stolen device moves to the Blocked List group" can suggest that access stops automatically.
- Profiler CoA (Asset Visibility): the chapter omits that a wireless endpoint gets a Packet-of-Disconnect (Terminate Session) instead of a port bounce, that authenticated wired EAP-capable endpoints are exempt, and that a profiling policy's own CoA type overrides the global type when the global type is not No CoA (the default per-policy value is "General Setting").
- Duo editions: Trusted Endpoints is in Duo Essentials, Advantage and Premier; Duo Essentials can require Duo Desktop but has no device health checks (the chapter states the Advantage/Premier requirement for health checks correctly).
- Duo defaults (policy page): Risk-Based Remembered Devices ("with risk-based protection") is enabled by default for Advantage and Premier; Verified Duo Push code entry is on by default (3 digits) for Essentials and off for Advantage and Premier. Not in the chapter.
- Duo policy precedence: the chapter's "application group, application, user group, global" is correct; adding "per setting: a higher policy only overrides the settings it configures" (policy page) would support the exam trap callout.
- Optional: the Duo Desktop health-check view describes a default "fail-open" behavior for devices that cannot run Duo Desktop (already tested by the bank).

## Closeness to mock-exam questions (for human review)

- Q10 and scor-6c-duo-policy-precedence both test Duo policy precedence; Q10's decision is the per-setting fallthrough from an application-group policy, with other settings (Trusted Endpoints, anonymous networks).
- Q7 target t3 uses the same fact as scor-6a-app-cond-reverse (installed and running = noncompliant), combined with three other decisions; t4 tests the opposite case.
- Q6 uses Duo Desktop health checks as scor-6a-compliance-source-match does, but the decision is the Trusted Endpoints + health check pair and the Allow all endpoints trap.
