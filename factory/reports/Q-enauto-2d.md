# Report Q-enauto-2d

Batch: 48 questions, prefix `enauto-2d-`, in `content/enauto/questions/device/`, all `status: draft`.

| Objective | single | multi | dragdrop | ordering | Difficulty 1 / 2 / 3 |
|---|---|---|---|---|---|
| 2.6.1 (24) | 17 | 4 | 2 | 1 | 6 / 12 / 6 |
| 2.7.1 (24) | 18 | 4 | 1 | 1 | 6 / 12 / 6 |

26 questions have at least one exhibit. Correct positions of the 35 single questions: a 9, b 8, c 10, d 8.

## Checks

- `CERT=enauto npx tsx factory/validate.ts --prefix enauto-2d-`: 0 problem(s).
- `npm run content:validate -- --cert enauto --prefix enauto-2d-`: 0 problem(s), 0 warning(s).
- The JSON exhibits were parsed and the Python exhibits compiled (except `ob-python3-print`, which contains a Python 2 error on purpose).
- The URL built by a `requests.Session` with `params` for a `PATCH` was checked by execution (`ts-depth-on-patch`). `MissingCapabilityError` was checked in the source of ncclient 0.7.2.
- **Nothing was run on a Cisco device.** Outputs and logs follow the format of the Cisco pages; values are fictional.

## Sources

Programmability Configuration Guide 17.18.x (NETCONF, RESTCONF, Model Based AAA, Guest Shell, Python API, EEM Python Module), 17.17.x for the service-level ACLs, EEM Command Reference, System Management guide 17.x, Cisco technotes 200933, 216091 and 217013, RFC 6241, 7951, 8040, 8343, ncclient and Python documentation. All the pages were opened. No GitHub repository was used.

## Doubts for the human review

1. `ob-configure-result`: the exhibit shows a `ConfigResult` with `success=False`. The guide documents this field, but its help text also mentions an exception for failed lines. To test on a device.
2. `ob-policy-first-line`: the guide requires the event specification in the first line, but does not show the message when it is missing. The stem only says that the command is rejected.
3. `ts-key-mismatch`, `ts-json-list-object`, `ts-uri-module-name`, `ts-identity-qualified`, `ts-depth-on-patch`: the status codes and the rules come from RFC 8040 and RFC 7951, not from a test on IOS XE.
4. `ts-dd-http-status` and `ts-dd-error-tags`: based on the RFCs only.
5. `ob-bounce-loop`: the matching message is the `LINEPROTO` message that follows a `shutdown`. The log is built from the format of the Cisco messages.
6. `ob-pip-proxy`: the guide gives `sudo -E pip install`; the behaviour of `sudo` without `-E` is the usual Linux default.
7. `ob-guest-dns` and `ob-appgig-setup`: the guide writes `nameserver#` in the syntax and `name-server0` in the examples. The questions use the form of the examples.
8. `ob-netconf-guestshell`: the port argument in one example of the guide is `3`; the text gives `830`, which is used here.
9. Some EEM pages are old (no IOS XE 17.18 edition), but the syntax used is the same in the 17.x System Management guide.

## Points avoided

YANG Patch on IOS XE, candidate datastore with RESTCONF, error when the running datastore is edited while the candidate is enabled, `PATCH` on a missing resource, `hostkey_verify` with IOS XE, `guestshell run python` without a version, use of `eem` and `cli` in the same policy, `ratelimit`, an applet that would be triggered by its own `HA_EM` messages (not documented).

## Overlap

One question on `executep()` that returns `None` was replaced because `enauto-2c-ztp-executep-none` has the same decision. `ob-dd-cli-functions` compares the functions of the `cli` module, a theme close to `enauto-2c-ztp-execute-config-lines`, with another task.
