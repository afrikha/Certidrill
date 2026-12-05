# QZ-kcsa-211-storage — report

Quiz: `content/kcsa/quizzes/211-storage.yaml` (10 `single`, ids kcsa-qz-211-01..10). Check: 0 problem(s), 0 warning(s).

Objectives: 2.11.1 (q1, q4, q9), 2.11.2 (q6, q10), 2.11.3 (q2, q3, q5, q7, q8). No mock-exam decision reused (mocks already cover Delete for shared classes, local PV, PV create escalation, default class, EncryptionConfiguration vs volumes, CSI role, StorageClass parameters, fsGroup for non-root, RWOP, read-only sidecar, PVC namespace).

## Verified (kubernetes.io, fetched 2026-12-05)
- Persistent Volumes: Retain → Released, data remains, not available to another claim; manual reclaim steps; Recycle deprecated, basic `rm -rf`, only nfs/hostPath support it in 1.37; dynamic volumes inherit the class policy (default Delete); access modes do not enforce write protection; RWOP stable since v1.29; PV `mountOptions` supported by csi, iscsi, nfs; claimRef removal makes a PV Available.
- Volumes: readOnly per container; not recursive by default; `recursiveReadOnly` (Disabled/IfPossible/Enabled) stable since v1.33 and its requirements; Bidirectional propagation privileged only.
- Configure a Security Context: fsGroup ownership and new-file group; fsGroupChangePolicy OnRootMismatch/Always and slow start on large volumes.
- Resource Quotas: `<class>.storageclass.storage.k8s.io/persistentvolumeclaims` and `/requests.storage`.

## Not verified / doubts
- q6: `sec=krb5p` is the standard NFS Kerberos privacy option (general NFS knowledge, not on kubernetes.io). The distractor explanation "the NFS mount is made by the node, not by the Pod" is general knowledge.
- q10 claims that creating a PVC naming a class needs no RBAC permission on StorageClass objects (consistent with how RBAC checks only the PVC request; not quoted from a fetched page). A built-in ValidatingAdmissionPolicy would also work but is not among the options.
- The chapter's hostPath risk wording (kubelet credentials, runtime socket) and "Secret volumes in tmpfs" could not be checked: those passages were not in the fetched parts of the Volumes page (part of hostPath text may have moved to a "Volume Types" reference page). Not used in the quiz.

## Chapter / mock-exam issues
- None found wrong. Minor: the chapter could add that in v1.37 only `nfs` and `hostPath` support `Recycle`, and that `recursiveReadOnly: Enabled` also requires `mountPropagation` unset or `None`.
