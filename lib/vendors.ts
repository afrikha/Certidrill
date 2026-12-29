/**
 * What depends on the vendor of a certification (certification.vendor in
 * blueprint.yaml): its documentation site, the language of its links, the
 * scoring its exam applies. Never a test on a certification code: a new
 * vendor is an entry here, its texts are under `vendors.<key>` in messages/.
 */
import type { BlueprintFile, ScoringRules } from "@/lib/content/schema";

export type VendorKey = "microsoft" | "aws" | "cncf" | "google" | "cisco" | "hashicorp" | "scrum" | "github" | "snowflake" | "isaca" | "pmi";
type DocsLocale = "en" | "fr";

export interface Vendor {
  key: VendorKey;
  /** The vendor, as named in the texts (not a logo, not a badge): what candidates know it by. */
  name: string;
  /**
   * The organization behind the exams, when it is not `name`: named where the
   * site says it is not affiliated with it (the footer's disclaimer).
   */
  organization?: string;
  /** The label of the "learn more" links: the vendor's documentation, a name, not translated. */
  docsName: string;
  /** Hosts that the references of questions and chapters may point to. */
  docsHosts: readonly string[];
  /**
   * For a shared host (github.com), the only paths allowed on it: an
   * organization ("/kubernetes/") or a repository ("/docker/docs/"). Any
   * other path of that host is not the vendor's documentation.
   */
  docsPaths?: Readonly<Record<string, readonly string[]>>;
  /** The same documentation page in the reader's language; a page of another site as it is. */
  localizeDocsUrl: (url: string, locale: DocsLocale) => string;
  /** The page without its language, to compare the English and French links of a chapter. */
  docsPage: (url: string) => string;
  /** How its exam scores the types with several elements, which blueprint.scoring should state. */
  scoring: ScoringRules;
  /**
   * Its French terminology, relative to content/: the vendor's glossary when
   * its documentation translates otherwise than Microsoft Learn (content:validate
   * reports its `avoid` variants); null for content/glossary.yaml.
   */
  glossary: string | null;
  /**
   * The order of its certifications in the catalogue, by code (from the
   * entry level to the most advanced); codes not listed follow, in their given order.
   * Without it, the given order (by code).
   */
  catalogOrder?: readonly string[];
}

const LEARN_LOCALE = /^https:\/\/learn\.microsoft\.com\/[a-z]{2}-[a-z]{2}\//i;
/** A Microsoft or Apple support article in US English. */
const SUPPORT_EN_US = /^(https:\/\/support\.(?:microsoft|apple)\.com\/)en-us\//;
/** docs.aws.amazon.com, with or without a language (fr_fr, ja_jp…) after the host. */
const AWS_DOCS = /^https:\/\/docs\.aws\.amazon\.com\/(?:[a-z]{2}_[a-z]{2}\/)?/i;

