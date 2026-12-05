# QZ-kcsa-28-etcd — report

Quiz: `content/kcsa/quizzes/28-etcd.yaml`, 10 `single` questions (2.8.1 ×2, 2.8.2 ×3, 2.8.3 ×5). Check: 0 problem(s), 0 warning(s).

## Verified (fetched 2026-12-05)
- Operating etcd clusters for Kubernetes: access to etcd = root; only API servers; `--client-cert-auth` + `--trusted-ca-file`; `--peer-*` flags; API server `--etcd-certfile/--etcd-keyfile/--etcd-cafile`; snapshot contains all state, encrypt snapshot files.
- Encrypting Confidential Data at Rest: provider table (aescbc weak, aesgcm rotate every 200,000 writes, secretbox strong, kms v2 strongest and stable since v1.29, kms v1 deprecated since v1.28); first provider encrypts; identity first = no encryption; HA key rotation steps; local keys don't protect against host compromise.
- etcd.io Transport security model: client/peer flags, auto-TLS self-signed (no authentication), example URLs on 2379 (client) and 2380 (peer).

## Doubts / unverified
- Title of the etcd.io page: WebFetch did not return it verbatim; used "Transport security model" (the page's known heading). Please confirm.
- Ports 2379 (client) / 2380 (peer) are verified only through example URLs on the etcd page (and Kubernetes examples), not an explicit sentence.
- Chapter: "etcd has its own optional user authentication, but Kubernetes does not use it" — not verified; not used in the quiz.
- Profile says KMS v1 "disabled by default since v1.29": only "deprecated since v1.28" was verified.
- Mock-exam questions of 2.8.x: none found wrong.
