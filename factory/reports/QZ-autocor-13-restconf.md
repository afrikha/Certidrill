# QZ-autocor-13-restconf — report

Date: 2026-12-22. `content/autocor/quizzes/13-restconf.yaml`: 10 questions, all objective 1.3.1, all `status: draft`. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Check: `npx tsx factory/check-quiz.ts autocor 13-restconf` → 0 problem(s), 0 warning(s).

| # | Type | Level | Decision tested |
| --- | --- | --- | --- |
| 1 | single | 1 | RESTCONF needs TCP 443 (HTTPS), separate from NETCONF on 830 |
| 2 | single | 1 | GET without `content` returns configuration and state data |
| 3 | single | 2 | GET on an RPC gives 405; an RPC is invoked with POST |
| 4 | single | 2 | PUT on one ACL instance, against PATCH, POST and PUT on the container |
| 5 | single | 2 | API root taken from `host-meta`, not hard-coded |
| 6 | single | 3 | Key order, `%2F`, `%2C` and module name in one URI |
| 7 | dragdrop | 3 | VLANs present after PUT or PATCH on the container or on an entry |
| 8 | ordering | 3 | Renaming an ACL that is in use (a key cannot be changed) |
| 9 | multi (2) | 3 | Reading a script log: 201 then 204, 404, 409, 412 |
| 10 | multi (3) | 3 | OSPF `network` change: `area` is a leaf, `wildcard` is a key |

## Verification

- Method, status code, key encoding, discovery and query parameter facts: read in RFC 8040; tree diagram prefixes: RFC 8340.
- Key and leaf names (`vlan-list`, `remote-span`, `extended`, `access-list-seq-rule`, `network`, `access-group`): read in the IOS XE 17.18.1 YANG modules on github.com/YangModels/yang.
- Question 6: the tree was generated with pyang from two small modules, and the four URIs were tested with yangson. Only the answer finds the leaf.
- RESTCONF chapter of the IOS XE 17.18.x guide: read through WebFetch.

## Doubts and unverified facts

- No device was available. The answers of questions 7 to 10 follow RFC 8040, and their stems say so or give the conditions. The status that IOS XE returns for an unencoded `/` (404 in question 9) was not reproduced; the answer does not depend on it.
- The 17.18 guide does not state port 443; question 1 takes the default port from RFC 8040, section 2.2.

## Chapter 13

- Section `errors`: the JSON example gives `data-exists` for a POST on an existing resource; RFC 8040, section 4.4.1, says `resource-denied` (already logged in FIX-autocor-bank-automation-2). No question gives an error-tag.
- Section `query-parameters`: `fields` also returns 400 with another method (section 4.8.3; already logged). No question depends on it.
- Section `errors`, 401/403 row: RFC 8040 suggests 401 for a read without rights (section 4.3), 403 for a write, and allows 404 for both. The table could say so. No question depends on it.
- No mock-exam question of 1.3.1 was found wrong.
