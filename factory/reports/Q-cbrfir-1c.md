# Q-cbrfir-1c — 47 questions, objectives 1.6.1 (8), 1.6.2 (8), 1.6.3 (8), 1.6.4 (8), 1.7.1 (15)

Types: 34 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 24 medium, 12 hard. 15 questions have an exhibit.
`CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-1c-`: 47 files, 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Checks

- Run on harmless data: xortool 1.1.0 (`xortool-key-length`, `xortool-wrong-frequent-byte`, `xor-tool-against-aes`), UPX 4.2.2 with a modified packer field (`upx-modified-data`), Volatility 3 2.28.2 without a metadata file (`vm-memory-file-metadata`), radare2 5.5.0 (function of `dis-xor-loop`). Some lines are removed; the exhibits say "extract".
- Hex dumps, dates and XOR keys are computed by script.
- Composed by hand: the import table of `dis-imports-are-capabilities` (columns of a real `rabin2 -i` output), the process scan of `mem-scan-only-ended-process`, the kernel banners, the CloudTrail record.
- No page of www.cisco.com was needed.

## Doubts

- **Tools without an accepted or readable page**: HxD, Hiew, Ghidra, edb-debugger, xortool, XORBruteForcer. Questions use only their platform or general role (`hex-large-image-macos`, `dis-match-tools`, `deobfuscation-match-layer`); references are neighbouring pages (ATT&CK T1027.013 and T1140, radare2 book, UPX, Hex Fiend). The xortool option `-c` was checked in its own help text.
- **`cloud-instance-collection-order`**: the place of isolation depends on the case, so the stem states the team's decision. Revoking credentials is not a step, as the pipeline notes ask.
- **`upx-modified-data`** and "memory holds the unpacked code": rest on ATT&CK T1027.002 (code is decompressed in memory) and on the test; no page describes the whole procedure.
- **`docs.aws.amazon.com/security-ir/latest/userguide/collect-relevant-artifacts.html`** returned no usable text: not cited.
- NIST IR 8006 was read as a PDF converted to text; the PDF itself is cited.
- Objectives 2.3.3, 2.6.1 and 4.4.1 are close: avoid the same decisions as `mem-scan-only-ended-process`, `cloud-trail-stopped-history` and `hex-appended-archive`.

## Chapter to complete / correct

No contradiction with chapters 16 and 17. Points tested here that are missing or incomplete:

- `17-virtual-cloud-evidence`, section `cloud-snapshots`: "To share it with a forensic account, the key must be a customer managed key and must be shared too." AWS now also lets you associate a customer managed key with an existing snapshot, which allows sharing a snapshot encrypted under an AWS managed key (https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html).
- `17-virtual-cloud-evidence`, section `collection-order`, step 2: "take it out of the autoscaling group and enable termination protection." Add that termination protection alone does not stop Auto Scaling from terminating an unhealthy instance; suspending `ReplaceUnhealthy` does (https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html).
- Same section, step 3: "In AWS, connections already tracked are not cut by this change; plan for them." Add the means: a network ACL is stateless and breaks existing connections, for the whole subnet (https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html).
- `17-virtual-cloud-evidence`, section `hypervisor-files`, row `.vmem`: "Input for Volatility 3, which supports this format." Add that Volatility 3 needs the `.vmsn` or `.vmss` file with the same name in the same directory (https://volatility3.readthedocs.io/en/latest/volatility3.framework.layers.vmware.html).
- `16-analysis-tools`, section `deobfuscation-tools`: "identify the packer, use its own unpacker (UPX can test and unpack its files), and otherwise let the stub finish". Add that the unpacker can fail on a file whose packer data was modified, although the sample still runs (https://attack.mitre.org/techniques/T1027/002/ for unpacking in memory; failure observed with UPX 4.2.2).