export const VENDORS: Record<VendorKey, Vendor> = {
  microsoft: {
    key: "microsoft",
    name: "Microsoft",
    docsName: "Microsoft Learn",
    docsHosts: ["learn.microsoft.com"],
    // /en-us/ ↔ /fr-fr/: the same page in each language.
    localizeDocsUrl: (url, locale) => url.replace(LEARN_LOCALE, `https://learn.microsoft.com/${locale === "fr" ? "fr-fr" : "en-us"}/`),
    docsPage: (url) => url.replace(LEARN_LOCALE, "https://learn.microsoft.com/"),
    scoring: { multi: "per_option", dragdrop: "per_element", command: "per_check", manifest: "per_check" },
    glossary: null,
  },
  aws: {
    key: "aws",
    name: "AWS",
    docsName: "AWS Documentation",
    // AWS re:Post (Knowledge Center), and the official documentation of AWS products that have their own site (Kiro, Strands Agents).
    docsHosts: ["docs.aws.amazon.com", "aws.amazon.com", "repost.aws", "kiro.dev", "strandsagents.com"],
    // The guides have a French version under /fr_fr/; aws.amazon.com (FAQ) stays as it is.
    localizeDocsUrl: (url, locale) => url.replace(AWS_DOCS, `https://docs.aws.amazon.com/${locale === "fr" ? "fr_fr/" : ""}`),
    docsPage: (url) => url.replace(AWS_DOCS, "https://docs.aws.amazon.com/"),
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: "_shared/glossary-aws.yaml",
  },
  cncf: {
    key: "cncf",
    // "Kubernetes" speaks to candidates; the exams are the CNCF's (and The Linux Foundation's).
    name: "Kubernetes",
    organization: "CNCF",
    docsName: "Kubernetes Documentation",
    // The Kubernetes docs, the CNCF and Linux Foundation pages of the exams, the CNCF projects' own documentation,
    // and the security frameworks the KCSA curriculum names (NIST, MITRE ATT&CK, SLSA, OWASP).
    docsHosts: [
      "kubernetes.io", "www.cncf.io", "cncf.io", "glossary.cncf.io", "landscape.cncf.io", "tag-security.cncf.io",
      "training.linuxfoundation.org", "docs.linuxfoundation.org", "github.com",
      "helm.sh", "prometheus.io", "opentelemetry.io", "falco.org", "istio.io", "linkerd.io", "argo-cd.readthedocs.io",
      "argoproj.github.io", "fluxcd.io", "etcd.io", "containerd.io", "opencontainers.org", "cilium.io", "docs.cilium.io",
      "coredns.io", "www.openpolicyagent.org", "openpolicyagent.org", "kyverno.io", "docs.sigstore.dev", "www.sigstore.dev",
      "in-toto.io", "spiffe.io", "cert-manager.io", "www.envoyproxy.io", "keda.sh", "knative.dev", "cri-o.io", "gateway-api.sigs.k8s.io",
      "goharbor.io", "gvisor.dev", "katacontainers.io", "kubescape.io", "trivy.dev", "kubewarden.io",
      // Kustomize (kubectl.docs.kubernetes.io), container images (CKAD 1.1: Docker and Podman).
      "kubectl.docs.kubernetes.io", "docs.docker.com", "docs.podman.io",
      "slsa.dev", "csrc.nist.gov", "nvlpubs.nist.gov", "attack.mitre.org", "owasp.org", "community.owasp.org",
    ],
    // github.com is shared: the organizations of the Kubernetes and CNCF projects, and the repositories of the other tools the curriculum names.
    docsPaths: {
      "github.com": [
        "/kubernetes/", "/kubernetes-sigs/", "/kubernetes-csi/", "/cncf/", "/opencontainers/", "/containernetworking/", "/open-policy-agent/",
        "/goharbor/", "/cilium/", "/kata-containers/", "/kubescape/", "/open-gitops/", "/sigstore/", "/falcosecurity/", "/spdx/",
        "/aquasecurity/kube-bench/", "/aquasecurity/trivy/", "/docker/docs/", "/google/gvisor/", "/GoogleContainerTools/distroless/",
      ],
    },
    // English only: the Kubernetes certifications are not offered in French.
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
  },
  google: {
    key: "google",
    name: "Google Cloud",
    docsName: "Google Cloud Documentation",
    // The Google Cloud docs, the exam guides (services.google.com), Google's developer sites, Terraform,
    // the tools the Associate Cloud Engineer exam guide names (Gemini CLI, Google Antigravity),
    // and for the other certifications (docs/SPECS-GOOGLE-CLOUD.md §3.1): the Agent Development Kit,
    // Google Workspace, Google's AI and safety sites, security operations, SRE and DevOps tools, agent protocols, ML frameworks.
    docsHosts: [
      "cloud.google.com", "docs.cloud.google.com", "services.google.com", "support.google.com",
      "ai.google.dev", "developers.google.com", "firebase.google.com",
      "registry.terraform.io", "developer.hashicorp.com",
      "github.com", "geminicli.com", "antigravity.google",
      "google.github.io", "adk.dev", "codelabs.developers.google.com",
      "knowledge.workspace.google.com", "workspace.google.com", "workspaceupdates.googleblog.com", "toolbox.googleapps.com", "www.google.com",
      "transparencyreport.google.com", "saif.google", "safety.google", "research.google", "google.aip.dev", "dora.dev", "helm.sh",
      "ai.google", "deepmind.google", "gemini.google",
      "gtidocs.virustotal.com", "docs.bindplane.com", "attack.mitre.org",
      "sre.google", "opentelemetry.io", "slsa.dev", "skaffold.dev", "kustomize.io", "kubernetes.io", "fluxcd.io", "argo-cd.readthedocs.io", "kpt.dev",
      "modelcontextprotocol.io", "a2a-protocol.org", "code.claude.com",
      "kubeflow.org", "www.tensorflow.org", "docs.ray.io",
    ],
    // github.com is shared: only Google's own repositories (Cloud Foundation Fabric and FAST, MCP Toolbox for Databases)
    // and the Terraform provider for Google Cloud. www.google.com: only the Google Workspace status page (§3.1);
    // code.claude.com: only its documentation (Claude Code on Vertex AI, cited by gcp-paa).
    docsPaths: {
      "github.com": ["/GoogleCloudPlatform/", "/googleapis/", "/hashicorp/terraform-provider-google/"],
      "www.google.com": ["/appsstatus/"],
      "code.claude.com": ["/docs/"],
    },
    // Google's documentation has no French version to point to (gcp-cdl, the one exam offered in French, links to the English pages).
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    // Google publishes no partial credit.
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
    // Foundational, then Associate, then Professional (docs/SPECS-GOOGLE-CLOUD.md §2.3).
    catalogOrder: [
      "gcp-cdl", "gcp-gail",
      "gcp-ace", "gcp-adp", "gcp-gwa",
      "gcp-pca", "gcp-paa", "gcp-pdbe", "gcp-pcd", "gcp-pde", "gcp-pcde", "gcp-pcse", "gcp-pcne", "gcp-pmle", "gcp-psoe",
    ],
  },
  cisco: {
    key: "cisco",
    name: "Cisco",
    docsName: "Cisco Documentation",
    // The Cisco documentation (configuration guides, command references, white papers), the exam topics
    // (Cisco Learning Network), Cisco DevNet and Meraki (cloud-managed devices); the standards the exam topics
    // rest on (IETF RFCs, IEEE 802, Wi-Fi Alliance); the automation tools they name (Ansible, Terraform).
    docsHosts: [
      "www.cisco.com", "cisco.com", "learningnetwork.cisco.com", "learningcontent.cisco.com", "developer.cisco.com", "documentation.meraki.com",
      "www.rfc-editor.org", "datatracker.ietf.org", "standards.ieee.org", "www.ieee802.org", "www.wi-fi.org",
      "docs.ansible.com", "developer.hashicorp.com",
      // Agent-based configuration management compared with Ansible (ENCOR 6.7): Puppet, Chef, Salt.
      "help.puppet.com", "docs.chef.io", "docs.saltproject.io",
      // Cisco Cloud Control (AI Canvas, AI Assistant), named by the CCNA v2.0 exam topics on agentic AI.
      "cloud.cisco.com",
      // Cisco developer documentation served outside developer.cisco.com (pyATS, NSO, older API references).
      "pubhub.devnetcloud.com", "nso-docs.cisco.com",
      // Cisco Talos, Snort and Webex, Intersight developer and help sites (CCNA Cybersecurity, CCNA Automation, CCST).
      "talosintelligence.com", "blog.talosintelligence.com", "www.snort.org", "docs.snort.org", "developer.webex.com", "help.webex.com", "intersight.com",
      // Client operating systems and the software support technicians meet (CCNA 1.6, CCST IT Support): their own references.
      "learn.microsoft.com", "support.microsoft.com", "support.apple.com", "support.google.com", "man7.org", "docs.aws.amazon.com",
      "help.dropbox.com", "support.box.com", "docs.delinea.com", "www.teamviewer.com", "help.realvnc.com",
      // Hardware interfaces, safety and recycling (CCST IT Support), network testing (CCST Networking).
      "www.usb.org", "www.vesa.org", "www.hdmi.org", "www.osha.gov", "www.epa.gov", "software.es.net",
      // Programming and automation (CCNA Automation).
      "docs.python.org", "requests.readthedocs.io", "urllib3.readthedocs.io", "pyyaml.org", "git-scm.com", "docs.docker.com", "www.gnu.org", "www.w3.org",
      // Cisco SDK references outside developer.cisco.com, the DORA software-delivery metrics and GitLab CI/CD.
      "dnacentersdk.readthedocs.io", "catalystcentersdk.readthedocs.io", "jinja.palletsprojects.com", "ktbyers.github.io", "docs.thousandeyes.com", "ciscoisesdk.readthedocs.io", "webexpythonsdk.readthedocs.io", "ncclient.readthedocs.io", "github.com", "dora.dev", "docs.gitlab.com",
      // Security standards, frameworks and tools (CCST Cybersecurity, CCNA Cybersecurity).
      "csrc.nist.gov", "nvlpubs.nist.gov", "nvd.nist.gov", "www.cve.org", "www.first.org", "attack.mitre.org", "www.cisa.gov",
      "owasp.org", "top10.owasp.org", "cheatsheetseries.owasp.org", "wstg.owasp.org", "community.owasp.org", "sec.cloudapps.cisco.com", "www.wireshark.org", "www.tcpdump.org", "www.lockheedmartin.com",
      // Regulations the cybersecurity topics name (HIPAA, PCI DSS, GDPR, FERPA, CMMC).
      "www.hhs.gov", "www.pcisecuritystandards.org", "eur-lex.europa.eu", "studentprivacy.ed.gov", "dodcio.defense.gov",
      // Cisco security product documentation outside www.cisco.com (SCOR): Secure Access, Secure Endpoint, XDR,
      // Secure Email Threat Defense, Security Cloud Control and Multicloud Defense; Duo and Splunk.
      "docs.sse.cisco.com", "securitydocs.cisco.com", "docs.amp.cisco.com", "docs.xdr.security.cisco.com", "docs.cmd.cisco.com",
      "docs.manage.security.cisco.com", "duo.com", "help.splunk.com", "splunk.github.io",
      // Standards and projects the SCOR topics name: OWASP Top 10 for LLM applications, CIS benchmarks, eBPF,
      // Kubernetes security, STIX/TAXII (OASIS), Cloud Security Alliance frameworks.
      "genai.owasp.org", "www.cisecurity.org", "ebpf.io", "kubernetes.io", "oasis-open.github.io", "cloudsecurityalliance.org",
      // Model Context Protocol and Python FastMCP (AUTOCOR 4.3); the Cisco providers on the Terraform Registry (AUTOCOR 1.2).
      "modelcontextprotocol.io", "gofastmcp.com", "registry.terraform.io",
      // Sources of truth (AUTOCOR 2.6: NetBox, Nautobot), telemetry collectors and gNMI (AUTOCOR 3.1: Telegraf, OpenConfig).
      "netboxlabs.com", "docs.nautobot.com", "docs.influxdata.com", "www.openconfig.net",
      // Private connections to the cloud (ENSLD 5.5), with AWS Direct Connect and Azure ExpressRoute; Metro Ethernet services (ENSLD 3.1).
      "docs.cloud.google.com", "www.mplify.net",
      // Digital forensics and incident response (CBRFIR): YARA, Volatility 3, radare2, SIFT, web server logs, STIX and TAXII, Orbital queries.
      "yara.readthedocs.io", "virustotal.github.io", "volatility3.readthedocs.io", "book.rada.re", "www.sans.org", "httpd.apache.org", "nginx.org",
      "docs.oasis-open.org", "orbital.amp.cisco.com", "hexfiend.com", "upx.github.io",
      // Compliance standards of CBRCOR 1.4 (FedRAMP, SOC reports, NIST CSF) and detection rules (Sigma).
      "www.fedramp.gov", "www.aicpa-cima.com", "www.nist.gov", "sigmahq.io", "www.ftc.gov", "listings.pcisecuritystandards.org",
      // gRPC and protocol buffers (DCNAUTO 1.4, 1.5), GitOps principles (2.1) and Linux bonding (4.7).
      "grpc.io", "protobuf.dev", "opengitops.dev", "docs.kernel.org",
      // AI infrastructure (DCAI): GPU software and collective tests, MLPerf, fio, Slurm, OpenShift, DCB and NVMe standards, data center energy.
      "docs.nvidia.com", "networking-docs.nvidia.com", "mlcommons.org", "fio.readthedocs.io", "slurm.schedmd.com", "docs.redhat.com", "1.ieee802.org", "nvmexpress.org", "www.energystar.gov",
      // Cloud connectivity (ENCC): interconnection partners, and the FedRAMP scope of AWS and Google Cloud (2.3).
      "docs.megaport.com", "docs.equinix.com", "aws.amazon.com", "cloud.google.com",
      // Secure cloud access (SSCA): Cilium and Tetragon (1.6), VMware vSphere (1.5), Cisco Identity Intelligence (2.1), FIDO2 (2.3).
      "docs.cilium.io", "tetragon.io", "techdocs.broadcom.com", "docs.oort.io", "fidoalliance.org",
      // Network assurance (ENNA): OpenTelemetry (1.7), voice quality in ITU-T recommendations (2.3), browser waterfalls and recorder (2.5, 3.3).
      "opentelemetry.io", "www.itu.int", "developer.chrome.com",
      // Security design (SDSI): CAPEC (3.4), CWE and ATLAS, API security, supply chain (SLSA, SBOM formats, Trivy), IEC 62443, NIS2 and DORA (3.5).
      "capec.mitre.org", "cwe.mitre.org", "atlas.mitre.org", "api-security.owasp.org", "slsa.dev", "spdx.dev", "cyclonedx.org", "trivy.dev",
      "www.isa.org", "digital-strategy.ec.europa.eu", "commission.europa.eu", "www.eiopa.europa.eu",
      // Data center design (DCID): InfiniBand and RoCE (1.2), Fibre Channel speeds (3.3).
      "infinibandta.org", "fibrechannel.org",
      // Wireless (WLCOR): US and European radio rules (2.1, 2.2), Cisco Spaces setup (4.5), Linux clients (5.3).
      "www.law.cornell.edu", "www.etsi.org", "spaces.cisco.com", "networkmanager.dev",
      // Collaboration (CLHCT 7.1, 7.2): RoomOS with its xAPI and macros, Webex App Hub.
      "roomos.cisco.com", "apphub.webex.com",
      // Service provider (SPCOR 1.1): 5G transport in the O-RAN and 3GPP documents.
      "www.o-ran.org", "www.3gpp.org",
      // Generative AI (AITECH): original papers (2.2), exploratory analysis (4.1), data preparation (4.2), Cisco's explanations, model cards (1.4), AI Act text (6.4).
      "arxiv.org", "www.itl.nist.gov", "pandas.pydata.org", "scikit-learn.org", "blogs.cisco.com", "huggingface.co", "ai-act-service-desk.ec.europa.eu",
      // Wireless design (WLSD 1.6, 1.7): the survey tools named in the exam topics.
      "docs.hamina.com", "www.ekahau.com", "www.oscium.com",
    ],
    // Shared hosts are not Cisco's: only the references these exams need count as documentation here
    // (learn.microsoft.com stays Microsoft's and docs.aws.amazon.com AWS's for vendorOfUrl, which localizes them).
    docsPaths: {
      "learn.microsoft.com": [
        "/en-us/windows-server/administration/windows-commands/", "/en-us/windows-server/networking/", "/en-us/windows-server/identity/",
        "/en-us/windows-server/remote/", "/en-us/troubleshoot/windows-client/", "/en-us/troubleshoot/windows-server/",
        "/en-us/powershell/module/nettcpip/", "/en-us/powershell/module/netadapter/", "/en-us/powershell/module/microsoft.powershell.security/",
        "/en-us/powershell/scripting/", "/en-us/windows/", "/en-us/entra/", "/en-us/defender-endpoint/", "/en-us/intune/",
        "/en-us/sysinternals/", "/en-us/previous-versions/windows/it-pro/windows-10/security/",
        "/en-us/devops/plan/", "/en-us/dotnet/standard/events/observer-design-pattern", "/en-us/aspnet/core/mvc/overview",
        "/en-us/powershell/module/microsoft.powershell.core/", "/en-us/powershell/module/defender/", "/en-us/cpp/build/reference/gs-buffer-security-check",
        "/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options", "/en-us/azure/expressroute/",
        "/en-us/powershell/module/microsoft.powershell.diagnostics/", "/en-us/powershell/module/microsoft.powershell.utility/", "/en-us/powershell/module/microsoft.powershell.management/",
        "/en-us/powershell/module/psreadline/", "/en-us/windows-server/security/", "/en-us/windows-server/storage/",
        "/en-us/azure/azure-monitor/platform/", "/en-us/azure/azure-monitor/fundamentals/", "/en-us/compliance/", "/en-us/security/operations/", "/en-us/security/zero-trust/", "/en-us/office/vba/", "/en-us/azure/architecture/example-scenario/forensics/",
        "/en-us/azure/security/fundamentals/", "/en-us/azure/app-service/", "/en-us/purview/", "/en-us/sharepoint/",
        "/en-us/azure/vpn-gateway/", "/en-us/azure/virtual-wan/", "/en-us/azure/firewall/", "/en-us/azure/firewall-manager/", "/en-us/azure/virtual-network/", "/en-us/azure/route-server/",
        "/en-us/azure/architecture/reference-architectures/hybrid-networking/", "/en-us/azure/networking/", "/en-us/azure/compliance/", "/en-us/microsoft-365/networking/",
        "/en-us/azure/web-application-firewall/", "/en-us/azure/ddos-protection/", "/en-us/azure/key-vault/", "/en-us/azure/defender-for-cloud/", "/en-us/azure/role-based-access-control/", "/en-us/azure/azure-functions/", "/en-us/defender-office-365/", "/en-us/graph/api/", "/en-us/security/privileged-access-workstations/",
      ],
      "support.microsoft.com": ["/en-us/windows/", "/en-us/office/", "/en-us/topic/", "/en-us/onedrive/", "/en-us/outlook/"],
      // Apple user guides are under /guide/; Apple support articles are /en-us/<article id> (e.g. /en-us/102210).
      "support.apple.com": ["/guide/", "/en-us/"],
      "support.google.com": ["/android/", "/drive/", "/websearch/", "/googleplay/"],
      "man7.org": ["/linux/man-pages/"],
      "docs.aws.amazon.com": ["/iam/", "/amazons3/", "/elasticloadbalancing/", "/directconnect/", "/security-ir/", "/awscloudtrail/", "/ebs/", "/vpc/", "/AWSEC2/", "/wellarchitected/", "/autoscaling/", "/vpn/", "/network-manager/", "/network-firewall/", "/whitepapers/latest/aws-vpc-connectivity-options/", "/interconnect/", "/waf/", "/kms/", "/securityhub/", "/config/", "/guardduty/", "/AmazonCloudWatch/", "/AmazonCloudFront/", "/lambda/"],
      "aws.amazon.com": ["/compliance/", "/directconnect/sla/", "/vpn/site-to-site-vpn-sla/"],
      "cloud.google.com": ["/security/compliance/"],
      "docs.cloud.google.com": ["/network-connectivity/docs/", "/logging/docs/", "/vpc/docs/", "/firewall/docs/", "/nat/docs/", "/architecture/", "/armor/docs/", "/kms/docs/", "/docs/security/", "/security-command-center/docs/", "/iam/docs/", "/monitoring/docs/", "/vpc-service-controls/docs/", "/run/docs/"],
      "tetragon.io": ["/docs/"],
      "infinibandta.org": ["/ibta-specification/", "/about-infiniband/"],
      "fibrechannel.org": ["/roadmap/"],
      "www.law.cornell.edu": ["/cfr/text/47/"],
      "www.etsi.org": ["/technologies/", "/deliver/etsi_gs/"],
      "spaces.cisco.com": ["/setupguide/"],
      "roomos.cisco.com": ["/xapi", "/doc/"],
      "www.o-ran.org": ["/specifications"],
      "www.3gpp.org": ["/technologies/"],
      "arxiv.org": ["/abs/"],
      "www.itl.nist.gov": ["/div898/handbook/"],
      "pandas.pydata.org": ["/docs/"],
      "scikit-learn.org": ["/stable/"],
      "blogs.cisco.com": ["/ai/", "/learning/", "/cisco-devnet/"],
      "huggingface.co": ["/docs/hub/"],
      "ai-act-service-desk.ec.europa.eu": ["/en/ai-act/"],
      "docs.hamina.com": ["/hamina/"],
      "www.ekahau.com": ["/products/"],
      "www.oscium.com": ["/products/"],
      "networkmanager.dev": ["/docs/"],
      "techdocs.broadcom.com": ["/us/en/vmware-cis/"],
      "fidoalliance.org": ["/specifications/"],
      "opentelemetry.io": ["/docs/"],
      "www.itu.int": ["/rec/"],
      "developer.chrome.com": ["/docs/devtools/"],
      "slsa.dev": ["/spec/"],
      "spdx.dev": ["/use/specifications/"],
      "cyclonedx.org": ["/specification/"],
      "trivy.dev": ["/docs/"],
      "www.isa.org": ["/standards/"],
      "digital-strategy.ec.europa.eu": ["/en/policies/"],
      "commission.europa.eu": ["/law/law-topic/data-protection/"],
      "www.eiopa.europa.eu": ["/digital-operational-resilience-act-dora_en"],
      "www.gnu.org": ["/software/bash/", "/software/diffutils/"],
      "github.com": ["/meraki/dashboard-api-python", "/ciscodevnet/", "/modelcontextprotocol/python-sdk", "/openconfig/public", "/openconfig/reference", "/openconfig/gnmi", "/openconfig/gnoi", "/mbj4668/pyang", "/yangmodels/yang", "/ktbyers/netmiko", "/open-gitops/documents"],
      "ktbyers.github.io": ["/netmiko/"],
      "docs.kernel.org": ["/networking/"],
      "registry.terraform.io": ["/providers/ciscodevnet/"],
      "netboxlabs.com": ["/docs/"],
      "docs.influxdata.com": ["/telegraf/"],
      "www.w3.org": ["/tr/"],
      "www.lockheedmartin.com": ["/en-us/capabilities/cyber/cyber-kill-chain.html"],
      "www.hhs.gov": ["/hipaa/"],
      "dodcio.defense.gov": ["/cmmc/"],
      "www.epa.gov": ["/recycle/"],
      "intersight.com": ["/apidocs/", "/help/"],
      "duo.com": ["/docs/"],
      "kubernetes.io": ["/docs/concepts/", "/docs/tasks/configure-pod-container/security-context/", "/docs/tasks/manage-gpus/"],
      "mlcommons.org": ["/benchmarks/"],
      "docs.redhat.com": ["/en/documentation/openshift_container_platform/"],
      "1.ieee802.org": ["/dcb/", "/security/"],
      "www.energystar.gov": ["/products/data_center"],
      "oasis-open.github.io": ["/cti-documentation/"],
      "docs.oasis-open.org": ["/cti/", "/cacao/", "/security/saml/"],
      "www.aicpa-cima.com": ["/resources/"],
      "www.nist.gov": ["/cyberframework", "/itl/ai-risk-management-framework"],
      "sigmahq.io": ["/docs/"],
      "www.ftc.gov": ["/business-guidance/"],
      "virustotal.github.io": ["/yara-x/"],
      "www.sans.org": ["/tools/"],
      "httpd.apache.org": ["/docs/"],
      "nginx.org": ["/en/docs/"],
      "orbital.amp.cisco.com": ["/help/"],
      "www.cisecurity.org": ["/benchmark/", "/cis-benchmarks"],
      "cloudsecurityalliance.org": ["/research/"],
    },
    // Cisco documents in English. The CCST exams are offered in French: Microsoft and Apple support articles
    // have French pages (learn.microsoft.com and docs.aws.amazon.com are localized by their own vendor entry).
    localizeDocsUrl: (url, locale) => (locale === "fr" ? url.replace(SUPPORT_EN_US, "$1fr-fr/") : url),
    docsPage: (url) => url,
    // Cisco publishes no partial credit.
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
    catalogOrder: ["ccst-it", "ccst-net", "ccst-cyber", "ccna", "ccna-auto", "ccna-cyber", "aitech", "encor", "enarsi", "ensdwi", "ensld", "encc", "enna", "scor", "sise", "sncf", "ssca", "sdsi", "cbrcor", "cbrfir", "dccor", "dcaci", "dcai", "dcit", "dcid", "autocor", "enauto", "dcnauto", "wlcor", "wlsi", "wlsd", "clcor", "clhct", "spcor", "spri"],
  },
  hashicorp: {
    key: "hashicorp",
    name: "HashiCorp",
    docsName: "HashiCorp Developer",
    // Terraform's documentation and registry; Git for the version control workflow.
    docsHosts: ["developer.hashicorp.com", "registry.terraform.io", "git-scm.com"],
    docsPaths: { "git-scm.com": ["/docs", "/book/"] },
    // English only: the exam is not offered in French.
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    // HashiCorp publishes no partial credit.
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
  },
  scrum: {
    key: "scrum",
    name: "Scrum.org",
    docsName: "Scrum Guide",
    // The Scrum Guide (CC BY-SA 4.0). Scrum.org forbids automated extraction of its site: its articles are not sources here.
    docsHosts: ["scrumguides.org"],
    // English only: the exam is not offered in French.
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    // Scrum.org publishes no partial credit.
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
  },
  github: {
    key: "github",
    name: "GitHub",
    docsName: "GitHub Docs",
    // GitHub's documentation (CC BY 4.0) and blog; the study guides and modules on Microsoft Learn; Git, dev containers,
    // VS Code and the Model Context Protocol, which the exams name; the supply chain standards of GH-200 (SLSA, Sigstore).
    docsHosts: ["docs.github.com", "github.blog", "blog.github.com", "cli.github.com", "github.com", "learn.microsoft.com", "git-scm.com", "containers.dev", "code.visualstudio.com", "modelcontextprotocol.io", "slsa.dev", "docs.sigstore.dev", "opensource.org", "choosealicense.com", "yaml.org"],
    // github.com is shared: only GitHub's own repositories.
    docsPaths: { "github.com": ["/actions/", "/github/", "/cli/"], "git-scm.com": ["/docs", "/book/"], "code.visualstudio.com": ["/docs/"] },
    // English only: the exams are not offered in French.
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    // Exams run by Microsoft: one point per correct element.
    scoring: { multi: "per_option", dragdrop: "per_element", command: "per_check", manifest: "per_check" },
    glossary: null,
    catalogOrder: ["gh-900", "gh-200", "gh-300"],
  },
  snowflake: {
    key: "snowflake",
    name: "Snowflake",
    docsName: "Snowflake Documentation",
    docsHosts: ["docs.snowflake.com"],
    // English only for now (docs/SPECS-CERTIFICATIONS-2027.md).
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    // Snowflake publishes no partial credit.
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
  },
  isaca: {
    key: "isaca",
    name: "ISACA",
    docsName: "NIST, GAO, ENISA",
    // ISACA forbids automated access to its site, and its manuals are not free: the sources are public standards and guides
    // on the same subjects (NIST, CISA the agency, GAO and PCAOB audit standards, FFIEC, ENISA, NCSC, OWASP, MITRE, FIRST, EU law).
    docsHosts: ["csrc.nist.gov", "nvlpubs.nist.gov", "www.nist.gov", "www.cisa.gov", "www.gao.gov", "ithandbook.ffiec.gov", "www.enisa.europa.eu", "www.ncsc.gov.uk", "owasp.org", "cheatsheetseries.owasp.org", "attack.mitre.org", "www.first.org", "www.rfc-editor.org", "eur-lex.europa.eu", "pcaobus.org", "top10.owasp.org", "asvs.owasp.org", "pages.nist.gov", "learn.microsoft.com", "www.postgresql.org"],
    // PostgreSQL: its documentation only.
    docsPaths: { "www.postgresql.org": ["/docs/"] },
    // English only for now (docs/SPECS-CERTIFICATIONS-2027.md).
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    // Single answers only on the real exams.
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
  },
  pmi: {
    key: "pmi",
    name: "PMI",
    organization: "Project Management Institute (PMI)",
    docsName: "Public project management guides",
    // PMI's site refuses automated access, and its guides are not free: the sources are open guides on the same subjects
    // (GAO cost, schedule and agile guides, NASA, the European Commission's PM², Praxis, the Scrum and Kanban guides).
    docsHosts: ["www.gao.gov", "www.nasa.gov", "nodis3.gsfc.nasa.gov", "ntrs.nasa.gov", "pm2.europa.eu", "op.europa.eu", "www.praxisframework.org", "scrumguides.org", "kanbanguides.org", "agilemanifesto.org", "www.acquisition.gov", "csrc.nist.gov", "nvlpubs.nist.gov", "www.nist.gov"],
    // English only for now (docs/SPECS-CERTIFICATIONS-2027.md).
    localizeDocsUrl: (url) => url,
    docsPage: (url) => url,
    // PMI publishes no partial credit.
    scoring: { multi: "all_or_nothing", dragdrop: "all_or_nothing", command: "per_check", manifest: "per_check" },
    glossary: null,
  },
};

