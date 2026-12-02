# QZ-gcp-pcne-32-cloud-cdn — report

File: `content/gcp-pcne/quizzes/32-cloud-cdn.yaml` (10 questions, 8 single / 2 multi). Check: 0 problem(s), 0 warning(s).

## Coverage
3.2.1 (Q1, Q3, Q6, Q8, Q9), 3.2.2 (Q4, Q7), 3.2.3 (Q2, Q5, Q10). New decisions compared with the mock exam: where CDN is enabled, the invalidation command, `USE_ORIGIN_HEADERS`, Premium tier for internet NEGs, the invalidation rate limit, a named cookie in the cache key, private Cloud Storage through private origin authentication, `FORCE_CACHE_ALL` with a default TTL for JSON, an include list plus protocol in the cache key, and host plus directory path (sibling trap).

## Pages fetched (2026-12-01)
Caching overview, Configure private origin authentication, Cache invalidation overview, Set up an external backend with an internet NEG.

## Chapter issues against current docs
- **Invalidation limits**: the docs give **500 invalidation requests per minute per project**, each taking effect in about 10 seconds. The chapter only says "rate-limited". Add the figure.
- **Path patterns**: the docs say to put `/` before `*` to avoid matching sibling paths (`/pictures/*`), and that a path pattern can't target objects that differ only by query string. The chapter says "trailing `*` only". Add the sibling-path nuance, which Q10 tests.
- **Content type and status code matchers**: the docs describe them (one status code per request, no content-type wildcards) but give no launch stage. The chapter calls them "newer matchers". Check whether they are GA before any question uses them.
- **Disabling Cloud CDN doesn't purge caches** (chapter exam trap): not stated on the fetched pages. The invalidation page only says that cached objects stay until they expire or are evicted. Q2's explanation avoids relying on it.
- **CACHE_ALL_STATIC**: the docs state explicitly that `text/html` and `application/json` aren't static and need explicit `Cache-Control`. The chapter could say so (Q8 relies on it).
- **Private origin authentication for Cloud Storage**: the docs use an HMAC key associated with a service account and the "Custom origin" type. They don't name the role or the NEG type. Q7 says "a service account that has read access" and "custom origin" to stay within what the docs say.
- The INTERNET_IP_PORT endpoint type isn't on the fetched setup page (only `internet-fqdn-port`), so it isn't tested.

## Doubts
- Q6, distractor a: it assumes `Cookie` isn't among the `Vary` values Cloud CDN supports (chapter: allowed list `Accept`, `Accept-Encoding`, `Origin`…). This wasn't re-fetched. The distractor is wrong anyway because it would fragment the cache.
