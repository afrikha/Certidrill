# QZ-kcsa-54-service-mesh

File: `content/kcsa/quizzes/54-service-mesh.yaml` (10 `single`; 5.4.1 ×5, 5.4.2 ×2, 5.4.3 ×3). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-05): Istio / Security, Istio / Overview (ambient), Installing the Sidecar, SPIFFE Concepts, SPIRE Concepts.

## Chapter issues
- Nothing found wrong. The Istio page confirms the narrowest-policy precedence, the `PERMISSIVE` default, and CUSTOM→DENY→ALLOW. It also confirms that `principals`/`namespaces` require mTLS, and it warns about a "policy bypass when plain text traffic is used with the permissive mutual TLS mode". The chapter could add that DENY-bypass trap explicitly (Q10 tests it).
- The chapter states that ztunnel and core waypoint features are stable. The fetched ambient overview page gives no release stage, so this is not verified here.

## Doubts
- Q8: ztunnel enforcing an identity-only (L4) `ALLOW` policy selected with `selector` is based on the overview ("L4 authorization" in ztunnel). The attachment details (selector vs targetRefs) were not fetched.
- SPIFFE federation was not used: neither fetched SPIFFE page covers it.
