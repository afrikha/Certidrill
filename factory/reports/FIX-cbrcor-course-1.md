# FIX-cbrcor-course, part 1: chapters 11, 12, 13, 14, 15 and 21 (2026-12-22)

Six chapters changed, no quiz changed. Section markers, ids, objectives, front matter and minutes are unchanged. No bank question was found that becomes wrong.
Checks: `check-cert.ts cbrcor`: 0 course problem. `check-quiz.ts cbrcor` with the six quizzes (none edited): 0 problem, 0 warning. `content:validate -- --cert cbrcor`: 0 problem, 0 warning.
Words, code blocks and table bars not counted (in brackets, code blocks included): 11 2,350 → 2,171 (2,653 → 2,474); 12 2,037 → 2,170 (2,213); 13 1,917 → 2,014 (2,103); 14 1,707 → 1,912 (2,060); 15 1,797 → about 1,980 (2,040); 21 1,771 → 1,946 (2,065).
The 2,200 limit of chapter 11 is met on the first count, the one that gave "about 2,400". With its code exhibits, the chapter has 2,474 words.

NIST = https://nvlpubs.nist.gov/nistpubs, AWS = https://docs.aws.amazon.com, ML = https://learn.microsoft.com/en-us, AT = https://attack.mitre.org/techniques, RFC = https://www.rfc-editor.org/rfc, CISA-IR = https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf
Sources marked (copy) were read in the text copies already extracted in the scratchpad, not downloaded again.

## Changes

