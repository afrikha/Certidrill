Three reading skills close the automation domain. A **unified diff** shows what a change does to a script, a playbook or a device configuration; a **code review** is the team process in which those diffs are read and approved before they are merged; a **sequence diagram** shows the order of the API calls an application makes and what each one returns. Exam items show a diff and ask what the new version does or which line changed, ask for the benefits or good practices of reviews, or show a text sequence diagram and ask which call comes first, which credential a call carries or what a response means. Git commands that produce diffs are in chapter 13, HTTP methods and status codes in chapters 21 and 22.

<!-- section: unified-diff-anatomy | objectives: 5.12.1 -->
## Anatomy of a unified diff

The unified format (`diff -u`, and what `git diff` prints) shows the old and new versions of a file in one listing:

```text
diff --git a/inventory.py b/inventory.py
index 92dee5e..896c313 100644
--- a/inventory.py
+++ b/inventory.py
@@ -12,7 +12,8 @@ def get_devices(base_url, token):
     """Return the device list of Catalyst Center."""
     headers = {"X-Auth-Token": token}
     url = f"{base_url}/dna/intent/api/v1/network-device"
-    response = requests.get(url, headers=headers, verify=False)
+    response = requests.get(url, headers=headers, timeout=10)
+    response.raise_for_status()
     devices = response.json()["response"]
     for device in devices:
         print(device["hostname"], device["managementIpAddress"])
```

| Line | Meaning |
| --- | --- |
| `diff --git a/inventory.py b/inventory.py` | Git header: `a/` is the old version, `b/` the new one |
| `index 92dee5e..896c313 100644` | Git extended header: blob IDs before and after, file mode unchanged |
| `--- a/inventory.py` | The old file ("from") |
| `+++ b/inventory.py` | The new file ("to") |
| `@@ -12,7 +12,8 @@` | Hunk header: in the old file, 7 lines starting at line 12; in the new file, 8 lines starting at line 12 |
| Text after the second `@@` | Context Git adds: by default the nearest line before the hunk that starts with a letter, `_` or `$`, usually the enclosing function (here the `def` line) |
| Line starting with a space | Context: unchanged, present in both versions |
| Line starting with `-` | Removed: only in the old version |
| Line starting with `+` | Added: only in the new version |

Reading this hunk: the call no longer disables certificate checking (`verify=False` removed, so the default `verify=True` applies), it now has a 10-second timeout, and an HTTP error status raises an exception before the JSON is parsed. The new file has one more line, hence 7 becoming 8.

The counts in the hunk header are the number of context lines plus removed lines (old side) and context lines plus added lines (new side): here 6 context lines (3 before and 3 after the change, the default) + 1 removed = 7, 6 context + 2 added = 8. A modified line appears as a `-` line followed by a `+` line: diffs have no "changed" marker.

Other markers you may see:

| Marker | Meaning |
| --- | --- |
| `--- /dev/null` with `new file mode 100644` | The file is created by the change; the hunk is `@@ -0,0 +1,n @@` |
| `+++ /dev/null` with `deleted file mode` | The file is deleted |
| `similarity index 92%`, then `rename from` / `rename to` | The file was renamed; the similarity index is the share of the file left unchanged (here 92 %) |
| `old mode 100644` / `new mode 100755` | Only the permissions changed (the script became executable) |
| `@@ -40 +40 @@` | A count is omitted when it is 1 |
| Several `@@` lines for one file | Several separate hunks; unchanged lines between them are not shown |

By default each hunk shows 3 lines of context around the changes (`git diff -U5` or `--unified=5` shows 5). `git diff` compares the working tree with the index (unstaged changes), `git diff --staged` (or `--cached`) the index with the last commit, `git diff HEAD` the working tree with the last commit.

> **Exam trap.** The numbers in `@@ -12,7 +12,8 @@` are a **start line and a line count**, not a range "12 to 7". And `-` and `+` describe the direction of the comparison: if the exhibit says it compares the new file to the old one (`diff -u new.cfg old.cfg`), the `+` lines are the old content. Always read the `---` and `+++` lines first.

<!-- section: config-diffs | objectives: 5.12.1 -->
## Reading configuration and data diffs

Network automation stores intended configuration and variables in Git, so the diffs you review are often device configurations, YAML variables or playbooks:

```text
--- a/host_vars/sw1.yml
+++ b/host_vars/sw1.yml
@@ -3,9 +3,11 @@ vlans:
   - id: 10
     name: USERS
   - id: 20
-    name: VOICE
+    name: VOICE-IP
+  - id: 30
+    name: CAMERAS
 access_ports:
   - interface: GigabitEthernet1/0/5
-    vlan: 10
+    vlan: 30
   - interface: GigabitEthernet1/0/6
     vlan: 20
```

