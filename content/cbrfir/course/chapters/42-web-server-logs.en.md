Web servers write one line per request, and that line is often the first evidence of an intrusion. Topic 4.2 asks you to analyze the logs of modern web applications and servers, with Apache HTTP Server and NGINX named. You need three skills: read each field exactly, recognize the pattern of an attack across many lines, and say what the log cannot prove. Payloads in the examples are truncated on purpose.

<!-- section: log-formats | objectives: 4.2.1 -->
## Access log formats, field by field

Apache calls its two usual formats **common** and **combined**. NGINX has a predefined format, also called `combined`, used when none is named. Both give the same layout:

```text
Apache  "%h %l %u %t \"%r\" %>s %b \"%{Referer}i\" \"%{User-agent}i\""
NGINX   $remote_addr - $remote_user [$time_local] "$request" $status $body_bytes_sent
        "$http_referer" "$http_user_agent"

198.51.100.23 - - [18/Nov/2026:02:14:07 +0100] "GET /login HTTP/1.1" 200 4312 "-" "Mozilla/5.0"
```

| Field | Apache | NGINX | Trap |
| --- | --- | --- | --- |
| Client | `%h` | `$remote_addr` | The machine that opened the connection: a proxy or load balancer hides the real client |
| Identity | `%l` | literal `-` | Almost always `-` |
| User | `%u` | `$remote_user` | HTTP authentication only, not the application's login form. With a 401, Apache says not to trust it |
| Time | `%t` | `$time_local` | Local time with its UTC offset. Apache notes when the request was **received**; NGINX writes its line at the **end**, so the start is `$msec` (time of the log write) minus `$request_time` |
| Request | `%r` | `$request` | Method, path with query string, protocol. The body of a POST is not there |
| Status | `%>s` | `$status` | `%s` alone gives the status before an internal redirect; `%>s` the final one |
| Size | `%b` | `$body_bytes_sent` | Body only, **without the response headers**; Apache prints `-` for zero with `%b` and `0` with `%B` |
| Referer, User-Agent | `%{...}i` | `$http_...` | Sent by the client: easy to forge |

The common format is the same line without the last two fields. Useful additions are `%D` (duration in microseconds) and `%O` (bytes sent with headers, needs `mod_logio`) for Apache, and `$request_time` (seconds, with milliseconds), `$bytes_sent` (with headers) and `$request_length` for NGINX.

Logging can be conditional: with `if=` in NGINX or `env=` in Apache, successful requests may never be written. Read the configuration before you conclude from an absence.

Special characters are escaped in both. Apache writes `\"` for a quote in the request and `\xhh` for a non-printable byte; NGINX writes `\x22` for the quote. Percent-encoding, such as `%2f`, was sent by the client and appears as sent in the request line.

> **Exam trap.** 02:14:07 +0100 is 01:14:07 UTC. Convert every source to UTC before you correlate the web log with firewall or endpoint events, and check the clock of the server.

<!-- section: status-codes | objectives: 4.2.1 -->
## Status codes, sizes and what they prove

| Code | Meaning | Reading in an investigation |
| --- | --- | --- |
| 200 | Success | The server answered. The application may still have shown an error page |
| 301, 302 | Redirect | Often what a successful form login returns |
| 401 | Authentication required or refused | A series is password guessing against HTTP authentication. One 401 without a user name, then a 200 with one, is the normal exchange |
| 403 | Refused | The resource may exist; access is blocked |
| 404 | Not found, or not disclosed | A burst with many different paths is a scan |
| 500 | Unexpected error in the server | An unusual input may have broken the code: read the error log for the same second |
| 502, 503 | Bad answer from the server behind; overload or maintenance | Flood, or crash of the application |

Two comparisons are worth more than a single code:

- **Same path, different size.** If `/item?id=7` always returns 2,130 bytes and one variant returns 184,502 bytes with 200, the answer contained something else, perhaps a whole table.
- **Same client, different code.** Forty 401 responses, then a 200 for the same user from the same address, suggest that a password was found.

> **Exam trap.** A 200 on a malicious-looking request does not prove that the attack worked, and a 404 or 500 does not prove that it failed. The code describes the HTTP answer. Confirm with the size, the error log, the application and the host.

