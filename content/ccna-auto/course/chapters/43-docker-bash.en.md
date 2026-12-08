A network automation script that works on one laptop must also work on a colleague's laptop, on the CI server and in production. Docker solves that by packaging the script with its Python version and libraries into an image; Bash is the shell in which you build and run those images, move around the file system and pass settings through environment variables. The exam shows a Dockerfile and asks what each line does, shows `docker` commands and asks what happens (which port is reachable, which command runs, why the container exits), and shows Bash commands to complete or interpret.

<!-- section: dockerfile-instructions | objectives: 4.6.1 -->
## Reading a Dockerfile

A **Dockerfile** is a text file of instructions that `docker build` executes in order to produce an **image**. A Dockerfile must begin with `FROM` (only parser directives, comments and `ARG` may come before it). Example for a small Python tool that queries a controller:

```text
FROM python:3.12-slim
LABEL org.example.team="netdevops"
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
ENV LOG_LEVEL=info
EXPOSE 5000
USER 1000
CMD ["python", "app.py"]
```

| Instruction | What it does |
| --- | --- |
| `FROM image:tag` | Base image the build starts from (here the official Python image, tag `3.12-slim`) |
| `LABEL key="value"` | Adds metadata to the image |
| `WORKDIR /app` | Sets the working directory for the following `RUN`, `CMD`, `ENTRYPOINT`, `COPY` and `ADD`; creates it if it does not exist; a relative path is relative to the previous `WORKDIR` |
| `COPY src dest` | Copies files from the build context (or another build stage) into the image |
| `ADD src dest` | Like `COPY`, and also accepts remote URLs and Git repositories, and extracts a local tar archive into the destination |
| `RUN command` | Executes a command **at build time** and saves the result in the image (installing packages) |
| `ENV KEY=value` | Sets an environment variable that persists in the image and in every container run from it |
| `ARG NAME=default` | Build-time variable, set with `docker build --build-arg NAME=value`; unlike `ENV`, it is not embedded in the image |
| `EXPOSE 5000` | Documents the port the application listens on (TCP by default); does **not** publish it |
| `USER 1000` | User (and optionally group) for the following instructions and for the container's process; without it, the user of the base image applies, usually root |
| `VOLUME /data` | Creates a mount point for externally mounted volumes |
| `HEALTHCHECK CMD ...` | Command Docker runs periodically to report the container healthy or unhealthy |
| `CMD [...]` | Default command (or default arguments) **when a container starts**; only the last `CMD` takes effect |
| `ENTRYPOINT [...]` | The executable that always runs when the container starts |

A `.dockerignore` file in the build context excludes files and directories (`.git`, `.env`, virtual environments) from the context, so they are neither sent to the builder nor copied by `COPY . .`.

> **Exam trap.** `RUN` runs while the image is **built**; `CMD` and `ENTRYPOINT` run when a container **starts**. `RUN python app.py` would run the script once during the build and leave nothing running in the container.

> **Exam trap.** `EXPOSE` publishes nothing. The port becomes reachable from the host only with `docker run -p` (or `-P`).

<!-- section: cmd-entrypoint-layers | objectives: 4.6.1 -->
## CMD, ENTRYPOINT and image layers

`RUN`, `CMD` and `ENTRYPOINT` have two forms:

| Form | Syntax | Behaviour |
| --- | --- | --- |
| Exec form | `CMD ["python", "app.py"]` (JSON array, double quotes) | The program is started directly, without a shell; no shell variable substitution |
| Shell form | `CMD python app.py` | The command runs through a shell (`/bin/sh -c`), so variables and pipes work |

`ENTRYPOINT` and `CMD` combine: `ENTRYPOINT` sets the executable, `CMD` supplies its default arguments. Arguments given after the image name in `docker run` **replace `CMD`**, but `ENTRYPOINT` still runs; only `docker run --entrypoint` replaces the entry point.

```text
FROM python:3.12-slim
WORKDIR /app
COPY getdevices.py .
ENTRYPOINT ["python", "getdevices.py"]
CMD ["--site", "HQ"]
```

| Command | Process started in the container |
| --- | --- |
| `docker run inventory` | `python getdevices.py --site HQ` |
| `docker run inventory --site Branch2` | `python getdevices.py --site Branch2` |
| `docker run --entrypoint sh -it inventory` | `sh` (an interactive shell, for debugging) |

With only `CMD ["python", "app.py"]` and no `ENTRYPOINT`, `docker run myimage bash` starts `bash` instead of the application.

An image is a stack of read-only **layers**. `RUN`, `COPY` and `ADD` add file-system layers; the builder caches each step and reuses it while the instruction and its inputs are unchanged. When a step changes, it and **every following step** are rebuilt. That is why the example copies `requirements.txt` and installs the dependencies **before** copying the source code: editing `app.py` then rebuilds only the last `COPY`, not the slow `pip install`.

