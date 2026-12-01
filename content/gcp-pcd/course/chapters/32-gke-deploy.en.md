On GKE the developer owns the Kubernetes manifests: the Deployment that runs the containers, the probes that tell Kubernetes and the load balancer when a Pod can take traffic, and the HorizontalPodAutoscaler that adds and removes replicas. Exam questions show a symptom (Pods restarted during a slow start, traffic sent to Pods that are not ready, an HPA that never scales) or a requirement (zero-downtime rollout, scale on queue depth, call a Google Cloud API without keys) and ask which field, object or command fixes it.

<!-- section: deploy-containers | objectives: 3.2.1 -->
## Deploying containerized applications

A typical application is a **Deployment** (stateless Pods managed through ReplicaSets), a **Service** that gives the Pods a stable address, and an exposure object (Gateway or Ingress) for HTTP traffic from outside the cluster.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders-api
  namespace: shop
spec:
  replicas: 3
  selector:
    matchLabels:
      app: orders-api
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: orders-api
    spec:
      serviceAccountName: orders-ksa
      containers:
      - name: api
        image: europe-west1-docker.pkg.dev/example-prod/shop/orders-api@sha256:3f1c...
        ports:
        - containerPort: 8080
        envFrom:
        - configMapRef:
            name: orders-config
        resources:
          requests:
            cpu: 250m
            memory: 256Mi
          limits:
            memory: 512Mi
```

| Field or object | What it controls | Exam point |
| --- | --- | --- |
| `selector.matchLabels` | Which Pods the Deployment owns | Must match the template labels; immutable after creation |
| `image` with `@sha256:` digest | The exact image that runs | A tag such as `latest` can move; a digest is reproducible and is what Binary Authorization verifies |
| `resources.requests` | What the scheduler reserves | Needed for HPA utilization targets; Autopilot bills and sizes Pods from requests |
| `strategy.rollingUpdate` | `maxSurge` (extra Pods above `replicas`) and `maxUnavailable` (Pods allowed down) | Both default to 25 %. `maxUnavailable: 0` keeps full capacity during the rollout |
| `strategy.type: Recreate` | Stops all old Pods before starting new ones | Downtime; only when two versions cannot run side by side |
| `serviceAccountName` | Kubernetes ServiceAccount of the Pod | Identity used by Workload Identity Federation for GKE |
| ConfigMap / Secret | Configuration injected as environment variables or files | Rebuild-free configuration; sensitive values better in Secret Manager |

Other workload objects: **StatefulSet** (stable Pod names and one PersistentVolumeClaim per replica: databases, brokers), **DaemonSet** (one Pod per node: agents), **Job** (run to completion, with `backoffLimit`) and **CronJob** (Job on a schedule).

Day-to-day commands:

```bash
gcloud container clusters get-credentials prod-cluster --location=europe-west1
kubectl apply -f k8s/                         # declarative create or update
kubectl rollout status deployment/orders-api -n shop
kubectl set image deployment/orders-api api=europe-west1-docker.pkg.dev/example-prod/shop/orders-api:v2 -n shop
kubectl rollout history deployment/orders-api -n shop
kubectl rollout undo deployment/orders-api -n shop   # back to the previous revision
kubectl get pods -n shop -l app=orders-api
kubectl describe pod orders-api-7d9f8c-x2k4q -n shop # events: image pull, scheduling, probes
kubectl logs deployment/orders-api -n shop --previous
```

A rollout starts only when the **Pod template** changes (image, environment, labels). Changing a ConfigMap that is consumed as environment variables does not restart the Pods: run `kubectl rollout restart deployment/orders-api`.

**Exposing the application.**

| Requirement | Object |
| --- | --- |
| Reach the Pods from inside the cluster | Service `type: ClusterIP` (default) |
| External or internal Application Load Balancer for HTTP(S), path and host routing | Gateway API (`Gateway` + `HTTPRoute`) or Ingress |
| Layer 4 TCP/UDP load balancer | Service `type: LoadBalancer` |
| Load balancer sends traffic directly to Pod IPs | Container-native load balancing (network endpoint groups); default for Gateway and for Ingress on VPC-native clusters |

**Calling Google Cloud APIs from Pods.** Use **Workload Identity Federation for GKE**: always enabled on Autopilot; on Standard, enable the workload pool on the cluster and `GKE_METADATA` on the node pools. Then either grant IAM roles directly to the Kubernetes ServiceAccount principal, or link the Kubernetes ServiceAccount to an IAM service account.

```bash
# Option 1: grant a role directly to the Kubernetes ServiceAccount
gcloud projects add-iam-policy-binding example-prod \
  --role=roles/pubsub.publisher \
  --member=principal://iam.googleapis.com/projects/123456789012/locations/global/workloadIdentityPools/example-prod.svc.id.goog/subject/ns/shop/sa/orders-ksa

