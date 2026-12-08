# QZ-ccst-net-62-wireless-security — report

File: `content/ccst-net/quizzes/62-wireless-security.yaml`. It has 10 questions in English and French, all on objective 6.3.1.
- Positions 1–5: single (difficulty 1, 1, 2, 2, 2).
- Positions 6–10 (difficulty 3): ordering, single with an exhibit, dragdrop, single, and multi "Choose three.".
- `npx tsx factory/check-quiz.ts ccst-net 62-wireless-security`: 0 problem(s), 0 warning(s), both before and after the candidate reread.

## Not in the mock exam
I read the 22 `ccstnet-6b-*` questions on 6.3.1 and quiz 32-06, which already covers former employees and WPA3/Enterprise. This quiz tests decisions they do not:
- what PMF is for (forged deauthentication frames);
- remote management;
- a Wi-Fi 6 client compared with a Wi-Fi 6E client on 6 GHz;
- a firewall blocking UDP 1812;
- moving IoT devices to an isolated guest network;
- the router setup order;
- WPS as the way an intruder got in;
- a ticket-to-fix matching question;
- a RADIUS client entry missing on the server after a router swap;
- a combined design: transition mode, isolated guest network, remote management off.

## Sources fetched (all used as references)
- Cisco, "WPA3 Deployment Guide": PMF is mandatory for WPA3; in transition mode SAE serves WPA3 clients and PSK serves WPA2 clients, with PMF optional; WPA2 is not permitted on 6 GHz; SAE and forward secrecy.
- Meraki:
  - "802.11w Management Frame Protection MFP": spoofed Deauthentication and Disassociation frames.
  - "Wi-Fi 6E Frequently Asked Questions": 6 GHz is for Wi-Fi 6E devices; WPA3 is mandatory there.
  - "Wireless Client Isolation".
- CISA:
  - "Home Network Security": disable WPS (PIN brute force), turn off remote management, change the default administrator password.
  - "Securing Wireless Networks": guest network.
- RFC 2865: RADIUS port 1812; a request from a client for which the server has no shared secret "MUST be silently discarded".
- Also read but not cited: "WPA3 Encryption and Configuration Guide" (Meraki) and "Security | Wi-Fi Alliance".

## Doubts and unverified points
- Q3: the Meraki FAQ says the 6 GHz spectrum is "made available to devices that support Wi-Fi 6E". It does not say in so many words that a Wi-Fi 6 (non-6E) adapter cannot use 6 GHz. The Wi-Fi Alliance page I fetched ("Wi-Fi (MAC/PHY)") even says that Wi-Fi 6 "introduced Wi-Fi in the 6 GHz band", which refers to the 802.11ax generation. The question follows the chapter and chapter 31 (Wi-Fi 6 = 2.4/5 GHz; 6E = 6 GHz). The orchestrator may want a page that states the Wi-Fi 6 / 6E split explicitly.
- Q6 (ordering): "change the administrator password before setting wireless security" follows the chapter's "safe order" and the stem's open default SSID. CISA lists the steps but gives no order. A candidate could argue for securing the Wi-Fi first, so the explanation gives the reason (anyone on the open SSID can sign in with the label credentials).
- Q9: RADIUS servers identify their clients by address and silently discard requests from an unknown client (RFC 2865). How a given server logs these requests (NPS, ISE, FreeRADIUS) was not checked, so the stem gives only the client-side symptom (no accept, no reject).
- Q10: transition mode on a 6 GHz-capable router offering WPA3 only on 6 GHz is backed by Cisco (IOS XE 17.12.1 and later) and Meraki (MR 31.1.7 / 32.1.x). Consumer routers were not checked.
- The CISA "Home Network Security" page recommends "WPA3 Personal AES and TKIP", a confusing wording. The quiz does not cite it for encryption.

## Chapter / mock-exam remarks (not edited)
- Chapter 62, ticket table: "the RADIUS server logs nothing: wrong server address or shared secret on the router". With a wrong shared secret, the request still reaches the server, and many servers log it as a bad authenticator. "Logs nothing" fits a wrong address or a blocked UDP 1812 better. A router that the server does not know as a RADIUS client (RFC 2865, silently discarded) could be added as another cause. → FIX-ccst-net-course (optional).
- Chapter 62 says PMF rejects "fake disconnection messages", which matches the Meraki MFP page. No other problem found.
