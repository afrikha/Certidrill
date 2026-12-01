# QZ-gcp-pcne-31-load-balancing — report

File: `content/gcp-pcne/quizzes/31-load-balancing.yaml` (10 questions, 8 single / 2 multi). Check: 0 problem(s), 0 warning(s).

## Coverage
3.1.1 (Q1, Q6), 3.1.2 (Q4, Q10), 3.1.3 (Q5, Q7), 3.1.4 (Q2, Q8), 3.1.5 (Q3, Q9). New decisions compared with the mock exam: proxy-only subnet purpose, the internal Service annotation, fault injection, backend bucket, connection draining on autoscaler scale-in, cross-region internal ALB versus global access, proxy-only-subnet firewall plus global access, `GCPGatewayPolicy` global access, route-rule priority combined with weights, and hybrid plus standalone zonal NEGs in one backend service.

## Pages fetched (2026-12-01)
Traffic management overview (global external ALB), connection draining, scaling based on load balancing, backend services overview, hybrid NEG concepts, Configure Gateway resources using Policies, Internal Application Load Balancer overview, About LoadBalancer Services.

## Chapter issues against current docs
- **Hybrid NEG health checks**: for global external and classic Application LBs (and global proxy NLBs), centralized probes come from **35.191.0.0/16 and 130.211.0.0/22**. On-premises firewalls must allow both ranges, and Cloud Router must advertise them. The chapter names only 35.191.0.0/16 and doesn't say that Cloud Router must advertise the ranges. Hybrid NEGs also need Cloud Router **global** dynamic routing; static routes and regional dynamic routing aren't supported. Worth adding to 3.1.2.
- **Mixing backends**: the docs say the only allowed mix is zonal `GCE_VM_IP_PORT` NEGs with hybrid NEGs, and in GKE only with standalone NEGs. The chapter's rule ("can't mix instance groups and zonal NEGs") is right but incomplete.
- **GKE Services (1.37+)**: a plain `type: LoadBalancer` Service now creates a **backend service-based** regional external passthrough NLB with `GCE_VM_IP` NEGs. Before 1.37 it was target pool-based. GKE subsetting is automatic from 1.36 and can't be disabled. The chapter's table doesn't reflect this.
- **Connection draining**: the docs list the global external passthrough Network LB among the supported load balancers. That product is Preview per the profile, so it isn't used in any answer.
- **Autoscaling on serving capacity**: confirmed only for external and internal Application LBs ("other types of load balancers are not supported"), and it doesn't work with max requests per group. The chapter's advice "don't attach one autoscaled MIG to several backend services" wasn't found on the fetched page (part of the page wasn't read).
- Not verified on a fetched page: that the classic Application LB lacks weighted splitting and header routing. The traffic management page covers only the global external ALB. The quiz doesn't depend on it.

## Doubts
- Reference titles not shown by the fetch tool: "Internal Application Load Balancer overview" (l7-internal) and "Hybrid connectivity network endpoint groups overview" (hybrid-neg-concepts). Check them.
- Q7 assumes that health checks for a regional internal ALB with MIG backends come from Google's centralized ranges, not the proxy-only subnet. That is why the backends are healthy while proxy traffic is blocked. This matches the setup guides as I know them, but I didn't re-fetch them.
