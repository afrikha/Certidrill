Cloud CDN caches HTTP(S) responses at Google's edge, in front of a **global external Application Load Balancer** or a **classic Application Load Balancer**. It is not a separate product with its own endpoint: you enable it on a **backend service** or a **backend bucket** of the load balancer's URL map. Exam questions give an origin (instance groups, a Cloud Storage bucket, Cloud Run, an on-premises or third-party server, an S3 bucket) and a requirement (offload the origin, private origin, stale content to remove, cache hit ratio too low), and the options differ by the backend type, the cache mode, the cache key or the invalidation method.

<!-- section: cdn-supported-origins | objectives: 3.2.1 -->
## Cloud CDN for Google Cloud origins

| Origin | Load balancer backend | Where Cloud CDN is enabled |
| --- | --- | --- |
| Managed instance groups (Compute Engine) | Backend service with instance group backends | `--enable-cdn` on the backend service |
| GKE Services | Backend service with zonal NEGs, created by GKE Ingress or GKE Gateway | Backend service, configured from Kubernetes (for example a BackendConfig for Ingress) |
| Cloud Storage bucket | **Backend bucket** | `--enable-cdn` on the backend bucket |
| Cloud Run, App Engine, Cloud Run functions | Backend service with a **serverless NEG** | `--enable-cdn` on the backend service |
| External server or object store | Backend service with an **internet NEG** | `--enable-cdn` on the backend service (next section) |

Only the global external Application Load Balancer and the classic Application Load Balancer support Cloud CDN. Regional external, internal and passthrough load balancers don't. The forwarding rule for an external backend must use the **Premium** network tier.

```bash
# Cloud Storage origin
gcloud compute backend-buckets create static-bb \
  --gcs-bucket-name=example-static-assets --enable-cdn \
  --cache-mode=CACHE_ALL_STATIC

# Managed instance group origin
gcloud compute backend-services create web-bes --global \
  --protocol=HTTP --health-checks=hc-http --enable-cdn \
  --cache-mode=CACHE_ALL_STATIC
gcloud compute backend-services add-backend web-bes --global \
  --instance-group=web-mig --instance-group-zone=europe-west1-b

# Cloud Run origin through a serverless NEG
gcloud compute network-endpoint-groups create run-neg \
  --region=europe-west1 --network-endpoint-type=serverless \
  --cloud-run-service=catalog
gcloud compute backend-services create run-bes --global \
  --load-balancing-scheme=EXTERNAL_MANAGED --enable-cdn
gcloud compute backend-services add-backend run-bes --global \
  --network-endpoint-group=run-neg --network-endpoint-group-region=europe-west1
```

Serverless NEG backend services have no health check. With a backend bucket, the objects must be readable by the load balancer: the classic pattern grants `roles/storage.objectViewer` to `allUsers` on the bucket. To keep a bucket private, use signed URLs or signed cookies and grant the Cloud CDN fill service account read access, or use the bucket as a custom origin with private origin authentication (next section).

**Cache modes** (set per backend service or backend bucket):

| Mode | Behavior | Choose when |
| --- | --- | --- |
| `CACHE_ALL_STATIC` | Caches successful responses with valid caching directives, plus static content types (images, CSS, JavaScript, fonts, video…) even without directives. Default for backends created with gcloud or the API | Most websites: static assets are cached; `text/html` and `application/json` aren't static types, so they are cached only with explicit `Cache-Control` from the origin |
| `USE_ORIGIN_HEADERS` | Caches only successful responses with valid cache directives (`Cache-Control`, `Expires`) | The origin team controls caching precisely |
| `FORCE_CACHE_ALL` | Caches every successful response, ignoring `private` and `no-store` | Public, non-personalized content from an origin that sends wrong headers; never for per-user content |

TTL defaults: **default TTL** 3,600 seconds (when the origin sends no directive), **client TTL** 3,600 seconds, **max TTL** 86,400 seconds; expiration values above 30 days are capped at 30 days. **Serve while stale** lets Cloud CDN keep serving expired content when the origin is unreachable or slow to revalidate, within a configurable window (86,400 seconds, one day, by default). **Negative caching** (caching 404 and other errors) is off by default.

A response is **not cached** when it sets `Set-Cookie`, has `Cache-Control: private` or `no-store` (except with `FORCE_CACHE_ALL`), uses a `Vary` header outside the allowed list (`Accept`, `Accept-Encoding`, `Origin`…), answers a request carrying `Authorization` (unless the response explicitly allows it), or exceeds the size limit: 10 MiB if the origin doesn't support byte-range requests, 100 GiB if it does. Only `GET` responses are cached.

**Cache keys** decide the hit ratio:

| Backend | Default cache key | Tuning |
| --- | --- | --- |
| Backend service | Full URI: protocol, host and query string | Exclude protocol or host, include or exclude named query parameters (one list type only), add up to five named cookies |
| Backend bucket | URI without protocol and host; only query parameters known to Cloud Storage | Include specific query parameters |

