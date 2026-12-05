# QZ-saa-c03-31-storage-performance

Quiz: `content/saa-c03/quizzes/31-storage-performance.yaml` (10 questions, objectives 3.1.1 x2, 3.1.2 x2, 3.1.3, 3.1.4 x4, 3.1.5). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- S3 performance best practices, S3 storage classes, EBS volume types, EBS General Purpose SSD, Elastic Volumes (modify volume), EBS Multi-Attach, EBS-optimized instance types, EFS performance specifications, What is EFS, What is FSx for OpenZFS, What is DataSync, What is FSx File Gateway, What is AWS Outposts.

## Chapter out of date or to check (do not fix here)
- **S3 request rate**: the current "Best practices design patterns: optimizing Amazon S3 performance" page states at least **3,500 PUT/COPY/POST/DELETE or 11,000 GET/HEAD** requests per second per partitioned prefix. The chapter (EN and FR, section s3-performance and key points) still says 5,500 GET/HEAD and "10 prefixes allow about 55,000 reads per second". The page also no longer says "no limit on the number of prefixes" and warns that a `/` in the key doesn't by itself create a new prefix partition. No mock question uses the 5,500 figure (grep).
- **EBS io2a**: the Multi-Attach and Elastic Volumes pages now list an `io2a` Provisioned IOPS SSD type, recommended for Multi-Attach ("better performance, latency consistency, and durability at lower cost"). The chapter doesn't mention it.
- **io2 Block Express naming**: the EBS volume types table now says `io2` (256,000 IOPS, 4,000 MiB/s, 4 GiB-64 TiB, 99.999 %) without the "Block Express" name. The chapter row "io2 Block Express" is still factually right but uses the older name.
- gp3 figures in the chapter (80,000 IOPS, 2,000 MiB/s, 500 IOPS/GiB, 0.25 MiB/s per IOPS, 3,000 IOPS / 125 MiB/s baseline) match the current pages.

## Doubts and unverified details
- Q5: "a volume restored from a snapshot can't be smaller than the snapshot's source volume" is general knowledge, not on the fetched page.
- Q7: Snow Family "no new orders" comes from the exam profile (not re-fetched); FSx File Gateway "no longer available to new customers" was verified. Direct SMB access to FSx for Windows File Server over Direct Connect is the chapter's statement, not on a fetched page.
- Q2: the correct option (FSx for OpenZFS) shares the word "ZFS" with the stem; kept because it is a position-2 recall question and the technology name is the deciding fact.
- Q6: the io2 distractor is "can deliver but costs more"; exact io2 pricing was not fetched.
