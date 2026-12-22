# QZ-autocor-42-ai-security-risks — report

Quiz: `content/autocor/quizzes/42-ai-security-risks.yaml`, 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering), all `status: draft`, objective 4.2.1. Check: 0 problem(s), 0 warning(s).

The 44 mock-exam questions of 4.2.1 were read, plus the 4c, 4d and 4e questions on approval, injection and credentials. Decisions tested here: direct injection (01), excessive agency without an attacker (02), leftover trial tool (03), path built from model output (04), reading a client configuration file (05), findings to MCP controls (06), chain of an indirect injection (07), what a `show`-only filter leaves open (08), approval of a summary instead of the call (09), open-ended destination as an exfiltration path (10).

## Pages read (2026-12-22)

OWASP LLM01, LLM02, LLM05, LLM06, LLM07, LLM10; MCP Security Best Practices, Local Server Security, Streamable HTTP, Tools, Connect to local servers (layout of the configuration file); Python `pathlib`.

## Checked locally

- 04: with `pathlib`, an absolute name replaces the base directory, and `is_relative_to()` alone accepts a path with `..`; the check is correct after `resolve()`.
- 08: the pattern refuses `configure terminal`, line breaks, `|` and `;`.
- The Python exhibits compile and the JSON exhibit parses. The tools were not run: FastMCP and Netmiko are not installed here.

## Doubts

- 04 needs basic Python path knowledge that chapter 42 gives only as "a file path" in the improper output handling row.
- 05: the narrowest-directory rule comes from the MCP local server guidance; chapter 42 only says that a local server has access to files and credentials. The chapter could add one sentence.
- 05: the version in `server-filesystem@2.4.1` is the one shown in the MCP documentation; the answer does not depend on its number.
- 06, finding 1 overlaps in topic with autocor-4b-origin-403 (status code) and autocor-4b-loopback-not-auth (loopback is not authentication); the decision differs.
- 08 and 09: the code is written for the question, not taken from documentation.
- 10: the public chat service is a condition given in the stem, not a fact about a product.

## Chapter and mock exam

- Chapter 42: no wrong statement found in the parts used. The addition already logged in FIX-autocor-bank-ai-2 (127.0.0.1 is not an authentication boundary) is confirmed on the Local Server Security page and is needed for question 06.
- Mock-exam questions of 4.2.1: no error found while reading them for overlap. This was not a full review.