const ALIASES: Record<string, VendorKey> = { microsoft: "microsoft", aws: "aws", "amazon web services": "aws", cncf: "cncf", "linux foundation": "cncf", "google cloud": "google", google: "google", gcp: "google", cisco: "cisco", "cisco systems": "cisco", hashicorp: "hashicorp", "scrum.org": "scrum", github: "github", snowflake: "snowflake", isaca: "isaca", pmi: "pmi", "project management institute": "pmi" };

/** The vendor named in blueprint.yaml (any case), or null when it has no entry here. */
export function knownVendor(vendor: string): Vendor | null {
  const key = ALIASES[vendor.trim().toLowerCase()];
  return key ? VENDORS[key] : null;
}

/** The vendor of a certification; Microsoft, the first vendor, for a name with no entry here (validation reports it). */
export function vendorOf(vendor: string): Vendor {
  return knownVendor(vendor) ?? VENDORS.microsoft;
}

function hostOf(url: string): string | null {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * True when the address is on one of the vendor's documentation hosts (https
 * only) and, on a shared host, under one of the paths allowed on it.
 */
export function isDocsUrl(url: string, vendor: Vendor): boolean {
  const host = hostOf(url);
  if (!url.startsWith("https://") || !host || !vendor.docsHosts.includes(host)) return false;
  const paths = vendor.docsPaths?.[host];
  if (!paths) return true;
  // Owners and repositories are case-insensitive on GitHub.
  const path = new URL(url).pathname.toLowerCase();
  return paths.some((p) => path.startsWith(p.toLowerCase()) || `${path}/` === p.toLowerCase());
}

