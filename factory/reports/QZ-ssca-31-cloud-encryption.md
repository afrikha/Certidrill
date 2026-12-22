# QZ-ssca-31-cloud-encryption: end-of-chapter quiz

Quiz `content/ssca/quizzes/31-cloud-encryption.yaml`: 10 questions, all on 3.1.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts ssca 31-cloud-encryption`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 6 single questions; positions a, b, c and d are all used.

## Sources (read 2026-12-22, with curl and its own User-Agent)

- AWS: S3 (server-side encryption, encryption in transit, condition keys, default encryption), KMS (rotation, unusable keys, deletion, concepts), Direct Connect (encryption in transit, MACsec), Application Load Balancer (HTTPS listener, target groups).
- Microsoft Learn: encryption for ExpressRoute. RFC 4301 (sections 4.1 and 4.4), RFC 9846.

## Not repeated from the mock exam

The 15 `ssca-3a-` questions of 3.1.1 were read first. The quiz tests other decisions: presigned URL and server-side encryption, mode and number of security associations, minimum TLS version on a bucket, leaked data key, provider circuit without MACsec, effect of a disabled key on an attached volume, protection on each section of a path, retirement of a KMS key, certificate hidden in TLS 1.3, audit of a design. Closest pairs: question 8 and `ssca-3a-kms-disable-first` (one step of the sequence), question 7 and `ssca-3a-ipsec-clear-after-gateway`.

## Doubts

- Question 7: the exhibit is fictional; each section follows from the documented end of TLS (HTTPS listener) and of the tunnel (its two gateways).
- Question 9: the sensor records are ours. Encrypted Client Hello isn't mentioned, because the exhibit shows that the server name is visible.

## Chapter to complete / correct

- Chapter 31, section "Keys", "Disabling it makes the data unreadable, although not always at once, because services may keep DEKs in a cache": add the documented example of an attached EBS volume, which works until it is detached (question 6). Source: https://docs.aws.amazon.com/kms/latest/developerguide/unusable-kms-keys.html
- Chapter 31, section "Tunnels and private links", row "Availability": say explicitly that MACsec isn't possible on an ExpressRoute circuit provisioned by a provider (question 5). Source: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption
- Chapter 31, section "Tunnels and private links": "Direct Connect connections that support it" means dedicated connections and their link aggregation groups, not hosted connections. Source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html
- Chapter 31, section "TLS": the encrypted handshake hides the server certificate from passive tools, the server name stays visible (question 9). Source: https://www.rfc-editor.org/rfc/rfc9846.html
