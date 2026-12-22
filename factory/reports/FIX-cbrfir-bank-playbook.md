# FIX-cbrfir-bank-playbook — correction pass, domain `playbook` (2026-12-22)

102 files read, 16 changed. `content:validate`: 0 problem(s), 0 warning(s) for the 102 files.
Correct answer = longest option: batch 5a 3 of 31 (9 %), batch 5b 8 of 44 (18 %). Nothing to rebalance.

## Changed files

Near-duplicates of another domain (same decision), rewritten here with the same id, objective, type and difficulty:
- `cbrfir-5a-g-lessons-timing` (was `3b-pia-share-lesson-early`): now which small incident deserves more than a limited post-incident analysis. NIST SP 800-61 Rev. 2, §3.4.1: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- `cbrfir-5a-p-no-answer` (was `3b-pia-escalation-silence`): now a playbook that does not record the permission a step needs. https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp02.html, https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10-bp03.html
- `cbrfir-5b-ep-detection-cache` (was `3d-cap-se-detection-cache`): now reading a trajectory that shows one execution of a clean file (7-day cache before a new event). https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf (Device Trajectory)
- `cbrfir-5b-ep-isolated-collection` (was `3c-isolation-evidence-server`): now the limit of the allow list (no port numbers). Same guide (IP Isolation Allow Lists)
- `cbrfir-5b-ep-low-prevalence` (was `4b-file-unknown-hash`): now why the Analyze button of the Prevalence page is missing. Same guide (Low Prevalence Executables)
- `cbrfir-5b-rep-password-archive` (was `4b-file-encrypted-archive`): now the PCAP of the analysis for an IDS signature. Same guide (Threat Analysis)
- `cbrfir-5b-ti-ttp-without-ioc` (was `3c-ttp-report-sector`): now which record matches the behavior described by the attack pattern. https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html, https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4698

Facts and wording:
- `cbrfir-5a-p-rate-limit`: exhibit now 11 isolations for a limit of 10, because the guide stops isolations when their number "is greater than the limit"; the added comment in the exhibit is gone. Secure Endpoint User Guide (Endpoint Isolation Automated Action)
- `cbrfir-5b-ti-granular-marking`: correct option now "The name and the description, but not the pattern"; `pattern` is a required property, so an indicator without it is not a valid object. STIX 2.1

References (pages with the "historical reference only" banner replaced by the current Well-Architected Framework):
- `cbrfir-5a-p-vague-entries`, `cbrfir-5a-p-missing-items`, `cbrfir-5a-p-trigger-wording`, `cbrfir-5a-p-phishing-order`: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10-bp03.html
- `cbrfir-5a-p-comm-channel`: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10-bp02.html
- `cbrfir-5a-p-unknown-verdict`: https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp02.html
- `cbrfir-5b-rep-fmc-missing-score`: full page title. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html

## Doubts of the writers, settled on the sources

- STIX: qualifier scope (`FOLLOWEDBY … REPEATS 5 TIMES` = 1 + 5), AND between brackets on different observations, sighting count 0, permanent revocation, TLP:GREEN and TLP:RED ids: confirmed. TAXII: 403 or 404 without the right to read, `added_after` unrelated to STIX dates: confirmed.
- CACAO: timeout in milliseconds, failure without `on_failure` goes to `workflow_exception`, a parallel step waits for all branches: confirmed.
- Orbital: an offline device is not queried by an immediate query, and a scheduled query is queued: confirmed. Orbital cannot be enabled during isolation: confirmed.
- Secure Malware Analytics: samples that are not Private are visible to other organizations: confirmed.

## Not confirmed / left as is

- Neighbours kept, because the deciding fact differs: `5b-ep-signed-tool-block` and `3c-vulnerable-app-block` (signed file refused by one list, against no quarantine wanted); `5b-rep-unresolved-domain`, `5b-rep-low-score-doubt` and `1a-anti-sandbox-inconclusive`; `5b-rep-wrong-os-image` and `4a-af-geo-language-check`; `5a-g-provider-authority` and `3b-pia-approval-delay`; `5b-rep-private-sample` and `3c-confidential-sample`.
- Three ids no longer describe their question: `5a-g-lessons-timing`, `5a-p-no-answer`, `5b-rep-password-archive` (ids must not change).
- The quizzes were not compared with the seven rewritten questions (they were being written).
- Orbital on an isolated host where it is already enabled: no source; no question depends on it.
- Steps to automate, order of a phishing playbook, first host to isolate: judgment; the stem gives the rule or the data that decides.
- Exhibits of consoles and reports remain arrangements of documented fields with invented values.
- The STIX, TAXII, CACAO, NIST and Secure Endpoint texts were read in the copies downloaded today by the writers, not downloaded again.

## For the other certifications

The Well-Architected Framework has new addresses and numbers: SEC10-BP02 plans, SEC10-BP03 playbooks, SEC10-BP04 simulations, SEC10-BP05 learning, OPS05-BP02 playbooks (`https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10-bp03.html` and so on). They have no banner. The playbook pages of the AWS Security Incident Response User Guide still appear in search results, but they redirect to the home page of the guide: do not cite them.

## Chapter to complete / correct

Chapter `51-incident-response-playbooks`:
- After "Neither NIST revision prints a mandatory list of playbook elements.": AWS publishes one (scenario and goal, prerequisites, stakeholders and contacts, steps by phase, expected outcome). https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10-bp03.html (replaces the address given in Q-cbrfir-5a)
- Row "Inputs and tools | Which logs, console, account and access are needed, and are they available?": add that the permissions are granted and tested in advance. https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp02.html
- Row "Improve | Feed lessons learned back into plans, controls and detection": add that small incidents need a limited analysis, except those with a new attack method of widespread concern (Rev. 2, §3.4.1). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf

Chapter `52-malware-report-endpoint-scans` (Secure Endpoint User Guide, https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf):
- "Endpoint isolation blocks all network traffic except with the Cisco cloud and the addresses in the isolation allow list, so you can still query the host.": add that the list takes addresses without port numbers, and that Orbital cannot be enabled during the isolation.
- Section `endpoint-file-decision`, trajectory table: add that a clean file triggers no new event for 7 days (1 hour for unknown and malicious files), so one event does not prove one execution; and that the Analyze button of the Prevalence page needs the File Repository and an administrator account.

The other additions listed in Q-cbrfir-5a and Q-cbrfir-5b remain valid.
