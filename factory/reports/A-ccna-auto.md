# A-ccna-auto — architect report (2026-12-08)

Cisco Certified Network Associate Automation (CCNA Automation), exam 200-901 CCNAAUTO v1.1, code `ccna-auto`, English only.

## Files written

- `content/ccna-auto/objectives.yaml`: 6 domains, 61 groups (the numbered topics), **65 objectives**.
- `content/ccna-auto/blueprint.yaml`: blueprint version `200-901 CCNAAUTO v1.1`, 120 min, 95–105 questions, pass 80/100, all-or-nothing scoring, typeMix single 0.68–0.78 / multi 0.14–0.20 / dragdrop 0.05–0.09 / ordering 0.02–0.05, difficulty 0.3/0.5/0.2, no case study or series, `maxPerObjective: 4`, readiness and progression copied from `content/ccna/blueprint.yaml`, 10 new level titles.
- `content/ccna-auto/course/course.yaml`: 7 modules (`intro` + 6 domains), **26 chapters** (`00-getting-started` + 25), `11-data-formats` free, all draft, `references: []`.
- `factory/plans/ccna-auto.json`: `level: associate`, `bankTotal: 1103` (= ceil(105 × 10 × 1.05)), each of the 65 objectives in exactly one chapter.
- `factory/profiles/ccna-auto.md` (449 words).

## Checks

- `npx tsx factory/check-cert.ts ccna-auto`: `referential OK: ccna-auto v200-901 CCNAAUTO v1.1, 6 domains, 65 objectives`; 91 course problems, all expected (26 chapter files missing + 65 objectives covered by no section).
- `npm run -s content:validate -- --cert ccna-auto`: 91 problems, the same expected course problems only; no blueprint or objectives problem. The validator did not complain about vendor Cisco for this code.

## Decisions and unusual points

- **Domain codes**: `software`, `apis`, `platforms`, `deployment`, `automation`, `network`.
- **1.8 Git operations kept as one objective (1.8.1)**: the topic lists seven short terms (1.8.a Clone … 1.8.g diff), more than six, so per the task rule they form ONE objective (topic text + list, separated by semicolons). This is why the count is 65 and not 71 (R-cisco-5 counts 61 topics + 13 lettered sub-items). The other lettered sub-items are split: 3.9.a–c -> 3.9.1–3.9.3, 4.3.a–c -> 4.3.1–4.3.3. Question writers should spread 1.8.1 across the seven operations.
- **Group title of 3.9** keeps the trailing colon of the official text ("…such as these:").
- **maxPerObjective 4** = ceil(105 × 0.20 / 9 objectives of `apis`) + 1 (domain 5, also 20 %, gives 3 with 14 objectives).
- **Chapter merges** (listed in the course.yaml header): 1.3–1.6 in one chapter (descriptive topics); 3.9.a/3.9.c placed with 3.2 (network platforms) and 3.9.b with 3.4 (Webex), so 3.9 is split across two chapters; 4.9 (firewalls, DNS, load balancers, reverse proxy) placed with deployment models (4.1–4.3); 4.11 (Bash commands) with Docker (4.6, 4.7) as "local developer environment"; 4.5 (unit test) with CI/CD and DevOps. Domain 2 has 3 chapters despite its 20 % weight, to stay within 26 chapters; each holds three related topics.
- **Code fences** for writers: `python`, `json`, `yaml`, `bash`, `text` (XML, YANG, NETCONF, Dockerfile, unified diff, IOS XE output); no `xml` fence exists in `lib/content/course.ts`.
- **Level titles**: Hello-world coder, JSON parser, Git committer, API caller, Token bearer, Webhook listener, YANG reader, Container builder, Pipeline runner, Network automator.

## Doubts

- **Languages**: exam page English + Japanese, certification page English only (R-cisco-5). No French either way: English only.
- **Question count 95–105**: Certidrill hypothesis (not published), noted in the blueprint header.
- **Names bullet of the profile**: no page was refetched for it (fetch budget). Catalyst Center and CCNA Automation come from BRIEF-CISCO / R-cisco-5; the security renames (Cisco XDR replacing SecureX, Secure Endpoint ex-AMP for Endpoints, Secure Malware Analytics ex-Threat Grid, Secure Firewall for Firepower) and SD-WAN Manager ex-vManage are long-standing renames but should be confirmed by the course writers on cisco.com. **Cisco Secure Connect** (named in topic 3.5) may be end-of-sale or renamed: not verified, left out of the names bullet; check before writing 34-compute-security-platforms.
- `lib/vendors.ts`: `cisco.catalogOrder` lists only `ccna`; `ccna-auto` will need adding there when it is published (not edited, `lib/` is out of scope).

## Documentation hosts not in `lib/vendors.ts` (cisco)

Needed for this exam's references (BRIEF-CISCO "Additional sources" and the topics):

- `docs.python.org` (json, xml.etree, unittest, modules/classes)
- `requests.readthedocs.io` (Python `requests` library, topic 2.9)
- `pyyaml.org` (YAML parsing in Python, topic 1.2) — optional, `docs.python.org` does not cover YAML
- `git-scm.com` (Git, topics 1.7, 1.8, 5.12)
- `docs.docker.com` (topics 4.6, 4.7)
- `owasp.org` and `cheatsheetseries.owasp.org` (topic 4.10, 4.8)
- `www.gnu.org` (Bash manual, topics 4.11, 5.9)
- `developer.webex.com` (Webex REST API, topics 3.4, 3.9.b; the Webex developer docs are not on developer.cisco.com)
- `intersight.com` (Intersight API reference, topic 3.3) — if developer.cisco.com pages are not enough
- `pubhub.devnetcloud.com` (older Cisco API docs, e.g. Catalyst Center / ACI references) — only if needed
- `www.yaml.org` / `yaml.org` and `www.w3.org` (YAML and XML specifications, topic 1.1) — optional; JSON is RFC 8259 on `www.rfc-editor.org` (already listed)