# Option 2: link the Kubernetes ServiceAccount to an IAM service account
gcloud iam service-accounts add-iam-policy-binding orders@example-prod.iam.gserviceaccount.com \
  --role=roles/iam.workloadIdentityUser \
  --member="serviceAccount:example-prod.svc.id.goog[shop/orders-ksa]"
kubectl annotate serviceaccount orders-ksa -n shop \
  iam.gke.io/gcp-service-account=orders@example-prod.iam.gserviceaccount.com
```

Client libraries in the Pod then find credentials through Application Default Credentials, with no code change and no key.

> **Exam trap.** Mounting a service account key file as a Kubernetes Secret works, but it is never the recommended answer: keys are long-lived and must be rotated. Granting the role to the **node** service account is wrong too, because every Pod on the node would inherit it.

> **Exam tip.** For a secret value (database password, API key), the preferred answer is Secret Manager read by the application through Workload Identity Federation for GKE, or the Secret Manager add-on for GKE that mounts secrets as volumes, rather than a Kubernetes Secret that is only base64-encoded.

<!-- section: health-checks | objectives: 3.2.2 -->
## Health checks: startup, readiness and liveness probes

The kubelet runs three kinds of probes on each container. They answer different questions and trigger different actions.

| Probe | Question | Action on failure | Use it for |
| --- | --- | --- | --- |
| `startupProbe` | Has the application finished starting? | Container restarted once `failureThreshold` is reached. Liveness and readiness probes are disabled until it succeeds | Slow-starting applications (cache warm-up, migrations, JVM start) |
| `readinessProbe` | Can the container serve traffic **now**? | Pod removed from Service endpoints and load balancer backends; **no restart** | Dependency unavailable, warm-up, temporary overload |
| `livenessProbe` | Is the process still healthy? | Container **killed and restarted** | Deadlock or hung process that does not exit by itself |

```yaml
      containers:
      - name: api
        image: europe-west1-docker.pkg.dev/example-prod/shop/orders-api@sha256:3f1c...
        startupProbe:
          httpGet:
            path: /healthz
            port: 8080
          periodSeconds: 10
          failureThreshold: 30      # up to 300 seconds to start
        readinessProbe:
          httpGet:
            path: /ready
            port: 8080
          periodSeconds: 5
          failureThreshold: 2
        livenessProbe:
          httpGet:
            path: /healthz
            port: 8080
          periodSeconds: 10
          failureThreshold: 3
```

| Field | Default | Meaning |
| --- | --- | --- |
| `initialDelaySeconds` | 0 | Wait before the first probe |
| `periodSeconds` | 10 | Interval between probes |
| `timeoutSeconds` | 1 | Time allowed for each probe |
| `failureThreshold` | 3 | Consecutive failures before the action |
| `successThreshold` | 1 | Consecutive successes to be healthy again (must be 1 for liveness and startup) |

Probe mechanisms: `httpGet` (2xx or 3xx is success), `tcpSocket` (port accepts a connection), `grpc` (gRPC health checking protocol) and `exec` (command exits with 0).

Design rules that the exam tests:

- The **liveness** endpoint checks only the process itself. If it checks the database, a database outage restarts every Pod at once and makes things worse; dependency checks belong in **readiness**.
- A slow start is solved with a **startup probe** (or a larger `failureThreshold` on it), not with a large `initialDelaySeconds` on the liveness probe, which also delays detection of later failures.
- A Pod is ready only when all its containers are ready; only ready Pods receive Service traffic.

**Load balancer health checks.** With container-native load balancing, the Google Cloud load balancer health-checks the Pods itself, and Pod readiness gates make a new Pod receive traffic only once the load balancer sees it as healthy. For Ingress, the controller can derive the load balancer health check from the readinessProbe, but only if the Pods exist when the Ingress is created; later probe changes are not propagated. When the health-check path differs from `/`, set it explicitly (a `BackendConfig` for Ingress, a `HealthCheckPolicy` for Gateway).

> **Exam trap.** An application that returns 200 only on `/healthz` while `/` returns 404 makes the load balancer mark every backend unhealthy (HTTP 502 to users) even though the Pods run fine: configure the load balancer health-check path, not the liveness probe.

**Graceful shutdown.** When a Pod is deleted (rollout, scale-in, node upgrade), it is removed from endpoints and its containers receive `SIGTERM`; after `terminationGracePeriodSeconds` (default 30 seconds) they receive `SIGKILL`. Handle `SIGTERM` to finish in-flight requests, and add a short `preStop` hook if the load balancer needs time to stop sending traffic. A PodDisruptionBudget (`minAvailable` or `maxUnavailable`) limits how many replicas voluntary disruptions such as node upgrades can evict at once.

<!-- section: hpa | objectives: 3.2.3 -->
## Horizontal Pod Autoscaler: scaling and metrics

The HorizontalPodAutoscaler (HPA) changes the `replicas` of a Deployment or StatefulSet between `minReplicas` and `maxReplicas`. GKE recalculates about every 15 seconds:

```text
desiredReplicas = ceil( currentReplicas × currentMetricValue / targetMetricValue )
```

No action is taken while the ratio is within a 10 % tolerance of 1.0. With several metrics, the HPA computes a replica count for each and keeps the **highest**.

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: orders-api
  namespace: shop
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: orders-api
  minReplicas: 3
  maxReplicas: 30
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 60
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
      - type: Percent
        value: 50
        periodSeconds: 60
```

