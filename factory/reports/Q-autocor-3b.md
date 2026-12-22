# Q-autocor-3b — report

37 questions, objective 3.2.1, in `content/autocor/questions/operations/autocor-3b-*.yaml`, all `status: draft`, English only.

- Types: single 27, multi 6 (five "Choose two.", one "Choose three."), dragdrop 3, ordering 1. Difficulty: 9 easy, 19 medium, 9 hard. Correct single options: a 5, b 7, c 8, d 7.
- Check: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-3b-` → 37 files, 0 problem(s); `npm run -s content:validate -- --cert autocor --prefix autocor-3b-` → 0 problem(s), 0 warning(s).
- Exhibits: 19 questions out of 37, a little more than the third the brief suggests, because most of the objective is Python logging code, Ansible configuration and syslog output.

## Sources and checks

- Fetched: docs.python.org (`logging`, `logging.handlers`, `logging.config`, the logging guide, the logging cookbook), RFC 5424, RFC 5425, the OWASP Logging Cheat Sheet, docs.ansible.com (`syslog_json` callback, Logging Ansible output, configuration settings, Blocks, `uri` module), the Requests quickstart, and the Cisco Catalyst 9300 17.12 system message logging guide and command reference.
- Python behaviour checked by running Python 3.13 in the scratch folder: PRI values (local3 + WARNING = 156, local5 + ERROR = 171, unknown level NOTICE sent as warning), duplicate output through propagation, QueueListener without `respect_handler_level`, the missing `extra` field error and `Formatter(defaults=...)`, RotatingFileHandler without `backupCount`, MemoryHandler flush on ERROR, `dictConfig` disabling existing loggers (plus the errors for `version: 2` and `incremental` with an unknown handler), `basicConfig` doing nothing then `force=True`, and an ancestor handler still emitting a record below the root level.
- The `uri` failure message "Status code was 201 and not [200]: ..." comes from the module source (ansible/ansible, `lib/ansible/modules/uri.py`); the `OK (85 bytes)` tail is how `fetch_url` describes a successful answer. No reference cites the source file.

## Doubts and choices

- Webex: the developer.webex.com pages for webhooks and messages render with JavaScript only, so nothing could be checked there. The webhook questions use a generic chat or incident endpoint that takes a JSON body with a `text` field, posted with `requests`, as chapter 31 does.
- `autocor-3b-multi-ios-correlation`: `ntp server` is not on the fetched logging page; the command is standard IOS XE. The question relies on the guide's statement that `service timestamps log datetime` uses local time only when `localtime` is given.
- `autocor-3b-ios-trap-warnings` and `autocor-3b-facility-routing` rely on the guide's defaults: syslog servers get informational and lower, and the server facility is local7.
- `autocor-3b-listener-stop` mentions `with listener:`, which needs Python 3.14 or later according to the documentation; the answer does not depend on it.
- `autocor-3b-custom-level-notice` (unknown level mapped to warning) and `autocor-3b-dd-level-severity` (standard levels) test different mappings on purpose.
- Chapter 31 is consistent with the questions. No chapter error was found for 3.2.1.