/** The vendor whose documentation the address is on, or null. */
export function vendorOfUrl(url: string): Vendor | null {
  return Object.values(VENDORS).find((v) => isDocsUrl(url, v)) ?? null;
}

/**
 * The label of a correction link. Several vendors accept the same hosts (NIST, OWASP, HashiCorp...): the certification's
 * vendor names them, not the first vendor of the list. Microsoft Learn and the AWS documentation always keep their name.
 */
export function docsNameOf(url: string, certificationVendor: string): string {
  const own = vendorOf(certificationVendor);
  const first = vendorOfUrl(url);
  if (first?.key === "microsoft" || first?.key === "aws") return first.docsName;
  return (isDocsUrl(url, own) ? own : (first ?? own)).docsName;
}

/** A documentation address in the reader's language, whichever vendor's; any other address as it is. */
export function localizeDocsUrl(url: string, locale: DocsLocale): string {
  return vendorOfUrl(url)?.localizeDocsUrl(url, locale) ?? url;
}

/** A documentation address without its language; any other address as it is. */
export function docsPage(url: string): string {
  return vendorOfUrl(url)?.docsPage(url) ?? url;
}

/** The vendors of some certifications, once each, in a stable order (that of VENDORS). */
export function vendorsOf(certifications: readonly { vendor: string }[]): Vendor[] {
  const keys = new Set(certifications.map((c) => vendorOf(c.vendor).key));
  return Object.values(VENDORS).filter((v) => keys.has(v.key));
}