<!-- section: attack-patterns | objectives: 4.2.1 -->
## Recognizing attack patterns

```text
203.0.113.61 - - [18/Nov/2026:01:02:11 +0000] "GET /backup.zip HTTP/1.1" 404 196 "-" "scan-tool/2.1"
203.0.113.61 - - [18/Nov/2026:01:02:11 +0000] "GET /.env HTTP/1.1" 403 199 "-" "scan-tool/2.1"
203.0.113.61 - - [18/Nov/2026:01:02:12 +0000] "GET /admin/ HTTP/1.1" 302 215 "-" "scan-tool/2.1"
203.0.113.61 - - [18/Nov/2026:01:09:40 +0000] "GET /doc?f=..%2f..%2f[...] HTTP/1.1" 200 1874 "-" "Mozilla/5.0"
203.0.113.61 - - [18/Nov/2026:01:15:03 +0000] "POST /upload.php HTTP/1.1" 200 57 "-" "Mozilla/5.0"
203.0.113.61 - - [18/Nov/2026:01:15:29 +0000] "GET /uploads/img_0412.php?c=[...] HTTP/1.1" 200 88 "-" "Mozilla/5.0"
203.0.113.61 - - [18/Nov/2026:01:16:02 +0000] "POST /uploads/img_0412.php HTTP/1.1" 200 5120 "-" "Mozilla/5.0"
```

Read it as a sequence. One address first tries several paths within two seconds, with a tool's user agent: a **scan**. Seven minutes later, a browser-like user agent asks for a file with encoded `../` sequences: a **path traversal** attempt, which returned 1,874 bytes. Then a file is **uploaded**, and a script is called in the upload directory, where only images should be: the signature of a **web shell**.

**It proves** that the requests were received and what the server answered. **It strongly suggests** that a script runs in `/uploads/`. **It does not prove** which commands ran, because the POST body is not logged, nor that the same person sent all the lines.

| Pattern in the log | Probable activity |
| --- | --- |
| Many 404 on unrelated paths, one source, short time | Directory or vulnerability scan |
| Many clients, one missing path, a referer of the site itself | A broken link, not a scan |
| Consecutive identifiers (`/invoice/1041`, `/invoice/1042`) read by one client | Insecure direct object reference: the application does not check the owner |
| `../`, `..%2f` or `%2e%2e` in a path or parameter | Path traversal |
| Quotes, `UNION`, `SELECT`, comment marks in a parameter, sometimes followed by 500 | SQL injection attempt |
| Script tags or event handlers in a parameter | Cross-site scripting attempt |
| Many POST to the login page, one source or many users | Brute force, password spraying |
| A script requested in an upload or image directory, by very few addresses, without a referer | Web shell |
| Large answers to one client at night | Data theft, or a backup job: check |

Search for the encoded forms too: `../` does not match `..%2f`, because the request line keeps what the client sent. In NGINX, `$request` and `$request_uri` are original, while `$uri` is normalized and can change during an internal redirect.

A user agent identifies nothing by itself, but a rare value, a sudden change or a missing one is a useful pivot.

> **Exam tip.** For a web shell, the rarest path is more telling than the most frequent one. List the scripts requested by only one or two addresses, then compare with the files deployed by the development team.

<!-- section: error-forensic-logs | objectives: 4.2.1 -->
## Error logs, forensic log and application logs

The access log says that a request came. The **error log** says what went wrong inside. The default levels are `warn` for Apache and `error` for NGINX. A typical Apache line:

```text
[Wed Nov 18 01:02:11.817295 2026] [authz_core:error] [pid 1234:tid 5678]
[client 203.0.113.61:54312] AH01630: client denied by server configuration:
/usr/local/apache2/htdocs/.env
```

It gives time, module and level, process and thread, client with port, then the message. It explains the 403 of the previous extract: a configuration rule refused the file. Two points for Apache:

- Since version 2.4, "File does not exist" is logged at level `info`. With the default level, a scan full of 404 leaves **nothing** in the error log.
- `%L` in both formats writes a common ID, so that an error can be matched with its request. In the access log, `-` means that the request wrote nothing in the error log.

