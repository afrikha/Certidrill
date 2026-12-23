# C-cbrfir-2 — course chapters 14 to 17 (2026-12-22)

Files: `content/cbrfir/course/chapters/14-encoding-obfuscation.en.md`, `15-yara-rules.en.md`, `16-analysis-tools.en.md`, `17-virtual-cloud-evidence.en.md`. `npx tsx factory/check-cert.ts cbrfir <4 ids>`: 0 problem.

Length: 14 is about 2,190 words without table bars (2,376 by `wc -w`); the three others are at most 2,215 by `wc -w`.

## Tested, not only read

- The YARA rule of chapter 15 compiles with yara-python 4.5.4 and gives the results of the "four files" table; also tested: `wide base64` on UTF-16LE Base64, `xor` on a four-byte key (no match), `xor(0x01-0xff)`, forbidden modifier pairs, ELF, ZIP, PDF and PE header tests, unreferenced string error.
- Base64, XOR dumps and entropy values computed by script. The xortool output (1.1.0) is real, some lines removed, on a harmless system program XORed with `4b 37 91 2e`. UPX test and unpack checked on a harmless program.
- Written by hand, not tool output: the PE section table (field names of the PE specification), the samples A and B table, the CloudTrail record (fields of the AWS example `StartLogging`; event name `StopLogging`), the flow log record (default format), the 4688 extract (field names of the Microsoft page).

## Sources used (for `references` in course.yaml)

- 14: RFC 4648; ATT&CK T1027, .002, .010, .013, .014, T1140; about_PowerShell_exe; PE format; event 4688; NIST SP 800-83 first edition §2.1; https://upx.github.io/; man7 hexdump(1).
- 15: YARA 4.4.0 documentation (writing rules, command line, pe, hash, math); YARA-X "Differences with YARA" and "YARA-X vs YARA".
- 16: https://hexfiend.com/; https://book.rada.re/intro/overview.html, tools/rabin2/intro.html, arch/decompile.html; NIST SP 800-86; Volatility 3 (Windows and Linux tutorials, vol2to3, symbol-tables, vmware layer); https://upx.github.io/.
- 17: NIST IR 8006; RFC 3227; Azure forensics architecture; Azure activity log, resource logs; EBS snapshots, snapshot lock, sharing; CloudTrail events, event history, log file validation; VPC flow logs; Google `/logging/docs/audit` and `/logging/docs/store-log-entries`; ATT&CK T1578.003.

## Doubts

- **Tools whose official page could not be read**: HxD (503), Ghidra (nsa.gov 403, GitHub refused), edb-debugger (Debian page behind a browser check). Not worked around. Chapter 16 only states general facts from knowledge: HxD on Windows, Ghidra as NSA open source disassembler and decompiler, edb as graphical debugger for Linux x86 and x86-64 programs. No question should rest on a finer detail (Ghidra also has a debugger; the chapter says "mainly for static analysis").
- The import table of chapter 16 (Windows API names and hypotheses) and the list of signs of packing in chapter 14 come from general practice, not from one page.
- Read on pages outside the accepted hosts, used as facts but not citable: vSphere snapshot files (techdocs.broadcom.com), AWS instance store lifetime (`docs.aws.amazon.com/AWSEC2/`), xortool (PyPI), XORBruteForcer (author's site). Adding `/AWSEC2/` to the AWS paths would help the 1.7 questions.
- Collection order for a cloud instance: my application of RFC 3227; autoscaling and termination protection come from general practice. When to revoke the credentials depends on the case: no ordering question should depend on that step.
- Polymorphic and metamorphic: only the 2005 edition of SP 800-83 separates them; the chapter says so.
- **For the orchestrator**: the pipeline note says no citable page covers short-term and long-term containment. https://docs.aws.amazon.com/security-ir/latest/userguide/contain.html ("Staged containment approach") does, on an accepted path, for that AWS service.
