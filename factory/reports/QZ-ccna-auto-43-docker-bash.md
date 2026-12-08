# QZ-ccna-auto-43-docker-bash — report

File: `content/ccna-auto/quizzes/43-docker-bash.yaml`, 10 questions (`ccnaauto-qz-43-01` to `-10`), English only, all `draft`.
Check: `npx tsx factory/check-quiz.ts ccna-auto 43-docker-bash` → 0 problem(s), 0 warning(s) (run twice, after the candidate reread too). `content:validate --cert ccna-auto` shows no problem for this quiz; the problems it lists are missing quizzes of other chapters.

## Plan

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.6.1 | 1 | single | Two `CMD` lines: only the last takes effect, whatever its position relative to `RUN` |
| 2 | 4.11.1 | 1 | single | Persisting a variable for new terminals with `~/.bashrc` (not `source`, not a child script) |
| 3 | 4.7.1 | 1 | single | `docker run python` with no tag: pulls `python:latest` from Docker Hub |
| 4 | 4.11.1 | 2 | single | Deleting a non-empty directory: `rm -r` vs `rm -d`, `rmdir -p`, `rm` |
| 5 | 4.7.1 | 2 | single | Run-time credentials with `--env-file` vs `ENV`, `ARG`, `COPY` |
| 6 | 4.6.1 | 3 | dragdrop | `CMD` without `ENTRYPOINT`: run arguments replace the whole command |
| 7 | 4.11.1 | 3 | dragdrop | Child script vs `source`, single quotes, `printenv` of an unexported variable |
| 8 | 4.7.1 | 3 | multi (2 of 5) | `-e NAME` without value and unexported variable (unset in container), `-e` over `ENV` |
| 9 | 4.6.1 | 3 | multi (3 of 6) | Build cache: the changed `COPY` and every following step are executed again |
| 10 | 4.7.1 | 3 | single | Build context vs `-f`: default Dockerfile at the root of the context |

Mock-exam questions of 4.6.1, 4.7.1 and 4.11.1 (42 files in `questions/deployment/`) were read first. Overlaps avoided: ENTRYPOINT+CMD argument replacement, shell-form ENTRYPOINT, EXPOSE vs `-p`, cache reordering fix, `ARG` vs `ENV` in `os.environ`, `-e` overriding `ENV` alone, unexported variable read by `os.environ`, single-quote fix, `cp -r`, `mkdir -p`, build-time secret mounts. Q7 and Q8 reuse known traps (export, quotes, `-e` override) only as one element among new ones (`source`, `printenv`, `-e NAME` without value).

## Sources fetched (2026-12-08)

- docs.docker.com: Dockerfile reference (last `CMD` wins; run arguments override `CMD`; `--entrypoint`; exec form), docker container run (`-e` without `=`: "If no `=` is provided and that variable isn't exported in your local environment, the variable is unset in the container"; `--env-file`; pull policy `missing`), docker image pull (default `:latest`, Docker Hub), Build cache invalidation, Build context, docker buildx build (`-f` default `PATH/Dockerfile`; "a file named `Dockerfile` at the root of the build context is used by default"), Build secrets (build args and env persist in the final image).
- www.gnu.org: Bash Startup Files (`~/.bashrc` for interactive non-login shells), Bourne Shell Builtins (`.` runs in the current shell context; `export`).
- man7.org: rm(1), rmdir(1), printenv(1).

## Doubts and inferences (not verbatim in the docs)

- Q6, item "fail": the docs say run arguments override `CMD`; that `--site` then fails because it is not an executable is an inference (Docker reports that the executable is not found). The exact error text is not shown in the question.
- Q7: `source` is cited through the `.` builtin of the Bourne Shell Builtins page; the page saying `source` is a synonym of `.` (Bash Builtins) was not fetched. `printenv REGION` printing nothing is inferred from printenv(1) ("Print the values of the specified environment VARIABLE(s)") and the fact that `REGION` was not exported. Single-quote behaviour was not refetched (chapter and mock references cover it).
- Q9: "executed again" relies on "Once the cache is invalidated, all subsequent Dockerfile commands generate new images and the cache isn't used" and on the `COPY` checksum rule.
- Q10: the Dockerfile reference says `../` in a `COPY` source is stripped rather than refused, so no distractor uses `COPY ../...`. Whether `-f` is resolved from the working directory or the context does not change any answer (option b fails on the context either way).

## Chapter remarks

- The chapter's "Exam trap" on `docker run`/`start`/`exec` and the `-e` table are consistent with the docs. The chapter says `-e TOKEN` "copies the value from the host shell"; precisely, it copies it only if the variable is **exported** (unset in the container otherwise). Worth a sentence in the next chapter revision; not edited here.
