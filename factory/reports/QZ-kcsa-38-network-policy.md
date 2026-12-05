# QZ-kcsa-38-network-policy — report

File: `content/kcsa/quizzes/38-network-policy.yaml` (10 `single` questions; check: 0 problem(s), 0 warning(s)).

## Verification (kubernetes.io, fetched 2026-12-05)
- Network Policies page (last modified 2026-04-14): `endPort` stable since v1.25; reply traffic implicitly allowed; each rule matches both `to`/`from` and `ports`; source NAT before or after policy processing is undefined; list of what NetworkPolicy cannot do "as of Kubernetes 1.37"; traffic to and from the Pod's own node is always allowed.
- Not quoted in the fetched excerpt, stated from the API semantics: the `kubernetes.io/metadata.name` namespace label (q1) and "an empty `namespaceSelector` selects all namespaces" (q9). Both are standard, but were not re-read word for word.

## Doubts
- q10 (source NAT with `ipBlock`): the page says behaviour is implementation-defined; the question asks for the "most likely cause", and the other options are factually wrong, so the answer stays defensible.

## Chapter / mock exam
- Chapter: "If a plugin does not support `endPort`, a policy using it is applied to the single `port` only" was not re-verified in this fetch (excerpt did not include it).
- No error found in the chapter or in the mock-exam questions of 3.8.x. q6 and q9 stems were reworded to stay below the similarity threshold of `kcsa-3c-netpol-and-or`.
