# QZ-kcna-24-storage — report

File: `content/kcna/quizzes/24-storage.yaml` (10 `single`, ids kcna-qz-24-01..10). Check: `npx tsx factory/check-quiz.ts kcna 24-storage` → 0 problem(s), 0 warning(s).

Coverage: 2.4.1 (q1, q7), 2.4.2 (q2, q8, q9), 2.4.3 (q3, q6), 2.4.4 (q4), 2.4.5 (q5, q10). Decisions differ from the bank: downwardAPI volume, binding to a larger PV, retroactive default StorageClass, CSI out-of-tree upgrade, Deployment sharing one claim, WaitForFirstConsumer Pending (with the `nodeName` trap), generic ephemeral volumes, a `Released` PV not rebinding, patching an existing PV to `Retain`, and StatefulSet `whenScaled: Delete` combined with a `Retain` class on scale-up.

## Pages fetched
Persistent Volumes; Ephemeral Volumes; StatefulSets; Change the Reclaim Policy of a PersistentVolume; Volumes; Storage Classes.

## Doubts
- q4: only one 2.4.4 question. The bank already covers volumeHandle, sidecars, the DaemonSet node plugin, migration and snapshots, so the quiz tests the out-of-tree release cycle. Per the Volumes page, CSI drivers "may not be compatible across all Kubernetes releases"; the stem therefore says the new release supports the cluster's version.
- q10: the StatefulSet page does not say in words what happens on scale-up after `whenScaled: Delete`. The answer (new claims from the template, fresh volumes, old PVs `Released` because the class is `Retain`) combines the page's per-Pod claim creation with the PV docs (a Released volume is not available to another claim).
- q5: the StatefulSet page is the reference that contrasts per-replica claims; the sharing of one claim by all replicas of a Deployment is from the chapter.

## Chapter / mock exam
- The StatefulSets page still says that the `StatefulSetAutoDeletePVC` feature gate must be enabled to use `persistentVolumeClaimRetentionPolicy`, yet it marks the feature stable since v1.32 and enabled by default. The chapter's statement (stable since v1.32) is right. The page's sentence is stale.
- The fetched StatefulSets text does not show the claim naming pattern `<template>-<statefulset>-<ordinal>`. The chapter and the mock question `kcna-2d-sts-pvc-name` rely on it; it is correct (`www-web-1`), but cite a page that shows it if that question is reviewed.
- The Persistent Volumes page says that for v1.37 only `nfs` and `hostPath` support `Recycle`. The chapter just says it is deprecated, which is consistent.
