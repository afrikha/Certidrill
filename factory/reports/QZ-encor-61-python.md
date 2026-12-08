# QZ-encor-61-python — report

Quiz `content/encor/quizzes/61-python.yaml`: 10 questions on 6.1.1 (7 single, 1 multi, 1 dragdrop, 1 ordering; positions 6–10: dragdrop, single, multi, ordering, single). `npx tsx factory/check-quiz.ts encor 61-python`: 0 problem(s), 0 warning(s).

## Verification

- Every Python exhibit was run with Python 3 in a scratch folder; the expected outputs and the error types are the real ones (Q6: `KeyError`, `TypeError`, `IndexError`, `ValueError` for `int("1.0")`, `'R1'` for index -1).
- Q7 (HTTP 500 with a JSON body, no `raise_for_status()`): reproduced with Requests 2.34.2 against a local test server; the script stops with `KeyError: 'response'`. Backed by the Requests Quickstart ("the success of the call to r.json() does not indicate the success of the response", `raise_for_status()` raises `HTTPError` for 4xx/5xx).
- Pages fetched on 2026-12-08: Requests Quickstart; docs.python.org tutorial chapters 3, 4, 5, 8; library pages json, Built-in Types (dict `len`, `d[key]`, `get`), Built-in Exceptions, Built-in Functions (`int()` accepts only strings that represent an integer; not used as a reference because its exact title was not confirmed).

## Doubts and closeness to the mock exam

- No unverified fact is used. The JSON bodies are presented as saved or sample data, not as the exact output of a Cisco API, so no Catalyst Center field or value is asserted beyond what the chapter already uses.
- Q9 (finally runs before a `return` takes effect; function without `return` returns `None`) uses `try`/`except`/`finally` like the mock item `encor-6a-py-try-else-finally`, but tests a different decision (finally versus return, a positional argument overriding a default, `None` printed by the caller).
- Q10 uses `dict.get()` with a default, like `encor-6a-py-get-default`, and the same release numbers as `encor-6a-py-list-comprehension`; the decision tested is different (counter idiom, `continue` skipping an assignment, loop variable kept after the loop).
- Chapter 61: no error found. One possible addition for FIX-course: the chapter does not say that `int()` rejects a decimal string such as `"1.0"` (Q6 relies on the chapter's `ValueError` definition "right type, wrong value", which covers it).
