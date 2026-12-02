# C-gcp-cdl-3 — GCP-CDL course, chapters 41, 42, 51, 52 (English and French)

Files:
- `content/gcp-cdl/course/chapters/41-migration-apis.en.md` / `.fr.md` (~1,260 words of English prose), objectives 4.1.1, 4.1.2, 4.3.1, 4.3.2, 4.3.3
- `content/gcp-cdl/course/chapters/42-infrastructure.en.md` / `.fr.md` (~1,200), objectives 4.2.1–4.2.5
- `content/gcp-cdl/course/chapters/51-security-concepts.en.md` / `.fr.md` (~1,310), objectives 5.1.1–5.1.7
- `content/gcp-cdl/course/chapters/52-google-security.en.md` / `.fr.md` (~1,320), objectives 5.2.1–5.2.8

No code block (the profile excludes commands at this level). No link.

Checks: `npx tsx factory/check-cert.ts gcp-cdl 41-migration-apis 42-infrastructure 51-security-concepts 52-google-security` → 0 problems (all chapters: 0). `npm run content:validate -- --cert gcp-cdl --course --chapters …` → 0 problem(s), 69/69 objectives covered.

## Sources (fetched 2026-11-30/12-01)
Architecture Center "Migrate to Google Cloud: Get started"; Migration Center overview; Spot VMs; machine families guide; live migration; sustained use discounts; Apigee "What is Apigee?"; Apigee monetization overview; GKE overview; GKE Enterprise release notes (editions page: "GKE is a single offering"); GKE Multi-Cloud docs; GKE attached clusters overview; AlloyDB Omni overview; BigQuery Omni introduction; Looker dialects; Cloud SQL replication from an external server; What is Cloud Run; default encryption at rest; encryption in transit; Confidential Computing overview; Security Command Center overview (Enterprise tier shuts down 2027-05-21); Google SecOps overview; Model Armor overview; AI Protection overview; Google Threat Intelligence product page; infrastructure security design overview; Compliance Reports Manager; Sovereign Cloud page; Access Transparency overview; web search for the Google Transparency Report (enterprise cloud requests).

## Doubts and deviations
- **Migration labels differ between sources.** The exam guide writes "replatform [move and improve]"; the Architecture Center calls replatform "lift and optimize" and refactor "move and improve", and has re-architect, rebuild (rip and replace) and repurchase. The chapter follows the guide and adds an Exam trap explaining the difference; question writers should avoid stems that depend on the "move and improve" label alone.
- **"Compliance resource manager"** (guide, 5.2.8) is written as **Compliance Reports Manager**, the product's actual name.
- **WebFetch hourly limit reached** before I could fetch IAP, Cloud Armor, Sensitive Data Protection, Certificate Manager, Cloud VPN and Cloud Interconnect pages. Their descriptions in 52 are kept generic (function and typical use, no tiers or limits); facts cross-checked against the already verified gcp-pcse/gcp-pca chapters. Not fetched either: "shared fate" (5.1.2, from the Architecture Center page on shared responsibilities and shared fate, well known), 2SV naming, MFA factor categories, Cloud Audit Logs.
- **Unverified items removed** while trimming: Secure AI Framework (SAIF) and the "customer data not used for advertising" commitment.
- **French terms not checked on Google's French docs** (Google glossary absent from `content/glossary.yaml`): "remises automatiques proportionnelles à l'utilisation" (sustained use discounts), "remises sur engagement d'utilisation" (CUDs), "pools de nœuds de calcul (worker pools)", "clusters associés" (attached clusters), "parcs" (fleets), "migration à chaud" (live migration), "destin partagé (shared fate)", "stratégie de sécurité (posture)" taken from the French guide's wording for "security posture". To confirm on docs.cloud.google.com/?hl=fr.
- **Length**: fundamentals target is 600–1,200 English words; 41, 51 and 52 are 1,260–1,320 because they carry 5, 7 and 8 objectives (course.yaml gives 15–25 minutes).
- Spot VM discount (up to 91 %) and SUD/CUD figures are intentionally left out (profile: no price figures).
- GKE Enterprise (objective 4.2.5) written as "GKE (formerly GKE Enterprise)", per profile and the editions page.
- AI Protection: the chapter states that some components are Preview (Agent Platform Threat Detection); SCC Enterprise tier is described as deprecated.
