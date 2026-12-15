# Q-sise-7b — SISE questions, devadmin, objective 7.2.1

Date: 2026-12-15. 34 questions in `content/sise/questions/devadmin/`, prefix `sise-7b-`, all `status: draft`, English only, objective "7.2.1".

- Types: single 25, multi 6 (five "Choose two.", one "Choose three."), dragdrop 2, ordering 1.
- Difficulty: 8 easy, 17 medium, 9 hard.
- Exhibits: 11 (IOS XE configuration excerpts, ISE command sets, two `debug tacacs` outputs).
- Check: `CERT=sise npx tsx factory/validate.ts --prefix sise-7b-` → `34 files, 0 problem(s)`.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, Device Administration chapter (b_ISE_admin_device_admin.html).
- Catalyst 9300 IOS XE 17.15 security guide: Configuring TACACS+, Configuring Authorization, Configuring Accounting.
- Catalyst 9200 IOS XE 17.18 security guide: Configuring TACACS+ (TACACS+ over TLS client commands).
- Tech notes 200208 (ISE command sets, error 13025), 222880 (13017 unknown device, Device Admin service disabled), 200467 (TACACS troubleshooting on Catalyst 9000: VRF, source interface, bad key debug), 225097 (TACACS+ over TLS 1.3, IOS XE and ISE), 214490 (9800 web UI and CLI with TACACS+).
- RFC 8907 (rfc-editor.org): session-based vs command-based authorization, mandatory and optional arguments.

## Exhibits

- `sise-7b-debug-bad-key`: layout of the bad-key debug in tech note 200467 (numbers changed).
- `sise-7b-debug-exec-authz`: layout of the `debug tacacs` output in tech note 214490, which was taken on a 9800 controller (IOS XE). The question puts it on a Catalyst switch, which runs the same IOS XE TACACS+ client.
- The configuration excerpts use commands from the 9300 17.15 guide, the 9200 17.18 guide and tech notes 225097 and 200467. The command sets are shown as text lists of the ISE fields (Grant, Command, Argument). They are not command output.
- ISE Live Log details are written in prose, because I saw no text layout of them on a Cisco page.

## Doubts and points for review

1. **TACACS+ over TLS port** (`sise-7b-tls-port-mismatch`): the ISE 3.5 guide gives port 6049 for TACACS over TLS. The IOS XE 17.18 `tls` command defaults to port 2083 (9200 guide), and tech note 225097 sets `tls port 6049` explicitly. The answer only needs the two defaults to differ. Two spellings of the same keyword appear: `tls connectiontimeout` / `idletimeout` in the guide, `tls connection-timeout` / `idle-timeout` in the tech note. Neither is used. The 9200 guide says `tls match-server-identity` is mandatory, so the exhibit includes it.
2. **Device Admin service disabled**: tech note 222880 says ISE silently drops the packets (no answer to the SYN), yet its `test aaa` output says "User rejected". `sise-7b-local-fallback-cases` therefore uses a powered-off PSN and a firewall drop as the "no response" cases, and does not use a disabled service.
3. **Rule without a command set** (`sise-7b-rule-without-command-set`): the denial is inferred from the guide's algorithm ("permits the command if any command set is Commandset-Permit; otherwise denies") and from the 13025 advice in tech note 200208 (ISE 2.0). No 3.5 page states the zero-command-set case in so many words.
4. **9800 web UI** (`sise-7b-9800-webui-priv15`): this rests only on tech note 214490. Its points are: levels 1–14 see only the Monitor tab; privilege 15 with a restricted command set is not supported; privilege 0 has no web UI access. The ISE "Cisco WLC" common task (tabs) was kept out, because no fetched page says whether it applies to the 9800.
5. **Mandatory custom attribute** (`sise-7b-optional-custom-attribute`): the IOS XE behaviour (authorization fails on an unknown mandatory attribute) comes from RFC 8907 ("MUST consider the authorization to have failed"), not from an IOS XE page. The Nexus attribute is not named.
6. **`aaa authorization config-commands` default**: Cisco pages contradict each other (C-sise-6 doubt 6). `sise-7b-config-commands-authz` shows `no aaa authorization config-commands` explicitly, so the answer does not depend on the default.
7. **Secret rotation ordering**: the stem uses one network device definition that covers a management subnet (IP address with mask). I did not check this on a fetched page; it is common ISE practice. The steps (Retire, new secret, End then Submit) and the 1–99 day range come from the 3.5 guide.
8. **Distractor `DEVICE:Device Type EQUALS All Device Types`** (`sise-7b-policy-set-device-type`): the explanation calls it the root of the hierarchy, which matches every device type. This is inferred from the "All Device Types#IOS XE" notation and is not stated on a page.
9. **Overlap**: SCOR has IOS XE method-list questions (scor-2c: console authorization, EXEC authorization at privilege 15, breakglass, named list not applied, command accounting). This batch tests other decisions on the same configuration: config-commands, commands level 1, guarantee-first, console named list, VRF, source interface, TLS. Within SISE, `sise-1a-device-admin-service` already tests "enable the service on the PSN"; `sise-7b-deploy-all-psns` tests the All Policy Service Nodes option instead. The parallel `sise-7a-` batch (7.1.1) writes RADIUS/TACACS+ port and protocol items. My batch has no RADIUS-vs-TACACS+ comparison question. FIX-sise-bank-devadmin should still check the two batches for duplicates.
10. **Patch-only features**: TACACS+ for ISE CLI administrators (3.5 patch 5) is not used. Whether TLS 1.3 must be enabled by hand in ISE 3.5 (tech note 225097 says so for 3.4.x) is not tested.
