# Q-cbrcor-1c: 39 questions, objectives 1.5.1 (13) and 1.6.1 (26)

Types: 28 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 10 easy, 20 medium, 9 hard. 13 questions have exhibits.
`CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-1c-`: 39 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Checks

- Sources read: Cisco "What Is Cyber Insurance?", FTC "Cyber Insurance", FIRST CVSS v4.0 User Guide (all through WebFetch), and the text of NIST SP 800-30 Rev. 1, SP 800-39, SP 800-40 Rev. 4, IR 8286 Rev. 1 and IR 8286A Rev. 1. For the first four NIST documents the text extracted by C-cbrcor-1 was used; the PDF addresses of SP 800-30, SP 800-40, IR 8286 Rev. 1 and IR 8286A Rev. 1 were requested again and answer.
- Matrices in the exhibits are extracts of SP 800-30 Tables G-5 and I-2, compared by eye with the source. The amounts (ALE, deductible, limit) were calculated by hand.
- `nvlpubs.nist.gov` answers 404 to a HEAD request for several PDFs and 200 to GET: a link checker must use GET.

## Doubts

- Deductible and limit: no accepted source defines them. `cheapest-sufficient-offer` and `register-line-after-policy` state the rule in the stem or the exhibit introduction.
- `insurer-mfa-question`: Cisco says that insurers analyze the security posture first. The consequence of a wrong answer ("could cause a dispute") is general knowledge, only in the explanation.
- `coverage-categories`: the split first-party / third-party is that of the FTC. The FTC puts fines and penalties in first-party coverage but the cost of responding to regulatory inquiries in third-party coverage. No question tests either of them.
- SP 800-39 says that a risk transfer can shift "the entire risk responsibility or liability"; chapter 12 says that insurance can't transfer the legal responsibility for the data. No question depends on this point.

## Chapter to complete / correct

- `12-compliance-cyber-insurance`, section `insurance-purpose`, row "Cover legal defense and claims from third parties | Transfer legal responsibility for the protected data": SP 800-39, "Risk Sharing or Transfer", speaks of shifting responsibility or liability (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf). Suggested wording: "Remove the organization's own duties toward the people whose data it protects".
- Same section, first-party list: optional additions from the FTC page are legal counsel on notification duties, and fees, fines and penalties (https://www.ftc.gov/business-guidance/small-businesses/cybersecurity/cyber-insurance). `customer-data-at-vendor` also tests coverage of data held by vendors, on the same page and not in the chapter.
- `13-risk-analysis`: threat shifting (an adversary changes target or method because of a control) and aggregation (several moderate risks with a common cause can exceed moderate) are tested and not taught. Source: SP 800-30 Rev. 1, sections 2.3.1 and Task 2-6 (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf).
- IR 8286A (2021), named in the report C-cbrcor-1 as the source of SLE and ALE, was withdrawn on 2025-12-18. The current document is IR 8286A Rev. 1 (https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8286Ar1.pdf), which keeps both terms.
