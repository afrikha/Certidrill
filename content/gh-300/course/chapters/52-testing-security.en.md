Copilot writes a first test suite, points at suspicious code and proposes a faster algorithm in seconds. None of these outputs proves anything until you run it: the exam asks which prompt gives the best result, which tool must confirm it, and what is still missing.

<!-- section: generate-tests | objectives: 5.2.1 -->
## Generating unit and integration tests

There are three usual ways to get tests:

| Way | When to use it |
| --- | --- |
| `/tests` in Copilot Chat | Unit tests for the selected code or the open file, in one step. You can add instructions after the command |
| A detailed prompt in chat | You want to choose the scenarios, the framework, the mocks or the type of test |
| Agent mode or Copilot CLI | The tests span several files, and you want Copilot to run them and correct its own mistakes |

A useful test prompt answers four questions:

| Part | Example |
| --- | --- |
| Scope | "Write tests for `confirm` in `OrderService`, not for the whole module" |
| Scenarios | "Cover success, an invalid order number and a mail failure" |
| Technique | "Use pytest and mock the mailer" |
| Verification | "Check that the mailer is called exactly once with the right recipient" |

Copilot follows the conventions that it can see. If the file has no test yet, open one or two existing test files next to it, or reference one in the prompt: Copilot then picks up the framework, the naming and the structure of the project. A rule that applies to every test ("always use Vitest") belongs in the repository custom instructions, not in each prompt.

If the generated tests are wrong, give **examples of inputs and expected outputs**. They tell Copilot what the function should do, which the code alone may not show.

**Unit test or integration test?**

| | Unit test | Integration test |
| --- | --- | --- |
| Verifies | One function or class, isolated | The interaction between components |
| Dependencies | Replaced by mocks | Real ones, or a mock for the external system at the edge |
| Prompt must say | The function and its cases | Which components interact and what the exchange must look like |

A **mock** replaces a database, a mail server or a paid API, so that the test is fast, repeatable and without side effects. It also records the calls, which lets you verify the interaction. Create a new mock in each test: a shared one keeps the calls of the test before. For example:

```python
from unittest.mock import Mock
import pytest
from orders import OrderService

def test_confirm_sends_one_email():
    mailer = Mock()
    OrderService(mailer).confirm(order_id=42, email="ana@example.com")
    mailer.send.assert_called_once_with("ana@example.com", "Order 42 confirmed")

def test_invalid_order_sends_nothing():
    mailer = Mock()
    with pytest.raises(ValueError):
        OrderService(mailer).confirm(order_id=0, email="ana@example.com")
    mailer.send.assert_not_called()
```

The second test is the one that people forget: when the operation fails, the dependency must **not** be called.

For a complex scenario, split the request: first the normal case of one method, then its errors, then the next method. One large prompt ("test everything") tends to give shallow tests.

> **Exam trap.** A mock proves that your code calls the dependency as you expect. It doesn't prove that the real service accepts that call. Keep some tests against the real component or a test instance of it.

<!-- section: edge-cases-assertions | objectives: 5.2.2 -->
## Finding missing cases and writing real assertions

`/tests` gives a starting point, not full coverage. Ask a second question once the first suite exists, with the code **and** the tests in context:

- "Which cases of `shipping_fee` are not covered by these tests?"
- "List the boundary values of each condition, then add the missing tests."
- "Which inputs could make this function fail in a way that the tests don't detect?"

Go through the usual families of edge cases yourself, because Copilot can miss the ones that depend on your business rules:

| Family | Examples |
| --- | --- |
| Boundaries | 0, the exact limit, just below and just above it |
| Empty or missing | Empty string, empty list, null value |
| Invalid type or format | Text instead of a number, malformed date |
| Volume | Very long input, thousands of elements |
| Errors | Timeout, refused access, exception raised by a dependency |
| State | Same call twice, operations in the wrong order |

You can also put the test files and a coverage report in a Copilot Space, and ask what is missing.

**An assertion must be able to fail.** Compare these tests of a function that accepts a weight above 0 and up to 30 kg, with a flat fee up to 2 kg:

```python
import pytest
from shipping import shipping_fee

# Weak: runs the code, verifies almost nothing
def test_fee():
    assert shipping_fee(10) is not None

# Strong: exact values at the boundaries
@pytest.mark.parametrize("weight, expected", [(2, 5), (3, 6.5), (30, 47)])
def test_fee_at_boundaries(weight, expected):
    assert shipping_fee(weight) == expected

# Strong: the error is part of the behavior
@pytest.mark.parametrize("weight", [0, -1, 30.5])
def test_fee_rejects_out_of_range(weight):
    with pytest.raises(ValueError):
        shipping_fee(weight)
```

Warning signs in a generated suite:

| Sign | Why it is a problem | Correction |
| --- | --- | --- |
| "Is not null", "does not throw" only | Passes with a wrong result | Assert the exact value, state or message |
| Expected value computed with the same formula as the code | Repeats the bug of the code | Take the expected value from the specification |
| Everything is mocked, including the code under test | Tests the mock | Mock only the external dependencies |
| Test deleted, skipped or loosened after a failure | Hides the regression | Correct the code, or justify the change of behavior |
| Same case written five times | Coverage looks better than it is | Replace by one parameterized test |

A simple check: introduce a deliberate error in the code (`<` instead of `<=`). If no test fails, the suite doesn't protect that rule.

> **Exam trap.** Copilot derives tests from the **existing** code. If the code contains a bug, the generated test may confirm the bug and pass. Give the expected behavior in the prompt and check the expected values against the requirement.

> **Exam trap.** 100% line coverage means that each line ran, not that each result was verified.