```bash
gcloud compute backend-services update web-bes --global \
  --no-cache-key-include-protocol --no-cache-key-include-host
```

Other settings worth knowing: **request coalescing** (collapses concurrent misses for one key into one origin fetch, on by default), **signed URLs and signed cookies** (time-limited access for clients, keys set on the backend), and **cache hit logging** in the load balancer's request logs (`cacheHit`, `cacheLookup`).

> **Exam trap.** A low cache hit ratio with "the same image is requested as `http://` and `https://`, and under two host names" is a cache key problem: remove the protocol and host from the key. A low ratio caused by a tracking parameter (`?utm_source=…`) is fixed by excluding that query parameter, not by raising the TTL.

> **Exam tip.** "Personalized pages are served to the wrong users after Cloud CDN was enabled" points to `FORCE_CACHE_ALL`. Go back to `CACHE_ALL_STATIC` or `USE_ORIGIN_HEADERS` and have the origin send `Cache-Control: private`.

<!-- section: cdn-external-backends | objectives: 3.2.2 -->
## Cloud CDN for external backends and third-party object storage

An **external backend** is an origin outside Google Cloud (on-premises, another cloud, a hosting provider, an S3 bucket). It is reached through a **global internet NEG** attached to a backend service of the global external Application Load Balancer.

| Internet NEG type | Endpoint |
| --- | --- |
| `INTERNET_FQDN_PORT` | A fully qualified domain name and a port (`fqdn=origin.example.com,port=443`), resolved through public DNS |
| `INTERNET_IP_PORT` | A public IP address and a port |

Setup order:

1. Create the global internet NEG and add its endpoint.
2. Create a backend service (protocol `HTTP`, `HTTPS` or `HTTP2`) with Cloud CDN enabled and add the NEG.
3. Add a **custom request header** `Host` when the origin expects its own host name (virtual hosting, S3, most object stores).
4. Route paths to the backend service in the URL map.
5. Allow the load balancer's origin-fetch IP ranges on the origin's firewall; they are published in the DNS TXT record `_cloud-eoips.googleusercontent.com`.
6. Point the site's DNS record to the load balancer IP address.

```bash
gcloud compute network-endpoint-groups create media-fqdn-neg \
  --network-endpoint-type=internet-fqdn-port --global
gcloud compute network-endpoint-groups update media-fqdn-neg --global \
  --add-endpoint="fqdn=media.example-hosting.net,port=443"
gcloud compute backend-services create media-bes --global \
  --load-balancing-scheme=EXTERNAL_MANAGED --protocol=HTTP2 --enable-cdn \
  --cache-mode=CACHE_ALL_STATIC
gcloud compute backend-services update media-bes --global \
  --custom-request-header="Host: media.example-hosting.net"
gcloud compute backend-services add-backend media-bes --global \
  --network-endpoint-group=media-fqdn-neg --global-network-endpoint-group
dig TXT _cloud-eoips.googleusercontent.com +short
```

