# QZ-gcp-pcse-32-encryption — report

File: `content/gcp-pcse/quizzes/32-encryption.yaml` (10 questions, 8 single / 2 multi; objectives 3.2.1–3.2.6 all tested). Check: `npx tsx factory/check-quiz.ts gcp-pcse 32-encryption` → 0 problem(s), 0 warning(s).

Facts verified on docs.cloud.google.com (2026-12-01): Cloud Storage CMEK service agent role; destroy/restore default 30 days; lifecycle Delete precedence and AND/OR logic; protection levels (SOFTWARE FIPS 140-3, HSM FIPS 140-2 L3, single-tenant costs more than multi-tenant); key import (SOFTWARE/HSM/HSM_SINGLE_TENANT only, three days, not made primary); Cloud EKM (never cached, FAILED_PRECONDITION, internet keys manual rotation, Compute Engine disks and BigQuery supported); Object Retention Lock (Unlocked/Locked modes); Cloud SQL SSL modes; HA VPN over Cloud Interconnect (Partner supported, encryption selected at attachment creation only); MACsec on Partner Interconnect (provider edge to Google edge only); Confidential VM overview and supported configurations.

Doubts / chapter issues:
- Chapter table lists Confidential VM AMD SEV series as N2D, C2D, C3D, C4D; the Supported configurations page also lists `g4-standard-48` (AMD SEV, RTX Pro 6000 GPU). Minor omission.
- Chapter says MACsec for Cloud Interconnect is an option to "encrypt Cloud Interconnect links" without nuance: on Partner Interconnect, MACsec covers only the Google edge to service-provider edge segment, and it is available on 10/100/400 Gbps Dedicated circuits (10 Gbps through the account manager). Worth an Exam trap.
- Chapter does not mention that HA VPN over Cloud Interconnect needs VLAN attachments created with IPsec encryption (cannot be added later); quiz Q10 relies on the HA VPN over Cloud Interconnect page for that.
- Chapter does not mention that Object Retention Lock can be enabled on existing buckets only through the console, and cannot be disabled once enabled.
- Single-tenant Cloud HSM launch stage is not shown on its overview page (chapter says GA since December 2025); not used as a correct answer.
- Q1 objective tagged 3.2.3 (service agent role for CMEK); could also fit 3.2.1.
