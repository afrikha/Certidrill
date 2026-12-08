# C-ccna-auto-1 — course chapters 00, 11, 12, 13 (CCNA Automation, English only)

Files written:
- `content/ccna-auto/course/chapters/00-getting-started.en.md` (no objectives, intro module)
- `content/ccna-auto/course/chapters/11-data-formats.en.md` (1.1.1, 1.2.1)
- `content/ccna-auto/course/chapters/12-development-methods-design.en.md` (1.3.1, 1.4.1, 1.5.1, 1.6.1)
- `content/ccna-auto/course/chapters/13-version-control-git.en.md` (1.7.1, 1.8.1)

Checks: `npx tsx factory/check-cert.ts ccna-auto 00-getting-started 11-data-formats 12-development-methods-design 13-version-control-git` → 0 problems for these chapters; `npm run content:validate -- --cert ccna-auto --course --chapters ...` → 0 problem(s). Prose length without code: 00 ≈ 1,500 words, 11 ≈ 2,060, 12 ≈ 1,990, 13 ≈ 1,780.

## How facts were verified

- Pages fetched on 2026-12-08: docs.python.org `json` (signatures, conversion tables, duplicate keys, `ensure_ascii`/`indent`/`sort_keys` defaults, `JSONDecodeError` subclass of `ValueError`); pyyaml.org PyYAMLDocumentation (`safe_load`, `load` warnings, `safe_dump`, tag → type table); git-scm.com Pro Git "Recording Changes" (`git diff` vs `--staged`/`--cached`, `git add` snapshot, `commit -a`, `rm`, `rm --cached`, `mv`, `.gitignore`), `git-merge` (conflict markers, fast-forward, `--no-ff`, `--ff-only`, `--abort`, `--continue`, resolution steps), `git-pull`, `git-clone`, `git-diff` (all forms, `..` and `...`).
- Python behaviours were run locally (Python 3.13, PyYAML 6.0.3, xmltodict 0.13.0) in the scratch folder: YAML 1.1 implicit typing in PyYAML (`yes`/`on` → True, `010` → 8, `1.10` → 1.1, dates), `yaml.load` without `Loader` → `TypeError`, tab indentation → `ScannerError`, `yaml.dump` sorts keys by default, ElementTree `find`/`findall`/namespaces, xmltodict `@` attributes, single element vs list, `force_list`, all values strings. Every Python snippet of chapters 11 and 12 was executed and its printed output matches the comments.
- The unified diff hunk header in chapter 13 was computed with `diff -u` (no git command was run).
- Exam facts in chapter 00 come from `factory/reports/R-cisco-5.md` §4 and `content/ccna-auto/blueprint.yaml`; product names from the profile's last bullet.

## Doubts and deviations

1. **xmltodict** is a third-party library whose documentation lives on GitHub/PyPI, hosts not accepted by `lib/vendors.ts`. Its behaviour in chapter 11 was verified by running it, not on an accepted documentation page; no link to it is given.
2. **`git pull` default**: the current git-pull page says `--ff-only` is the default when no reconciliation method is configured (recent Git refuses divergent histories). The exam and most training material still teach "pull = fetch + merge". Chapter 13 teaches fetch + merge (or rebase) and mentions that recent Git asks you to choose with `--no-rebase` or `--rebase`. A question writer should not make "pull fails on divergent branches" a correct answer without that nuance.
3. **Lean principles**: the seven Poppendieck principles and the seven wastes are given from the 2003 book's well-known list; no accepted host publishes them. Agile values quoted from the Agile Manifesto (agilemanifesto.org, not an accepted host). Scrum facts (Sprint of one month or less, 15-minute Daily Scrum, Developers) follow the 2020 Scrum Guide, also not an accepted host. These are stable, widely published facts; I kept them because objective 1.4.1 requires them.
4. **Chapter 00, product-name table**: VIRL → Cisco Modeling Labs and Webex Teams → Webex are not in the profile's list; both are long-standing renames, but they were not re-fetched today.
5. **Chapter 00 confusing pairs** cover topics of other chapters (HTTP codes, Docker `CMD`/`ENTRYPOINT`, NETCONF port 830, XSS/CSRF, Catalyst Center `X-Auth-Token`, Meraki API key, Webex bearer token): taken from the profile's "classic traps"; the authors of those chapters should keep the same wording.
6. **Languages**: chapter 00 says "English and Japanese on the exam page (Certidrill: English only)", following the conflict noted in R-cisco-5 (certification page says English only).
7. The getting-started chapter has no `key-points` section, as in the two models (az-900 and ccna 00-getting-started).
