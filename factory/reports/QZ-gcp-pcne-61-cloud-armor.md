# QZ-gcp-pcne-61-cloud-armor — end-of-chapter quiz (2026-12-01)

## Result
- File: `content/gcp-pcne/quizzes/61-cloud-armor.yaml`, 10 questions, English only, `status: draft`.
- Objectives: 6.1.1 (q1, q7), 6.1.2 (q3, q6), 6.1.3 (q8), 6.1.4 (q4, q9), 6.1.5 (q5), 6.1.6 (q2, q10). Difficulty 1,1,2,2,2 then 3 ×5. Types: 8 single, 2 multi (q7, q10).
- `npx tsx factory/check-quiz.ts gcp-pcne 61-cloud-armor`: 0 problem(s), 0 warning(s).
- Not in the mock exam: read the 24 `gcppcne-6a-*` questions of 6.1.x; the quiz tests other decisions (default rule facts, Annual-only features, LFI rule, `XFF_IP` key, 302 redirect, request field exclusion vs signature opt-out, edge + backend policies together with a backend bucket, byte-offset user-defined fields, rate-based ban with ban threshold vs two stacked rules, Threat Intelligence exclusion argument vs rule order).

## Verified with WebFetch (docs.cloud.google.com, 2026-12-01) — all references are these pages
Security policy overview (default rule INT-MAX, modifiable not deletable; edge-only on backend buckets; edge before cache; coexistence); Tune preconfigured WAF rules (field exclusions for headers, cookies, query params, URIs, bodies; targets; opt-out; sensitivity; `lfi-v422-stable`); Rate limiting overview (ban threshold optional and its effect, conform = allow, `XFF_IP` and fallback, ban → throttle not allowed); Bot management overview (302 redirect, decoration on allow); Apply Google Threat Intelligence (3-argument syntax, feeds incl. `iplist-public-clouds-*`, Enterprise, allow/deny/throttle); Configure network edge security policies (user-defined fields base/offset/size ≤ 4/mask, Enterprise required); Cloud Armor Enterprise overview (Annual-only DDoS response support and bill protection). gcloud flags checked with local `gcloud --help` (`--ban-threshold-count`, `--enforce-on-key-configs`, `--redirect-type` default external-302, `rules add-preconfig-waf-exclusion`).

## Doubts / unverified
- q9: that a request conforming to a throttle rule ends evaluation is inferred ("allowed through the security policy and permitted to reach its destination").
- q5: the type name `EXTERNAL_302` comes from the gcloud help (`external-302`); the bot page calls it "Redirect (302)".
- q8: the network edge page says policies attach to the passthrough NLB backend service or a VM interface; the chapter's `network-edge-security-services` model was not re-checked (the question avoids the attachment mechanics).

## Chapter issues (61-cloud-armor.en.md)
- WAF sensitivity: the tuning page allows sensitivity **0 to 4** (0 = opt-in mode, where you list the signatures to enable); the chapter says 1 to 4 only.
- Request field exclusions can also target request bodies (tuning page); the chapter's workflow mentions field exclusion in general terms only — fine, but the gcloud `add-preconfig-waf-exclusion` flags shown by the local CLI cover cookies, headers, query params and URIs.
- Security policy overview states the default rule's default action is deny (modifiable to allow); the chapter doesn't state the default — consider adding it.
- Edge policies: the overview lists only allow/deny actions, consistent with the chapter.