/** Certifications grouped by vendor, in the order of VENDORS, each group in the vendor's catalogue order (else its given order). */
export function groupByVendor<T extends { vendor: string; code: string }>(certifications: readonly T[]): { vendor: Vendor; certifications: T[] }[] {
  return vendorsOf(certifications).map((vendor) => ({ vendor, certifications: inCatalogOrder(vendor, certifications.filter((c) => vendorOf(c.vendor).key === vendor.key)) }));
}

function inCatalogOrder<T extends { code: string }>(vendor: Vendor, certifications: T[]): T[] {
  const order = vendor.catalogOrder;
  if (!order) return certifications;
  const rank = (c: T) => {
    const i = order.indexOf(c.code);
    return i === -1 ? order.length : i;
  };
  return certifications.toSorted((a, b) => rank(a) - rank(b));
}

/**
 * Warnings about a blueprint and its vendor: a vendor with no entry here, or
 * scoring rules other than those of the vendor's exam (allowed, but worth a look).
 */
export function vendorWarnings(file: Pick<BlueprintFile, "certification"> & { blueprint: Pick<BlueprintFile["blueprint"], "scoring"> }): string[] {
  const vendor = knownVendor(file.certification.vendor);
  if (!vendor) return [`vendor "${file.certification.vendor}" has no entry in lib/vendors.ts (known: ${Object.values(VENDORS).map((v) => v.name).join(", ")})`];
  const rules = file.blueprint.scoring;
  return (Object.keys(vendor.scoring) as (keyof ScoringRules)[])
    .filter((type) => rules[type] !== vendor.scoring[type])
    .map((type) => `blueprint.scoring.${type} is ${rules[type]}, the ${vendor.name} exam scores it ${vendor.scoring[type]}`);
}

/** Warnings about the references of a question: each should be on the vendor's documentation. */
export function referenceWarnings(references: readonly { url: string }[], vendor: Vendor): string[] {
  return references.filter((r) => !isDocsUrl(r.url, vendor)).map((r) => `reference ${r.url} is not on ${vendor.docsName} (${vendor.docsHosts.join(", ")})`);
}
