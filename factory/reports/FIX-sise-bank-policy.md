# FIX-sise-bank-policy — correction pass, SISE question bank, domain `policy`

Date: 2026-12-15. Scope: `content/sise/questions/policy/**` (171 files, objectives 2.1.1–2.7.1). Every file was read. 16 files were changed and none was created or deleted. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks:
- `npm run -s content:validate -- --cert sise`: 681 files, 0 problem(s), 0 warning(s).
- `CERT=sise npx tsx factory/validate.ts --prefix sise-2`: 171 files, 0 problem(s).

Sources were checked on www.cisco.com and rfc-editor.org on 2026-12-15. WebFetch truncates the ISE 3.5 Asset Visibility and Segmentation pages, as the pipeline notes say, so these pages were also downloaded in full from www.cisco.com and searched. The Filter-Id, EAPOL-history and MAB sentences of the 17.18 guide were confirmed with WebFetch.

## Changed files

- `sise-2a-mfa-token-reject-sequence.yaml`: option b now names the GUI setting seen in the guide, "Treat Rejects as 'user not found'" on the RADIUS token source's Authentication tab. The explanation no longer relies on either wording of the sequence stop rule. Source: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_asset_visibility.html
- `sise-2c-pol-sequence-duplicate.yaml`: the explanation no longer says "until authentication succeeds". It now says that Internal Users has no record of jdoe, that ISE goes on to LDAP-EXAMPLE, and that duplicate records make the authentication fail. This holds under both wordings of the stop rule ("first match" in Asset Visibility, "until the authentication succeeds" in Segmentation). Sources: the Asset Visibility page above and https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_segmentation.html
- `sise-2c-pol-filter-id-suffix.yaml`: the named ACL GUEST-WIRED was replaced by the numbered extended ACL 160. The stem now asks for ingress filtering. Options are 160.in, 160.out, in.160 and 160, and the explanations follow the 17.18 guide: .in is ingress, .out is egress, and a value without a suffix is applied outbound. The 17.18 802.1X guide was added as a reference. Sources: the Segmentation page above and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- `sise-2c-mab-guest-vlan-fail.yaml`: the old answer depended on the VLAN used after a MAB failure, which Cisco words inconsistently. The question is rewritten: a known camera on a port without `mab` lands in the guest VLAN, and the fix is to add `mab`. Source: the 17.18 802.1X guide above.
- `sise-2c-mab-neat-exclusive.yaml`: the explanation of option b no longer claims that the restricted VLAN is unsupported for MAB clients (same MAB-failure wording issue). Source: the 17.18 802.1X guide above.
- `sise-2c-pol-continue-protocols.yaml`: the old answer relied on EAP-MD5, which one Segmentation list allows to continue while the other does not. The question now asks for two answers, MAB and PAP/ASCII, which both lists allow. The EAP-MD5 option was removed and the type stays multi. Source: the Segmentation page above.
- `sise-2c-mab-wol-direction.yaml`: it was a near-duplicate of `sise-2b-closed-wol-direction` (same decision and answer: control direction in for Wake-on-LAN). It is rewritten on EAPOL history: SW1 keeps 802.1X for the life of the link, and a link bounce restores MAB. Source: the 17.18 802.1X guide above.
- `sise-2c-mab-inactivity-timer.yaml`: it was a near-duplicate of `sise-2c-mab-termination-match` t3 (same objective, inactivity timer for a PC behind a third-party phone). It is rewritten: a quiet printer loses its session to the inactivity timer and must send traffic before it can be authenticated again. Source: https://www.cisco.com/c/en/us/td/docs/solutions/Enterprise/Security/TrustSec_1-99/MAB/MAB_Dep_Guide.html
- `sise-2c-pol-exceptions.yaml`: it was a near-duplicate of `sise-2c-pol-evaluation-order` (both tested "local exceptions before global", same objective). The options now test that global exceptions are added to every set and can be updated from any set, and that exception rules are configured like authorization rules. Source: the Segmentation page above.
- `sise-2c-mab-session-timeout-outage.yaml`: the 90-second figure is now tied to the default timers given in Cisco's MAB guide, because the 17.18 guide gives tx-period as both 30 s and 5 s. Source: the MAB guide above.
- `sise-2b-lowimpact-statements.yaml`, `sise-2b-lowimpact-legacy-port.yaml`, `sise-2b-monitor-legacy-open.yaml`, `sise-2b-monitor-dacl-enforced.yaml`, `sise-2b-monitor-reject-statements.yaml`, `sise-2b-monitor-ibns-remove-closed.yaml`: the SD-Access design guide was added as a second reference. These questions now rest on the IOS XE guides for open access, the port ACL and `access-session closed`, and on the SD-Access guide for the definitions of open/monitor, low-impact and closed mode. Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html

## Checked, no change needed

- **Reference titles.** All 29 distinct reference URLs were downloaded. Every cisco.com title in the bank matches the page `<title>`. The RFC pages have no HTML title, and the bank uses the RFC names.
- **Service-Type.** RFC 2865 gives Login = 1, Framed = 2 and Call Check = 10. No answer uses a number for Framed or Login; only Call-Check = 10 is stated, which the MAB guide also gives.
- **Exhibit layouts** match layouts seen on fetched Cisco pages:
  - `show access-session` and `show access-session mac … details` (17.18 command reference);
  - `show authentication sessions` (17.15 guide);
  - the `details` output (tech note 220919);
  - `show cts role-based permissions` / `counters` (17.18 SGACL and TrustSec overview pages);
  - `show cts environment-data` (PAC-less tech note).
- **Other facts confirmed** in the guides:
  - host-mode defaults (multi-auth for IBNS 2.0, single-host for legacy);
  - the violation modes and their shutdown default;
  - the critical keywords `authorize` and `reinitialize`;
  - the binding source priority order;
  - SGT inline trust;
  - matrix settings and auto-created SGTs;
  - the SXP options and SXP-learned binding scope;
  - DHCPv6 with default deny;
  - the Duo limitations;
  - the macOS EAP-FAST note;
  - CHAP with AD;
  - the missing-DACL Access-Reject;
  - Not Equals on a missing attribute;
  - the tagged Tunnel-Private-Group-ID;
  - the TrustSec device ID (case sensitive, 32 characters).
- **Retired names.** None is used as an answer. "Catalyst 9800" appears only in page titles.

## Not confirmed / left as is

- **`sise-2b-hostmode-violation-restrict`.** The command reference says `restrict` only generates a syslog error. That the second device gets no access is not stated in so many words. The answer still holds, because restrict is the only option that keeps the port up and logs.
- **`sise-2a-ldap-failback-delay`.** The "Failback to Primary Server After" field still has no unit on the page. The option keeps "a 15-minute delay" without naming a unit field.
- **Monitor-mode pair.** `sise-2b-monitor-legacy-open` (add `authentication open`) and `sise-2b-monitor-ibns-remove-closed` (remove `access-session closed`) both concern opening a port for monitor mode, under objective 2.4.1. They are kept because they test different syntax and different defaults (legacy versus IBNS 2.0). A human reviewer may still want to look at them together.
- **Mode definitions.** No current cisco.com page defines monitor, low-impact and closed mode together. The low-impact definition (open access plus a port ACL) is consistent with the 17.15 LOW_IMPACT_TEMPLATE example and the SD-Access "partial enforcement" description, but no single page states it.
- **`sise-2c-mab-guest-vlan-fail`.** The id now names a different decision; ids are kept, as the task requires. The same holds for `sise-2c-mab-wol-direction`.
