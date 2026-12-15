# FIX-scor-bank-cloud — report

Inputs: `factory/reports/Q-scor-3*.md` and the Review / FIX notes of `factory/cisco4-pipeline.md` for objectives 3.x (chapters 31-34). Only files under `content/scor/questions/cloud/` were edited; ids, objectives, types, difficulty and `status: draft` kept; no file created or deleted.

Checks: `npm run -s content:validate -- --cert scor --prefix scor-3` → 165 files, 0 problem(s), 0 warning(s).

Settled points: no cloud question uses PodSecurityPolicy, CDO, CIS Controls, a retired product name or a Microsoft "Shared" cell as the basis of an answer. Secure Access help pages (503 through WebFetch) were read with curl on securitydocs.cisco.com / docs.sse.cisco.com.

## Changed files — content

- `content/scor/questions/cloud/scor-3c-eventhub-two-forwarders.yaml` — rewritten: the old answer ("the add-on does not support several forwarders on one Event Hub") is contradicted by the same page (add-on 5.0.0+ horizontal scaling across Splunk environments). Stem now states two Splunk environments and add-on 5.x; answer = enable Blob Checkpoint Store (Azure Storage account + container); explanation notes the duplication risk. https://splunk.github.io/splunk-add-on-for-microsoft-cloud-services/Configureeventhubs/
- `content/scor/questions/cloud/scor-3b-mcd-tag-policy.yaml` — rewritten (near-duplicate of `scor-3a-pol-tag-autoscale`): now asks for the combined deployment model (distributed / combined / centralized). https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html
- `content/scor/questions/cloud/scor-3a-pol-label-new-workload.yaml` — rewritten (near-duplicate of `scor-3b-sw-label-inventory`): now policy decommissioning with policy insights (hit count, last used); reference changed to the datasheet. https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3a-sr-email-to-saas.yaml` — option c explanation no longer rests on Microsoft's "network controls" cell; states that mail servers and host firewalls are infrastructure run by the SaaS provider. https://www.cisco.com/site/us/en/learn/topics/security/what-is-cloud-security.html
- `content/scor/questions/cloud/scor-3b-casb-api-mode-statements.yaml` — explanation cites SaaS API DLP rules and on-demand Discovery Scans; data-sheet reference replaced. https://securitydocs.cisco.com/docs/csa/olh/118847.dita
- `content/scor/questions/cloud/scor-3b-casb-cloud-malware.yaml` — explanation follows the help page (immediate scan of new/updated files, retroactive scan of existing files, automatic response action such as quarantine). https://securitydocs.cisco.com/docs/csa/olh/118888.dita
- `content/scor/questions/cloud/scor-3b-casb-mode-requirements.yaml` — R2 via Discovery Scan; real-time rules inspect proxied traffic. https://securitydocs.cisco.com/docs/csa/olh/118847.dita
- `content/scor/questions/cloud/scor-3b-casb-oauth-revoke.yaml` — stem names a Google Drive tenant; explanation uses the Third-Party Apps report (blocking revokes existing authorizations and prevents re-authorization). https://securitydocs.cisco.com/docs/csa/olh/119382.dita
- `content/scor/questions/cloud/scor-3b-casb-inline-upload.yaml` — explanation uses Real Time DLP rules on proxied web traffic. https://securitydocs.cisco.com/docs/csa/olh/118847.dita
- `content/scor/questions/cloud/scor-3b-mcd-proxy-required.yaml` — explanation: proxy mode needed for IPS, DLP, URL filtering on encrypted traffic; forwarding mode only allows/denies on source/destination; option e reworded; white paper added. https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html
- `content/scor/questions/cloud/scor-3b-mcd-egress-forwarding.yaml` — explanation: forwarding mode for egress filtering by IP, L4, tags or FQDN; option d: DLP, like IPS, needs proxy mode; white paper added. https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html
- `content/scor/questions/cloud/scor-3c-hec-cloud-uri.yaml` — explanation adds the dot form (http-inputs.<host>) for Google Cloud / Azure stacks, which is why the stem states AWS. https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.0/get-data-with-http-event-collector/set-up-and-use-http-event-collector-in-splunk-web
- `content/scor/questions/cloud/scor-3c-hec-incorrect-index.yaml` — option c explanation no longer quotes a status code (codes 1/22 are ambiguous in the Splunk table). https://help.splunk.com/en/splunk-enterprise/get-data-in/collect-http-event-data/troubleshoot-http-event-collector
- `content/scor/questions/cloud/scor-3c-modular-inputs-tier.yaml` — option d explanation no longer claims universal forwarders cannot run modular inputs. https://www.cisco.com/c/en/us/td/docs/security/cisco-secure-cloud-app/user-guide/cisco-security-cloud-user-guide.pdf
- `content/scor/questions/cloud/scor-3c-sqs-s3-scale.yaml` — explanation uses the documented wording (several inputs on one bucket/queue without duplicates; visibility timeout of at least 5 minutes). https://splunk.github.io/splunk-add-on-for-amazon-web-services/SQS-basedS3/

## Changed files — reference titles / URLs only (full page title, final URL)

Titles set to the page's own title (AWS " - Amazon Simple Storage Service" / " - AWS Identity and Access Management"; "| Docker Docs"; help.splunk.com "| Splunk Enterprise" / "| Splunk Cloud Platform" without the volatile "(last updated …)"; "| Kubernetes"; Cisco collateral " - Cisco"; "CIS Benchmarks®"; GCP Pub/Sub add-on page; CNAPP PDF metadata title). URL changes: TCP/UDP page → https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.4/get-data-from-network-sources/get-data-from-tcp-and-udp-ports ; OWASP project page → https://owasp.org/projects/top-10-cicd-security-risks (scor-3c-cicd-risk-match).

- `content/scor/questions/cloud/scor-3a-cap-cnapp-lifecycle.yaml` — https://www.cisco.com/c/dam/global/en_uk/solutions/collateral/CNAPP-managing-security-at-scale.pdf
- `content/scor/questions/cloud/scor-3a-cap-cwpp-agent.yaml` — https://www.cisco.com/c/dam/global/en_uk/solutions/collateral/CNAPP-managing-security-at-scale.pdf ; https://www.cisco.com/site/us/en/learn/topics/security/what-is-cloud-security-posture-management-cspm.html
- `content/scor/questions/cloud/scor-3a-cap-requirement-match.yaml` — https://www.cisco.com/site/us/en/learn/topics/security/what-is-cloud-security-posture-management-cspm.html ; https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html
- `content/scor/questions/cloud/scor-3a-fw-cis-foundations.yaml` — https://www.cisecurity.org/benchmark/amazon_web_services ; https://www.cisecurity.org/cis-benchmarks
- `content/scor/questions/cloud/scor-3a-pol-inline-vs-api.yaml` — https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html ; https://www.cisco.com/site/us/en/learn/topics/security/what-is-cloud-security-posture-management-cspm.html
- `content/scor/questions/cloud/scor-3a-pol-multicloud-central.yaml` — https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html
- `content/scor/questions/cloud/scor-3a-pol-policy-as-code.yaml` — https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html
- `content/scor/questions/cloud/scor-3a-pol-tag-autoscale.yaml` — https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html
- `content/scor/questions/cloud/scor-3a-sr-audit-physical-evidence.yaml` — https://docs.aws.amazon.com/IAM/latest/UserGuide/security.html
- `content/scor/questions/cloud/scor-3a-sr-managed-db-shift.yaml` — https://csrc.nist.gov/pubs/sp/800/145/final ; https://docs.aws.amazon.com/IAM/latest/UserGuide/configuration-and-vulnerability-analysis.html
- `content/scor/questions/cloud/scor-3a-sr-object-storage-duties.yaml` — https://docs.aws.amazon.com/AmazonS3/latest/userguide/security.html
- `content/scor/questions/cloud/scor-3a-sr-of-vs-in.yaml` — https://docs.aws.amazon.com/IAM/latest/UserGuide/security.html
- `content/scor/questions/cloud/scor-3a-sr-public-read-policy.yaml` — https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteAccessPermissionsReqd.html ; https://docs.aws.amazon.com/AmazonS3/latest/userguide/security.html
- `content/scor/questions/cloud/scor-3a-sr-scope-factors.yaml` — https://docs.aws.amazon.com/IAM/latest/UserGuide/security.html
- `content/scor/questions/cloud/scor-3a-sr-storage-logging.yaml` — https://docs.aws.amazon.com/AmazonS3/latest/userguide/security.html
- `content/scor/questions/cloud/scor-3b-casb-shadow-it.yaml` — https://www.cisco.com/c/en/us/products/security/what-is-a-casb.html ; https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html
- `content/scor/questions/cloud/scor-3b-casb-tenant-restrictions.yaml` — https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html
- `content/scor/questions/cloud/scor-3b-hybrid-segmentation.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3b-mcd-vs-sw.yaml` — https://www.cisco.com/c/en/us/products/collateral/security/multicloud-defense/multicloud-defense-wp.html ; https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3b-mixed-models-select.yaml` — https://docs.manage.security.cisco.com/multicloud/c-egress.html ; https://www.cisco.com/c/en/us/products/collateral/security/secure-access/secure-access-ds.html
- `content/scor/questions/cloud/scor-3b-sw-absolute-policy.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3b-sw-agent-data.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3b-sw-agentless-cloud.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3b-sw-microsegmentation.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3b-sw-os-enforcement.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html ; https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/q-and-a-c67-737402.html
- `content/scor/questions/cloud/scor-3b-sw-telemetry-match.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3b-sw-vulnerability-policy.yaml` — https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html
- `content/scor/questions/cloud/scor-3c-automount-token.yaml` — https://kubernetes.io/docs/concepts/security/security-checklist/ ; https://kubernetes.io/docs/concepts/security/rbac-good-practices/
- `content/scor/questions/cloud/scor-3c-build-arg-secret.yaml` — https://docs.docker.com/build/building/secrets/
- `content/scor/questions/cloud/scor-3c-ci-rolebinding.yaml` — https://kubernetes.io/docs/concepts/security/rbac-good-practices/
- `content/scor/questions/cloud/scor-3c-cicd-risk-match.yaml` — https://owasp.org/projects/top-10-cicd-security-risks ; https://owasp.org/www-project-top-10-ci-cd-security-risks/CICD-SEC-05-Insufficient-PBAC
- `content/scor/questions/cloud/scor-3c-cloud-native-lifecycle-order.yaml` — https://kubernetes.io/docs/concepts/security/cloud-native-security/
- `content/scor/questions/cloud/scor-3c-data-manager.yaml` — https://help.splunk.com/en/data-management/ingest-data-from-cloud-sources/use-data-inputs/1.16/introduction/about-data-manager
- `content/scor/questions/cloud/scor-3c-generic-syslog-dashboards.yaml` — https://www.cisco.com/c/en/us/td/docs/security/cisco-secure-cloud-app/user-guide/cisco-security-cloud-user-guide.pdf ; https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.4/get-data-from-network-sources/get-data-from-tcp-and-udp-ports
- `content/scor/questions/cloud/scor-3c-group-by-sensitivity.yaml` — https://csrc.nist.gov/pubs/sp/800/190/final ; https://kubernetes.io/docs/concepts/security/security-checklist/
- `content/scor/questions/cloud/scor-3c-hec-auth-header.yaml` — https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.0/get-data-with-http-event-collector/set-up-and-use-http-event-collector-in-splunk-web
- `content/scor/questions/cloud/scor-3c-image-digest.yaml` — https://kubernetes.io/docs/concepts/security/security-checklist/
- `content/scor/questions/cloud/scor-3c-image-embedded-secret.yaml` — https://csrc.nist.gov/pubs/sp/800/190/final ; https://kubernetes.io/docs/concepts/security/secrets-good-practices/
- `content/scor/questions/cloud/scor-3c-metadata-api-filter.yaml` — https://kubernetes.io/docs/concepts/security/security-checklist/
- `content/scor/questions/cloud/scor-3c-psa-deployment-enforce.yaml` — https://kubernetes.io/docs/concepts/security/pod-security-admission/
- `content/scor/questions/cloud/scor-3c-psa-enforce-warn.yaml` — https://kubernetes.io/docs/concepts/security/pod-security-admission/ ; https://kubernetes.io/docs/concepts/security/pod-security-standards/
- `content/scor/questions/cloud/scor-3c-pss-restricted-fix.yaml` — https://kubernetes.io/docs/concepts/security/pod-security-standards/
- `content/scor/questions/cloud/scor-3c-pubsub-subscription.yaml` — https://splunk.github.io/splunk-add-on-for-google-cloud-platform/ConfigureCloudPubSub/
- `content/scor/questions/cloud/scor-3c-seccomp-syscalls.yaml` — https://csrc.nist.gov/pubs/sp/800/190/final ; https://kubernetes.io/docs/concepts/security/pod-security-standards/
- `content/scor/questions/cloud/scor-3c-secret-object-protection.yaml` — https://kubernetes.io/docs/concepts/security/secrets-good-practices/
- `content/scor/questions/cloud/scor-3c-secrets-list-verb.yaml` — https://kubernetes.io/docs/concepts/security/rbac-good-practices/ ; https://kubernetes.io/docs/concepts/security/secrets-good-practices/
- `content/scor/questions/cloud/scor-3c-splunk-cloud-syslog.yaml` — https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.4/get-data-from-network-sources/get-data-from-tcp-and-udp-ports ; https://help.splunk.com/en/splunk-enterprise/forward-and-process-data/forwarding-and-receiving-data/10.2/deploy-heavy-and-light-forwarders/enable-a-receiver
- `content/scor/questions/cloud/scor-3c-syslog-best-practices.yaml` — https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.4/get-data-from-network-sources/get-data-from-tcp-and-udp-ports
- `content/scor/questions/cloud/scor-3c-udp-remote-server.yaml` — https://help.splunk.com/en/splunk-enterprise/get-started/get-data-in/10.4/get-data-from-network-sources/get-data-from-tcp-and-udp-ports
- `content/scor/questions/cloud/scor-3c-workload-concept-match.yaml` — https://csrc.nist.gov/pubs/sp/800/190/final ; https://kubernetes.io/docs/concepts/security/security-checklist/

## Not confirmed / left as is

- owasp.org CICD-SEC-1/3/4/5 URLs still answer 308 to owasp.github.io, a host not in `lib/vendors.ts`; kept on owasp.org (content checked through the redirect). The orchestrator may add owasp.github.io or keep as is.
- Event Hub page contradicts itself (a limitation note vs 5.0.0+ horizontal scaling): the bank question was rewritten on the 5.x scaling text; QZ-scor-33 and chapter 33 ("all inputs on one heavy forwarder") should be checked by the quiz/course agents.
- The Security Cloud app user guide still says "CDO" for Multicloud Defense; no bank question uses the name.
- Secure Access tenant restrictions rest on the data sheet only (no help page reached); question kept.
- Retroactive cloud-malware scan timing and HEC status codes 1/22 not used (unconfirmed or ambiguous).
- Q-scor-3a inference (managed database duties from the AWS IAM security page) and Q-scor-3c Event Hub role distractor explanations kept: no answer depends on them.
- Near-duplicate clusters judged distinct and left: CASB API-mode set (api-mode-statements, cloud-malware, mode-requirements, mixed-models-select); 3b-iaas-inbound-inspection (3.3.1) vs 3b-mcd-ingress-reverse-proxy / ingress-engines (3.4.1); ebpf-security-uses vs ebpf-inkernel-enforcement.
- docs.manage.security.cisco.com and securitydocs.cisco.com titles kept as the topic titles the pages carry.
