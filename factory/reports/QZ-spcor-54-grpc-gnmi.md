# QZ-spcor-54-grpc-gnmi — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/54-grpc-gnmi.yaml`: 10 questions, all `draft`. Objectives: 5.7.1 (1, 2, 4, 6, 10), 5.7.2 (3, 5, 7, 8, 9). Types: single 6, multi 2, dragdrop 1, ordering 1. Right answers of the `single` questions: a 1, b 2, c 2, d 1; the right answer is the longest option in 1 of 6 (names of operations). `check-quiz.ts`: 0 problem, 0 warning.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the fetch of the NCS 5500 telemetry guide (PDF) went out with a shell command (local `grep` in a text file). All the other www.cisco.com fetches of this chapter were alone. No `curl` on that site, no git, no sub-agent.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch (extracts): gRPC chapter of the ASR 9000 26.x programmability guide (first 100,000 of 143,881 characters); gRPC commands of the Cisco 8000 command reference (first 100,000 of 126,815); telemetry introduction of the NCS 540 24.x guide; telemetry guide of the NCS 5500 26.x (PDF: WebFetch returned only the title and the outline).
- The body of that PDF was read in the text that task C-spcor-11 had extracted from the same file, as Q-spcor-5b did.
- One WebSearch limited to www.cisco.com, to find the command reference.
- gNMI draft -00 (datatracker.ietf.org, expired) and RFC 9846 (TLS 1.3).

## Doubts and choices

1. Question 4: the command reference says that `vrf` under `grpc` enables the server VRF. The refused connection is the consequence that we give; the stem excludes a filter. Named servers of recent releases have their own `vrf` line: the question shows the simple form of the chapter.
2. Questions 3 and 7 rest on the expired gNMI draft, because the current specification was refused (403) in earlier tasks. It wasn't tried again.
3. Question 7: the order of the certificates follows RFC 9846, section 2. The stem says that each side checks the certificate as soon as it receives it, which fixes the order.
4. Question 9: the results are those of the checks named in the chapter, with all the values in the exhibit. No exact error text of a product is quoted.
5. Question 10: the `tls-hostname` line and the need for encryption are given. The default state of TLS isn't asked.
6. Question 6: Cisco describes the loss of the connection, not a restart of the router. The stem says that the configuration is committed and comes back unchanged.

## Chapter to complete / correct

Nothing new was found wrong. The sentence of `54-grpc-gnmi`, section `gnmi-xe`, "The client still sends a user name and a password with each call.", is already reported by Q-spcor-5b as to be checked: no question of this quiz depends on it. Optional addition, tested by question 7: the order of a mutual TLS handshake (router's certificate, check, collector's certificate, check, then the request), https://www.rfc-editor.org/rfc/rfc9846.txt (section 2).

## Access

No refusal, no instruction addressed to an AI noticed.
