# C-autocor-2 — report (course, 350-901 AUTOCOR v2.0)

Date: 2026-12-22. Chapters written (English only, no `.fr.md`):

- `content/autocor/course/chapters/14-python-configuration.en.md` (1.4.1), 1,730 words
- `content/autocor/course/chapters/15-automation-approach.en.md` (1.5.1), 1,594 words
- `content/autocor/course/chapters/16-rest-api-consumption.en.md` (1.6.1), 1,820 words
- `content/autocor/course/chapters/21-git-operations.en.md` (2.1.1–2.1.5), 1,981 words

(Word counts skip tokens with no letter or digit, such as table pipes; `wc -w` gives 1,897 / 1,778 / 2,034 / 2,244.)

## Checks

- `npx tsx factory/check-cert.ts autocor 14-python-configuration 15-automation-approach 16-rest-api-consumption 21-git-operations`: 0 problems for these chapters (12 left in the whole course, all from chapters other agents have not written yet).
- `npm run -s content:validate -- --cert autocor --course --chapters …`: 0 problems.
- Each `python` block compiled with `python3 -m py_compile` (in the scratch folder).
- Git behaviours and outputs come from throw-away repositories in the scratch folder (Git 2.43.0): squash conflict, `git merge --abort`/`--continue` failing after a squash ("MERGE_HEAD missing"), `git reset --merge`, `git branch -d` refusing after a squash, cherry-pick conflict output and `git status`, revert message, revert of a merge without `-m`, reset modes, detached HEAD message.
- SDK signatures checked against the installed packages in a scratch venv: `ncclient`, `meraki` 4.7.0, `dnacentersdk` 2.11.5.

## Sources fetched (for course.yaml references, which I did not edit)

- git-scm.com: `docs/git-merge`, `docs/gitmergeconflicts`, `docs/git-cherry-pick`, `docs/git-reset`, `docs/git-checkout`, `docs/git-revert`, `docs/git` ("Reset, restore and revert").
- IOS XE 17.18.x Programmability Configuration Guide: `netconf_protocol.html`, `restconf_protocol.html`.
- ncclient.readthedocs.io: index, `manager.html`, `transport.html`, `operations.html`.
- developer.cisco.com: Catalyst Center 3.1.6 `authentication/`, `get-device-list/`; SD-WAN Manager 26.2 `authentication/`; Meraki `api-v1/authorization/`, `pagination/`, `rate-limit/`, `update-device-switch-port/`, `update-network-switch-access-control-lists/`.
- dnacentersdk.readthedocs.io `api/quickstart.html`; github.com/meraki/dashboard-api-python (README, `meraki/config.py`, `meraki/__init__.py`).
- requests.readthedocs.io `user/advanced/`.
- RFC 6585, 6749, 6750, 7951, 8040, 8343, 9110 (www.rfc-editor.org).
- developer.hashicorp.com `terraform/intro`; docs.ansible.com `getting_started/introduction.html`.
- www.cisco.com Workflows pages: `…/workflows/network-auto-cloud-workflows-faq.html`, `…/workflows/agentic-workflows-ds.html`.

## Doubts and deviations

1. **urllib3 `Retry` defaults** (chapter 16: `respect_retry_after_header=True`, default `allowed_methods` without POST and PATCH) come from the installed urllib3 2.7.0 (`inspect.signature`), not from a documentation page: `urllib3.readthedocs.io` is not an accepted cisco host. The requests page fetched shows the `Retry` example but not the defaults. Add the host to `lib/vendors.ts` before using it as a reference, or have the FIX pass drop the sentence.
2. **ncclient `commit(timeout=…)` must be a string**: from the library source (it is written as the element text). The docs only say "timeout in seconds".
3. **Squash conflict cancel**: `git merge --abort` fails after `git merge --squash` hits a conflict (no `MERGE_HEAD`), so the chapter says to use `git reset --merge`. Tested on Git 2.43 only. It agrees with the git-merge page (`--abort` is equivalent to `reset --merge` "when MERGE_HEAD is present"; `--squash` does not record it).
4. **`cherry-pick -x` after a conflict**: the git-cherry-pick page says the line is added "only for cherry picks without conflicts", but Git 2.43 added it after a resolved conflict. The chapter does not teach this point, and no question should depend on it.
5. **IOS XE native YANG paths for VLAN, OSPF and ACL**: none of the Cisco pages fetched gives them (the RESTCONF chapter of the 17.18 guide covers only logging, hostname and interface URIs). Chapter 14 uses the standard `ietf-interfaces` model, plus Meraki for VLANs and ACLs and Catalyst Center for asset data. For native payloads it sends the reader to the YANG model the question gives, to `show running-config | format restconf-json` or to YANG Suite. Chapters 13 and 27 will need a verified source for those paths.
6. **dnacentersdk token renewal on 401**: found in the library source (`restsession.py`), not in the docs, so the chapter says only that the SDK "obtains the token for you" and waits on rate limits (`wait_on_rate_limit=True`, documented).
7. **SD-WAN Manager JWT refresh-token lifetime**: the 26.2 page's sentence ("one day multiplied by the duration of the access token") is ambiguous, so it is not taught. The page doesn't give the HTTP status of a failed session login either, so the chapter says only that the body is an HTML login page.
8. **Catalyst Center asynchronous task API** (`taskId`, polling): the 3.1.6 asynchronous-operations page redirected to the DevNet home page. Not covered.
9. **Low code/no code product name**: the cisco.com pages are titled "Cisco Agentic Workflows", and their text says "Workflows". Chapter 15 writes "Cisco Agentic Workflows ("Workflows" in its documentation)". The FAQ and the data sheet list slightly different integrations: the chapter combines them and names the source of each. No answer should depend on a single adapter.
10. **Meraki `perPage` range** for the organization devices list (3–5,000, default 1,000) comes from the SDK docstring, which is generated from the API specification. It was not read on a developer.cisco.com page.
11. Meraki ACL `dstPort` and `vlan` are written as strings (`"22"`, `"30"`), since the page allows `"any"` as a value. The fetched sample didn't show the JSON type.
12. **Chapter 21 length**: the full draft (2,819 `wc` words) was cut to fit the 2,200-word limit. The `--keep` reset mode, the cherry-pick `-e`/`--ff` options and some decision rows were dropped. Nothing objective-critical was removed.
