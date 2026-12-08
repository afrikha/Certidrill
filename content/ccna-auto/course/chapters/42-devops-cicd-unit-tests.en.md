DevOps brings the people who write software and the people who run it into one flow, and the CI/CD pipeline is the machinery of that flow: every change is built, tested and delivered automatically. Unit tests are the first and fastest gate of the pipeline. The exam asks you to describe DevOps principles, to name and order the components of a pipeline, to tell continuous delivery from continuous deployment, and to read or complete a Python `unittest` test case: which method runs first, which assertion fits, what the output means.

<!-- section: devops-principles | objectives: 4.12.1 -->
## Principles of DevOps practices

Traditionally, development teams are rewarded for change (new features) and operations teams for stability (no outages), so code is "thrown over the wall" at release time, releases are big, rare and risky, and failures turn into blame. **DevOps** is a culture and a set of practices that gives development and operations a shared goal: deliver small changes to production quickly, safely and often, and learn from production.

The **Three Ways** describe the principles:

| Way | Principle | Practices |
| --- | --- | --- |
| First Way: flow | Optimize the whole system, from idea to production, not one team's silo; make work visible; small batches; never pass a known defect downstream | Version control for everything, continuous integration, automated builds and deployments, small frequent releases |
| Second Way: feedback | Amplify fast feedback from right to left, from operations and users back to developers, so problems are found and fixed early where they are cheap | Automated tests on every commit, monitoring and telemetry, alerts, peer review, blameless postmortems |
| Third Way: continual learning and experimentation | A culture that takes risks, experiments, learns from failures and repeats practice until it is routine | Time for improvement, sharing lessons across teams, chaos and failure drills |

The acronym **CALMS** summarizes the same pillars: **C**ulture (shared responsibility, collaboration, no blame), **A**utomation (build, test, deploy, infrastructure as code), **L**ean (small batches, remove waste and waiting), **M**easurement (measure flow and quality to improve), **S**haring (knowledge, tools and responsibility across teams).

Common practices that follow: version control for code **and** infrastructure, CI/CD, infrastructure as code, automated testing, monitoring and logging, microservices, and "you build it, you run it" ownership. Teams measure delivery performance with the DORA metrics. Most study material still uses the four original keys: **deployment frequency**, **lead time for changes** (commit to production), **change failure rate** and **time to restore service** after a failure (often called MTTR, mean time to recover). DORA's current guide lists five metrics in two groups:

| Group | Metric | Definition (dora.dev) |
| --- | --- | --- |
| Throughput | Change lead time | Time for a change to go from committed to version control to deployed in production |
| Throughput | Deployment frequency | Number of deployments over a period, or time between deployments |
| Throughput | Failed deployment recovery time | Time to recover from a deployment that fails and requires immediate intervention (formerly MTTR / time to restore) |
| Instability | Change fail rate | Ratio of deployments that require immediate intervention after the deployment |
| Instability | Deployment rework rate | Ratio of deployments that are unplanned and happen because of an incident in production |

> **Exam trap.** DevOps is not a tool, a product or a job title, and it does not mean "developers do operations alone". Buying a CI server does not make a team DevOps; the culture of shared ownership and fast feedback comes first, automation supports it.

> **Exam tip.** Agile changes how software is planned and written (iterations, user stories); DevOps extends the same small-batch, feedback-driven thinking to building, deploying and operating it.

<!-- section: cicd-pipeline | objectives: 4.4.1 -->
## Components of a CI/CD pipeline

**Continuous integration (CI)**: developers merge small changes into the shared main branch frequently (at least daily). Each push or merge request triggers an automated build and test run, so integration problems appear within minutes, in a small change, instead of weeks later in a big merge.

**Continuous delivery (CD)**: every change that passes the pipeline is automatically built, tested and deployed to a staging (pre-production) environment, so the software is **always in a releasable state**. Release to production is a business decision taken by a person: one click or an approval.

**Continuous deployment**: one step further, every change that passes all automated tests goes to production **automatically**, with no human approval.

```text
git push --> Git repository --webhook--> CI server runs the pipeline:
  1. build        package the code, build the container image
  2. unit tests   fast, isolated; stop here on failure
  3. scans        lint, code quality, dependency and image vulnerabilities, secrets
  4. publish      push the versioned artifact or image to the registry
  5. deploy       same artifact to test/staging, integration tests
  6. release      production: manual approval (delivery) or automatic (deployment)
  notifications to the team at every failed stage; monitoring feeds the next change
```