> **Exam tip.** A container lives as long as its main process. A container whose `CMD` is a script that finishes, or a shell without `-it`, exits immediately: `docker ps` no longer shows it, `docker ps -a` shows it as `Exited`.

<!-- section: docker-local-workflow | objectives: 4.7.1 -->
## Using Docker images on a developer workstation

An **image** is the read-only template (application, dependencies, metadata). A **container** is a running (or stopped) instance of an image, with its own thin writable layer; many containers can run from one image. Images are named `registry/repository:tag`; with no registry, Docker Hub is used, and with no tag, `latest`.

```bash
docker pull python:3.12-slim                  # download an image from the registry
docker build -t inventory:1.0 .               # build from ./Dockerfile, context = current directory
docker image ls                               # local images (also: docker images)
docker run -d --name inv1 -p 8080:5000 inventory:1.0   # start in the background
docker ps                                     # running containers
docker ps -a                                  # all containers, including exited ones
docker logs -f inv1                           # follow the container's output
docker exec -it inv1 sh                       # open a shell inside the running container
docker stop inv1                              # stop (SIGTERM, then SIGKILL after a grace period)
docker start inv1                             # start the same container again
docker rm inv1                                # delete a stopped container
docker rmi inventory:1.0                      # delete an image (also: docker image rm)
docker tag inventory:1.0 registry.example.com/netdevops/inventory:1.0
docker push registry.example.com/netdevops/inventory:1.0   # after docker login registry.example.com
```

The `.` at the end of `docker build` is the **build context**: the directory whose files `COPY` can see. `-f path/Dockerfile` uses another file name. `docker run` pulls the image first if it is not in the local cache.

| Need | Command |
| --- | --- |
| Get a shell in a container that is already running | `docker exec -it inv1 sh` |
| Start a throwaway interactive container | `docker run -it --rm python:3.12-slim bash` |
| See why a container stopped | `docker ps -a`, then `docker logs inv1` |
| Share the image with the CI pipeline | `docker tag`, then `docker push` to a registry |

> **Exam trap.** `docker run` creates a **new** container from an image every time; `docker start` restarts an existing stopped container; `docker exec` runs an extra command in a container that is already running. And `docker rm` removes containers, `docker rmi` removes images.

<!-- section: docker-run-options | objectives: 4.7.1 -->
## docker run options: ports, variables and volumes

| Option | Meaning |
| --- | --- |
| `-d`, `--detach` | Run in the background and print the container ID |
| `-it` | `-i` keeps STDIN open, `-t` allocates a terminal: an interactive session |
| `--name inv1` | Container name (otherwise Docker generates a random one) |
| `--rm` | Remove the container (and its anonymous volumes) when it exits |
| `-p 8080:5000` | Publish container port 5000 on host port 8080 (order: **host:container**), on all host interfaces by default |
| `-p 127.0.0.1:8080:5000` | Publish on the host's loopback address only |
| `-p 5514:514/udp` | Publish a UDP port (TCP is the default) |
| `-P` | Publish every `EXPOSE`d port on a random host port |
| `-e LOG_LEVEL=debug` | Set an environment variable (overrides an `ENV` default); `-e TOKEN` copies the value of `TOKEN` from the host shell only if it is exported there; otherwise the variable is unset in the container |
| `--env-file .env` | Read variables from a file of `KEY=value` lines |
| `-v "$(pwd)":/app` | **Bind mount**: the host directory appears in the container; code edits on the host are seen immediately |
| `-v devdata:/data` | **Named volume** managed by Docker; data survives the removal of the container |

With `docker run -d -p 8080:5000 inventory:1.0`, the developer opens `http://localhost:8080` on the workstation; the application inside listens on 5000.

Anything written in the container's writable layer disappears with `docker rm`: persistent data goes to volumes, and configuration and secrets are passed at run time (`-e`, `--env-file`, mounted files), never baked into the image.

> **Exam trap.** In `-p 8080:5000` the **first** number is the host port and the **second** the container port. If the application listens on 5000 and the run uses `-p 5000:8080`, the host port 5000 forwards to port 8080 in the container, where nothing listens.

<!-- section: bash-files-navigation | objectives: 4.11.1 -->
## Bash: directory navigation and file management

Linux paths start at `/`. An **absolute** path starts with `/` (`/home/dev/scripts`); a **relative** path starts from the current directory. `.` is the current directory, `..` its parent, `~` the user's home directory.

