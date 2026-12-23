# FIX-clhct-bank-config: correction pass on the domain `config` (2026-12-23)

171 questions read (`clhct-1a-` 49, `clhct-1b-` 47, `clhct-1c-` 28, `clhct-1d-` 47) and compared with the pages that they cite. 3 files changed. Ids, objectives, types, difficulty, sections and `status: draft` are unchanged.

`WX/` = `https://help.webex.com/en-us/article/`.

## Files changed

- `clhct-1c-alias-of-the-proxy`: the answer depended on which name `cn-san-validate server` checks (outbound proxy or register domain), and the two pages don't settle it. The alias now replaces both names in the tenant (`registrar`, `sip-server`, `outbound-proxy`), so it is missing from the certificate in both readings. Option b and the explanation follow. Sources: WX/jr1i3r, WX/yp8gwt
- `clhct-1d-cq-policy-priority`: the page puts **Forced Forwarding** after the holiday and night services, but also calls its route independent of them. **Forced Forwarding** is now off in the exhibit. The answer rests only on **Holiday Service** before **Night Service**, which nothing contradicts. The numbers of the exhibit now have the same form as those of the options. Source: WX/nzkg083
- `clhct-1a-sso-jit-second-group`: the page limits the provisioning of groups to "a single group only", then describes a second sign-in that adds a second group. The stem now gives the rule (each sign-in adds the user to the group named in the claim). The answer rests on the fact that just-in-time provisioning never removes a user from a group. Source: WX/nsjpi6h

## Checked, no change needed

- **Doubts of the Q- reports settled by the pages**
  - `clhct-1c-second-authentication-realm`: the configuration of WX/jr1i3r has one `authentication` line for each realm.
  - `clhct-1b-lg-keepalive-error-codes`: 503, 505 and no answer put the dial peer in busyout; every other code, 400 included, is a valid answer (WX/yp8gwt).
  - `clhct-1b-lg-stateful-failover`: the high availability page covers both trunk types (WX/ndiofhf).
  - `clhct-1c-isdn-media-stays-in-cloud`: the Preferred Architecture says that ICE optimization on CUBE works only between IP call legs.
  - `clhct-1a-sso-jit-changed-address`: Cisco makes the `externalId` recommendation for SAML too, not only for OpenID Connect (WX/ngp4sr8).
- **Exhibits**: subnets, dial-peer decisions, SRV priorities, `max-dn` count, directory thresholds and certificate dates recomputed. The answers agree.
- **Near-duplicates**: the close pairs of the four batches ask for different decisions. `clhct-1b-lg-uri-class-srv` and `clhct-1c-new-trunk-old-label` use the same reasoning (URI class with the name of the old trunk), but for two objectives (1.4.1 and 1.4.2). No opposite answers found.
- **Products**: no retired or renamed product used as a correct answer.
- **Reference titles**: compared with the title of each help.webex.com page and with the cover of the Preferred Architecture. No change.

## Not confirmed / left as is

- `clhct-1b-lg-private-address-in-response`: no page read says in words which SDP line `Connection-Info` and `Audio-Connection-Info` each describe. The options don't depend on it, only the explanation does.
- `clhct-1d-sgw-hunt-group-circular`: `peer` = **Circular** is read from the order of the two lists in one table row (WX/d68vi1), not from a sentence.
- `clhct-1d-sgw-endpoints-without-service`: the mobile app is excluded by its absence from the list of endpoints (WX/d68vi1), which names Windows and Mac only.
- `clhct-1c-new-trunk-old-label`: that `dtg` is in the request URI follows from `incoming uri request` and `pattern dtg=` (WX/jr1i3r). No page read shows a full INVITE.
- `clhct-1b-hc-google-resource-address`: only the accepted address format is on the Webex page. The other format wasn't checked on a Google page.
- RFC 2782 (`clhct-1b-lg-srv-backup-gateway`) wasn't opened in this task.

## Priority for the human review

1. `clhct-1c-identities-sent-to-provider`: the result follows the text on `asserted-id pai` (the received PAI fills both outgoing headers), but no page shows it together with **Dual Identity Support**, whose purpose is to send two different identities.
2. `clhct-1c-alias-of-the-proxy`: rewritten; check that the scenario is still natural with the alias in the three commands.
3. `clhct-1d-cq-policy-priority`: rewritten; with **Forced Forwarding** off, the question may be easier than its difficulty of 3.
4. `clhct-1d-sgw-hunt-group-circular`: the pairing comes from the order of a table row.

## Chapter to complete / correct

- `17-hot-desking-auto-attendant`, "**Forced forwarding**, independent of the schedules": the report Q-clhct-1d asks to add that the holiday and night services come before it. WX/nzkg083 says both things, so the chapter should give the documented order and not present the point as certain. Source: https://help.webex.com/en-us/article/nzkg083

## Access and incidents

- help.webex.com, with `curl`: 36 pages, all 200. `nyx7kubb` answered 503 once, then 200 on one second try about 20 seconds later. No 401, 403 or 429.
- www.cisco.com: no request. The Preferred Architecture was read in the text copy that the task Q-clhct-1c had left in its scratch folder (edition of August 2025).
- No git command, no sub-agent, no page saved in the repository. No instruction addressed to an AI noticed in the pages.

## Validation

- `CERT=clhct npx tsx factory/validate.ts --prefix clhct-1`: 171 files, 0 problem(s).
- `npm run -s content:validate -- --cert clhct`: 0 problem(s), 0 warning(s) for the questions. One problem outside this task: `content/clhct/quizzes/71-portals-macros.yaml` is missing.
- The correct option is the only longest one in 30 of 124 `single` questions.