The imperative shortcut for a CPU target (current kubectl documents `--cpu`: a percentage such as `60%` targets average utilization of the request, a quantity such as `500m` targets an average value):

```bash
kubectl autoscale deployment orders-api -n shop --cpu=60% --min=3 --max=30
kubectl get hpa -n shop
kubectl describe hpa orders-api -n shop     # current metrics, conditions, scaling events
```

| Metric `type` | Source | Example |
| --- | --- | --- |
| `Resource` | CPU or memory of the Pods, as `Utilization` (percent of the **request**) or `AverageValue` | 60 % of the CPU request |
| `Pods` | Custom metric reported per Pod, averaged | Requests per second per Pod |
| `Object` | Metric of another Kubernetes object | Requests per second on an Ingress |
| `External` | Metric from outside the cluster, such as Cloud Monitoring | Undelivered messages of a Pub/Sub subscription |

Scaling on a queue: a worker Deployment that pulls from Pub/Sub should scale on the backlog, not on CPU. With the Custom Metrics Stackdriver Adapter installed, an `External` metric reads the Cloud Monitoring metric of the subscription:

```yaml
  metrics:
  - type: External
    external:
      metric:
        name: pubsub.googleapis.com|subscription|num_undelivered_messages
        selector:
          matchLabels:
            resource.labels.subscription_id: orders-sub
      target:
        type: AverageValue
        averageValue: "50"
```

**Behavior.** `behavior.scaleUp` and `behavior.scaleDown` set a `stabilizationWindowSeconds` and policies (`Pods` or `Percent` per `periodSeconds`). In GKE the scale-down stabilization window defaults to 300 seconds, which prevents flapping when load oscillates. Lower it only if fast scale-in matters more than stability; raise the scale-up limits for spiky traffic.

> **Exam trap.** A `Utilization` target needs `resources.requests` for that resource on **every** container of the Pod. Without them the HPA cannot compute utilization, reports the metric as unavailable and never scales.

| Need | Tool |
| --- | --- |
| More replicas when load grows | HorizontalPodAutoscaler |
| Right-size CPU and memory requests of each Pod | VerticalPodAutoscaler (VPA) |
| More nodes when Pods are `Pending` for lack of capacity | Cluster autoscaler (Standard node pools) or Autopilot, which provisions capacity for the Pods automatically |
| Requests too low to schedule correctly, plus horizontal scaling | Multidimensional Pod autoscaling or VPA on metrics other than the one the HPA uses |

> **Exam trap.** Do not run an HPA and a VPA that both act on CPU or memory for the same workload: the VPA changes the requests that the HPA divides by, and the two fight. Also, `kubectl scale` sets `replicas` once; with an HPA attached, the HPA overrides it on the next cycle, so change `minReplicas` instead.

> **Exam tip.** The HPA adds Pods, not nodes. If new replicas stay `Pending`, the fix is node capacity (cluster autoscaler on the node pool, or Autopilot), not a higher `maxReplicas`.

<!-- section: key-points -->
## Key points

- Deployment plus Service plus Gateway or Ingress; reference images by digest from Artifact Registry; set `resources.requests`.
- Rolling update defaults: `maxSurge` and `maxUnavailable` 25 %; `maxUnavailable: 0` keeps capacity; `kubectl rollout undo` rolls back.
- Pods call Google Cloud APIs through Workload Identity Federation for GKE, never through key files or the node service account.
- Startup probe for slow starts, readiness to stop traffic without restarting, liveness to restart a hung process; dependency checks go in readiness only.
- Load balancer health checks are separate from kubelet probes: set the right path when `/` does not return 200.
- HPA: `autoscaling/v2`, about every 15 seconds, 10 % tolerance, highest of several metrics, 300-second scale-down stabilization by default in GKE.
- Utilization targets require requests; queue workers scale on an `External` Pub/Sub backlog metric; HPA adds Pods, the cluster autoscaler or Autopilot adds nodes.
