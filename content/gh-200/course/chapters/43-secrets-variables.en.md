Workflows need two kinds of configuration: values that must stay hidden and values that anyone may read. GitHub stores the first as secrets and the second as configuration variables, both at organization, repository or environment level. Exam questions usually give the same name at two levels, a secret that arrives empty in a job, or a REST call that is refused.

<!-- section: secret-or-variable | objectives: 4.3.1 -->
## Secret, variable or env key

| | Secret | Configuration variable | `env` key |
| --- | --- | --- | --- |
| Defined in | Settings, GitHub CLI or REST API | Settings, GitHub CLI or REST API | The workflow file |
| Read with | `secrets.NAME` | `vars.NAME` | `env.NAME`, or `$NAME` in the shell |
| Shared by several workflows | Yes | Yes | No, one file only |
| Value readable afterwards | No, it can only be replaced | Yes | Yes, it is in the code |
| Hidden in the logs | Yes, on a best-effort basis | No | No |
| Typical content | Token, password, private key | Region, feature switch, runner label | Value used by one workflow |

Naming rules are the same for secrets and variables: letters, digits and underscores only, no digit at the start, no `GITHUB_` prefix. Names aren't case sensitive: GitHub stores them in uppercase, so `secrets.Deploy_Key` and `secrets.DEPLOY_KEY` are the same secret.

> **Exam trap.** A reference to a secret or variable that doesn't exist isn't an error. The expression returns an **empty string**, and the failure appears later, often as a refused sign-in.

<!-- section: levels-precedence | objectives: 4.3.1 -->
## Three levels and which value wins

| Level | Who creates it | Who can read it | Maximum secrets | Maximum variables |
| --- | --- | --- | --- | --- |
| Organization | Organization owners | Repositories allowed by the access policy: all, private only, or a selected list | 1,000 | 1,000 |
| Repository | People with write access (organization repository) | Every workflow of the repository | 100 | 500 |
| Environment | Repository administrators | Only jobs that declare this `environment` | 100 | 100 |

One secret or variable holds at most 48 KB. A workflow run reads at most 100 organization secrets: beyond that, the first 100 in alphabetical order. Organization and repository variables share a budget of 256 KB per run, which environment variables don't use.

**The lowest level wins**: environment, then repository, then organization. Example with a secret named `API_KEY` defined three times:

```yaml
on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: ./test.sh
        env:
          API_KEY: ${{ secrets.API_KEY }}   # repository value
  deploy:
    needs: test
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: ./deploy.sh
        env:
          API_KEY: ${{ secrets.API_KEY }}   # production value
```

The `test` job never sees the environment value, because it doesn't reference the environment. If the repository secret were deleted, `test` would receive the organization value, provided that the access policy includes this repository.

**When are they read?** Organization and repository secrets are read when the run is **queued**; environment secrets when the job that references the environment **starts**. Environment variables also become available only once the job starts, so don't base a job-level `if` or `runs-on` on them.

| Requirement | Answer |
| --- | --- |
| One registry password for forty repositories, rotated in one place | Organization secret with a selected list of repositories |
| Same workflow, different database password for staging and production | One name, one secret in each environment |
| Secret released only after a person approves | Environment secret plus required reviewers |
| Default build option for the company, that a team may change | Organization variable, overridden by a repository variable |

> **Exam trap.** On the GitHub Free plan, organization secrets and variables aren't accessible to private repositories, and environment secrets exist only in public repositories.

<!-- section: use-in-workflows | objectives: 4.3.2 -->
## Reading values in a workflow

A step or an action receives a secret only if the workflow hands it over, through `with` or `env`:

```yaml
jobs:
  publish:
    if: ${{ vars.PUBLISH_ENABLED == 'true' }}
    runs-on: ${{ vars.BUILD_RUNNER }}
    env:
      HAS_KEY: ${{ secrets.SIGNING_KEY != '' }}
    steps:
      - uses: actions/checkout@v6
      - name: Sign the package
        if: ${{ env.HAS_KEY == 'true' }}
        env:
          SIGNING_KEY: ${{ secrets.SIGNING_KEY }}
        run: ./sign.sh
      - name: Publish
        env:
          REGION: ${{ vars.REGION }}
        run: ./publish.sh --region "$REGION"
```

Three habits appear in this file:

- **`secrets` isn't available in `if`**, neither for a job nor for a step. Test the secret in a job-level `env` entry, then test `env` in the step. `vars` is available in both kinds of `if`, and in `runs-on`.
- The secret goes to the script through the **environment**, not as a command-line argument: the arguments of a process may be visible to other processes on the machine. If a command line can't be avoided, quote the variable (`"$SIGNING_KEY"`).
- Each step receives only what it needs. The publishing step doesn't get the signing key.

**Masking has limits.** The runner replaces the exact value of the secrets used in the job with `***`. A value that was encoded, cut or derived isn't recognized. Therefore:

- Don't store a JSON or YAML document as one secret; create one secret for each sensitive value.
- Register derived values with `echo "::add-mask::$TOKEN"` before anything can print them.
- If a secret reached a log, delete the log **and rotate the secret**.

For a binary file such as a certificate, store its Base64 form and decode it in the job. Base64 isn't encryption. For content above 48 KB, commit a file encrypted with `gpg` and keep only the passphrase as a secret; the decrypted content isn't masked.

<!-- section: cases-without-secrets | objectives: 4.3.2 -->
## Passing secrets on, and the runs that get none

