# QZ-ccna-12-ipv4-addressing — report

Quiz: `content/ccna/quizzes/12-ipv4-addressing.yaml` (10 questions, all 1.3.1). `npx tsx factory/check-quiz.ts ccna 12-ipv4-addressing`: 0 problem(s), 0 warning(s).

Types: 1–4 single, 5 multi, 6 ordering, 7 single (AI assistant proposal), 8 multi, 9 multi, 10 dragdrop.

## Pages fetched (2026-12-07)
- Configure IP Addresses and Unique Subnets for New Users (13788-3): AND method, all-zeros and all-ones host IDs, VLSM.
- IP Addressing Configuration Guide, Cisco IOS XE 17.x - Configuring IPv4 Addresses: no same network on two interfaces, `show ip route connected`, /31, RFC 1918.
- IP Addressing Configuration Guide, Cisco IOS XE 17.x - Address Resolution Protocol: proxy ARP enabled by default, `no ip proxy-arp`, ARP for the gateway for a remote destination.
- RFC 6890 (special-purpose registries) and RFC 3927 (IPv4 link-local, routers must not forward).

## Doubts and unverified points
- Arithmetic checked twice: Q1 10.20.30.192/27; Q4 10.9.64.0/21, last usable 10.9.71.254; Q7 10.8.2.1/22 is in 10.8.0.0/22 (same network address as VLAN 10's 10.8.0.0/23), first free /22 10.8.4.0; Q8 /16 and /20 contain 10.1.9.20, /21 and /25 do not; Q9 free /26s 172.20.41.128 and 172.20.42.64, connected-route header "8 subnets, 5 masks"; Q10 10.1.3.0 in /22, 10.1.4.255 in 10.1.4.0/23, 10.1.7.100 in no connected subnet, 10.1.7.200 in 10.1.7.128/25.
- Q2: RFC 3927 says a host uses a 169.254/16 address when no other configuration is available; "no DHCP answer" comes from the chapter, which is how Windows and macOS behave. The Windows/macOS pages were not fetched.
- Q7: IOS refusing an overlapping subnet is verified ("will not allow you to configure the same IP network address on two or more interfaces"); the exact error text is not quoted in the quiz.
- Chapter claims not verified on the fetched pages (not used in the quiz): a second `ip address` without `secondary` replaces the first; IOS rejects an address that is the subnet or broadcast address of its own mask; the `%IP-4-DUPADDR` message format; `ip address dhcp` (in a separate DHCP client chapter that was not fetched).

## Mock-exam overlap
1.3.1 has 58 mock questions. The quiz avoids their decisions: Q3 (which command shows the subnet each address creates) differs from ccna-1b-show-address-and-mask; Q8 (which hosts fail once proxy ARP is disabled) is the reverse of ccna-1b-proxy-arp-wide-mask; Q9 (which /26 can be added) differs from ccna-1b-ai-vlsm-overlap and ccna-1b-vlsm-allocation-22; Q10 (matching hosts to connected subnets) differs from ccna-1b-match-subnet-by-mask.

## Chapter and mock exam
No error found in the chapter. Note: RFC 6890 lists 198.18.0.0/15 (benchmarking), which ccna-1b-match-special-blocks uses as a distractor but the chapter's table does not list; this is harmless.