| Command | Purpose |
| --- | --- |
| `pwd` | Print the current (working) directory |
| `cd /etc` / `cd scripts` | Change to an absolute / relative directory |
| `cd ..` / `cd ~` (or `cd`) / `cd -` | Parent directory / home directory / previous directory |
| `ls -l` / `ls -a` / `ls -la` | Long listing (permissions, owner, size, date) / include hidden dot files / both |
| `mkdir backups` / `mkdir -p labs/r1/configs` | Create a directory / create the missing parents too |
| `touch hosts.txt` | Create an empty file (or update its timestamp) |
| `cp r1.cfg r1.bak` / `cp -r configs/ archive/` | Copy a file / copy a directory recursively |
| `mv r1.cfg configs/` / `mv old.txt new.txt` | Move / rename |
| `rm r1.bak` / `rm -r archive/` | Delete a file / delete a directory and its content (no recycle bin) |
| `rmdir empty/` | Delete an empty directory |
| `cat file` / `less file` | Print a whole file / page through it |
| `head -n 5 file` / `tail -n 20 file` / `tail -f app.log` | First lines / last lines / follow a growing file |
| `grep -i "error" app.log` | Lines matching a pattern (case-insensitive) |
| `find . -name "*.yaml"` | Find files by name under the current directory |
| `chmod +x deploy.sh` / `chmod 755 deploy.sh` | Make a script executable / set rwx for the owner, r-x for group and others |
| `cmd > out.txt` / `cmd >> out.txt` / `cmd1 \| cmd2` | Redirect output, overwriting / appending / pipe output to the next command |

```bash
mkdir -p ~/netauto/configs && cd ~/netauto
cp /tmp/r1-running.cfg configs/r1.cfg
ls -l configs
grep -c "interface" configs/r1.cfg > summary.txt
cat summary.txt
```

> **Exam trap.** `mkdir a/b/c` fails if `a/b` does not exist; `mkdir -p` creates the parents. `cp` and `rm` need `-r` for directories. `>` replaces the file's content, `>>` appends to it.

<!-- section: bash-environment-variables | objectives: 4.11.1 -->
## Bash: environment variables

Environment variables pass settings and credentials to programs without writing them in the code.

```bash
CC_HOST=sandbox.example.com          # shell variable: no spaces around "="
export CC_HOST                       # now an environment variable, inherited by child processes
export CC_USER=devnetuser            # define and export in one step
echo "$CC_HOST"                      # read a variable with $
env | grep CC_                       # list environment variables (also: printenv)
printenv CC_USER
unset CC_USER                        # remove it
DEBUG=1 python3 getdevices.py        # set a variable for this one command only
echo 'export CC_HOST=sandbox.example.com' >> ~/.bashrc
source ~/.bashrc                     # reload the file in the current shell
echo "$PATH"                         # directories searched for commands, separated by ":"
```

A Python script reads them with `os.environ`:

```python
import os

host = os.environ["CC_HOST"]                 # KeyError if not set
token = os.environ.get("CC_TOKEN")           # None if not set
level = os.getenv("LOG_LEVEL", "info")       # default value
```

| Behaviour | Detail |
| --- | --- |
| Scope | A variable without `export` exists only in the current shell; child processes (a Python script, `docker run -e VAR`) do not see it |
| Lifetime | Variables set at the prompt disappear when the shell closes; to keep them, add the `export` line to `~/.bashrc` (or `~/.bash_profile`, `~/.profile`) |
| Quoting | `"$VAR"` expands the variable; `'$VAR'` is literal text |
| Common variables | `HOME` (home directory), `PATH` (command search path), `USER` (login name), `PWD` (current directory), `SHELL` |

> **Exam trap.** `CC_HOST = sandbox.example.com` (with spaces) is not an assignment: Bash tries to run a command named `CC_HOST`. And a variable set without `export` is invisible to the script you launch next.

<!-- section: key-points -->
## Key points

- Dockerfile: `FROM` first; `RUN` at build time; `CMD` and `ENTRYPOINT` at container start; `COPY` local files, `ADD` also URLs and tar extraction; `ENV` persists, `ARG` is build time only; `WORKDIR` creates the directory; `EXPOSE` documents, does not publish.
- `docker run` arguments replace `CMD`, not `ENTRYPOINT` (`--entrypoint` does). Exec form `["a", "b"]` runs without a shell. Layers are cached: put rarely changing steps first.
- Image = read-only template; container = instance with a writable layer. `build -t`, `run`, `ps -a`, `logs`, `exec -it`, `stop`/`start`, `rm` (containers), `rmi` (images), `tag`, `push`.
- `-p host:container`, `-P` random ports for exposed ports, `-e` and `--env-file` for variables, `-v` for bind mounts and named volumes, `--rm`, `-d`, `-it`.
- Bash navigation: `pwd`, `cd`, `ls -la`, `mkdir -p`, `cp -r`, `mv`, `rm -r`, `cat`, `tail -f`, `grep`, `chmod +x`, `>` vs `>>`.
- Environment variables: `export` to pass them to child processes, `echo "$VAR"`, `env`, `unset`, `~/.bashrc` to persist, `os.environ` in Python.
