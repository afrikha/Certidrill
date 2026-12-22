Network automation tools rarely run alone: an automation API needs a database and a cache, a telemetry collector needs a time-series database and a dashboard, a source of truth needs workers. Docker Compose describes such a multi-container application in one YAML file and starts it with one command. Topic 2.5 asks you to **interpret** a Compose file, with four words named in the topic: **services**, **networks**, **volumes** and **links**. On the exam you read a `compose.yaml` and say which service can reach which, on which name and port, from where, which data survives a restart, and in which order containers start. Everything below follows the Compose Specification as documented on `docs.docker.com` (Docker Compose v5).

<!-- section: compose-file-model | objectives: 2.5.1 -->
## The Compose file and the project

The default file is `compose.yaml` (or `compose.yml`) in the working directory; `docker-compose.yaml` and `docker-compose.yml` are still accepted for backward compatibility, and `compose.yaml` wins if both exist. The file has these top-level elements:

| Element | Content |
| --- | --- |
| `name` | Project name; otherwise Compose derives it from the directory name (or `--project-name`, `COMPOSE_PROJECT_NAME`) |
| `services` | Required: one entry per service, each backed by one or more identical containers |
| `networks` | Networks the services attach to |
| `volumes` | Named volumes, reusable by several services |
| `secrets`, `configs` | Sensitive data and configuration files mounted into containers |
| `version` | **Obsolete**: informative only; Compose warns that it is ignored and always validates against the latest specification |

The project name prefixes what Compose creates: with `name: netops`, the network `backend` becomes `netops_backend`, the volume `results` becomes `netops_results`, and the implicit default network is `netops_default`.

Commands you meet next to a Compose file:

| Command | Effect |
| --- | --- |
| `docker compose up -d` | Creates networks and volumes, then creates and starts the containers in dependency order, in the background |
| `docker compose up --wait` | Waits for services to be running or healthy |
| `docker compose config` | Parses, resolves and prints the file in canonical form; `-q` only validates |
| `docker compose ps`, `docker compose logs` | Status and logs of the project's containers |
| `docker compose down` | Removes containers and the networks of the file; named volumes stay unless `-v` (`--volumes`) is given; external networks and volumes are never removed |

`docker compose config` is the quickest way to answer interpretation questions on a real file: it shows every default made explicit (ports in long syntax, the full names of networks and volumes, implicit dependencies) and rejects errors such as `service "worker" refers to undefined volume results` or `service "web" depends on undefined service "db"`.

<!-- section: services | objectives: 2.5.1 -->
## Services

A service is defined by an image (or a build) and runtime arguments. The attributes that decide most exam answers:

| Attribute | Meaning |
| --- | --- |
| `image` | Image to run, `[registry/][project/]image[:tag or @digest]`; pulled if absent |
| `build` | Build the image from a context directory (a `Dockerfile` by default); with both `build` and `image` and no `pull_policy`, Compose first tries to pull `image` and builds only if it is not found |
| `command`, `entrypoint` | Override the image's command or entrypoint |
| `environment` | Variables in the container (map or list); a key without value must be resolved by Compose from its own environment, otherwise it is unset |
| `env_file` | Files of `VAR=VAL` lines; `environment` wins over `env_file` for the same variable |
| `ports` | Publish container ports on the host, `[HOST_IP:][HOST_PORT:]CONTAINER_PORT[/PROTOCOL]`; without a host IP, Docker binds all interfaces (0.0.0.0) |
| `expose` | Container ports for other services only, never published to the host |
| `depends_on` | Start and stop order (details below) |
| `healthcheck` | Command whose result makes the container `healthy` or `unhealthy` (`test`, `interval`, `timeout`, `retries`, `start_period`) |
| `restart` | `no` (default), `always`, `on-failure[:max-retries]`, `unless-stopped` |
| `profiles` | The service starts only when one of its profiles is activated |
| `secrets` | Mounts each granted secret read-only at `/run/secrets/<secret_name>` |

Ports deserve care. `"8080:80"` publishes container port 80 on host port 8080 on every host interface; `"127.0.0.1:8080:80"` publishes it on the loopback only; `"80"` publishes container port 80 on a random host port. Quote port mappings: YAML could read an unquoted `xx:yy` as a base-60 number. Between services on the same network, the **container** port is used (`db:5432`), never the host port.

