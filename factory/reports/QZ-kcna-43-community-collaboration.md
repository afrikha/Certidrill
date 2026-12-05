# QZ-kcna-43-community-collaboration — report

File: `content/kcna/quizzes/43-community-collaboration.yaml` (10 `single`, objectives 4.3.1–4.3.5). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
github.com/cncf/foundation charter.md; github.com/cncf/toc process/README.md and graduation application template; cncf.io blog "10 Years in Cloud Native: TOC Restructures Technical Groups"; kubernetes.io Releases, API Overview, Glossary, Roles and responsibilities (SIG Docs); github.com/kubernetes/sig-release release_phases.md. (github.com/kubernetes/community community-membership.md failed to load.)

## Doubts / not verified verbatim
- Q1: the charter says existing projects keep running through their own technical governance and are "lightly" subject to the TOC; it does not literally say the TOC does not run day-to-day work (the chapter does).
- Q3: "upgrade one minor version at a time" in the explanation is general knowledge (version skew policy page not fetched).
- Q5 is based on the SIG Docs procedure (OWNERS_ALIASES in kubernetes/website); other repositories use OWNERS files in the same way.
- Q10: the exception must be requested within three days of the freeze (release_phases.md); the detail of who approves it was left out of the options.

## Chapter issues (not edited)
- 4.3.3: the chapter says "since v1.24 new beta APIs are not enabled by default". The API Overview page states that built-in beta API versions are disabled by default except those introduced before Kubernetes 1.22. Consider aligning the wording (the policy took effect in 1.24 for APIs introduced from 1.22 on).
- 4.3.4: the chapter's persona list (application developer, DevOps, SRE, platform engineer, security engineer, cloud architect) differs from the Kubernetes glossary terms (application architect, cluster architect, cluster operator); bank question on "Cluster architect" relies on the glossary. Not wrong, but worth a sentence in the chapter.
- 4.3.2: the chapter lists the graduation criteria correctly (OpenSSF passing badge, third-party security review, maintainers from two organizations); it could add that the silver/gold badges are only suggested.