`mod_log_forensic` is an Apache module made for investigations. It writes two lines per request: one beginning with `+`, when the headers are received, with an ID, the request line and **all** headers; one beginning with `-` and the same ID when processing ends. A `+` without its `-` marks a request that never finished, perhaps the one that crashed the process. This log can contain credentials from `Authorization` headers, so protect it.

**Modern applications** are often split into a reverse proxy, containers and an API:

- **The real client.** Behind a proxy, every line shows the proxy's address. Apache `mod_remoteip` and NGINX `realip` replace it with the value of a header such as `X-Forwarded-For`, and must do so only for **trusted** proxies: any client can send this header with a false address. `mod_remoteip` trusts **every** host unless `RemoteIPInternalProxy` or `RemoteIPTrustedProxy` is set, and `set_real_ip_from 0.0.0.0/0` makes the same mistake in NGINX (`$realip_remote_addr` keeps the original address). Each proxy adds the address that connected to it at the **end** of the list, so read it from right to left and stop at the first address that is not a trusted proxy.
- **Correlation.** NGINX `$request_id` is a unique identifier; passed to the application in a header, it links the two logs. `$upstream_addr` and `$upstream_status` tell which server behind the proxy answered, and how.
- **JSON logs.** `log_format ... escape=json` gives events that a SIEM parses without a fragile regular expression.
- **Forged lines.** If an application logs user input without a filter, a line break in the input starts a false line. Compare with the access log.
- **Short-lived containers.** The file disappears with the container. Both servers can send logs elsewhere: to syslog, or for Apache to a program through a pipe.

> **Exam trap.** The login page usually answers 200 or 302, whether the password was right or wrong. Failed logins of a web form are in the **application** log, not in `%u`.

<!-- section: investigation-steps | objectives: 4.2.1 -->
## Working method and next steps

1. **Preserve.** Copy the logs, with rotated and compressed files, and hash them. Apache warns that anyone who can write in the log directory can gain the rights of the user that started the server, normally root. If the server account was compromised, prefer the copy on the log collector.
2. **Bound the time.** Start from the alert, then go back to the first request of the same source.
3. **Pivot.** Source to paths, path to other sources, user agent to other addresses.
4. **Confirm on the host.** File creation in the web directory, and a shell started by the web server process.
5. **Contain and report.** Keep a copy of the script and its times before you remove it.

A few commands are enough for a first count, on a copy:

```bash
# Sources with the most 401 responses (combined or common format)
awk '$9 == 401 {print $1}' access_log | sort | uniq -c | sort -rn | head

# Scripts requested in the upload directory, with source and status
awk '$7 ~ /^\/uploads\/.*\.php/ {print $1, $6, $7, $9}' access_log | sort | uniq -c

# Traversal attempts, plain or percent-encoded
grep -Ei '(\.|%2e){2}(/|%2f)' access_log
```

`awk` splits on spaces: `$1` is the client, `$6` the method (with its opening quote), `$7` the path, `$9` the status and `$10` the size. A malformed request line, or a user name with a space, shifts the columns, so check the lines that do not fit.

If the log shows a probable web shell, the next step is not to block the address only. The attacker can return from another one, and the script is still there. Isolate the server or remove its external access, collect memory and the file, then look for how it was uploaded.

> **Exam tip.** Order of proof for "was the server compromised?": access log (request and answer), error log (effect in the server), file system (new script), process events (shell started by the web server), flows (outbound connection). Each step confirms the previous one.

<!-- section: key-points -->
## Key points

- Combined format: client, identity, user, time, request, status, size, referer, user agent. `%b` and `$body_bytes_sent` exclude headers; `%D` is in microseconds, `$request_time` in seconds.
- Referer, user agent and `X-Forwarded-For` come from the client. Trust the last one only when a known proxy sets it.
- Status and size describe the answer, not the success of the attack.
- Scan: many 404. Guessing: many 401 or many login POST. Web shell: a rare script in an upload directory.
- POST bodies are not in the access log; the default Apache error log does not show 404.
- Preserve and hash, convert to UTC, pivot, confirm on the host, then contain.
