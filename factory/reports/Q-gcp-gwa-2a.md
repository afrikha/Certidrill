# Q-gcp-gwa-2a — report

48 standalone questions (single 43, multi 5; difficulty easy 14 / medium 25 / hard 9), 4 per objective 2.1.1–2.1.10, 2.2.1, 2.2.2, in `content/gcp-gwa/questions/services/gcpgwa-2a-*.yaml`. English only.
Validation: `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-2a-` → 48 files, 0 problem(s); `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-2a-` → 0 problem(s), 0 warning(s).
No existing gcp-gwa questions were present to check overlap against (folder was empty); within the batch every question tests a different decision.

## Sources fetched (2026-11-30/12-01, knowledge.workspace.google.com)
MX records, split delivery, dual delivery (truncated), SMTP relay (truncated), content filtering (two parts), attachment filtering, email quarantine (truncated), footer, SPF, DKIM, recommended DMARC rollout, inbound gateway, allowlists/denylists, advanced phishing and malware protection (truncated), automatic forwarding, POP & IMAP, mail delegation, data import tool, migration product matrix, external sharing (truncated), general access, trust rules.

## Doubts and choices
- **Reference titles**: pages show "<article> | Gmail | Google Workspace Help" with a varying middle category; I used the bare article title for every reference.
- **SPF "single record"** (`spf-merge-and-dkim`): Google's SPF page says each domain needs its own SPF record but doesn't spell out that two records cause a permerror; that comes from RFC 7208 §3.2, not from a fetched page.
- **25 MB outgoing attachment limit** (`attach-large-video-drive`): taken from chapter 21 and common knowledge; the fetched attachment page (truncated) didn't show it.
- **Dual delivery Add more recipients** step was in the truncated part of the dual-delivery page; the action itself is confirmed on the content filtering page (up to 100 recipients).
- **Drive external-sharing sub-option wording** (warn before sharing outside) not confirmed verbatim (page truncated); options are paraphrased, not quoted.
- **Mail delegation sender options** paraphrased ("show only the account owner" / "owner and delegate"); exact label not quoted.
- **Advanced data import** for >1,000 Exchange Online users and Google Workspace Migrate's Exchange Online end "at the end of 2026" come from the migration product matrix; the hard question is dated "early 2027" so Migrate is clearly out.
- Avoided: content compliance predefined content match and metadata match as correct answers (edition-dependent; metadata match also has a message size attribute, so the size question asks for the cause of a rejection instead of the setting); quarantine "Drop message" option (not seen on the fetched part); trust rules in Business editions (Business Plus is used as the edition that lacks them, per the trust rules page's edition list).
- Chapter 22 (Gmail security/forwarding/migration/delegation) and the Drive chapters don't exist yet; only chapter 21 was read for consistency.