<!-- section: vulnerable-code | objectives: 5.2.3 -->
## Spotting and correcting vulnerable code

Copilot recognizes common weaknesses: SQL injection, cross-site scripting (XSS), cross-site request forgery (CSRF), secrets in the code, missing input validation. Select the code and ask a precise question, such as "Look for injection and access control problems in this handler. For each one, explain the risk and propose a fix." The `/fix` command proposes a correction for the selected code.

```python
# Vulnerable: the input becomes part of the SQL text
cursor.execute(f"SELECT id, name FROM users WHERE email = '{email}'")

# Corrected: the input is passed as a parameter
cursor.execute("SELECT id, name FROM users WHERE email = %s", (email,))
```

Typical corrections to recognize: a parameterized query against SQL injection; output inserted as text (`textContent`) rather than as HTML against XSS; a secret moved to a secret store **and revoked**, because deleting the line leaves it in the Git history.

Copilot Chat isn't a full security analysis. Its answers vary, it may miss a flaw or report one that doesn't exist, and it sees only the context it received. Dedicated tools check the whole repository systematically, at each change:

| Need | Tool |
| --- | --- |
| Find vulnerable patterns and data flows in the code | Code scanning with CodeQL |
| Find a password or a token in the repository, or block it at push time | Secret scanning and push protection |
| Know that a dependency has a known vulnerability | Dependabot alerts, and security updates to correct it |
| Get a proposed fix for a CodeQL alert | Copilot Autofix |
| Understand a finding, or correct the code you are writing | Copilot Chat |
| Get comments on a pull request before the human review | Copilot code review |

**Copilot Autofix** proposes a code change for a supported code scanning alert. It's on by default where CodeQL runs, for public repositories, and for private or internal ones with a GitHub Code Security license; an administrator can disable it. The suggestion may be partial, may change the behavior or may add a dependency that you must check. A separate feature, agentic autofix, assigns alerts to Copilot, which investigates and opens a pull request. An organization must enable it; for an eligible public repository of a personal account, its administrator does.

**Copilot cloud agent** checks its own work before it finishes a pull request: CodeQL on the code, the GitHub Advisory Database for new dependencies (malware, and vulnerabilities rated High or Critical), and secret scanning. These checks don't require a security license. They don't replace your review.

The safe order is:

1. Ask Copilot to explain the finding, and confirm that it's real.
2. Generate the correction and read it, dependencies included.
3. Add a test that fails with the vulnerable version and passes with the correction.
4. Run the full test suite and the scan again.
5. Have a person review the change.

> **Exam trap.** "Copilot found no vulnerability" is never proof that the code is safe. When the answers include code scanning **plus** human review, that option beats another prompt or another model.

> **Exam tip.** Give Copilot the secure practice in advance: a repository instruction such as "always use parameterized queries and never log personal data" acts before the flaw is written.

<!-- section: performance | objectives: 5.2.4 -->
## Improving performance and measuring the effect

Copilot reads the code; it doesn't know which part is slow in production. Bring that information: a profile, the slow query, the volume of data, the target.

| Weak request | Better request |
| --- | --- |
| "Make this faster" | "This function takes 4 s for 50,000 orders. The profile shows 90% of the time in the nested loop. Propose a version below 0.5 s, with the same results and order" |
| "Optimize this query" | "Here are the query, the indexes and the execution plan. Explain the cost, then propose one change at a time" |

In Visual Studio, `/optimize` analyzes the running time of the selected code. Elsewhere, an ordinary prompt does the same work.

What Copilot often proposes, and the price to check:

| Proposal | Good for | Check |
| --- | --- | --- |
| Set or dictionary instead of a search in a list | Repeated lookups | Memory, order of the results |
| One grouped query instead of one per element | Loops that call a database | Size of the result, transactions |
| Better algorithm | Large volumes | Same results on edge cases |
| Cache | Same computation repeated | Invalidation, stale data, memory |
| Parallel execution | Independent tasks | Shared state, error handling, limits of the called service |
| Streaming instead of loading everything | Large files | Error in the middle of the processing |

Then follow a loop: **measure, change one thing, test, measure again**.

```bash
# 1. Find the slow part, 2. time it before and after, 3. check the behavior
python -m cProfile -s cumtime report.py
python -m timeit -s "from report import build, sample; data = sample(50000)" "build(data)"
python -m pytest
```

- Write or complete the tests **before** the change: they prove that the behavior is preserved.
- Compare on the same machine, with realistic data and several runs. A change that helps with 10 rows may do nothing, or harm, with a million.
- Ask Copilot for the benchmark too, but read it: it must measure the right function and exclude the preparation of the data.
- Keep the simpler version if the gain is small. Readable code has value.

> **Exam trap.** A comment such as "reduces complexity from O(n²) to O(n)" in the answer isn't a measurement. The right next step is a benchmark on representative data and the existing tests, not an immediate merge.

<!-- section: key-points -->
## Key points

- `/tests` starts a suite; a precise prompt gives scope, scenarios, framework, mocks and what to verify.
- Open or reference an existing test file so that Copilot follows the project's framework and style.
- Mock external systems, check that they are called correctly, and that they are **not** called when the operation fails.
- Ask what is missing, then add the boundary, empty, invalid and error cases that depend on your rules.
- An assertion must be able to fail; expected values come from the requirement, not from the code.
- Copilot helps to find and correct common flaws, but CodeQL, secret scanning, Dependabot and human review stay necessary.
- Copilot Autofix proposes a fix for a code scanning alert; you review and test it.
- For performance: profile, change one thing, run the tests, measure again on realistic data.
