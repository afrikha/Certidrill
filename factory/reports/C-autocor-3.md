# Report C-autocor-3 (COURSE, AUTOCOR, English only)

## Files written

- `content/autocor/course/chapters/22-gitlab-pipeline.en.md` (2.3.1), about 2,190 words
- `content/autocor/course/chapters/23-pipeline-failures.en.md` (2.2.1), about 2,200 words (at the upper limit)
- `content/autocor/course/chapters/24-cml-simulation.en.md` (2.4.1), about 1,950 words
- `content/autocor/course/chapters/25-docker-compose.en.md` (2.5.1), about 1,920 words

Checks: `npx tsx factory/check-cert.ts autocor 22-gitlab-pipeline 23-pipeline-failures 24-cml-simulation 25-docker-compose` gives 0 problems (all chapters: 0); `npm run content:validate -- --cert autocor --course --chapters ...` gives 0 problems. Extra checks in my scratch folder: every `yaml` block parses; the GitLab pipelines validate against GitLab's official `ci.json` schema (0 errors); the Compose file of chapter 25 is accepted by `docker compose config -q` (Compose v5.7.1); the Python block compiles; the Terraform block parses as HCL.

## Sources

docs.gitlab.com (CI/CD YAML reference, pipelines, artifacts, caching, variables, debugging, jobs), docs.docker.com (Compose file reference: services, networks, volumes, secrets, interpolation, build; CLI reference), developer.cisco.com and pubhub.devnetcloud.com (CML 2.11 user guide, release notes, pyATS/Easypy, Genie CLI), github.com/CiscoDevNet (cml-community topologies and node definitions, virl2-client, cmlutils, terraform-provider-cml2) through raw files, registry.terraform.io (CiscoDevNet/cml2 0.10.2 docs through the registry API), docs.ansible.com, developer.hashicorp.com. No links in the chapters.

## Doubts and unverified facts

1. **GitLab CE = Free tier.** Chapters use only keywords available in the Free tier; protected environments (Premium) are only mentioned as such.
2. **Job without `stage` when `stages` omits `test`** (chapter 22): inferred from the reference (a job without `stage` goes to `test`; `stage` only accepts defined stages); I did not find the exact error text, so no message is quoted.
3. **Runner's closing line `ERROR: Job failed: exit code N`**: not found verbatim on an accepted host, so chapter 23 describes it in words and the log exhibits stop before it.
4. **Ansible messages** (`[ERROR]: couldn't resolve module/action ...`, exit code 4 for `--syntax-check`, `Nothing to do. All requested collections are already installed...`) and **pip messages** (`ResolutionImpossible`, `Could not find a version that satisfies the requirement`) were checked by running ansible-core 2.22.1 and pip in scratch, not on an accepted documentation page (pip.pypa.io is not accepted). Older ansible-core versions print `ERROR!` instead of `[ERROR]:`; the chapter says the format is that of 2.22.
5. **Terraform `required_version` error**: the docs only say Terraform prints an error and exits; no message is quoted.
6. **pyATS exhibit** (chapter 23): the "Task Result Summary" layout comes from the pyATS getting-started page; task and test case names are fictional.
7. **CML topology `version: 0.3.2`**: from the CML 2.11 release notes (the official community sample still shows 0.1.0). The `cat8000v` node definition id, interface labels and slot numbering come from the cml-community node-definition file, not from the user guide.
8. **CML node states**: `DEFINED_ON_CORE`, `STARTED`, `STOPPED`, `BOOTED` from the Terraform provider docs; `STARTING` from the 2.11 release notes. The pubhub CML 2.11 pages carry a "2.7.0 documentation" header although they sit under the 2-11 path.
9. **virl2_client** behaviour (environment variables `VIRL2_URL`/`VIRL2_USER`/`VIRL2_PASS`/`CA_BUNDLE`, `start()` waiting by default, `remove()` requiring stop and wipe, "last 3 minor versions" check and its exact `InitializationError` text, Python 3.11+) was read in the installed 2.11.0 package source and README, not only in the user guide.
10. **cmlutils** options (`--provision`, `--force`, `--no-confirm`, `ansible_group=` tags) were read in the installed package source.
11. **Docker Compose**: no Postgres data volume in the example, because the image's data path is not documented on an accepted host. The `_FILE` convention of official images is described as such, without quoting image docs. Error messages (`refers to undefined network/volume`, `depends on undefined service`, the `version` obsolete warning) were reproduced with Compose v5.7.1.
12. **Ansible `network_cli` SSH library** (chapter 23): the requirement (`ansible-pylibssh` or `paramiko`) comes from the ansible.netcommon docs; the exact error text is not quoted.

## Deviations

- None from the brief. Chapter 23 is at the 2,200-word maximum; a future edit that adds text there should trim elsewhere.
- I used no links (optional in the brief).
