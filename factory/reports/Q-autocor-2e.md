# Report Q-autocor-2e (QUESTIONS, AUTOCOR, domain iac, English only)

## Result

- 47 questions, all for objective 2.5.1, in `content/autocor/questions/iac/autocor-2e-*.yaml`, all `status: draft`.
- Types: single 34, multi 8 (seven "Choose two.", one "Choose three."), dragdrop 3, ordering 2. Difficulty: 11 easy, 24 medium, 12 hard.
- Single answer positions: a 8, b 9, c 9, d 8. Multi answers are spread over the positions too.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-2e-` gives `47 files, 0 problem(s)`. `npm run content:validate -- --cert autocor --prefix autocor-2e-` gives 0 problems and 0 warnings.
- Exhibits: 38 of the 47 questions have one. That is more than the "about a third" in the brief, because topic 2.5 is "Interpret a Docker Compose file". Each Compose file shown as an exhibit was checked with `docker compose config -q` (Docker Compose v5.7.1) in my scratch folder, with dummy secret files. The ones meant to be valid were accepted. The three meant to fail (undefined volume, `network_mode` with `networks`, required variable) fail with the error text quoted in the question. The `ipam` fix in `autocor-2e-static-ip` was also accepted.
- The questions match chapter 25 (`25-docker-compose.en.md`): same rules for services, ports, networks, volumes and links, and the same example names (netops, `registry.example.com` images, `redis:7`, `postgres:18`).

## Sources

All references are docs.docker.com pages I fetched on 2026-12-22. Titles are the page H1:

- Compose file reference: services, container-spec, workload-spec, networks, volumes, secrets, interpolation, version-and-name, build.
- Compose how-tos: networking, startup-order, profiles, envvars-precedence, compose-application-model.
- CLI pages: `docker compose down`, `up`, `config` and `port`.

## Facts checked by running Compose v5.7.1, not quoted from a page

1. **Several default file names.** When `compose.yaml` and `docker-compose.yml` both exist, Compose logs a warning naming both files, then uses `compose.yaml`. The page only says the canonical file is used.
2. **Messages quoted in exhibits or explanations.** These texts are reproduced exactly:
   - the `version` obsolete warning;
   - `refers to undefined volume`;
   - `mutually exclusive network_mode and networks`;
   - `required variable ... is missing a value: ...`, with exit code 1.
3. **`--profile` is a global option.** `docker compose config --profile debug` answers `unknown flag: --profile`, and `docker compose up --help` lists no `--profile` option. The question says "Compose 5 answers `unknown flag`" on that basis.
4. **A link appears as an implicit dependency.** `docker compose config` renders a link as a `depends_on` entry with `condition: service_started`, `restart: true` and `required: true`. The exhibit of `autocor-2e-links-implicit` is that output, shortened.
5. **A volume entry with only a container path is an anonymous volume.** The resolved config shows `type: volume` with no source. The spec pages do not state this in so many words; the `down` page documents what happens to anonymous volumes.

## Doubts

- **`autocor-2e-links-networks`** follows the spec: `links` "does not override the network configuration". I could not check what the Docker Engine does at container creation when the linked service shares no network with the service, because there is no daemon in the sandbox. It may refuse to create `worker` or create it without a usable link. The correct answer only says that `worker` cannot reach `cache` and needs a shared network, which is true in both cases.
- **Static address without `ipam`** (`autocor-2e-static-ip`): `docker compose config` accepts it. The question relies on the container-spec requirement (an `ipam` subnet must cover each static address), not on a Compose error.
- **Compose Specification items avoided:** the spec now includes newer items, such as the `jobs` top-level element and the `pre_start`, `post_start` and `provider` attributes. They are not in chapter 25 and are newer than the exam topics, so no question uses them.
- **Postgres images:** `postgres:18` appears only where `pg_isready` matters, always with `POSTGRES_PASSWORD_FILE` and a secret. The other databases use a fictional `registry.example.com/netops/inventory-db:4.2` image, so no question depends on image details that are not documented on an accepted host.

## Deviations

None from the task, apart from the exhibit share explained above.
