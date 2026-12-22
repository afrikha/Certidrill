# A-autocor — report (architect, 350-901 AUTOCOR v2.0)

Date: 2026-12-22. Sources: `factory/sources/cisco/350-901-v2.0.txt` (used verbatim, page footers ignored) and `factory/reports/R-cisco-11.md`; nothing was refetched.

## Files written

- `content/autocor/objectives.yaml`
- `content/autocor/blueprint.yaml`
- `content/autocor/course/course.yaml`
- `factory/plans/autocor.json`
- `factory/profiles/autocor.md` (499 words by `wc -w`)
- this report

## Counts

- 4 domains: `automation` 0.30, `iac` 0.30, `operations` 0.20, `ai` 0.20; titles verbatim ("Network Automation", "Infrastructure as Code", "Operations", "AI in Automation").
- 24 groups (the 24 topics), 28 objectives: 1.x 6; 2.x 11 (2.1.1–2.1.5 for the five Git operations, 2.2.1–2.7.1); 3.x 6; 4.x 5.
- 24 chapters: `00-getting-started` + 23 (automation 6, iac 7, operations 5, ai 5). Every objective in exactly one chapter, chapter objectives always in the chapter's module domain (checked by script).
- `bankTotal` 1103; `maxPerObjective` 7 = ceil(105 × 0.30 / 6) + 1 (automation; iac 4, operations 5, ai 6).

## Checks

- `npx tsx factory/check-cert.ts autocor`: `referential OK: autocor v350-901 AUTOCOR v2.0, 4 domains, 28 objectives`; 52 course problems, all expected (24 missing chapter files + 28 objectives covered by no section yet).
- `npm run -s content:validate -- --cert autocor`: 52 problems, the same expected ones; nothing on blueprint or objectives; no unknown code or host reported.

## Decisions and deviations

- **2.3 objective text**: `Construct a GitLab CE CI/CD pipeline … including stages for: build; prevalidation; deploy; post-validation` (stages appended verbatim, separated by semicolons, as `ccna-auto` 1.8.1 does). The 2.3 group title is the topic text verbatim and therefore ends with "stages for:" (same as `ccna-auto` 3.9).
- **2.1 objective texts**: `Use version control operations with Git: <item>` with the item exactly as printed, so 2.1.1 keeps the capital "Merge" and 2.1.2–2.1.5 the lowercase `git …`.
- **Chapter order 2.3 before 2.2**: `22-gitlab-pipeline` (2.3.1, construction) comes before `23-pipeline-failures` (2.2.1, diagnosis), since diagnosing needs the `.gitlab-ci.yml` syntax first (SCOR did the same with 6.7 and 3.6). Said in the course.yaml header.
- **3.1 + 3.2 merged** (`31-telemetry-logging`), as the task allows; all other topics have a chapter of their own (no split needed). 4.3 and 4.4 have full chapters.
- **Minutes**: `00-getting-started` has 10 minutes, as in every model (SCOR, DCCOR, ENSDWI); the task's 15–25 range is applied to the 23 real chapters (15, 20 or 25; 25 for 11, 12, 13, 14, 16, 22, 31, 43, 44).
- **Level titles** (new, not used in any other blueprint, checked by grep): Playbook dry-runner, Inventory curator, State file guardian, RESTCONF patcher, Cherry-pick surgeon, Pipeline stage author, Telemetry subscriber, Change validator, MCP tool builder, Automation core professional.
- Blueprint body generated from `content/scor/blueprint.yaml`: only code, title, version, maxPerObjective (and its comment), level titles and domains differ (checked by diff); passScore, maxScore, scoring, typeMix, difficultyMix, structure, readiness and progression are SCOR's.
- Specialist name: R-cisco-11 notes two spellings; the blueprint header uses the exam page's "Cisco Certified Automation Specialist – Core" and cites the certification page's form.

## Points for the chapter writers (put in course.yaml header and profile)

- Domain 4 vendor-neutral: model name from configuration (`os.environ["LLM_MODEL"]`), no hard-coded commercial model identifier, no answer depending on one AI vendor; defensive security only.
- Versions: IOS XE 17.18.x, Catalyst Center API 3.1.6, SD-WAN Manager API 26.2, Meraki Dashboard API v1, CML 2.11.
- The PDF writes "Cisco SD-WAN"; current name Cisco Catalyst SD-WAN.

## Documentation hosts

Already accepted for cisco in `lib/vendors.ts` (read, not edited): modelcontextprotocol.io, gofastmcp.com, registry.terraform.io (`/providers/ciscodevnet/`), github.com `/modelcontextprotocol/python-sdk`, `/ciscodevnet/`, docs.gitlab.com, git-scm.com, docs.docker.com, docs.ansible.com, developer.hashicorp.com, pubhub.devnetcloud.com, docs.python.org, www.rfc-editor.org, genai.owasp.org, owasp.org.

Not listed for cisco (grep of `lib/vendors.ts`, not fetched); chapters 26, 31 and 34 may want one of them for a reference:
- 2.6 source of truth: NetBox and Nautobot documentation hosts (e.g. `docs.netbox.dev`, `docs.nautobot.com`), unless chapter 26 stays product-neutral.
- 3.1 telemetry collectors: InfluxData (Telegraf) documentation (`docs.influxdata.com`); gNMI specification (OpenConfig, `openconfig.net` or a github.com `/openconfig/` path).
- 3.5 ACME: RFC 8555 on www.rfc-editor.org is enough; `letsencrypt.org` only if a client example is wanted.
- 1.6 OpenAPI: `spec.openapis.org` (optional, R-cisco-11 §4).

## Doubts

- Question count 95–105 is a hypothesis (not published), as stated in the blueprint header.
- The R-cisco-11 learning matrix lists DEVCOR-only rows under domain 1; ignored (the PDF is the reference).
