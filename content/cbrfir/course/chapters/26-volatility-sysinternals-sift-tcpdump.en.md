Four names, four moments of an investigation: Sysinternals looks at a Windows system that is **still running**, tcpdump records what **travels on the network**, Volatility 3 reads a **memory image** after the fact, and the SIFT Workstation is the **bench** on which disk images, memory and logs are analyzed. In a question, find the state of the system first, and the tool follows.

<!-- section: volatility-syntax | objectives: 2.6.1 -->
## Volatility 3: command structure

Chapter 16 explained the role of memory analysis. Here is how it is run:

```bash
python3 vol.py -f fin-pc017.raw windows.info
python3 vol.py -f fin-pc017.raw -r csv windows.pslist > pslist.csv
python3 vol.py -f fin-pc017.raw windows.cmdline --pid 7736
python3 vol.py -f fin-pc017.raw -o dump/ windows.pslist --pid 7736 --dump
```

| Part | Role |
| --- | --- |
| `-f` | The memory image to analyze |
| `-r` | Output format: `quick` by default, also `pretty`, `csv`, `json`, `jsonl` |
| `-o` | Folder for the files that plugins extract |
| `-s` | Folder with additional symbol tables |
| `--single-swap-locations` | Page file to read together with the image |
| `--offline` | Don't search for symbol tables online |
| Plugin name | Operating system, then function: `windows.pslist`, `linux.pslist` |
| After the plugin name | The options of **that plugin**: `--pid`, `--dump` |

The order matters: `--pid` placed before the plugin name is an error, because it isn't a general option. Any unique part of a plugin name is accepted, but `pslist` alone is ambiguous: it exists for several systems.

Start with `windows.info`. If it displays the version of Windows, the image is readable and the symbols were found. If it fails, check the image format and access to the symbols before suspecting the malware.

> **Exam trap.** A command with `--profile=Win10x64` or `imageinfo` is Volatility 2. Volatility 3 identifies the kernel and uses symbol tables. And no Volatility command **captures** memory: this is the job of an acquisition tool such as WinPmem or FTK Imager.

<!-- section: volatility-plugins | objectives: 2.6.1 -->
## The plugins to know, by question

| Question | Plugin | Limit of the answer |
| --- | --- | --- |
| Which processes were running? | `windows.pslist`, `windows.pstree` | Follows the system's list: a process removed from it is missing |
| Were some hidden or ended? | `windows.psscan`, `windows.malware.psxview` | A process that ended normally appears too: read the exit time |
| How was it started? | `windows.cmdline` | Read from the memory of the process, which the process itself can change |
| Which connections? | `windows.netscan`, `windows.netstat` | The scan may return old or damaged entries |
| Is code injected? | `windows.malware.malfind` | Candidates only |
| Which libraries are loaded, and is one missing from the lists? | `windows.dlllist`, `windows.malware.ldrmodules` | Compare with the path on disk |
| Which services? | `windows.svcscan` | Installed doesn't mean malicious |
| Which files were open or cached? | `windows.filescan`, then `windows.dumpfiles` | A cached file may be incomplete |
| Which registry data was in memory? | `windows.registry.hivelist`, `windows.registry.printkey` | Only what was loaded |
| What happened, in order? | `timeliner` | Gathers the times supplied by the other plugins |