| Component | Role in the pipeline |
| --- | --- |
| Source code repository (Git) | Single source of truth for application code, tests, Dockerfiles, pipeline definition and infrastructure as code; a push, merge or pull request triggers the pipeline (often through a webhook) |
| CI server or service | Orchestrates the stages defined in a pipeline file stored in the repository; runs jobs on build agents (runners). Examples: Jenkins, GitLab CI/CD, GitHub Actions |
| Build stage | Compiles or packages the code, resolves dependencies, builds a container image; a failure stops the pipeline |
| Automated tests | Unit tests first (fast, isolated), then integration and end-to-end tests in a deployed environment |
| Static analysis and security scans | Linting, code quality, dependency and image vulnerability scanning, secret detection |
| Artifact repository or container registry | Stores the versioned output of the build (package, image) so that the same tested artifact is deployed to every environment |
| Deployment stage | Deploys the artifact to test, staging and production, often with infrastructure as code (Ansible, Terraform) |
| Feedback and monitoring | Notifies the team of failures immediately; monitoring of the deployed application feeds the next change |

Good pipeline rules: build once, deploy the **same artifact** everywhere; fail fast (cheap tests first); a broken build is fixed before anything else; the pipeline definition is versioned with the code; every deployment is repeatable and can be rolled back.

> **Exam trap.** Continuous **delivery** keeps a manual approval before production; continuous **deployment** has none. If the stem says "every change that passes the tests is released to customers without human intervention", the answer is continuous deployment.

| Situation | Answer |
| --- | --- |
| Developers merge to main several times a day, each merge is built and unit tested | Continuous integration |
| Each build passing all tests is deployed to staging; the product owner clicks "release" | Continuous delivery |
| Each build passing all tests reaches production automatically | Continuous deployment |
| Where the tested Docker image is stored between stages | Artifact repository / container registry |
| What starts the pipeline after a `git push` | The repository's webhook or trigger to the CI server |

<!-- section: unittest-structure | objectives: 4.5.1 -->
## Writing a Python unit test with unittest

A **unit test** checks one small unit of code (a function, a method) in isolation, quickly and without network or device access. In test-driven development (TDD) the test is written first and fails (red), the code is written to make it pass (green), then the code is cleaned up with the tests still passing (refactor).

The standard library module `unittest` provides the structure:

- a test case is a class that inherits from `unittest.TestCase`;
- every method whose name starts with `test` is a test; other methods are helpers and are not run as tests;
- `setUp()` runs **before each** test method and `tearDown()` **after each** one (even when the test fails, as long as `setUp()` succeeded);
- `setUpClass()` and `tearDownClass()` run once for the whole class and must be decorated with `@classmethod`;
- `unittest.main()` runs the tests when the file is executed directly.

Code under test, `netutils.py`:

```python
def is_valid_vlan(vlan_id):
    """Return True for a usable VLAN ID (1-4094)."""
    if not isinstance(vlan_id, int):
        raise TypeError("vlan_id must be an int")
    return 1 <= vlan_id <= 4094


def interface_names(data):
    """Return the names from a RESTCONF ietf-interfaces reply."""
    return [i["name"] for i in data["ietf-interfaces:interfaces"]["interface"]]
```

Tests, `test_netutils.py`:

```python
import unittest
from netutils import is_valid_vlan, interface_names


class TestNetutils(unittest.TestCase):

    def setUp(self):
        self.reply = {"ietf-interfaces:interfaces": {"interface": [
            {"name": "GigabitEthernet1"}, {"name": "Loopback0"}]}}

    def test_vlan_in_range(self):
        self.assertTrue(is_valid_vlan(100))

    def test_vlan_out_of_range(self):
        self.assertFalse(is_valid_vlan(4095))

    def test_vlan_not_int(self):
        with self.assertRaises(TypeError):
            is_valid_vlan("100")

    def test_interface_names(self):
        self.assertEqual(interface_names(self.reply),
                         ["GigabitEthernet1", "Loopback0"])


if __name__ == "__main__":
    unittest.main()
```

