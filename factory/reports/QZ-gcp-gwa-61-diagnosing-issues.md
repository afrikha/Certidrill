# QZ-gcp-gwa-61-diagnosing-issues (2026-12-01)

File: content/gcp-gwa/quizzes/61-diagnosing-issues.yaml (10 questions, 7 single + 3 multi; objectives 6.1.1–6.1.4). `npx tsx factory/check-quiz.ts gcp-gwa 61-diagnosing-issues`: 0 problem(s), 0 warning(s).

## Pages fetched (all references)
- knowledge.workspace.google.com: About the audit and investigation tool; Data retention and lag times; Set up an inbound mail gateway; Add custom spam filters to Gmail; Set up DMARC; SAML log events; Device log events; Protect Google Workspace accounts with security challenges.
- www.google.com/appsstatus/dashboard/ (Google Workspace Status Dashboard).

## Mock-exam overlap
Section 6 mock questions (gcpgwa-6a-*) were written while this quiz was in progress. The first draft repeated several of their decisions (password spraying, listed incident, correlating with Admin log events, approved senders). Those questions were replaced with: export limits (audit tool vs investigation tool), OAuth consent phishing pattern, outbound authentication, attacker persistence in User log events, UTC times on the dashboard, and the SAML failure type Bad request.

## Doubts / not verified
- Q6 (persistence events) and Q4 (consent phishing) are interpretations of log patterns. No page states them in these words.
- Q8: the exact label of the inbound gateway option that rejects mail not coming from the gateway IPs was not visible in the fetched text. The option is paraphrased.
- Q3: the 30-million-row export of the security investigation tool is stated on the Device log events page. It was taken as the general limit of the tool.

## Chapter issues (61-diagnosing-issues.en.md)
- SAML log events: the Data retention page says "near real time (a couple of minutes)", but the SAML log events page says entries "usually appear within an hour". The chapter follows the first page. Consider mentioning both.
- The Status Dashboard now lists about 35 services (including Directory Sync, Gemini Notebook, Google Workspace Studio, Google Workspace Support). The chapter list is fine as examples.
- The about page says activity rules allow up to 7 conditions and are a premium feature. The chapter doesn't say this, which is fine.
