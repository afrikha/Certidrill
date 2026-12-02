# C-gcp-gwa-4 — COURSE gcp-gwa (2026-12-01)

## Files
- content/gcp-gwa/course/chapters/27-gemini-appsheet.en.md (2.6.1–2.6.4, 2.7.1, 2.7.2)
- content/gcp-gwa/course/chapters/31-vault.en.md (3.1.1–3.1.7)
- content/gcp-gwa/course/chapters/32-dlp.en.md (3.2.1–3.2.4)
- content/gcp-gwa/course/chapters/33-trust-rules-classification.en.md (3.3.1–3.3.3, 3.5.1, 3.5.2)

English only, no .fr.md. Checks: `check-cert.ts` 0 problems on these chapters; `content:validate --course --chapters ...` 0 problem(s). Prose ~1,880–2,230 words per chapter (27 is a little over 2,200 counting table text).

## Sources fetched (knowledge.workspace.google.com, 2026-12-01)
Vault: how retention works, Vault overview, get started with holds, export data from Vault, choose a location for Vault export data, set up Vault privileges, Vault log events (reports + investigation tool), archive former employee accounts. DLP: create data protection rules, DLP for Drive, DLP for Chat, DLP for Gmail. Trust rules: create and manage trust rules for Drive sharing. Labels: get started as a classification labels admin, default classification labels, AI classification. Gemini: manage access to Gemini features in Workspace services, Gemini app on/off, Gemini app access to Workspace services (apps), review Gemini usage, Generative AI Privacy Hub. AppSheet: turn AppSheet on or off.

## Doubts and choices
- **3.1.6 "Configuring Vault settings to determine export location"**: the docs show no standalone Vault setting; the region (No preference / US / Europe) is chosen per export, preselected from the matter owner's data region, editions with data regions only. Chapter teaches it that way; questions should not invent a "Vault settings > export location" page.
- **2.6.3 "extensions"**: taught as the current "Apps" settings (Workspace apps / Classroom app / Other Google apps) under Generative AI > Gemini app.
- **Per-service Gemini Feature access** is documented as Enterprise Standard/Plus (and some Education offers) only; Business editions' per-service control was not verified, so stems should state an Enterprise edition.
- **Apps Script admin control** (turning Apps Script on/off in the Admin console): the page could not be fetched; the chapter covers Apps Script only for use cases (2.7.1), no admin path.
- **Vault search scopes** per service (Drive "shared drive" scope, Chat spaces, Groups by address) and the Vault in-app audit location (Reports, matter Audit) are from the fetched pages' summaries; the Calendar/Voice/Gemini "accounts or OU" search row is from general knowledge, not a fetched page — verify before using in a question.
- **Gmail DLP launch stage**: the page does not say GA or beta (a 2024 Workspace Updates post called it beta). Edition lists match other GA features; treated as GA. Check before writing questions that make it the correct answer.
- Calendar and Chrome DLP mentioned in one sentence only (actions not verified; Chrome needs Chrome Enterprise Premium, out of scope).
- Trust rules: the legacy-vs-trust-rules contrast ("legacy settings cannot wall off two internal departments") is my synthesis of chapter 23 scope, not a quoted doc statement.
- Visitors "verified by PIN": general knowledge, not on the fetched trust rules page.
