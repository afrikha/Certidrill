Expressions decide whether a job runs, which runner it gets and what a script receives. Most questions here come down to three checks: which context holds the value, whether that context exists at this key, and whether GitHub or the shell resolves it.

<!-- section: contexts | objectives: 1.2.8 -->
## Picking the right context

A context is an object that you read inside an expression, as `github.ref` or `github['ref']`.

| You need | Context | Detail to remember |
| --- | --- | --- |
| Event, branch, commit, actor, run number | `github` | `github.event` is the whole webhook payload |
| A variable set with `env:` in the workflow | `env` | Doesn't contain default variables such as `GITHUB_REF` |
| A configuration variable from the organization, repository or environment settings | `vars` | Not secret, never masked by default |
| A secret, including `GITHUB_TOKEN` | `secrets` | An unset secret gives an empty string, not an error |
| An input of `workflow_dispatch` or `workflow_call` | `inputs` | Keeps Booleans; `github.event.inputs` holds only strings |
| The output or result of an earlier job | `needs` | Only for jobs listed directly in `needs:` |
| The output or result of an earlier step in the same job | `steps` | The step must have an `id` |
| The current combination of a matrix | `matrix` | `strategy` gives `job-index` and `job-total` |
| The operating system, temporary folder or debug flag | `runner` | Exists only once a runner has the job |
| The status, services or container of the current job | `job` | `job.status` is `success`, `failure` or `cancelled` |
| Job outputs inside a reusable workflow | `jobs` | Used only in `on.workflow_call.outputs` |

A property that doesn't exist evaluates to an **empty string**. A typo such as `needs.biuld.outputs.tag` can therefore pass silently at run time, which is one reason to validate in the editor.

`steps.<id>.outcome` is the result before `continue-on-error` is applied; `steps.<id>.conclusion` is the result after it. When a tolerated step fails, the outcome is `failure` and the conclusion is `success`.

Availability depends on the key. This is the part of the reference table that decides most questions:

| Key | Available | Missing, and often tested |
| --- | --- | --- |
| `jobs.<job_id>.if` | `github`, `needs`, `vars`, `inputs` | `secrets`, `env`, `matrix`, `runner` |
| `jobs.<job_id>.runs-on` | The same plus `strategy`, `matrix` | `env`, `secrets` |
| `jobs.<job_id>.env` | `github`, `needs`, `strategy`, `matrix`, `vars`, `secrets`, `inputs` | `env`, `runner`, `steps` |
| `steps.if` | All the usual ones, including `env`, `steps`, `runner` | `secrets` |
| `steps.run`, `steps.with`, `steps.env` | The same plus `secrets` | |
| `run-name`, workflow `concurrency` | `github`, `inputs`, `vars` | Everything else |

The `hashFiles` function works only in keys of a step. Status functions (`always()`, `failure()`, `cancelled()`, `success()`) work only in `if`.

> **Exam trap.** `secrets` can't be used in any `if`. Copy the secret into a job-level `env` variable, then test `env.MY_TOKEN != ''` in the step's `if`. A **job** `if` can't read `env` either, so this pattern works for steps only.

<!-- section: expressions | objectives: 1.2.10 -->
## Expressions, and who resolves what

Two mechanisms look alike and run at different times:

| Written as | Resolved by | When |
| --- | --- | --- |
| `${{ github.ref }}` in `if`, `runs-on` or `strategy` of a job | GitHub | Before the job reaches a runner |
| `${{ github.ref }}` in a `run` script | The Actions engine | Before the shell starts: the shell receives the finished text |
| `$GITHUB_REF` (Bash) or `$env:GITHUB_REF` (PowerShell) | The shell | While the script runs on the runner |

```yaml
on: push
env:
  STAGE: test
jobs:
  package:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - run: echo "STAGE=production" >> "$GITHUB_ENV"
      - run: echo "Shell says $STAGE, expression says ${{ env.STAGE }}"
      - if: runner.os == 'Linux'
        run: echo "Built on $RUNNER_OS"
```

