# QZ-scs-c03-51-data-in-transit — notes

`content/scs-c03/quizzes/51-data-in-transit.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 5.1.1 (q1, q3, q4, q9), 5.1.2 (q2, q6, q8), 5.1.3 (q5, q7, q10). Positions 6–10: single ×2, dragdrop, multi ×2.

## Chapter vs current AWS documentation (fix in the chapter, not done here)

- **RDS for MySQL.** The RDS page says `require_secure_transport` defaults to `1` (ON) on **MySQL 9.7** and to `0` on 8.4 and lower, and that changing it needs no reboot. The chapter only says "= ON". q3 uses MySQL 8.4 so that the answer doesn't depend on the default.
- **`s3:TlsVersion`.** The S3 condition-key examples page warns that the key is redacted on service-to-service calls, so a Deny on it can block AWS service principals. It recommends adding `"aws:PrincipalIsAWSService": "false"` to the condition. The chapter's bucket policy example lacks this.
- **Session Manager logging.** The Session Manager page says logging isn't available for sessions that use port forwarding or SSH. The chapter's table says "logged sessions" next to "Shell or port forwarding" with no caveat. q8 uses this as a trap.
- **S3 interface endpoints.** The S3 PrivateLink page describes the "Enable private DNS only for inbound endpoints" option. It is on by default for S3, needs a gateway endpoint in the VPC, and sends in-VPC traffic to the gateway endpoint and on-premises traffic, through Route 53 Resolver inbound endpoints, to the interface endpoint. The chapter's exam tip on gateway endpoints could mention it.
- **CloudFront.** The viewer security policy list is confirmed (`TLSv1.2_2021`, `TLSv1.2_2025`, `TLSv1.3_2025` TLS 1.3 only, plus older ones). The page doesn't state the default policy.
- **Nitro encryption.** The conditions and the CLI filter are confirmed. The supported list now includes many 8th and 9th generation types and T8i and T9g. M5, C5 and T3 are not supported, but M5n, M5dn, M5zn and C5n are.
- **Client VPN.** The documentation's own scenario 5 says the development group loses access to 192.168.0.0/24, which no rule ever granted it. This is an inconsistency in the AWS page, not in the chapter.

## Not verified on a fetched page

- q9: the ALB mTLS page confirms verify and passthrough modes, trust stores built from CA bundles, optional revocation lists, and the header names. It doesn't state explicitly that a failed verification ends the handshake. That comes from the chapter ("verify mode checks client certificates against a trust store").
- q7: the SageMaker AI (`EnableInterContainerTrafficEncryption`), EMR security configuration, OpenSearch node-to-node (needed for fine-grained access control) and service mesh with Private CA rows come from the chapter, and the mock questions already cover them. Only the EC2 data protection page was fetched.
- q8: the interface endpoints that Session Manager needs (`ssm`, `ssmmessages`, and `ec2messages` where applicable) are not named on the fetched page. The option is worded generically. The EC2 Instance Connect Endpoint inbound-rule requirement is general knowledge, also used by mock `scsc03-5a-eic-endpoint-ssh`.
- q3: that `rds.force_ssl` also applies to RDS for SQL Server is general knowledge. Only the PostgreSQL use is in the chapter.

## Design notes

- The new decisions are: `s3:TlsVersion`, an interface rather than a gateway endpoint from on premises, the MySQL parameter, a TLS 1.3-only CloudFront policy, the instance-type CLI filter, Client VPN longest-prefix match with a /32 rule, inter-node controls matching, Session Manager logging without SSH tunnels, ALB mTLS verify with a revocation list, and which flows are unencrypted (Nitro, AZ and Region encryption).
- The Nitro transit gateway decision (`scsc03-5a-nitro-tgw-path`) and the Verified Access row of `scsc03-5a-private-access-match` were left out on purpose.