| Situation | What the code receives |
| --- | --- |
| Composite action | The `secrets` context isn't available inside. Declare an input and pass the secret with `with` |
| JavaScript or Docker action | Only what you pass with `with` or `env`. The `GITHUB_TOKEN` is the exception: any action can read `github.token` |
| Reusable workflow | Nothing automatically. Pass secrets by name, or use `secrets: inherit` |
| Second reusable workflow called by the first | Nothing automatically either: each link of the chain must pass the secrets again |
| `pull_request` run from a fork | By default, no secret except a read-only `GITHUB_TOKEN` |
| Run started by Dependabot | No Actions secret: only the secrets stored for Dependabot |

Calling a reusable workflow:

```yaml
jobs:
  by-name:
    uses: example-org/pipelines/.github/workflows/deploy.yml@v2
    with:
      target: staging
    secrets:
      deploy-token: ${{ secrets.STAGING_TOKEN }}
  all-secrets:
    uses: example-org/pipelines/.github/workflows/deploy.yml@v2
    with:
      target: production
    secrets: inherit
```

- By name, the called workflow declares the secret under `on.workflow_call.secrets`. This is the least-privilege choice.
- `inherit` passes every secret that the caller can use. It works inside one organization, or between organizations of the same enterprise. The called workflow can then read secrets that it doesn't declare.
- `vars` in a reusable workflow holds the variables of the **caller's** repository, not those of the repository that stores the workflow.

**Environment secrets** need care. A job that uses `uses:` can't have an `environment` key. Put `environment: production` on the job **inside** the reusable workflow, and still pass the secret from the caller, by name or with `inherit`. The job then receives the environment's value. If the caller forgets to pass it, the value is empty and no error is shown; `required: true` in the declaration makes the run fail instead.

> **Exam trap.** People who can write to a repository can use all its repository secrets: they only have to edit a workflow. To protect a production credential, use an environment with required reviewers or branch rules, or replace it with OpenID Connect.

<!-- section: rest-api | objectives: 4.3.3 -->
## Managing them with the REST API

Secrets and variables have parallel endpoints, with two important differences: the encryption and the verb.

| Operation | Secret | Variable |
| --- | --- | --- |
| List | `GET .../actions/secrets`: names and dates, **never values** | `GET .../actions/variables`: names **and values** |
| Create | `PUT .../actions/secrets/{name}` (201) | `POST .../actions/variables` (201) |
| Update | The same `PUT` (204) | `PATCH .../actions/variables/{name}` (204) |
| Delete | `DELETE .../actions/secrets/{name}` | `DELETE .../actions/variables/{name}` |
| Encryption by the caller | Required | None, plain text |

The path starts with the level:

| Level | Prefix |
| --- | --- |
| Organization | `/orgs/{org}/actions/...` |
| Repository | `/repos/{owner}/{repo}/actions/...` |
| Environment | `/repos/{owner}/{repo}/environments/{environment_name}/...`, without `actions` |

To write a secret, follow this order:

1. **Get the public key** of the same level: `GET .../secrets/public-key`. The answer contains `key` (Base64) and `key_id`.
2. **Encrypt** the value with that key, using a libsodium **sealed box**, and encode the result in Base64.
3. **Send** `encrypted_value` and `key_id` with `PUT`.

```bash
REPO=example-org/web-shop
KEY=$(gh api "/repos/$REPO/actions/secrets/public-key" --jq .key)
KEY_ID=$(gh api "/repos/$REPO/actions/secrets/public-key" --jq .key_id)

# PyNaCl gives Python the libsodium sealed box; the value comes from DEPLOY_KEY
export KEY DEPLOY_KEY
ENCRYPTED=$(python3 - <<'PY'
import os
from base64 import b64encode
from nacl import encoding, public
key = public.PublicKey(os.environ["KEY"].encode(), encoding.Base64Encoder())
box = public.SealedBox(key)
print(b64encode(box.encrypt(os.environ["DEPLOY_KEY"].encode())).decode())
PY
)

gh api --method PUT "/repos/$REPO/actions/secrets/DEPLOY_KEY" \
  -f encrypted_value="$ENCRYPTED" -f key_id="$KEY_ID"
```

At organization level, the body also needs `visibility`: `all`, `private` or `selected`. With `selected`, add `selected_repository_ids`. The list can be changed later through `.../secrets/{name}/repositories`. Adding or removing one repository answers 409 if the visibility isn't `selected`.

With a classic personal access token, organization endpoints need the `admin:org` scope, and repository and environment endpoints the `repo` scope.

> **Exam trap.** Base64 alone isn't what the API expects. A value that is only encoded, or encrypted with the key of another repository, isn't valid. The key and its `key_id` must come from the level where the secret is written.

GitHub CLI does the three steps for you: it encrypts the value on your machine before sending it.

```bash
gh secret set DEPLOY_KEY < key.pem                              # repository
gh secret set DB_PASSWORD --env production                      # environment, asks for the value
gh secret set NPM_TOKEN --org example-org --repos web-shop,api  # organization, selected repositories
gh variable set REGION --body westeurope
gh secret list --env production                                 # names, not values
```

Without `--visibility` or `--repos`, an organization secret created with the CLI is available to private repositories only.

> **Exam tip.** "The script must read back the current value of a secret" has no solution: neither the interface, the CLI nor the API returns it. Keep the original in a vault, or use a variable if the value isn't sensitive.

<!-- section: key-points -->
## Key points

- Secrets for sensitive values, `vars` for shared settings, `env` for one workflow file.
- Same name at several levels: environment beats repository, repository beats organization.
- Environment values reach only the jobs that declare the environment, once its rules have passed.
- A missing secret is an empty string, not an error; `secrets` can't be used in `if`.
- Reusable workflows need secrets by name or `secrets: inherit`; composite actions need an input; forks and Dependabot get no Actions secret.
- REST: public key, sealed box, then `PUT` with `encrypted_value` and `key_id`. Variables: `POST` to create, `PATCH` to update, in plain text.
