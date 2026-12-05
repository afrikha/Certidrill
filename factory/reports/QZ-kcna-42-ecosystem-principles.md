# QZ-kcna-42-ecosystem-principles — report

File: `content/kcna/quizzes/42-ecosystem-principles.yaml` (10 `single`, objectives 4.2.1–4.2.5). Check: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-05)
glossary.cncf.io Loosely Coupled Architecture; kubernetes.io blog CSI GA, Horizontal Pod Autoscaling, Vertical Pod Autoscaling, Jobs; knative.dev Supported autoscaler types; keda.sh Concepts; github.com/opencontainers/runc; github.com/kubernetes/autoscaler VPA known-limitations; cert-manager.io docs.

## Doubts / not verified verbatim
- Q4: the cold start after scale to zero is the chapter's statement; the Knative page fetched only confirms that the default KPA supports scale to zero.
- Q6: the twelve-factor "admin processes" factor is from the chapter; 12factor.net is not an allowed reference host, so the question cites the Jobs page.
- Q7: runc's README says it is "mostly employed by other higher level container software"; that containerd and CRI-O call runc by default is general knowledge.

## Chapter issues (not edited)
- 4.2.2: the chapter's warning about HPA and VPA on the same metric is correct; it could add the documented alternative (HPA on custom or external metrics, Q8) and that VPA `Auto` mode is deprecated since VPA 1.4.0 (alias of `Recreate`).
- 4.2.3: the chapter says scale to zero is "on by default with the Knative Pod Autoscaler" but does not say that the HPA autoscaler class does not support it (Q9).
