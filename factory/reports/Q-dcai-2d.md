# Q-dcai-2d — QUESTIONS, DCAI, `architecture` (2026-12-22)

60 questions in `content/dcai/questions/architecture/`, prefix `dcai-2d-`: 28 for 2.4.1, 32 for 2.5.1. Types: 44 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 15 / 30 / 15. 22 questions have an exhibit. The correct option is the longest in 10 of the 44 singles. Check: 0 problem (`factory/validate.ts` and `content:validate`).

## Sources and access

- Cisco: C885A M8 specifications, AI POD training design guide (characters 0 to 200,000 of 235,327), rack-scale FAQ, liquid-cooled HGX B300 page, IT sustainability paper, FlexPod hybrid cloud guide (first 100,000 characters), AI Defense on AI PODs, Cloud OnRamp for Multicloud (AWS), AI/ML network challenges paper. One WebFetch per message; the answers are extracts, not the full text.
- Intersight Help Center (metrics catalog, energy tutorial, chassis policies): read with Playwright.
- ENERGY STAR (PUE, UPS, airflow, containment, inlet temperature, economizers, in-row cooling), AWS (Direct Connect, Well-Architected, S3, IAM), Microsoft (ExpressRoute), Kubernetes, NVIDIA (DCGM, NeMo checkpoint, enterprise RAG), OWASP LLM08, NIST SP 800-145, RFC 4459, RFC 7323.
- No site refused access. A few addresses answered 404 and were replaced.
- `docs.aws.amazon.com/vpn/` is not in the accepted paths of `lib/vendors.ts`. The VPN quotas page was read (1.25 Gbps per standard tunnel) but not cited; the question gives the figure.
- All figures were recomputed by script (decimal units).

## Doubts

1. Exhibits (site loads, emissions, logs, replication times, prices, ping test) are invented and consistent with the sources. None is a published measurement. Usable shares of a link, carbon intensities and solar yield are given in the stem or exhibit.
2. Several design conclusions are reasoning on stated figures, not a sentence of a source: feed loss with three supplies per feed, equal power limits in a synchronous job, residual heat to air, order of the job move.
3. The power table of the AI POD guide is an image. The questions use only the 30 kW racks and the 12.5 kW server, and no switch power from the guide.
4. `cl-no-facility-water` and `cl-residual-air-limit` rest on a catalog page of a partner server on www.cisco.com (sidecar up to 200 kW). The capture share of 85 % is given, not sourced.
5. `sec-mu-macsec-and-ipsec` names Azure on purpose: with a key mismatch, ExpressRoute Direct drops the traffic, while Direct Connect in its default mode `should_encrypt` falls back to clear text.
6. Overlap: `dcai-1b-hy-stretched-job` already tests the job stretched over a WAN. Here it is only one wrong option of `wm-mu-good-cuts`.

## Chapter to complete / correct

- Chapter `27-hybrid-ai`, sentence "S3 Replication Time Control replicates 99.99 % of new objects within 15 minutes.": the AWS pages disagree (99.99 % in the text of https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html, 99.9 % in its table and in https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-time-control.html). Replace by "most new objects within 15 minutes, with a service-level agreement". No question uses the figure.
- Chapter `27-hybrid-ai`, sentence "Replication is not a backup. A deleted or corrupted file is replicated too.": true for a copy that follows every change, but S3 does not replicate the deletion of a version, nor delete markers by default when the rule has a `Filter`. Add this limit. Source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html
- Chapter `27-hybrid-ai`, sentence "MACsec works at Layer 2 on one link and needs a port type that supports it. On Azure it is available only on ExpressRoute Direct ports, not on a circuit bought through a provider.": add that AWS does not support MACsec on hosted connections, so TLS or IPsec is the answer there (tested by `sec-hosted-connection-tls`). Source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
- Chapter `27-hybrid-ai`, table of the section "Workload mobility", line "GPU": add the CPU architecture case, with the error `exec format error` and the multi-architecture image as the remedy (tested by `wm-cpu-architecture`). Source: https://kubernetes.io/docs/concepts/containers/images/
- Chapter `26-power-cooling-sustainability`, table of the section "Measuring with Cisco tools, then choosing", line "Lower the overhead of the building | Economizers, warmer supply air, efficient UPS and distribution: the PUE levers": add that UPS efficiency falls when the load is below 50 percent of the capacity, so a modular UPS suits a cluster that grows (tested by `pw-ups-load-factor`). Source: https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/reduce-energy-losses-uninterruptible-power-supply-ups-systems
