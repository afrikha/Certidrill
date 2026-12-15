# QZ-scor-25-ftd-access-control

Quiz `content/scor/quizzes/25-ftd-access-control.yaml`: 10 questions on 2.8.1 (6 single, 2 dragdrop, 1 multi, 1 ordering). Difficulty 1, 1, 2, 2, 2, then 3 x5. `npx tsx factory/check-quiz.ts scor 25-ftd-access-control`: 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Sources

Every fact was checked on 2026-12-15 against the FMC 10.0 device configuration guide on www.cisco.com. The pages were downloaded and read in full, and the key statements were confirmed with WebFetch: Prefilter Policies, Security Intelligence, Access Control Rules, Access Control Policies, URL Filtering Rules, File Policies for Network Malware Protection, Intrusion Prevention, Traffic Decryption Overview, and Application detection. The references cite only pages from this list. There are no command-output exhibits. The exhibit in Q10 is a prose policy summary in the style of the mock-exam exhibits.

## How the quiz avoids the 27 mock-exam questions on 2.8.1

The quiz tests decisions that no mock-exam question tests:

- SI domain blocking needs a DNS policy.
- Retrospective disposition.
- Prefilter rules are unidirectional and need a mirror rule.
- Decrypt - Known Key for inbound traffic to a server the company owns (the mock exam tests Resign for an outbound path).
- Clean list for a false positive (the mock exam tests the custom detection list).
- Matching the malware analysis mechanisms.
- An HTTP-only application condition stops the URL condition from matching HTTPS.
- Inspection order inside an Allow rule (the mock ordering question covers the stages before the rules).
- A Trust rule does not prevent decryption, so the fix is Do Not Decrypt.
- A combined exhibit: unidirectional prefilter, SI before Monitor, Monitor followed by the default action, Trust.

## Facts tested that the chapter does not state (it covers the topic only partly)

- Q4: Cisco's statement that intrusion and file inspection of encrypted payloads is disabled by default. It is used only to explain why a distractor is wrong. TLS server identity discovery only extracts the certificate.
- Q7: Cisco's example: "if the Application condition specifies HTTP but not HTTPS, the URL category and reputation conditions will not apply to HTTPS traffic". Also: URL filtering disregards the encryption protocol.
- Q8: inside an Allow rule, the order is discovery, then file policy (block by type before malware), then intrusion. One Cisco note says that until a file is blocked, packets of the session may already be inspected for intrusions. The question follows Cisco's documented order and example.
- Q9: Trust does not prevent decryption (decryption is evaluated before the rules), and Do Not Decrypt is the fix.
- Q6: what Spero analysis, local malware analysis and dynamic analysis each do. The chapter names them only.
- Suggestion for FIX-scor-course (ch25): add these points to the chapter.

## Chapter remarks (ch25)

- The chapter says inbound decryption uses "Decrypt - Known Key". The 10.x Traffic Decryption Overview lists two inbound types: **Replace Cert (default)** and Known Key. Replace Cert is also a rule action ("Decrypt - Replace Cert"). The chapter should mention Replace Cert. Q4 does not offer Replace Cert as an option, so its answer is not ambiguous.
- The chapter does not cover policy inheritance. Per the access rules page, the current policy's rules are nested between the parent's Mandatory and Default sections. This is a possible addition, not tested here.
- No Review / FIX note in factory/cisco4-pipeline.md concerns ch25 facts used here. The pipeline's contradictory facts (RADIUS ports, SGT ranges, DLP counts, and others) are not used.

## Doubts

- Q10, connection 4: the Trust rule passes traffic "without intrusion or file inspection". That traffic is still subject to identity and rate limiting, which the outcome text does not mention. No answer depends on it.
- Q6: Cisco's wording for Spero is "submits it to the Spero heuristic engine". The comparison table says the device submits the "Spero signature", and the question follows that wording.