`depends_on` in short syntax (a list of names) only orders creation and removal: Compose starts the dependencies first but does **not** wait for them to be ready. The long syntax adds a `condition`:

| Condition | The dependent service starts when the dependency… |
| --- | --- |
| `service_started` | has started (same as the short syntax) |
| `service_healthy` | reports `healthy` through its `healthcheck` |
| `service_completed_successfully` | has run to completion with exit code 0 (a migration or bootstrap job) |

Long syntax also has `restart: true` (restart the dependent service when Compose restarts the dependency) and `required: false` (only warn if the dependency is missing).

> **Exam trap.** `depends_on: [db]` does not mean "wait until the database accepts connections". Only `condition: service_healthy`, with a `healthcheck` on `db`, gives that guarantee.

<!-- section: networks | objectives: 2.5.1 -->
## Networks

Without any `networks` element, Compose creates one network for the project, `<project>_default` (bridge driver), and attaches every service. Each service registers its **name** in Docker's internal DNS, so containers reach each other by service name (`postgres://db:5432`), whatever IP address Docker assigned them; addresses change when a container is recreated, names do not.

With declared networks, isolation follows network membership:

| Rule | Consequence |
| --- | --- |
| A service lists the networks it joins under `networks:` | It is attached only to those networks (and no longer to `default`, unless listed) |
| Two services communicate only if they share at least one network | A service on `frontend` only cannot reach a service on `backend` only |
| `internal: true` on a network | The network has no external connectivity: containers attached only to it cannot reach outside networks |
| `external: true` on a network | The network already exists and is managed outside the project; Compose does not create or remove it, and errors if it is missing |
| `aliases` under a service's network entry | Extra DNS names for the service, valid on that network only |
| A service references a network not declared at top level | The file is invalid (`refers to undefined network`) |
| `network_mode: host` / `none` | Host network stack (no port mapping allowed) / no networking; cannot be combined with `networks` |

A service attached to an internal network and to a normal one keeps outside access through the normal one: that is the usual pattern for an API that talks to its database on an internal network and to clients or devices on another.

> **Exam trap.** Publishing ports is about the **host**, networks are about **containers**. A database with no `ports` entry is still reachable from every service on its network on its container port; a service with `ports` but on a different network cannot reach it.

<!-- section: volumes | objectives: 2.5.1 -->
## Volumes

