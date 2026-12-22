# QZ-cbrfir-42-web-server-logs

10 questions: 6 `single`, 2 `multi` (two answers in 4, three in 10), 1 `ordering`, 1 `dragdrop`. Objective 4.2.1 for all. The correct answer is the longest option in 1 of 6 `single` (question 8, by one character); the four times of question 2 have equal lengths.

## Checks made

- Run locally: the four `grep` commands of question 5 on the three lines, the `awk` command of question 8 on the four lines (output: 198.51.100.23 only), the UTC conversion of question 2.
- `%D`, `%L`, `%O`, `%B`, `%l`, `$request_time` and `$proxy_add_x_forwarded_for` were read on the pages of httpd.apache.org and nginx.org.
- No question depends on a point noted as unsettled in `factory/cisco9-pipeline.md`.

## Differences with the nearest mock-exam questions

- Question 9: `cbrfir-4a-wl-forwarded-chain` (NGINX trusts every client) and `cbrfir-2b-log-forwarded-for` (AWS load balancer, mode `preserve`: the header is useless). Here two trusted proxies append to the header, and the list itself gives the answer.
- Question 8: `cbrfir-4a-wl-count-401` states that all lines are well formed. Here one line is not.
- Question 7: `cbrfir-4a-wl-match-patterns` classifies attacks. Here two groups are harmless, and the scan is distributed.

## Doubts and unverified facts

- Question 7: the ATT&CK page on wordlist scanning defines the technique; it does not mention 404 responses, user agents or scans divided between sources. The last group is a deduction ("most likely"). RFC 9110, section 15.5.2, was read; WebFetch did not return section 11, which describes the whole challenge exchange.
- Question 8: that Apache writes a space in a user name without escaping comes from the chapter and from the escaping rules of mod_log_config (quotes, backslashes, non-printable characters). It was not tested on a server; the exhibit gives the line.
- Question 10: the message and the module of the error log entry are condensed and invented; the exhibit gives the line. The ID is invented too.
- Question 1: the OWASP page lists authentication successes and failures as application events. That a login page answers 200 or 302 comes from the chapter.

## Chapter to complete / correct

`42-web-server-logs`: no error found in the points tested. Suggested additions:

- Section `error-forensic-logs`, "Apache `mod_remoteip` and NGINX `realip` replace it with the value of a header such as `X-Forwarded-For`, and must do so only for **trusted** proxies": add that mod_remoteip trusts **every** host that presents the header unless `RemoteIPInternalProxy` or `RemoteIPTrustedProxy` is set, and that the list is read from right to left, because each proxy adds its client at the end. Sources: https://httpd.apache.org/docs/2.4/mod/mod_remoteip.html and https://nginx.org/en/docs/http/ngx_http_proxy_module.html (`$proxy_add_x_forwarded_for`). Question 9 uses this order; a candidate can deduce it from the configuration in the exhibit.
- Same section, "`%L` in both formats writes a common ID, so that an error can be matched with its request": add that the access log shows `-` when the request produced no entry in the error log. Question 10 uses this point. Source: https://httpd.apache.org/docs/2.4/mod/mod_log_config.html
- Section `status-codes`, row "401 | Authentication required or refused | A series is password guessing against HTTP authentication": add that a single 401 without a user name, followed by a 200 with one, is the normal exchange. Question 7 uses this point. Source: https://www.rfc-editor.org/rfc/rfc9110.html (section 15.5.2)
- Section `attack-patterns`, row "Many 404 on unrelated paths, one source, short time": add that many clients with one missing path and a referer of the site indicate a broken link.
