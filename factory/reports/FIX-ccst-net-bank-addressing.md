# FIX-ccst-net-bank-addressing — correction pass, domain `addressing` (66 files, prefixes ccstnet-2a / ccstnet-2b)

Date: 2026-12-08. Scope: `content/ccst-net/questions/addressing/**` only. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted. Every change is made in both English and French.

Checks:
- `npm run -s content:validate -- --cert ccst-net` gives 526 files, 0 problem(s), 0 warning(s) for the questions.
- `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-2` gives 66 files, 0 problem(s).
- The one remaining problem is in the quiz check (`quizzes/53-device-access-show.yaml` missing). That is another agent's file and outside this scope.

## Exhibit layouts checked against fetched pages

- **Cisco tech note 213272** (Windows `ipconfig` captures) confirms these lines, with the link-local gateway written with `%zone`:
  - `Connection-specific DNS Suffix  . :`
  - `IPv6 Address. . . :`
  - `Temporary IPv6 Address. . :`
  - `Link-local IPv6 Address . . :`
  - `Default Gateway . . . :`
- **Microsoft Learn Azure troubleshoot `ipconfig /all` sample** (read only, not citable for Cisco) confirms:
  - `Ethernet adapter Ethernet:` followed by a blank line;
  - `IPv4 Address. . . :`;
  - `Subnet Mask . . . :`.
- **Microsoft blank-default-gateway article** confirms the label "Autoconfiguration IPv4 Address" with a 169.254 address.
- **Not confirmed on any fetched page:**
  - the IPv4 gateway printed as a continuation line under an IPv6 gateway;
  - the `Wireless LAN adapter Wi-Fi:` header;
  - the Windows `ping ::1` reply lines;
  - any Linux `ip address show` sample. The only Linux sample found was on a non-accepted host. The man7 page documents only the `scope` values.

## Changed files (one line each, with the source fetched on 2026-12-08)

- `ccstnet-2b-eui64-interface-id`: the `ip address show` exhibit, which was written from memory, is now a bilingual technician's note (MAC address and link-local address). The stem says "notes". The answer and its arithmetic are unchanged (52 → 50, ff:fe). https://www.rfc-editor.org/rfc/rfc4291.html
- `ccstnet-2b-server-subnet-ip-a`: the `ip address show` exhibit is now a bilingual technician's note that lists each address with its `scope global`/`scope link` value, as documented in ip-address(8). The stem names the `ip address` command. https://man7.org/linux/man-pages/man8/ip-address.8.html
- `ccstnet-2b-loopback-ping`: the Windows `ping ::1` output, which was written from memory, is now a bilingual technician's note ("4 echo requests sent, 4 replies received, 0 lost"). The stem says the technician runs a ping and notes the result. https://www.rfc-editor.org/rfc/rfc4291.html
- `ccstnet-2b-gateway-link-local`:
  - The exhibit is now an excerpt of IPv6 lines only, in the layout of tech note 213272. The unconfirmed IPv4 lines and the two-line gateway are removed.
  - The stem says it shows the IPv6 lines.
  - Option d no longer quotes 10.8.30.1; it reads "the user's IPv4 default gateway".
  - Reference added.
  - Sources: https://www.cisco.com/c/en/us/support/docs/ip/ip-version-6-ipv6/213272-troubleshoot-ipv6-dynamic-address-assign.html and https://www.rfc-editor.org/rfc/rfc4861.html (the RA source "MUST be the link-local address"; Default Router List).
- `ccstnet-2b-temporary-address`:
  - The exhibit is now an IPv6-lines excerpt that matches the 213272 capture exactly: IPv6 Address, Temporary IPv6 Address, Link-local, and a `fe80::…%zone` gateway.
  - The header is now `Ethernet adapter Ethernet:`. The `Wireless LAN adapter Wi-Fi:` header was not confirmed.
  - The IPv4 lines are dropped.
  - Reference added, which also supports the label named in explanation c.
  - Source: the 213272 page.
- `ccstnet-2b-invalid-addresses`:
  - For consistency with quiz 22 Q4, explanation c now says that `2001:db8:0:0:1:0:0:1` is valid under RFC 4291 but is neither the shortest form nor the RFC 5952 recommended form (`2001:db8::1:0:0:1`).
  - The answer is unchanged.
  - Reference added: https://www.rfc-editor.org/rfc/rfc5952.html
- `ccstnet-2b-link-local-only`: the exhibit title is now "ipconfig output (excerpt)". All its labels are confirmed (Azure sample and 213272).
- `ccstnet-2a-apipa-not-rfc1918`:
  - The APIPA cause is now sourced. A host gives itself a 169.254/16 address when no address configuration, such as a DHCP lease, is available; RFC 3927 says this in its Abstract and §1.9. Routers never forward link-local traffic (RFC 3927 §7). Windows shows the address as "Autoconfiguration IPv4 Address".
  - Option c explanation now says that DHCP servers and providers do not hand out the block (RFC 3927 §1.6).
  - The exhibit title is now "(excerpt)".
  - The RFC 1918 reference is replaced by RFC 3927. RFC 6890 is kept and lists the RFC 1918 blocks.
  - Sources: https://www.rfc-editor.org/rfc/rfc3927.html and https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/blank-default-gateway-configure-static-ip-address
- `ccstnet-2a-dhcp-other-subnet`:
  - The DHCP relay remark is now sourced. A relay agent "passes DHCP messages between DHCP clients and DHCP servers" and removes the need for a server on each segment (RFC 2131 §1).
  - The fix is worded as "R1 acting as a DHCP relay agent", with no command.
  - Exhibit title "(excerpt)". Reference added.
  - Source: https://www.rfc-editor.org/rfc/rfc2131.html
