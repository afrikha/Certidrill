# QZ-sdsi-13-email-threats: end-of-chapter quiz

Quiz `content/sdsi/quizzes/13-email-threats.yaml`: 10 questions; 1.1.3 = 10; 6 single, 2 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 2 of 6 single questions (one of them with four options of equal length). `npx tsx factory/check-quiz.ts sdsi 13-email-threats`: 0 problems, 0 warnings.

## Sources

RFC 9989 (2.2, 5.1.4 to 5.1.7), NIST SP 800-63B-4, IR 8374r1, SP 800-215; MITRE ATT&CK T1566, T1534, T1657.

Pages of NIST, the RFC Editor, AWS, Microsoft, Duo, MITRE and ISA were downloaded on 2026-12-23 with `curl` and its own User-Agent, and searched for the point, not read in full. Pages of `www.cisco.com` were read with WebFetch, which returns extracts, each one alone in its message. No access was refused, and no instruction addressed to an AI was seen in the parts read.

## Doubts

- Questions 3 and 9 stop at `none` and `quarantine`: `reject` is never the best answer.
- Question 9: RFC 9989 lists the DKIM configuration before the first report. The stem says that the company doesn't know the services, so the reports must come first.
- Questions 4, 6 and 10: the behavior of the gateway (outside mail only) and of the API protection (removal after delivery, internal mail) is given in the stem or the exhibit.
- Question 2: the supplier's real address is given; no question deduces that such mail passes DMARC.

## Neighboring questions

- Question 8 and `sdsi-1a-em-dmarc-provider-first` (which sources fail alignment, instead of the correction for one provider).
- Question 10 and `sdsi-1a-em-attachment-verdict`, `sdsi-1a-em-internal-phishing` and `sdsi-1a-em-urgent-transfer` (combination of the three, with an exception for the director).

## Chapter to complete / correct

- Chapter 13, section `sender-authentication`: add that one aligned result, SPF or DKIM, is enough for DMARC, and that a source can pass both mechanisms and fail DMARC (question 8). https://www.rfc-editor.org/rfc/rfc9989.html
- No wrong sentence found.
