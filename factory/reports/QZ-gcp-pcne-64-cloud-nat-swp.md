# QZ-gcp-pcne-64-cloud-nat-swp — report

File: `content/gcp-pcne/quizzes/64-cloud-nat-swp.yaml` (10 questions, 2 multi in positions 6–10). Check: `npx tsx factory/check-quiz.ts gcp-pcne 64-cloud-nat-swp` → 0 problem(s), 0 warning(s).

Objectives: 6.3.1 (Q1, Q3, Q7), 6.3.2 (Q2, Q4, Q6, Q9), 6.3.3 (Q5, Q8, Q10).

## Pages fetched (2026-12-01)
- docs.cloud.google.com/nat/docs/overview (Cloud NAT overview)
- docs.cloud.google.com/nat/docs/ports-and-addresses (IP addresses and ports)
- docs.cloud.google.com/secure-web-proxy/docs/overview (Secure Web Proxy overview)
- docs.cloud.google.com/secure-web-proxy/docs/deploy-next-hop (Deploy Secure Web Proxy as next hop)
- docs.cloud.google.com/secure-web-proxy/docs/policies-overview (title not returned by the fetch, so not cited; used to check session/application matchers, `host()` from CONNECT in explicit mode, paths only with TLS inspection)

## Chapter issues
- The chapter matches the ports-and-addresses page on every Cloud NAT figure checked (64,512 ports, defaults 64/32, change effects, EIM vs DPA, automatic vs manual, draining, TIME_WAIT 30 or 120 s).
- **Secure Web Proxy scope.** The next hop page says the proxy supports "HTTP(S) and TCP proxy traffic", and the policies page describes TCP proxy rules (session matcher with `destination.port`, UDP not supported). The chapter presents Secure Web Proxy as HTTP/HTTPS only; consider adding TCP proxy rules.
- **Next hop checklist.** The page requires the static route's priority to be numerically lower than the default internet route and the default internet gateway route to remain; static routes can't take a source range. Worth adding to the chapter (Q8 relies on it).
- HTTP versions: the overview lists HTTP/0.9, 1.0, 1.1 and 2; the chapter says "HTTP/1.x and HTTP/2" (consistent).

## Unverified or indirectly verified facts used
- Q10: "`allowGlobalAccess` can be enabled only when you create a Secure Web Proxy instance" is stated on the next hop deployment page as a general property of the instance; that global access lets explicit-mode clients in other regions reach the proxy is inferred from it and from the chapter, not from an explicit-mode page.
- Q3: that a gateway serves only subnets of its own region is from the overview ("gateway in the region of the subnets that require NAT").