- `ccstnet-2a-dd-special-ranges`:
  - The APIPA wording now follows RFC 3927 ("when no address configuration such as a DHCP lease is available").
  - The multicast distractor now says that IPv4 multicast runs from 224.0.0.0 to 239.255.255.255, per the RFC 5771 registry table.
  - Reference added: https://www.rfc-editor.org/rfc/rfc5771.html
- `ccstnet-2a-m-not-host-unicast`:
  - Class D multicast is now sourced: 224.0.0.25 is in the Local Network Control Block (RFC 5771).
  - Class E is described as reserved, as the Cisco page says ("classes D and E are reserved").
  - The RFC 6890 reference is replaced by RFC 5771.
  - Sources: https://www.rfc-editor.org/rfc/rfc5771.html and https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/13788-3.html
- `ccstnet-2a-class-b-first-octet`: RFC 5771 reference added for the "class D is multicast" distractor explanation. https://www.rfc-editor.org/rfc/rfc5771.html
- `ccstnet-2a-dynamic-pool-exhausted`:
  - The ticket timeline depended on an idle translation being freed within 15 minutes, which is a NAT timer that was not verified. The ticket is now bilingual.
  - A sixth user now fails while the first four keep working, so the answer rests only on the one-to-one pool limit.
  - Option d no longer assumes a DHCP lease.
  - Source: https://www.cisco.com/c/en/us/support/docs/ip/network-address-translation-nat/13772-12.html
- `ccstnet-2a-gateway-outside-subnet`:
  - Following the QZ-ccst-net-21 note, the explanation no longer states as fact that "the PC cannot reach it and every remote destination fails", which is OS-dependent behaviour (proxy ARP).
  - It now says that a gateway must be on the host's own subnet, so the setting is wrong and matches the symptom.
  - Exhibit title "(excerpt)".
- `ccstnet-2a-m-ten-net-statements` and `ccstnet-2a-network-addr-27`:
  - The `ip -4 addr show` exhibits, written from memory, are now bilingual technician's notes (the address and prefix read with `ip address`).
  - network-addr-27 no longer refers to "the .127 shown after brd"; it gives the broadcast address 192.168.20.127.
- `ccstnet-2a-same-subnet-gateway`: the exhibit, two `ipconfig` fragments under "PC1" and "PC2", is now titled "Technician's note: ipconfig values of PC1 and PC2".
- `ccstnet-2a-classless-mask-wins`, `ccstnet-2a-what-is-my-ip`: exhibit titles are now "(excerpt)". Plain `ipconfig` also prints IPv6 lines that these exhibits omit.

## Checked, no change

- **Arithmetic** was rechecked for every subnet and prefix question:
  - IPv4: /29 .64–.71; /22 172.16.12.0–15.255; /27 .96–.127; /26 halves; /25 halves; 10.4.8.0–11.255; /28 .32–.47 and .16–.31; 172.16.40.0–47.255 for /21; CGNAT /22 100.72.12.0–15.255.
  - IPv6: 2001:db8:a::12:0:1 expansion; `::a00:1` compression; /60 00a0–00af; VLAN 26 = 0x1a; /48 → 65,536 /64s; /56, /52 and /40 distractors; EUI-64 3a → 38 and 52 → 50.
- **RFC 9637 (3fff::/20)**: no question uses a `3fff::` address, and no answer relies on "starts with 2 or 3 → global unicast". The classification items use 2001:db8 (which the stem presents as the company prefix) and the 2000::/3 range.
- **Reference titles**:
  - RFC titles follow the "RFC n: title" form used across the repository.
  - The new Cisco reference uses the fetched title "Troubleshoot IPv6 Dynamic Address Assignment with Cisco Router and Microsoft Windows PC - Cisco".
  - The existing Cisco tech-note titles ("Configure IP Addresses and Unique Subnets for New Users", "Configure Network Address Translation", "Use Local and Global NAT Terms") keep the repository-wide form without a suffix. The cisco.com HTML title could not be read directly (Access Denied to curl).
- **Near-duplicates**: none.
  - Same objective but different decisions: hosts-28 (count) vs m-hosts-in-28 (pick addresses); router-stops-broadcast / count-broadcast-domains / m-forward-broadcasts / vlan-broadcast / m-smaller-subnets; static-nat-server (dedicated public address → static NAT) vs port-forward-camera (single address → port forwarding). Both answers in each pair are right for their stems.
  - link-local-only / link-local-other-vlan / gateway-link-local test three different decisions.
- **Retired products**: none in this domain. No IOS command appears in these questions.

## Not confirmed / left as is

- **"Class D = 224–239" as a name.** Cisco 13788-3 gives class C as ending at 223 and says that D and E are "reserved". RFC 5771 gives multicast as 224.0.0.0–239.255.255.255. RFC 6890 lists 240.0.0.0/4 as reserved. The label "class D" for 224–239 therefore follows from these sources together; no single fetched sentence states it.
- **`ipconfig` layout details**:
  - The padding of "Autoconfiguration IPv4 Address. . :" follows the uniform dot pattern. The label itself is confirmed.
  - The adapter header with a blank line and the `C:\> ipconfig` prompt line are kept.
  - No answer depends on the layout.
- **"A default gateway must be on the host's own subnet"** (gateway-outside-subnet, same-subnet-gateway) is a standard rule and was not quoted from a fetched page. Both answers also rest on the stated symptom and on the subnet arithmetic.
- **"The PCs fall back to link-local addresses"** (dhcp-other-subnet) rests on RFC 3927. That reference is in `apipa-not-rfc1918`; this question cites RFC 919 and RFC 2131.
- **Some exhibits stay English-only in French**: the camera settings page, the router status page, the subnet calculator, the inventory sheet and the text topology. They are generic product screens and were not changed, so they were left as they were.
