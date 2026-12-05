# QZ-kcsa-57-admission-control — report

File: `content/kcsa/quizzes/57-admission-control.yaml` (10 `single`; objectives 5.7.1 ×3, 5.7.2 ×2, 5.7.3 ×2, 5.7.4 ×3). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
kubernetes.io: Admission Control in Kubernetes; Validating Admission Policy; Dynamic Admission Control. kyverno.io: ImageValidatingPolicy. Gatekeeper: Handling Constraint Violations (site page, then the same document on github.com, because the checker only accepts github.com for Gatekeeper).

## Mock-exam overlap avoided
Bank covers: EventRateLimit, `--enable-admission-plugins`, Kyverno generate, MutatingAdmissionPolicy, Kyverno YAML vs Rego, `failurePolicy: Ignore` fail-open, RBAC on webhook configurations, `matchConditions`, validating after mutations, missing VAP binding, `objectSelector` opt-out, ConstraintTemplate holds Rego, Constraint needed, deadlock + namespace exclusion, ImagePolicyWebhook, admission operations (no reads).
Quiz tests: phase order, AlwaysPullImages, `validationActions: [Warn, Audit]`, Gatekeeper `dryrun`, default timeout 10 s + default `Fail`, Kyverno ImageValidatingPolicy for keyless cosign, VAP `paramKind` + two bindings with `paramRef`, NodeRestriction and the `node-restriction.kubernetes.io/` prefix (not in the default list), wildcard mutating webhook exposure, namespace-label exemption abused by teams that can patch namespaces.

## Doubts / unverified
- Q57-06: Kyverno ImageValidatingPolicy is "Stable" per kyverno.io (v1.20.0 docs). The `Deny` action name is from the page summary (`validationActions` Deny or Audit).
- Q57-07 option b: "a binding's `paramRef` is a single reference" follows from the page (paramRef takes `name` or `selector`); a `selector` can match several parameter objects, but the scope per limit still needs separate bindings, so the answer stays unique.
- Q57-09: "the webhook receives the full object including Secret data" is inferred from the AdmissionReview `object` field; the page doesn't discuss Secrets explicitly (the chapter does).
- Q57-10: the fix relies on RBAC on namespaces; a stronger fix (selecting on `kubernetes.io/metadata.name`, which the control plane sets and users cannot change) was not used because it wasn't verified in a fetched page this session.

## Chapter issues
- The chapter's default-plugin list matches v1.37 on the fetched page (which also includes DefaultIngressClass, DefaultTolerationSeconds, PersistentVolumeClaimResize, StorageObjectInUseProtection, TaintNodesByCondition). No error.
- NodeRestriction row: the chapter could add that kubelets cannot set `node-restriction.kubernetes.io/` (and `node-role.kubernetes.io/`) labels or change their taints — the workload-isolation use case on the fetched page.
- 5.7.3 table says Kyverno modes "Enforce or audit"; the newer CEL policy types (ValidatingPolicy, ImageValidatingPolicy) use `validationActions` (Deny/Audit/Warn) instead of `validationFailureAction`. Minor.