| Mount type | Syntax example | Data lives | Survives `down`? |
| --- | --- | --- | --- |
| Named volume | `results:/app/results` + top-level `volumes: results:` | In a volume managed by Docker (`netops_results`) | Yes, unless `down -v` |
| Bind mount | `./inventory:/app/inventory:ro` | In a host directory (relative paths start with `.` or `..`, resolved from the Compose file's folder) | Yes, it is the host's directory |
| Anonymous volume | A volume without a name | In an unnamed volume | Not removed by `down`, but not reattached by the next `up` (no stable name) |
| tmpfs | `type: tmpfs` | In memory | No |

Short syntax is `SOURCE:TARGET[:MODE]`, mode `rw` (default) or `ro`. If the source is a name, it is a named volume and must be declared under top-level `volumes`, otherwise the file is invalid; if it is a path (relative paths start with `.` or `..`), it is a bind mount of that host path. Long syntax (`type`, `source`, `target`, `read_only`) says the same explicitly. A named volume declared once can be mounted by several services (a collector writes, a backup job reads). `external: true` on a volume means it was created outside the project; Compose does not create it and fails if it is missing.

> **Exam tip.** Read-only bind mounts (`:ro`) are the right way to give a container configuration or inventory from the repository; named volumes are the right way to keep data the container produces. A bind mount for a database directory works too, but ties the data to one host path.

<!-- section: links | objectives: 2.5.1 -->
## Links

`links` is a legacy attribute that still appears in exam files:

```yaml
services:
  worker:
    image: registry.example.com/netops/worker:1.4.0
    links:
      - cache:redis
  cache:
    image: redis:7
```

What it does, per the specification:

- The linked service is reachable at a hostname equal to the **alias** (`redis`), or to the service name if no alias is given (`- cache`).
- It creates an **implicit dependency**, like `depends_on`: `cache` starts before `worker` (`docker compose config` shows it as a `depends_on` entry).
- It is **not required** for communication: on a shared network every service already reaches every other one by service name, so `worker` reaches `cache` at `cache` with or without the link.
- It does **not override networks**: if the two services share no network, the link does not connect them, and Compose does not warn.

`external_links` links to containers outside the project, with the same `SERVICE:ALIAS` form. Modern files express the same needs with networks (reachability), `aliases` (extra names) and `depends_on` (order).

> **Exam trap.** "Which change allows `worker` to reach `cache`?" If they are on different networks, adding a `links` entry is wrong: attach both services to a common network.

<!-- section: reading-a-compose-file | objectives: 2.5.1 -->
## Interpreting a complete file

An automation API with a worker that pushes configurations to devices, a cache and a database:

```yaml
name: netops

services:
  api:
    build: ./api
    image: registry.example.com/netops/api:1.4.0
    ports:
      - "127.0.0.1:8080:8080"
    environment:
      DB_HOST: db
      LOG_LEVEL: info
    networks:
      - mgmt
      - backend
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  worker:
    image: registry.example.com/netops/worker:1.4.0
    env_file: worker.env
    volumes:
      - ./inventory:/app/inventory:ro
      - results:/app/results
    networks:
      - mgmt
      - backend
    links:
      - cache:redis
    depends_on:
      - api

  cache:
    image: redis:7
    networks:
      - backend

  db:
    image: postgres:18
    environment:
      POSTGRES_USER: netops
      POSTGRES_DB: netops
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $${POSTGRES_USER} -d $${POSTGRES_DB}"]
      interval: 10s
      retries: 5
    networks:
      - backend

networks:
  mgmt:
  backend:
    internal: true

volumes:
  results:

secrets:
  db_password:
    file: ./db_password.txt
```

| Question | Answer from the file |
| --- | --- |
| Which service can a browser on another machine reach? | None: `api` is published on `127.0.0.1:8080` only, the host's loopback |
| How does `api` reach the database? | At `db` on the container port, over `backend`; `db` publishes nothing |
| Can `cache` or `db` reach the Internet or the devices? | No: their only network, `backend`, is internal |
| Can `worker` reach the network devices? | Yes, through `mgmt`, a normal bridge network |
| On which names can `worker` reach the cache? | `cache` (service name on `backend`) and `redis` (link alias) |
| Start order? | `db` first; `api` once `db` is healthy (`pg_isready` succeeds); `cache` and `api` before `worker` (link and `depends_on`) |
| What survives `docker compose down`? | Volume `netops_results` (job results) and the host's `./inventory`; `down -v` deletes the volume |
| Can `worker` modify the inventory? | No: bind mount with `:ro` |
| Where does the database password come from? | File `db_password.txt`, mounted at `/run/secrets/db_password`; the image reads it through the `_FILE` variable convention of official images such as `postgres` |
| Why `$$` in the healthcheck? | `$$` escapes interpolation: Compose leaves `${POSTGRES_USER}` for the container's shell to expand |

> **Exam tip.** Answer reachability questions with three checks, in order: do the two services share a network, which port is used (container port inside, published port from the host), and which host address the port is published on.

<!-- section: key-points -->
## Key points

- `compose.yaml`; top-level `services` (required), `networks`, `volumes`, `secrets`, `configs`, `name`; `version` is obsolete.
- Project name prefixes networks and volumes (`netops_backend`); default network `<project>_default`; services resolve each other by service name.
- `ports` publishes to the host (`HOST_IP:HOST:CONTAINER`, all interfaces if no IP); `expose` and container ports serve other services.
- `depends_on` short syntax orders start only; `condition: service_healthy` needs a `healthcheck`; `service_completed_successfully` for one-shot jobs.
- Services communicate only through shared networks; `internal: true` cuts external access; `external: true` uses an existing network or volume.
- Named volumes (declared at top level) persist data and survive `down` unless `-v`; bind mounts (`./path`, `:ro`) share host files.
- `links`: alias hostname plus implicit dependency; not needed on a shared network; never overrides network isolation.
- `docker compose config` validates and shows the resolved file.