| Assertion | Passes when |
| --- | --- |
| `assertEqual(a, b)` / `assertNotEqual(a, b)` | `a == b` / `a != b` |
| `assertTrue(x)` / `assertFalse(x)` | `bool(x)` is `True` / `False` |
| `assertIs(a, b)` / `assertIsNone(x)` | `a is b` / `x is None` |
| `assertIn(a, b)` / `assertNotIn(a, b)` | `a in b` / `a not in b` |
| `assertIsInstance(a, b)` | `isinstance(a, b)` |
| `assertRaises(exc)` | The code raises `exc` (as a context manager, or `assertRaises(exc, func, *args)`) |
| `assertAlmostEqual(a, b)` | `round(a - b, 7) == 0` (default `places=7`), for floats |

> **Exam trap.** A method named `check_vlan` or `vlan_test` is never run: only names that **start** with `test` are collected. And `setUp` (camel case, exact spelling) runs before **every** test, not once per class: one-time preparation belongs in `setUpClass`, a `@classmethod`.

<!-- section: unittest-running | objectives: 4.5.1 -->
## Running tests and reading the results

```bash
python -m unittest test_netutils                       # one module
python -m unittest -v test_netutils                    # verbose: one line per test
python -m unittest test_netutils.TestNetutils.test_vlan_in_range   # one test
python -m unittest discover                            # find test*.py from the current directory
python -m unittest discover -s tests -p "*_test.py"    # other start directory and pattern
python test_netutils.py                                # works because of unittest.main()
```

Test discovery starts in the current directory (`-s .`) and loads files that match `test*.py` by default.

Each test ends in one of these results, printed as one character per test in normal mode:

| Mark | Result | Cause |
| --- | --- | --- |
| `.` | Pass | Every assertion held |
| `F` | Failure | An assertion method failed (`AssertionError`): the code returned a wrong value |
| `E` | Error | Any other exception, in the test or in `setUp()`: the test itself could not run as written (bad import, `KeyError`, `TypeError`) |
| `s` | Skipped | `@unittest.skip`, `@unittest.skipIf`, `@unittest.skipUnless` or `self.skipTest()` |

If `is_valid_vlan` wrongly accepted 4095, the run would end like this:

```text
...F
======================================================================
FAIL: test_vlan_out_of_range (test_netutils.TestNetutils.test_vlan_out_of_range)
----------------------------------------------------------------------
Traceback (most recent call last):
  ...
AssertionError: True is not false

----------------------------------------------------------------------
Ran 4 tests in 0.001s

FAILED (failures=1)
```

The tests run in the alphabetical order of their method names, not in the order of the file: `test_vlan_out_of_range` comes last, hence `...F`.

A green run ends with `OK`. In a pipeline, the test command's non-zero exit status after a failure is what stops the stage.

Unit tests must not depend on a live device or API. `unittest.mock` replaces a dependency with a fake object whose return value the test controls:

```python
from unittest.mock import patch
import unittest
import inventory   # inventory.get_devices() calls requests.get() on a controller


class TestInventory(unittest.TestCase):

    @patch("inventory.requests.get")
    def test_get_devices(self, mock_get):
        mock_get.return_value.json.return_value = {"response": [{"hostname": "SW1"}]}
        self.assertEqual(inventory.get_devices(), ["SW1"])
        mock_get.assert_called_once()
```

> **Exam trap.** A failure and an error are different results: `F` means the code under test gave the wrong answer, `E` means an unexpected exception. A test that calls a real controller is an integration test, not a unit test: it is slow and fails when the network does.

<!-- section: key-points -->
## Key points

- DevOps: shared ownership of delivery and operation. Three Ways: flow, feedback, continual learning. CALMS: culture, automation, lean, measurement, sharing. DORA metrics: deployment frequency, lead time, change failure rate, time to restore (now failed deployment recovery time), plus deployment rework rate in the current five-metric guide.
- CI: frequent merges, each built and tested automatically. Continuous delivery: always releasable, manual approval to production. Continuous deployment: automatic to production.
- Pipeline components: Git repository and trigger, CI server and runners, build, unit then integration tests, scans, artifact repository or registry, deployment stages, feedback.
- `unittest`: class inherits `unittest.TestCase`, test methods start with `test`, `setUp`/`tearDown` around each test, `setUpClass`/`tearDownClass` once (`@classmethod`), `unittest.main()`.
- Run with `python -m unittest` (`-v`, `discover`, default pattern `test*.py`). Results: `.` pass, `F` failure (assertion), `E` error (other exception), `s` skipped; summary `OK` or `FAILED`.
- Use `assertRaises` for expected exceptions and `unittest.mock.patch` to isolate code from devices and APIs.
