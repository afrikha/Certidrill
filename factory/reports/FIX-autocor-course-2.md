# FIX-autocor-course-2 — correction pass, chapters 31 to 45 and their quizzes

Date: 2026-12-22. 10 chapters and 10 quiz files changed. Everything stays `status: draft`; ids, objectives, types, difficulty and section markers unchanged. No bank question edited.

Checks: `content:validate -- --cert autocor` → 0 problem(s), 0 warning(s); `check-cert.ts autocor` → 0; `check-quiz.ts autocor` → 0 problem(s), 0 warning(s).

## Chapters

- **31**: IOS XE supports only gNMI `STREAM` with `SAMPLE` or `ON_CHANGE` (17.18 guide, model-driven telemetry, as quoted in FIX-autocor-bank-operations-1). https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
- **31**: `tls_ca` added to the Telegraf gNMI example, with the rule that turns TLS on (page fetched). https://docs.influxdata.com/telegraf/v1/input-plugins/gnmi/
- **31**: logging example now `409 in-use`; one sentence on propagation to parent handlers (quiz 31 question 9). https://www.rfc-editor.org/rfc/rfc8040.html, https://docs.python.org/3/library/logging.html
- **32**: `in-use` for a lock (RFC 8040 section 1.4), `resource-denied` (4.4.1) next to `data-exists` (error example of section 7.1, whose error type is `protocol`; the JSON example now follows it). https://www.rfc-editor.org/rfc/rfc8040.html
- **32**: Catalyst Center tasks: `GET /dna/intent/api/v1/tasks/{id}` and `status`, then `/tasks/{id}/detail` for `failureReason` and `progress`; old `/task/{taskId}` call presented as deprecated; no 202 claim left. https://developer.cisco.com/docs/catalyst-center/get-tasks-by-id/, https://developer.cisco.com/docs/catalyst-center/get-task-details-by-id/, https://developer.cisco.com/docs/catalyst-center/start-discovery/
- **32**: SSLError is a failed handshake; chained tracebacks and `from None`; refusal against silent drop; stale `resp` in a loop. https://docs.python.org/3/library/ssl.html, https://docs.python.org/3/tutorial/errors.html
- **32**: `rescued` and `ignored` in the recap, exit code 0 (reproduced with ansible-core). https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_blocks.html
- **33**: `pyats[library]` against `pyats`; `--raw` without a parser saves no output. https://pubhub.devnetcloud.com/media/pyats/docs/getting_started/index.html, https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_parse.html
- **33**: `%ENC{}` not secure by default, Fernet representer, asterisks and `to_plaintext()`. https://pubhub.devnetcloud.com/media/pyats/docs/utilities/secret_strings.html
- **33**: `_exclude` list written by `pyats learn`: reproduced with pyATS 26.11 on hand-made snapshots (a FULL to INIT change is absent from the default diff and present with `--no-default-exclusion`; a removed neighbor is shown).
- **33**: exit code 0 (Passed, Passx and Skipped, no plugin error); a neighbor that disappeared is missed by the loop. https://pubhub.devnetcloud.com/media/pyats/docs/easypy/behavior.html
- **34**: menu path **System > Settings > Certificates > System Certificates**. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/hardening_guide/m_cisco_catalyst_center_security_best_practices_guide.html
- **34**: trustpoint line of `show ip http server secure status`. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/https/command/nm-https-cr-book/nm-https-cr-cl-sh.html
- **34**: POST to the challenge URL, names of the CSR (RFC 8555 sections 7.5.1 and 7.4); one certificate per file in `trusted-certs`; `REQUESTS_CA_BUNDLE` replaces `certifi`. https://www.rfc-editor.org/rfc/rfc8555.html, https://docs.gitlab.com/omnibus/settings/ssl/, https://requests.readthedocs.io/en/latest/user/advanced/
- **35**: YANG type errors give `invalid-value` (RFC 7950 section 8.3.1); NACM default and read access below level 15. https://www.rfc-editor.org/rfc/rfc7950.html, https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/model-based-aaa.html
- **35**: `regex(..., match_type='fullmatch')` instead of `match` (run: a final newline is refused); role of `| int`. https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_tests.html
- **35**: argument injection, authentication of exposed endpoints, planned rotation with an overlap, XML escaping. https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html, https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html, https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html, https://docs.python.org/3/library/xml.sax.utils.html
- **35**: `validate_access_port()` also checks the /24 and the network and broadcast addresses (run on seven values). https://docs.python.org/3/library/ipaddress.html
- **41**: check mode proves nothing for modules that do not support it. https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
- **42**: 127.0.0.1 is not an authentication boundary; narrowest directory for a local server; file path resolved, then checked. https://modelcontextprotocol.io/docs/tutorials/security/local-server-security, https://docs.python.org/3/library/pathlib.html
- **43**: interface pattern now accepts `Port-channel10`; validation messages are sent even with masking; unknown tool returned with `isError: true`; `__main__` block ignored by `fastmcp run`; script passed as a `Path`. Server, client test and calls run with FastMCP 4.2.10 (`fastmcp run` was not run again here; QZ-autocor-43 did). https://gofastmcp.com/docs/servers/tools, https://gofastmcp.com/docs/cli/running, https://gofastmcp.com/docs/clients/transports
- **44**: a model may still request a tool it was never shown; calls of the last turn; history cut at a `user` message; `MCPError` on a timeout (reproduced) and unknown outcome of a write. https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/, https://gofastmcp.com/docs/clients/tools, https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/cancellation
- **45**: RAG triad attributed to LLM01; `ios_vlans` returns `commands`, not a diff; `catalystcentersdk`; PATCH replaces the value of a leaf; evidence more recent than the last change. https://genai.owasp.org/llmrisk/llm01-prompt-injection/, https://docs.ansible.com/ansible/latest/collections/cisco/ios/ios_vlans_module.html, https://catalystcentersdk.readthedocs.io/en/latest/, https://www.rfc-editor.org/rfc/rfc7950.html