The job condition uses `github.ref`, because `$GITHUB_REF` doesn't exist before the job starts. The second step prints `production` twice: a value written to `GITHUB_ENV` is visible to **later** steps, both as a shell variable and in the `env` context. In the step that writes it, neither form has the new value.

Rules worth memorizing:

- Strings take **single quotes** inside `${{ }}`; double quotes are an error. Double a single quote to escape it: `'It''s'`.
- `if` is evaluated as an expression even without `${{ }}`. A condition that begins with `!` needs `${{ }}` or quotes, because `!` is reserved in YAML.
- Comparison is loose: text comparison ignores case, and different types are converted to numbers. An empty string equals `0`.
- `false`, `0`, `''` and `null` are falsy. The **string** `'false'` is truthy.
- Outputs are strings. Convert them with `fromJSON()` to get a number, a Boolean or a matrix.
- `if` gets an implicit `success()` unless you write a status function. To act on failure under an extra condition, write `failure() && ...`.
- To run whatever happened earlier, prefer `!cancelled()` to `always()`, which also runs after a cancellation.

| Function | Typical use |
| --- | --- |
| `contains(github.event.pull_request.labels.*.name, 'deploy')` | Test a label; `*` collects a property of each item |
| `startsWith(github.ref, 'refs/tags/v')` | Recognize a version tag |
| `format('{0}-{1}', runner.os, matrix.node)` | Build a name |
| `toJSON(needs)` | Print a context while debugging |
| `fromJSON(needs.plan.outputs.matrix)` | Turn an output into a matrix |
| `hashFiles('**/package-lock.json')` | Build a cache key; empty string if nothing matches |

> **Exam trap.** `if: ${{ github.ref == 'refs/heads/main' }} && inputs.deploy` is always true. Text outside the markers turns the whole value into a non-empty string. Put the entire condition inside one pair of markers, or use none.

<!-- section: secrets-out-of-logs | objectives: 1.2.11 -->
## Keeping secrets out of logs and command lines

GitHub masks the exact value of each secret used in the job. Masking is a safety net with holes: a transformed value (Base64, URL-encoded, one field cut from a JSON secret) no longer matches and appears in clear text.

| Risk | What to do |
| --- | --- |
| A value created during the job, such as a session token | Run `::add-mask::` **before** the value is printed or used in another workflow command |
| A secret that is JSON, XML or YAML | Store each sensitive field as its own secret |
| An encoded or derived secret | Mask the new value too |
| A secret as a command-line argument | Other processes can see arguments: pass it through an environment variable or standard input |
| `${{ secrets.X }}` written inside a script | Map it with `env:` and read `"$X"`, quoted, so special characters don't alter the script |
| Printing the whole `github` context | It contains `github.token`; print only the properties you need |
| A secret already visible in a log | Delete the log **and** rotate the secret |

```yaml
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - name: Get a short-lived token
        id: login
        env:
          CLIENT_KEY: ${{ secrets.CLIENT_KEY }}
        run: |
          token="$(./scripts/login.sh)"
          echo "::add-mask::$token"
          echo "token=$token" >> "$GITHUB_OUTPUT"
      - name: Upload the package
        env:
          TOKEN: ${{ steps.login.outputs.token }}
        run: ./scripts/upload.sh
```

The masked value travels between steps of the same job. It doesn't travel between jobs: the runner drops a job output that may contain a secret and logs a warning that the output was skipped. To share a generated secret with another job, put it in an external secret store and pass only its handle.

Mapping event data through `env:` in the same way also stops script injection, because the text never becomes part of the script. Pull request titles, branch names and issue bodies are untrusted input.

> **Exam trap.** Masking applies to a job. A second job that retrieves the same generated value must mask it again.

<!-- section: version-references | objectives: 1.2.9 -->
## Version references of an action