The [plugin documentation](https://volatility3.readthedocs.io/en/latest/volatility3.plugins.windows.html) now places detection plugins under `windows.malware`; the older names, such as `windows.malfind`, still appear in many procedures.

Shortened output of `windows.cmdline` on the image of FIN-PC017:

```text
PID   Process         Args
5016  explorer.exe    C:\Windows\Explorer.EXE
7736  invoice.exe     "C:\Users\nadia.roy\Downloads\invoice.exe"
8120  rundll32.exe    rundll32.exe
```

- **Proves**: a program named `invoice.exe` ran from the Downloads folder.
- **Suggests**: `rundll32.exe` exists to run a function in a library that is given as an argument. Without an argument it has nothing to do, so an injected or replaced process becomes a hypothesis.
- **Doesn't prove**: that PID 7736 started PID 8120. This plugin has no parent column.
- **Next step**: `windows.pstree` for the parent, `windows.malware.malfind --pid 8120` for the memory regions, `windows.netscan` for the connections, then compare the hash of `invoice.exe` with the one that the endpoint product recorded.

A dumped process is **not** the original file. The content of memory differs from the content of the disk (relocated addresses, modified data, missing pages), so its hash normally doesn't match any reputation. Hash the file from the disk image for that search.

<!-- section: sysinternals | objectives: 2.6.1 -->
## Sysinternals: examine a running Windows system

[Sysinternals](https://learn.microsoft.com/en-us/sysinternals/) is a collection of Microsoft tools that need no installer. Each answers one precise question.

| Tool | Purpose | Choose it when |
| --- | --- | --- |
| **Process Explorer** | Process tree, with the handles and DLLs of each process | You must know which program holds a file or loaded a DLL |
| **Process Monitor** | **Real-time** record of file, registry and process activity | You must watch what a program does from now on |
| **Autoruns**, Autorunsc | Everything that starts automatically | You look for persistence |
| **TCPView**, Tcpvcon | TCP and UDP endpoints with the owning process | An address must be linked to a process, now |
| **Sigcheck** | Signature, version, hashes, entropy of files | You triage a folder of executables (`-a` adds the entropy, in bits per byte) |
| **ProcDump** | Memory of **one** process | You need the memory of a suspicious process, not of the machine |
| **Handle**, **ListDLLs** | Command-line lists of open handles and loaded DLLs | You collect with a script. `listdlls -d` finds the processes that loaded one DLL; `handle -c` **closes** a handle and can make the system unstable |
| **PsLogList** | Extracts event log records | You collect logs in text form |
| **Streams** | Shows NTFS alternate data streams | You look for data hidden behind a file; `-d` deletes the streams |
| **Sysmon** | Service that **records** activity in an event log | You want history before the next incident |

Some useful commands:

```powershell
autorunsc.exe -a * -s -m -h -c > autoruns.csv
sigcheck.exe -u -e C:\Windows\System32
sigcheck.exe -a -h C:\Users\nadia.roy\Downloads\invoice.exe
procdump.exe -ma 7736 E:\case-2417\
```

The first lists all categories of [automatic starts](https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns) (`-a *`; without `-a`, only logon entries), checks the signatures (`-s`), hides Microsoft entries (`-m`), adds hashes (`-h`) and writes CSV; `-z` examines an offline Windows system. The second shows **unsigned** executables in System32, whose purpose you must then explain. The last writes a **full** memory dump of the process; `-mp` is smaller, but leaves out the largest private area above 512 MB.

Three precautions:

- **The tools change the system.** Starting a program writes to memory, disk and logs, and PsLoggedOn shows your own logon on the remote computer. Capture memory first when you need it, run the tools from your own media, save the results elsewhere, and note each command with its time.
- **`-v` queries VirusTotal by hash; adding `s` uploads unknown files.** An upload shares the file with third parties: it may expose confidential data and warn the attacker. Don't upload without a decision.
- **Hiding Microsoft entries can hide abuse of signed programs**, such as an entry that starts `rundll32.exe` with a malicious DLL. Read the arguments, not only the publisher.

> **Exam trap.** Process Monitor doesn't show the past. If the program ran yesterday, look for Sysmon events, event 4688 or execution artifacts. Sysmon must have been installed **before** the incident, and it records without analyzing: it raises no alert by itself.

<!-- section: sift | objectives: 2.6.1 -->
## SIFT Workstation: the analysis bench

The [SIFT Workstation](https://www.sans.org/tools/sift-workstation) from SANS is a free collection of open-source forensic and incident response tools. It comes as a ready virtual machine, or is installed on Ubuntu, including under the Windows Subsystem for Linux.

| Need | Tools included |
| --- | --- |
| Timeline from many artifacts | Plaso / log2timeline |
| File system: list files, including deleted ones, and extract them | The Sleuth Kit |
| Memory | Volatility |
| Registry hives | RegRipper |
| Open evidence images (raw, E01, AFF, VMDK) | libewf, afflib and mounting tools |
| Search for addresses, URLs and other strings in a whole image | bulk_extractor |

The usual order on a disk image:

1. Compare the hash of the image with the acquisition record.
2. Mount it **read-only**, for example with `ewfmount` for an E01 image.
3. Create the timeline, then reduce it to the period of the incident.
4. Extract the interesting files and hash them.

```bash
log2timeline.py --storage-file fin-pc017.plaso fin-pc017.raw
psort.py -o dynamic -w fin-pc017.csv fin-pc017.plaso
```

`log2timeline.py` extracts the events; `psort.py` sorts them and writes a readable file. A timeline also contains thousands of normal events: start from a known time, such as the first alert, and move outward.

Taking a snapshot of the virtual machine before a case, and restoring it afterwards, prevents evidence from one case from contaminating the next.

<!-- section: tcpdump | objectives: 2.6.1 -->
## tcpdump: capture, then read

[tcpdump](https://www.tcpdump.org/manpages/tcpdump.1.html) captures packets from the command line. It suits a Linux server or a sensor without a graphical interface; Wireshark can then open the file.

```bash
tcpdump -D
tcpdump -i eth1 -nn -C 100 -W 20 -w case2417.pcap 'host 10.20.8.17'
tcpdump -nn -tttt -r case2417.pcap 'tcp port 8443'
```

| Option | Effect |
| --- | --- |
| `-D`, `-i` | List the interfaces, choose one |
| `-n` | Don't convert addresses and port numbers to names (often written `-nn`) |
| `-w`, `-r` | Write raw packets to a file, read a file |
| `-c` | Stop after a number of packets |
| `-C`, `-W` | Size of each file (in millions of bytes) and number of files: together, a rotating buffer. With `-G` (a new file every n seconds), `-W` **ends** the capture |
| `-s` | Bytes kept per packet; the default, 262144, keeps whole packets |
| `-A`, `-X` | Show the content in ASCII, or in hexadecimal and ASCII |
| `-tttt` | Show the date and the time |

`-n` has a forensic value: without it, tcpdump may send DNS queries about the attacker's addresses, and these queries can be seen.

Reading the file, displayed in UTC (options of the SYN packets shortened):

```text
02:15:08.102331 IP 10.20.8.17.53122 > 10.20.0.53.53: 4711+ A? updates.example.net. (37)
02:15:08.123331 IP 10.20.0.53.53 > 10.20.8.17.53122: 4711 1/0/0 A 203.0.113.66 (72)
02:15:08.132331 IP 10.20.8.17.49811 > 203.0.113.66.8443: Flags [S], seq 1000, win 64240, length 0
02:15:08.160331 IP 203.0.113.66.8443 > 10.20.8.17.49811: Flags [S.], seq 5000, ack 1001, win 65535, length 0
02:15:08.160831 IP 10.20.8.17.49811 > 203.0.113.66.8443: Flags [.], ack 1, win 1026, length 0
02:15:08.162331 IP 10.20.8.17.49811 > 203.0.113.66.8443: Flags [P.], seq 1:518, ack 1, win 1026, length 517
02:16:08.202331 IP 10.20.8.17.49815 > 203.0.113.70.443: Flags [S], seq 1, win 64240, length 0
02:16:08.232331 IP 203.0.113.70.443 > 10.20.8.17.49815: Flags [R.], seq 0, ack 2, win 0, length 0
```

The port follows the last dot of the address. In the flags, `S` is SYN, `F` FIN, `R` RST, `P` PUSH and the dot **ACK**, so `[S.]` is a SYN-ACK. After the first packet of each side, sequence numbers are relative. In `seq 1:518`, 518 isn't included: 517 bytes.

- **Proves**: the workstation resolved a name, completed a TCP connection to the returned address on port 8443 and sent 517 bytes. One minute later, a second address refused a connection (`[R.]`).
- **Doesn't prove**: which process did it, nor what the data contained.
- **Next step**: link source port 49811 to a process with the memory image or the endpoint events, and search both addresses in the flows of the whole network.

When a capture ends, read the statistics. **Packets dropped by kernel** means that the buffer was too small for the traffic: the file is incomplete, and an absent packet no longer proves anything. Enlarge the buffer (`-B`, in KiB), narrow the filter, or write to a file instead of the screen.

> **Exam trap.** tcpdump uses **capture filter** syntax (`host 10.20.8.17 and tcp port 443`). `ip.addr == 10.20.8.17` is a Wireshark **display** filter and tcpdump rejects it. A capture filter also decides what is never recorded: if in doubt, capture more and filter when reading.

<!-- section: choose | objectives: 2.6.1 -->
## Choosing in a scenario

| Situation | Tool |
| --- | --- |
| The server is running and a process has an unknown connection | TCPView, then Process Explorer |
| Only a `.raw` or `.vmem` file remains | Volatility 3 |
| An E01 image and a request for a chronology | SIFT, with Plaso |
| Suspicious traffic crosses a Linux sensor, no payload is stored | tcpdump with `-w` |
| Observe a suspicious installer in an isolated machine | Process Monitor, with tcpdump on the side |

<!-- section: key-points -->
## Key points

- Running system: Sysinternals. Memory image: Volatility 3. Disk image and timeline: SIFT. Network: tcpdump.
- Volatility 3: general options, then the plugin, then its own options. No profile, no acquisition; check `windows.info` first.
- `malfind` gives candidates, `psscan` also finds ended processes, `cmdline` can be falsified by the process.
- A process dumped from memory doesn't have the hash of its file on disk.
- Process Monitor shows the present; Sysmon gives history only if it was already installed; Autoruns shows persistence.
- Live tools modify the system: capture memory first, document every command, don't upload evidence to a public service.
- SIFT is a collection: check the hash, mount read-only, create the timeline with `log2timeline.py` and `psort.py`.
- tcpdump: `-n`, `-w`, `-r`, capture filters; `[S.]` is SYN-ACK; packets dropped by the kernel make the capture incomplete.