Limits of the global internet NEG: one endpoint per NEG, no health checks (the load balancer can't detect an unhealthy external origin), and traffic to the origin goes over the internet from Google's edge, not over Cloud Interconnect. An on-premises origin reachable only through Interconnect or VPN uses a **hybrid connectivity NEG** (`NON_GCP_PRIVATE_IP_PORT`) instead, which supports health checks.

**Private origin authentication** lets Cloud CDN fetch from a **private** Amazon S3 bucket, an S3-compatible object store or a private Cloud Storage bucket, so clients can't bypass the CDN and read the origin directly.

| Item | Value |
| --- | --- |
| Signature | AWS Signature Version 4 on each origin request |
| Credentials | HMAC access key ID and secret, stored in the backend service `securitySettings.awsV4Authentication` (`accessKeyId`, `accessKey`, optional `accessKeyVersion`, `originRegion`) |
| Private Cloud Storage | HMAC key associated with a service account that can read the bucket |
| Load balancers | Global external Application Load Balancer, classic Application Load Balancer |
| Methods | `GET`, `HEAD`, `OPTIONS`, `TRACE` only |
| Caching | Set a cache mode that forces caching with a TTL, or rely on origin `Cache-Control` headers |

The configuration is applied by exporting the backend service, adding the block and importing it:

```bash
gcloud compute backend-services export media-bes --global \
  --destination=media-bes.yaml
gcloud compute backend-services import media-bes --global \
  --source=media-bes.yaml
```

```yaml
securitySettings:
  awsV4Authentication:
    accessKeyId: EXAMPLEACCESSKEYID
    accessKey: EXAMPLE-SECRET
    accessKeyVersion: v1
    originRegion: us-east-2
```

| Requirement | Answer |
| --- | --- |
| Cache content of a website hosted at another provider | Global internet NEG + backend service with Cloud CDN + `Host` header |
| S3 bucket must stay private, only the CDN may read it | Private origin authentication (AWS SigV4 with HMAC credentials) |
| Clients must get time-limited access to cached files | Signed URLs or signed cookies (client-facing; can be combined with private origin authentication, which is origin-facing) |
| On-premises origin reachable only over Interconnect | Hybrid connectivity NEG, not an internet NEG |
| Origin firewall blocks the CDN's cache fills | Allow the ranges listed in `_cloud-eoips.googleusercontent.com` |

> **Exam trap.** Signed URLs and private origin authentication solve different problems. Signed URLs control which **clients** may fetch from the CDN; private origin authentication controls which **requests reach the origin**. "The S3 bucket must not be publicly readable" is private origin authentication.

<!-- section: cdn-invalidation | objectives: 3.2.3 -->
## Invalidating cached content

Invalidation removes cached objects so that the next request is a cache miss that fetches a fresh copy. It is issued on the **URL map** of the load balancer, not on the backend.

| Matcher | Example | Notes |
| --- | --- | --- |
| Exact path | `--path=/images/logo.png` | One object path |
| Path prefix | `--path="/images/*"` | `*` only at the end, after a `/`: `/images/*` covers the directory without sibling paths such as `/images-old/`; `/*` invalidates everything; a pattern can't target objects that differ only by query string |
| Host | `--host=www.example.com` | Exact name, or a leading wildcard `*.example.com` that matches one subdomain level only |
| Backend | A backend service or backend bucket | Only that backend's cached content on the URL map |
| Cache tags | `--tags=product-123` | Up to 10 tags per request (OR between them); the origin must send a `Cache-Tag` response header when content is cached |
| HTTP status, content type | One status code (200 to 599) per request; content types without wildcards | Narrow an invalidation to error responses or one media type |

Several matcher types in one request combine with AND. A path without a host applies to **every host** served by the URL map.

```bash
gcloud compute url-maps invalidate-cdn-cache web-lb-map \
  --path="/css/*" --host=www.example.com --async
gcloud compute url-maps invalidate-cdn-cache web-lb-map \
  --tags=product-123,product-456 --async
```

The command waits for completion unless `--async` is set. Cloud CDN writes two log entries per invalidation (accepted, completed), and the call appears in audit logs as `v1.compute.urlMaps.invalidateCache`. Permissions: `compute.urlMaps.invalidateCache` (plus `get` and `list`), included in **Compute Network Admin** and **Compute Load Balancer Admin**; for least privilege, a custom role with these three permissions.

Invalidation is rate-limited (500 invalidation requests per minute per project) and each request takes about 10 seconds to take effect: it is meant for exceptional corrections, not for each deployment. Google's recommended practice for content that changes often is **versioned URLs** (`app.v42.js`, `/v42/app.js`, or a content hash in the file name), so each release is a new cache key and no invalidation is needed; for HTML that must change quickly, set a short TTL.

| Situation | Best answer |
| --- | --- |
| A wrong image was published and must disappear now | Invalidate its path (and host if several sites share the URL map) |
| Every deployment changes CSS and JavaScript | Versioned file names; no invalidation |
| One product's pages in many URLs must be refreshed | Cache tags set by the origin, then invalidate the tag |
| Stop serving cached content after disabling Cloud CDN | Invalidate: disabling Cloud CDN doesn't purge the caches |
| CI pipeline must purge, with least privilege | Custom role with the `compute.urlMaps` invalidate permissions for the pipeline's service account |

> **Exam trap.** Disabling Cloud CDN on the backend service doesn't remove what is already cached, and uploading a new object with the same name to Cloud Storage doesn't refresh edge caches before the TTL expires. Both need an invalidation, or versioned URLs from the start.

<!-- section: key-points -->
## Key points

- Cloud CDN is enabled on a backend service or backend bucket of a global external or classic Application Load Balancer only.
- Origins: instance groups and GKE NEGs, Cloud Storage backend buckets, serverless NEGs for Cloud Run, internet NEGs for external servers.
- Cache modes: `CACHE_ALL_STATIC` (default), `USE_ORIGIN_HEADERS`, `FORCE_CACHE_ALL` (never for personalized content). Default and client TTL 3,600 s, max TTL 86,400 s, serve while stale 1 day.
- Low hit ratio: tune the cache key (protocol, host, query parameters); `Set-Cookie`, `private`, `no-store` and unsupported `Vary` values prevent caching.
- External backends: global internet NEG (one endpoint, no health check), custom `Host` header, allow `_cloud-eoips.googleusercontent.com` ranges, Premium tier.
- Private S3 or S3-compatible origins: private origin authentication with AWS Signature Version 4 and HMAC keys.
- Invalidate on the URL map by path, prefix, host, backend or cache tag; prefer versioned URLs for frequent changes.