```yaml
steps:
  - uses: actions/checkout@v6
  - uses: actions/checkout@v6.2.0
  - uses: actions/checkout@8f4b7f84864484a7bf31766abe9204da3cbe65b3
  - uses: actions/checkout@main
  - uses: ./.github/actions/prepare
  - uses: docker://alpine:3.8
```

| Reference | Can it change under you? | Choose it when |
| --- | --- | --- |
| Full commit SHA | No | The action is third-party or the job handles secrets |
| Exact tag, `v6.2.0` | Yes, if the maintainer moves or deletes the tag, unless the release is immutable | You want a readable, precise version |
| Major tag, `v6` | Yes, by design: it follows compatible releases | You trust the author and want fixes automatically |
| Branch, `main` | Yes, at every commit | You are testing; a breaking change arrives without notice |
| `./path` | It is the version in your workspace | The action lives in the same repository and `actions/checkout` ran first |

A pin must use the **full** SHA, not a shortened one, and you should check that the commit belongs to the action's repository rather than to a fork. The price of a SHA is that fixes no longer arrive alone: let Dependabot version updates propose the new pins. Dependabot **alerts** for vulnerable actions cover references by semantic version, not SHA pins.

**Immutable releases** change what a tag guarantees. Once a repository publishes an immutable release, its Git tag is locked to one commit and its files can't be replaced. The tag can't be deleted while the release exists, and its name can't be used again even if the release is deleted. GitHub also creates a release attestation that consumers can verify.

What immutability doesn't change:

- A tag that isn't attached to an immutable release, typically the moving `v6`, can still be moved. Maintainers keep it that way on purpose.
- Existing `uses:` lines keep working and aren't rewritten.
- An immutable version isn't automatically safe. It is only guaranteed to stay the same.

> **Exam tip.** "The code must never change, whatever the publisher does" points to a full-length SHA. "Receive compatible fixes without editing the workflow" points to a major tag.

<!-- section: editor-tooling | objectives: 1.2.12 -->
## Catching errors before the push

GitHub creates a **failed run for every new commit** while `.github/workflows` contains an invalid file. The GitHub Actions extension for Visual Studio Code finds most of these errors while you type:

| Feature | What it catches or offers |
| --- | --- |
| Validation against the workflow schema | Unknown or misplaced keys, wrong value types, missing required keys |
| Expression checks | Unknown functions, a context used where it isn't available, literal text around an `if` expression |
| Knowledge of the workflow | A reference to a job or step that doesn't exist, a payload field that the event doesn't have |
| Referenced actions and reusable workflows | Their inputs and outputs, with completion and inline documentation |
| Run management | View runs and logs for the current branch, rerun, cancel or start a manual workflow |
| Secrets and variables | List them by level and, with the right permissions, edit them |

The same language service checks `action.yml` files and also powers the web editor on GitHub.

Schema validation is **static**. It can prove that a file is well formed, not that a script works, that a secret holds the right value or that the runner has a tool. For those, read a real run.

> **Exam trap.** A generic YAML linter accepts `run-on: ubuntu-latest`, because it is valid YAML. Only a check against the workflow schema reports that the key doesn't exist and that `runs-on` is missing.

<!-- section: key-points -->
## Key points

- `vars` holds settings, `env` holds workflow variables, `needs` reaches only direct dependencies, `steps` stays inside the job.
- `secrets` is unavailable in every `if`; `env` is unavailable in a job's `if` and `runs-on`.
- GitHub evaluates job-level keys before a runner exists; the shell resolves `$NAME` on the runner.
- Put a whole condition inside one `${{ }}` pair; `'false'` as text is truthy.
- Mask generated values before use, pass secrets through environment variables, never as structured data.
- A full SHA never moves; a tag is fixed only when it belongs to an immutable release.
- The VS Code extension validates structure and expressions, not run-time behavior.