### 11-playbooks
- Corrected: `on_completion` is the single next step once the commands are completed, and can't be combined with `on_success` or `on_failure` (table and key points). https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html
- Behavior of each step type, and the case for a mitigation playbook. Same source.
- Tools: DHCP and NAT logs (NIST/Legacy/SP/nistspecialpublication800-86.pdf, copy); network access control by MAC or IP address (https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_maintain_monitor.html); provider's audit log (AWS/awscloudtrail/latest/userguide/cloudtrail-events.html); no public analysis service for a targeted sample (CISA-IR, copy); source port and accurate time in an abuse report (RFC/rfc6302.html).
- Refused `sudo` attempts and lines without a reason. https://man7.org/linux/man-pages/man5/sudoers.5.html
- Eradication: rule `NOPASSWD: ALL` and added setuid file. AT/T1548/003/ and AT/T1548/001/
- DoS: side effects of a discard route and of a limit per address. RFC/rfc5635.html and RFC/rfc6269.html
- Defacement: same time zone before comparing (https://httpd.apache.org/docs/2.4/logs.html); internal defacement often comes after other objectives (AT/T1491/001/); altered DNS record handled in the DNS zone (deduction).
- Shortened: introduction, comments on the extracts, exam tips and key points. Removed: the phases of Splunk Enterprise Security response plans, which no quiz or bank question uses.

### 12-compliance-cyber-insurance
- Corrected: "Transfer legal responsibility for the protected data" becomes "Remove the organization's own duties toward the people whose data it protects"; same change in the introduction. NIST SP 800-39 says that a transfer **does** shift responsibility or liability for a risk, so the chapter now says so and keeps the limit: neither likelihood nor harm is reduced. NIST/Legacy/SP/nistspecialpublication800-39.pdf ; see also NIST/ir/2025/NIST.IR.8286r1.pdf (table 2)
- FedRAMP: each agency still authorizes its own use. ML/compliance/regulatory/offering-fedramp
- PCI DSS: the provider's attestation doesn't make its customer compliant. ML/compliance/regulatory/offering-pci-dss
- FERPA named as another data privacy law. https://studentprivacy.ed.gov/ferpa
- SOC 2 report: user entity responsibilities. ML/compliance/regulatory/offering-soc-2
- Policy that covers attacks on data held by a vendor. https://www.ftc.gov/business-guidance/small-businesses/cybersecurity/cyber-insurance
- Deductible and limit defined; each deadline starts from its own event: see "Not confirmed".

### 13-risk-analysis
- Corrected: "the owner agrees in writing" becomes "the owner agrees; the register keeps the decision", and "accept it formally" becomes "the owner can accept it". NIST/ir/2025/NIST.IR.8286r1.pdf (table 2)
- NIST IR 8286A: the current revision is **Rev. 1, December 2025**, which replaces November 2021; now named where SLE and ALE are defined. NIST/ir/2025/NIST.IR.8286Ar1.pdf
- Threat shifting and aggregation of risks. NIST/Legacy/SP/nistspecialpublication800-30r1.pdf
- Flaw that needs physical access. https://www.first.org/cvss/v4.0/specification-document (the effect on the risk level is a deduction)

### 14-incident-response-metrics
- Recording starts when an incident is suspected; check what still runs after isolation; duration of a measure. NIST/SpecialPublications/NIST.SP.800-61r2.pdf (copy)
- Four kinds of communication. NIST/SpecialPublications/NIST.SP.800-61r3.pdf (copy)
- Rebuild or clean, missing update before reconnection, backups later than the intrusion. NIST/SpecialPublications/NIST.SP.800-83r1.pdf (4.4, copy) and SP 800-61r3
- Two conditions before recovery starts. NIST/SpecialPublications/NIST.SP.800-184.pdf (2.3.4, copy)
- Coordinated containment against a skilled attacker. CISA-IR (copy)
- Gains of two changes in parallel steps don't add up: arithmetic, no source.

### 15-cloud-operations
- Corrected: 58,720,256 bytes is about 59 MB (56 MiB), not 56 MB. Arithmetic.
- Flow records name no identity; meaning of `NODATA`. AWS/vpc/latest/userguide/flow-log-records.html
- Data events are not recorded by default. AWS/awscloudtrail/latest/userguide/cloudtrail-events.html
- Azure activity log kept 90 days. ML/azure/azure-monitor/fundamentals/activity-log
- Termination protection doesn't stop Auto Scaling. AWS/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html
- Network ACL against security group. AWS/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
- Order of collection: SP 800-86 collects volatile data before the disks, unlike the AWS example. NIST/Legacy/SP/nistspecialpublication800-86.pdf (copy)
- PaaS containment by user or feature (NIST/Legacy/SP/nistspecialpublication800-144.pdf, copy); owner of a public cloud (800-145, copy); two perimeters of an outsourced private cloud (800-146, 4.3, copy). An isolated virtual network at a public provider is still public cloud: application of 800-145.

### 21-ai-analytics-threat-intelligence
- Corrected: drift. Monitor the results and retrain when they fall or after a major change, not on a fixed schedule alone (table and key points). AWS/wellarchitected/latest/machine-learning-lens/mlperf06-bp03.html
- Corrected: feeds that repeat one report count as one source. NIST/SpecialPublications/NIST.SP.800-150.pdf (principle of independent sources; the count is an application)
- A profile that adapts constantly can learn a slow growth. NIST/Legacy/SP/nistspecialpublication800-94.pdf (2.3.2)
- STIX object types, and `revoked`, which is permanent. https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
- A port number alone doesn't prove a protocol. https://www.cisa.gov/sites/default/files/2023-01/Best%20Practices%20for%20MITRE%20ATTCK%20Mapping.pdf

## Not confirmed / left as is
- 12: no accepted source read defines "deductible" and "limit". The usual insurance meaning is used, as in two bank questions and quiz question 10. To check by a person.
- 12: "each deadline starts from its own event" is a deduction from the regimes, needed by quiz question 09.
- 12: the FTC points on legal counsel, fees and fines were not added; no question needs them.
- 14: "an end date and an owner" for each measure is a practice, as in `cbrcor-1d-wf-measure-duration`; the NIST text gives only the duration.
- 15: the order of steps for an instance comes from the PDF of the AWS technical guide (copy). The current web guide (AWS/security-ir/latest/userguide/contain.html) describes the service and doesn't give this order. Wording changed to "the AWS technical guide on incident response"; the order is kept. Chapter 14 takes its metrics from the same PDF; the web page on mean time to detect returned no text.
- 15: ending the open sessions of a stolen account is a deduction, needed by quiz question 08.
- 21: these are deductions: a match in your own SIEM doesn't raise confidence; the extraction score is not a verdict; split training and test by date; compare alerts with the capacity of the team. STIX 2.1 doesn't say how a platform must handle revoked data, so the chapter says "should".
- Quiz 12, question 02 ("written approval") and quiz 13, question 05 ("in writing") are facts of the scenario: left.
- Event pages 4624, 4672 and 4732 on learn.microsoft.com return 404: chapter text left as is.
