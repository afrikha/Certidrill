# QZ-mla-c02-43-security — notes

`content/mla-c02/quizzes/43-security.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 4.3.1 (q3), 4.3.2 (q7), 4.3.3 (q5), 4.3.4 (q1), 4.3.5 (q9), 4.3.6 (q6), 4.3.7 (q2, q8), 4.3.8 (q4), 4.3.9 (q10). `multi`: q6 (three), q8 (two), q10 (three).

## Not verified on a fetched page

- q8: that safetensors files can't run code when loaded was seen only in a search result (the AWS Security Reference Architecture PDF on generative AI). The HTML pages of that guide returned no content. The pickle risk and network isolation are on the pages cited. **To check in review.**
- q8: that ECR enhanced scanning doesn't analyze weights stored in Amazon S3 follows from its scope (images); no page says it in these words.
- q3: the action reference defines a threshold as the number of findings "beyond which" the action fails. The result when the count equals the threshold is read from this wording, not from an explicit example.

## Points of attention

- q10: the `guardContent` page has a nuance: when other policies are combined with contextual grounding, unwrapped text can still be evaluated. The question avoids that combination (the wrong option a would create it).
- q9: the chapter fix "Test `aws:SourceVpc` or `aws:SourceVpce`" is right but short. Replacing the `aws:SourceIp` test would block users outside the VPC, which is the trap of q9. One sentence could be added to the chapter.
- The chapter's "malicious model or package" row doesn't mention pickle or safetensors. One example would prepare for q8.
- The AWS prompt injection page still describes techniques for Bedrock Agents Classic (closed). q2 uses only its shared responsibility part.

## Chapter and mock exam

- No error found.
