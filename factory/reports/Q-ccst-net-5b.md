# Q-ccst-net-5b — report

**Result**: 42 questions, en + fr, in `content/ccst-net/questions/diagnostics/`, prefix `ccstnet-5b-`. 5.4.1: 21, 5.5.1: 21. Types: single 31, multi 7 (one "Choose three"), dragdrop 3, ordering 1. Difficulty: 15 easy / 21 medium / 6 hard (36 / 50 / 14 %). Exhibits in 12 questions (29 %). `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-5b-` → 0 problem(s); `npm run content:validate -- --cert ccst-net --prefix ccstnet-5b-` → 0 problem(s), 0 warning(s).

## Sources fetched on 2026-12-08 (all used as references)

- Catalyst 9300 IOS XE 17.15 command references: Using the Command-Line Interface (modes, help, `% Ambiguous command: "show con"`, `% Incomplete command.`, `% Invalid input detected at '^' marker.`, `sh conf<tab>`, `--More--` keys, case-sensitive `| include`), Interface and Hardware Commands (`show interfaces`, `show ip interface brief`, `show inventory`, err-disabled), System Management Commands (`show version`, `show mac address-table`, `show running-config`), Stack Manager and High Availability Commands (`show switch`).
- Catalyst 9300 17.15 configuration guides: Configuring Interface Characteristics (USB mini-Type B console takes precedence, USB Type A port is for flash drives, Windows driver needed; `show interfaces status` sample with `connected`), Managing Switch Stacks, Configuring Secure Shell, Configuring SNMP, Controlling Switch Access with Passwords and Privilege Levels.
- Catalyst 9200 Hardware Installation Guide, Configuring the Switch (console 9600 baud, 8 data bits, 1 stop bit, no parity, no flow control; PuTTY/Tera Term).
- IOS CDP command reference (`show cdp neighbors` fields, privileged EXEC), IOS IP routing PI command reference (`show ip route` codes).
- Meraki Cloud Architecture; Cisco "What Is a VPN"; Ansible `cisco.ios.ios_command`; Microsoft Learn RDP listening port (3389); RFC 4253 (port 22), RFC 854 (port 23); ssh(1) on man7.org.

## Doubts and choices

1. **Command modes.** The 9300 command reference lists `show interfaces`, `show mac address-table` and `show cdp neighbors` as privileged EXEC only, while many IOS versions allow them at `>`. The user-EXEC question (`ccstnet-5b-m-user-exec-commands`) therefore uses only commands that the reference lists with User EXEC: `show version`, `show inventory` and `show switch`.
2. **Not verified, so not used**: level 0 contents, `show privilege` sample output (the course shows `Current privilege level is 15`, which no fetched page shows), `a-full` / `a-1000` in `show interfaces status` (the exhibits use `full 1000`, which matches the verified `full 10G` format), the IOS XE CDP capability legend beyond the IOS lines (R, T, B, S, H, I, r), and a `%USB_CONSOLE` log on hot plug (the precedence question has no log exhibit).
3. **Telnet cleartext**: no page says "cleartext" in so many words. The SSH guide says that SSH adds the encryption Telnet lacks, and RFC 854 gives port 23. TCP 443 = HTTPS (distractor in `dd-remote-ports`) comes from the profile, not from a fetched page.
4. **SNMP guide** still names Cisco Prime Infrastructure as an example NMS. Not quoted; no question names a specific NMS product.
5. **Course chapter 53 (FIX-course follow-up)**: console 9600 8N1, the `% Ambiguous command` format and Tab completion are now verified (see sources). Still unverified in the course: `a-full a-1000` in the `show interfaces status` example and the `show privilege` output. The course's "`sh` + Tab completes to `show`" is plausible, but the doc example is `sh conf<tab>` → `show configuration`.
6. The Catalyst 9200 alternating LED decision does not apply: no question uses port LEDs.
7. Overlap with the CCNA bank: `ccstnet-5b-show-mac-uplink-cdp` makes the same MAC-on-uplink decision as `ccna-2d-mac-on-uplink`. It is kept because it is at CCST level with a CDP exhibit, and it belongs to another certification.
