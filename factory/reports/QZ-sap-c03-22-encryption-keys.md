# QZ-sap-c03-22-encryption-keys — report

Quiz: `content/sap-c03/quizzes/22-encryption-keys.yaml` (10 questions; 2.2.1 ×3, 2.2.2 ×3, 2.2.3 ×2, 2.2.4 ×2; positions 7, 9 and 10 are `multi`). `npx tsx factory/check-quiz.ts sap-c03 22-encryption-keys`: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
KMS rotate keys, KMS cross-account key use, KMS key stores, KMS key spec reference, KMS hybrid post-quantum TLS, ALB security policies (first 100 KB), Private CA CA modes (short-lived), CloudFront certificate requirements, ACM managed renewal. (The ACM "Regions" page returned no body.)

## Facts not verified on a fetched page
- Rotation period range 90–2,560 days and the limit of 25 on-demand rotations (chapter values; the rotate-keys page gave only the 365-day default). q7 uses 180 days, which is inside the chapter range.
- q10: ML-DSA `RAW` messages up to 4 KB (chapter value; stem keeps manifests under 4 KB).
- q9: cert-manager calling `IssueCertificate` (through the AWS Private CA issuer plugin) is the usual pattern; not on a fetched page.
- Hybrid PQ TLS on ACM and Secrets Manager endpoints: the KMS page only confirms KMS (it links a blog post naming ACM and Secrets Manager). q10 uses KMS only.

## Chapter remarks (not edited)
- Post-quantum table: hybrid PQ TLS "on AWS KMS, ACM and Secrets Manager endpoints" is confirmed on the KMS page only for KMS; consider citing the ACM / Secrets Manager pages.
- Private CA short-lived mode: the modes page also says short-lived CAs "must be the last CA in the certificate hierarchy"; consistent with the chapter.
- ACM certificates for CloudFront must be in us-east-1, but for HTTPS between CloudFront and an ELB origin the certificate can be in any Region (the chapter states only the first half).
- The ALB page lists more PQ policies than the chapter (e.g. `ELBSecurityPolicy-TLS13-1-2-PQ-2025-09`, `-Ext1/-Ext2-PQ`, `-1-0-PQ`), and AWS recommends `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09` or its FIPS variant; chapter consistent.

## Mock-exam questions
No error found in the 2.2.x mock questions read.