Three changes: VLAN 20 is renamed, VLAN 30 is added, and port GigabitEthernet1/0/5 moves from VLAN 10 to VLAN 30. VLAN 10 still exists (its lines are context). When a pipeline applies this file, users on port 5 lose VLAN 10; a reviewer would ask whether that is intended.

A diff of two device configurations (`diff -u R1-running.cfg R1-intended.cfg`, which adds each file's modification time to the `---` and `+++` lines) reads the same way:

```text
--- R1-running.cfg	2026-12-08 10:47:09.606753419 +0000
+++ R1-intended.cfg	2026-12-08 10:47:09.610554914 +0000
@@ -21,7 +21,7 @@
 ip domain name example.com
 ip ssh version 2
 !
-snmp-server community public RO
+snmp-server community Ex4mple-RO RO 10
 ntp server 192.0.2.123
 !
 end
```

Applying the intended file replaces the default-looking community string and restricts it with access list 10.

| Question in the exhibit | How to answer |
| --- | --- |
| What does the new version do? | Read context + `+` lines only, as one block |
| What did the old version do? | Read context + `-` lines only |
| Which line number holds X in the new file? | Start from the `+` number of the hunk header, count context and `+` lines, skip `-` lines |
| Was anything removed? | Look for `-` lines without a matching `+` line |
| Is a file new or deleted? | Look for `/dev/null` and `new file mode` / `deleted file mode` |

> **Exam tip.** When a line is moved, it appears as a `-` line in one place and a `+` line in another. When only indentation changed, the `-` and `+` lines look identical: in YAML and Python that change can still alter the meaning.

<!-- section: code-review | objectives: 5.13.1 -->
## Principles and benefits of code review

A **code review** is the examination of a change by people other than its author before the change is merged into the shared branch. In Git hosting platforms it happens in a **pull request** (GitHub, Bitbucket) or **merge request** (GitLab): the author pushes a branch, opens the request, reviewers read the diff and comment, the author pushes fixes, and the change is merged once approved and once the automated checks pass. Branch protection rules can make approvals and passing checks mandatory.

| Benefit | What it brings |
| --- | --- |
| Defects found early | Logic errors, missing error handling and edge cases are cheaper to fix before merge than in production |
| Security | Hard-coded credentials, disabled certificate checks, unsafe input handling are spotted |
| Shared knowledge | More than one person understands each part of the code; easier handover and on-call |
| Consistent code | Team conventions, naming and structure are applied the same way everywhere |
| Mentoring | Junior and senior engineers learn from each other's changes and comments |
| Traceability | The request keeps the discussion and the reason for each change, linked to its commits |
| Better design | Reviewers question the approach, not only the syntax |

Good practices:

- **Small, focused changes.** A short diff with one purpose is reviewed carefully; a huge one is skimmed.
- **Context from the author.** A description of what changes and why, how it was tested, links to the ticket.
- **Automate what machines check.** Linters, formatters, unit tests and security scanners run in the CI pipeline on each push, so human reviewers concentrate on logic, design and readability.
- **Review the code, not the person.** Specific, respectful comments with a reason; questions rather than orders; praise what is good.
- **Clear outcome.** Approve, request changes, or comment; every comment is answered or fixed before merge.
- **Timely reviews.** A request that waits days blocks the author and invites larger, riskier changes.
- **Checklists.** Error handling, tests added, no secrets in code, logging, documentation updated.

Forms of review: pull-request review (asynchronous, the most common), **pair programming** (continuous review while writing), over-the-shoulder walkthrough, and formal inspection meetings for critical code.

> **Exam trap.** Code review does not replace testing, and testing does not replace review: tests prove behaviour you thought of, reviewers find what you did not think of (design, readability, security). And the goal is quality and shared ownership, not finding someone to blame.

<!-- section: sequence-diagrams | objectives: 5.14.1 -->
## Reading a sequence diagram with API calls

A **sequence diagram** (UML) shows the messages exchanged between participants over time:

- **Participants** (lifelines) are columns: a user, a script, an API server, a device, a webhook receiver.
- **Time runs downward**: a message drawn lower happens later.
- A **solid arrow** is a request or call; a **dashed arrow** is the reply to that call.
- A **synchronous** call waits for its reply before the caller goes on; an **asynchronous** message does not wait.
- **Frames** group messages: `loop` (repeated), `alt` (alternatives with conditions), `opt` (only if a condition holds), `par` (in parallel).

The typical Cisco Catalyst Center flow: obtain a token with HTTP Basic authentication, then send the token in the `X-Auth-Token` header of every later call. The token expires (one hour) and a call with an expired token gets 401.

```text
Script                         Catalyst Center
  |                                   |
  | 1. POST /dna/system/api/v1/auth/token
  |    Authorization: Basic YWRtaW46...
  |---------------------------------->|
  | 2. {"Token": "eyJ0eXAi..."}       |
  |<- - - - - - - - - - - - - - - - - |
  |                                   |
  | 3. GET /dna/intent/api/v1/network-device
  |    X-Auth-Token: eyJ0eXAi...      |
  |---------------------------------->|
  | 4. 200 OK {"response": [ ... ]}   |
  |<- - - - - - - - - - - - - - - - - |
```

Questions on such a diagram: which call must come first (the token request), which header carries the credential in step 3 (`X-Auth-Token`, not `Authorization`), what step 2 returns (the token in a JSON body), what happens to step 3 if the token has expired (401: go back to step 1).

Long-running operations are drawn with an asynchronous pattern. Catalyst Center gives every `PUT`, `POST` and `DELETE` request a task-based response: a `202 Accepted` whose body includes a task ID and a URL, and the script polls the task (since release 2.3.7.6, `GET /dna/intent/api/v1/tasks/{id}`) until it ends:

```text
Script                         Catalyst Center
  |                                   |
  | 1. POST (a change request)        |
  |    X-Auth-Token: eyJ0eXAi...      |
  |---------------------------------->|
  | 2. 202 Accepted                   |
  |    body: task ID + task URL       |
  |<- - - - - - - - - - - - - - - - - |
  |                                   |
  |  loop [task not finished]         |
  | 3. GET /dna/intent/api/v1/tasks/{id}
  |    X-Auth-Token: eyJ0eXAi...      |
  |---------------------------------->|
  | 4. task status                    |
  |<- - - - - - - - - - - - - - - - - |
  |  end loop                         |
```

A webhook reverses the direction of a call: the platform is the HTTP client and your receiver is the server, at a URL you registered earlier.

```text
Platform                        Webhook receiver
  |                                   |
  | 5. POST (URL you registered)      |
  |    {event data}                   |
  |---------------------------------->|
  | 6. 2xx                            |
  |<- - - - - - - - - - - - - - - - - |
```

Reading them: `202` means the request was accepted but not finished, and the task can still fail; the script keeps the task ID from step 2 and **polls** (the `loop` frame) until the task status shows completion or failure. In the second diagram the platform **pushes** the event; the receiver answers with a 2xx once it has accepted the event. Polling is driven by the client; a webhook is a call from the server to a URL the client registered earlier, so the receiver must be reachable from the platform.

| Diagram detail | What it tells you |
| --- | --- |
| Arrow from A to B | A is the client of that call, B the server |
| Dashed arrow back | The response, with its status code and body |
| Message lower on the page | Happens after the ones above |
| `loop` frame | Repetition (polling, pagination over pages) until the condition ends |
| `alt` frame | Different paths, for example 200 versus 401 |
| An arrow from the platform to your server | A webhook or callback: your server is the HTTP server for that call |

> **Exam trap.** The order of arrows, not their labels, decides which call depends on which: a call that uses a value (a token, a task ID, a device ID) must come after the response that returned it. And in a webhook step the direction is reversed: the platform makes the HTTP request and your application sends the response.

<!-- section: key-points -->
## Key points

- Unified diff: `---` old, `+++` new; `@@ -start,count +start,count @@`; space = context, `-` = removed, `+` = added; a change is a `-` then a `+`; `/dev/null` marks a created or deleted file; 3 context lines by default.
- `git diff` (working tree vs index), `git diff --staged` (index vs last commit), `git diff HEAD` (working tree vs last commit).
- Read new behaviour as context + `+` lines; old behaviour as context + `-` lines; check which file is on which side.
- Code review: a change examined by others before merge, usually in a pull or merge request; benefits: early defects, security, shared knowledge, consistency, mentoring, traceability.
- Good reviews: small changes, author context, automated checks first, respectful specific comments, timely answers, checklists.
- Sequence diagrams: lifelines as columns, time downward, solid arrow = request, dashed = response, frames `loop`/`alt`/`opt`/`par`.
- Catalyst Center: POST to `/dna/system/api/v1/auth/token` with Basic auth, then `X-Auth-Token`; changes answer `202` with a task ID and URL, and the task is polled; webhooks reverse the direction of the call.