Every Python, YAML, JSON and TOML block of the ten chapters was parsed again.

## Quizzes

- 33 question 4: the stem names the parser that exists (`show spanning-tree detail` on NX-OS).
- 34 question 8: asks for the configuration changes still needed, because no page says whether the HTTPS server must be restarted.
- 35 question 2: the stem says that the NETCONF server of R1 conforms to RFC 7950.
- 43 question 5: the exhibit is presented as the first version of the tool, so the pattern without a hyphen no longer contradicts the chapter; the explanation gives the corrected pattern. Answer unchanged.
- 32, 41, 42, 43, 44, 45: "Choose two." and "Choose three." written with parentheses, as in the bank.
- The other deduced answers listed in the QZ reports hold with the conditions already in their stems. Quiz 31: no change.

## Bank questions to change

- None is wrong after these corrections. Optional: the explanation of `autocor-3d-diff-extra-exclude` names only `pts_datafile.yaml` for learn snapshots; it could add the `_exclude` list of the snapshot.

## Not confirmed / left as is

- The behaviour of an IOS XE device that receives a gNMI `ONCE` or `POLL` request is not documented; the chapter only says that they are not supported.
- Chapter 32 keeps the `url` value of the task example (older `/task/` form), read by C-autocor-4; the current page gives only the field names.
- "Deprecated" for `/task/{taskId}`: the API changelog says so (FIX-autocor-bank-operations-1), while the page of the call only shows a "Sunset" banner.
- The `_exclude` behaviour is observed on pyATS 26.11, not documented; the chapter names the version.
- For the trustpoint line, the page read shows the sample output, not the field description; it comes from the general IOS HTTP book, not from a 17.x guide.
- NACM was read in the 17.17 guide, not in a 17.18 one.
- No IOS XE device, Telegraf, Catalyst Center or GitLab server was used.
- Chapters 31, 32 and 33 are now about 2,360 to 2,390 words by `wc -w`, tables and code included.
- Quizzes 13, 15, 25, 26 and 27 still had "Choose two." without parentheses when checked (scope of the other agent).
