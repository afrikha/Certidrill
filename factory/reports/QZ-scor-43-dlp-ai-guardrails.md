# QZ-scor-43-dlp-ai-guardrails — report

File: `content/scor/quizzes/43-dlp-ai-guardrails.yaml`, 10 questions on 4.4.1 (6 single, 2 multi, 1 dragdrop, 1 ordering), difficulty 1,1,2,2,2,3,3,3,3,3. `npx tsx factory/check-quiz.ts scor 43-dlp-ai-guardrails`: 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Sources

The securitydocs.cisco.com pages answered 503 to WebFetch (as Q-scor-3b found). They answered 200 to curl with a browser user agent. The page text is in the page's `window.__dita$html` block. Every reference in the quiz is a page read this way on 2026-12-15, and each title is the page `<title>`.

## Avoiding the 22 mock-exam questions on 4.4.1

The mock exam already tests these decisions, so the quiz does not test them again:

- rule type per requirement;
- the three guardrail categories;
- the Copilot Prompt-only direction;
- custom AI guardrails identifiers and the HTTPS prerequisite;
- the Real Time wizard order;
- EDM and IDM selection;
- tuning, label names, Revoke Access and Quarantine;
- discovery scan as a tool;
- executables and password-protected files.

The quiz tests other decisions:

- what a rule selects;
- the AI Governance tab;
- ML identifiers and form data;
- destination exclusion overriding inclusion;
- the 24-hour delay before a discovery scan;
- app list, tenant control, AI semantic inspection and AI Guardrails rule;
- the EDM workflow order;
- private-resource DLP (the "Any" destination, resource decryption and certificate);
- one decryption cause behind both a tenant control failure and an AI guardrails failure;
- identity exclusion, direction, embedded files, guardrail category and override for an AI Guardrails rule.

## Facts tested that the chapter states only partly

- Q7 (EDM order): the chapter says EDM is "built with the DLP indexer and an EDM template". It does not say that the template holds sample values only (Cisco says not to upload real data; limit 10 KB), or that an identifier can join a classification only once it shows Data Indexed. The order still follows from what the chapter teaches. Possible chapter addition (FIX-scor-course part 2).
- Q3: the chapter says ML identifiers work on "files only, not form data", and the question rests on that sentence. The Cisco page says "DLP-supported file types; they do not work for form data".

## Chapter points to check (for FIX-scor-course, part 2, ch43)

- Cisco's "Add a Real Time Rule" page says that **DLP for private resources does not scan CSV and TXT files**. The chapter does not say this; worth adding. Q8 uses Word documents so that this limit plays no part.
- The AI Guardrails rule pages also offer **files control** (file labels, file size, file type, unlabeled files). The overview page says "at least one of the following two criteria" but lists four. The chapter's wording is fine.
- The Secure ICAP payload option (Real Time step 8) is marked **controlled availability** on Cisco's page; the chapter does not say so. The option "block all password-protected files" in the action step is also controlled availability. No question uses either.
- Discovery Scan page: files up to 50 MB, with only the first 5 MB of plain text scanned. This is the 5 vs 50 MB conflict already logged. No answer depends on it (Q5 uses small Word documents).
- The AI Governance tab page contains an editorial leftover ("AI Activity view (not sure what this is?)"). Q2 relies only on the summary cards and the violation types, which the page states clearly.

## Doubts

- Q10 option e: the privacy guardrails are applied to a PDF attached to a prompt. This rests on the DLP policy page ("Prompts, responses, and files embedded within prompts ... can be monitored and potentially blocked") and the AI Guardrails Data Classifications page ("files embedded in prompts"). I fetched no page that shows a privacy match inside an attached file in particular.
- Q9 relies on two documented prerequisites: tenant controls need decryption in the security profile of the rule, and an AI Guardrails rule needs HTTPS inspection on the default access rule or on an access rule for the same identities. The stem disables decryption in both the default profile and the rule's profile, to avoid the open question of whether the default-rule prerequisite alone would be enough.
- No retired product, invented command or command-output exhibit is used. The exhibits are rule-setting summaries in the style of the bank's mock-exam questions.
