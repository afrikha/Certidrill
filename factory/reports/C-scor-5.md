# C-scor-5 — course chapters 34, 41, 42, 43 (350-701 SCOR v2.0), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/scor/course/chapters/34-devsecops.en.md` (about 1,890 words; 3.7.1)
- `content/scor/course/chapters/41-sse-sase-private-access.en.md` (about 2,210 words; 4.1.1, 4.3.1)
- `content/scor/course/chapters/42-secure-internet-access-investigate.en.md` (about 2,150 words; 4.2.1, 4.5.1)
- `content/scor/course/chapters/43-dlp-ai-guardrails.en.md` (about 1,980 words; 4.4.1)

Word counts exclude section markers (same count as C-scor-1). Checks: `npx tsx factory/check-cert.ts scor 34-devsecops 41-sse-sase-private-access 42-secure-internet-access-investigate 43-dlp-ai-guardrails` → 0 problems for these chapters; `npm run content:validate -- --cert scor --course --chapters ...` → 0 problem(s). `content/scor/questions/` does not exist yet (no stems to compare).

## Sources fetched (2026-12-15)

- **Cisco Secure Access help**: `docs.sse.cisco.com` redirects to a JSON API, but every topic is also served as plain HTML at `https://securitydocs.cisco.com/docs/csa/olh/<id>.dita` (accepted host; the page title is the topic title). Question writers can cite those URLs. About 120 topics read: ZTA vs VPN (119977, 140158), client vs browser ZTA (119976), ZTA requirements (119994), private resources (118903, 120568, 120572, 120582), resource connectors (118962, 118961, 120723, 120766, 120675), network tunnels (118824, 118900, 120419, 120435), access policy and rules (119686, 119699, 118770, 120500, 122247, 120547, 120556, 120522, 120559, 120565, 120499, 120564, 118806, 120520, 120528), posture profiles (118919, 160823, 121421), traffic steering (119016), ZTA timeouts (120008), VPNaaS placement (169945), ZTA/TIA placement (169943, 169944), internet access rules (118803, 120276, 120282, 120333, 120278, 120318, 120321, 120280, 144263), security profiles (121181, 121155, 121183, 121180, 121184, 121163, 121150, 169914), threat categories (118911, 120966), decryption (118819, 118822, 119814, 119856), tenant controls (118877), IPS (118896, 118812, 118739), forwarding (120605, 120604, 118902, 118895, 121276, 118868), Investigate (160424–160455), DLP (118847, 120079, 120078, 161417–169923, 118846, 120033, 118736, 119014, 120039, 120040, 119431, 118873, 118993, 168773, 168772, 168743), AI guardrails (120077, 168690–168697, 118838, 169800).
- **developer.cisco.com** (cloud-security): Investigate "Get Risk Score for Domain", "Get Security Score Information for Domain", "Get Domain Status and Categorization", "Create Authorization Token", "Authentication".
- **www.cisco.com**: "What is SASE (Secure access service edge)?", "Secure Access FAQ".
- **DevSecOps**: kubernetes.io (Pod Security Standards, Pod Security Admission, Security Checklist, Good practices for Kubernetes Secrets, RBAC Good Practices); csrc.nist.gov (SP 800-218 landing page, SSDF project page); owasp.org (Top 10 CI/CD Security Risks and CICD-SEC-1, 3, 4, 5, 6, 9 pages); cheatsheetseries.owasp.org (Infrastructure as Code Security); developer.hashicorp.com (Manage sensitive data); docs.gitlab.com (Application security testing, Detect, SAST, IaC scanning, Secret detection); docs.docker.com (Build secrets).

## Exhibits

- Chapter 42: `curl` token request and Investigate risk-score request use only the documented endpoints (`https://api.sse.cisco.com/auth/v2/token`, HTTP Basic, `grant_type=client_credentials`; `GET /investigate/v2/domains/risk-score/{domain}`). The JSON response follows the layout of Cisco's example (an `indicators` array of nine `indicator`/`normalized_score`/`score` objects and `risk_score`, same indicator names and order); the values and the domain `account-verify.example.net` are invented for the illustration.
- Chapter 34: GitLab `include: - template:` lines copied from the GitLab pages (`Jobs/SAST.gitlab-ci.yml`, `Jobs/Secret-Detection.gitlab-ci.yml`, `Jobs/SAST-IaC.gitlab-ci.yml`); Docker `--secret` / `--mount=type=secret` from Docker's page; namespace labels and `securityContext` fields from the Kubernetes pages. No `show` or command output was written for Secure Access (no device CLI layout fetched); tunnel parameters are given in a table.

## Doubts and points for review

1. **Built-in DLP data classifications**: "Manage Data Classifications" says four, "Built-In Data Classifications" says five; the list read shows PII, PCI, GDPR and HIPAA. Chapter 43 names these four and gives no count.
2. **IPS signature lists**: Cisco's description of "Balanced Security and Connectivity" says "Less strict than Connectivity Over Security", which contradicts the other descriptions. Chapter 42 orders the four lists from most permissive to most protective following the other sentences.
3. **Investigate `dga_score`**: documented range -100 (suspicious) to 0 (benign), but Cisco's own example value is 38.3. The chapter gives the documented range only; questions should not depend on a positive DGA value.
4. **Investigate risk score bands**: the help gives High 90–100, Medium 40–90, Low 0–40 (90 and 40 appear in two bands). Questions should avoid the boundary values.
5. **QUIC/MASQUE for ZTA** (C-scor-1 doubt 3): no Secure Access help topic mentions QUIC or MASQUE; the network requirements give `*.zpc.sse.cisco.com` and `*.tia.sse.cisco.com` on 443 TCP and UDP, `*.ztna.sse.cisco.com` on 443 TCP. Chapter 41 says nothing about the ZTA transport protocol.
6. **Packages**: the FAQ names an Essentials package; "Service Connections" mentions "Secure Access Advantage". Chapter 41 says only that features depend on the package (Essentials or Advantage); no feature-to-package mapping was verified.
7. **SSE/SASE definitions** come from the Cisco SASE page and the Secure Access FAQ; the Umbrella "What is SSE" page was seen only in search results. "SSE is built on zero trust" is supported by the Secure Access product wording ("grounded in zero trust").
8. **General knowledge kept, not on a fetched page**: DNS-layer-only forwarding sees domains, not URL paths or files (chapter 42); "Monitor before Block" as a rollout practice (chapter 43, presented as advice); the DevSecOps principles table (shift left, automation, everything as code) and the SAST/DAST/SCA definitions beyond GitLab's one-line descriptions (chapter 34).
9. **NIST SP 800-218** v1.1 (February 2022) is the current final version on the CSRC page; no later revision was found. SSDF examples are limited to the tasks named on the project page (PO.1.2, PO.5, PS.3.2, PW.1.2).
10. **PodSecurityPolicy**: the Kubernetes checklist says Pod Security admission replaces the removed PodSecurityPolicy; the removal release was not read on a fetched page and is not stated.
11. **Secure Access tunnel lifetimes** ("Based on client settings (IKE default is 4 hours)", "Child SA default is one hour") were left out: they describe the peer's defaults, not Secure Access values.
12. **Tenant controls** list in the help includes YouTube, ChatGPT and GitHub besides Microsoft 365, Google G Suite, Slack and Dropbox; the Rule Defaults page lists only the first four. Chapter 42 gives the full list.
13. Several help pages still say "Umbrella" (Secure Client "Umbrella roaming security module", MIP labels "that Umbrella will apply"): the chapters use the module name as Secure Access documents it and never say Umbrella was renamed.
