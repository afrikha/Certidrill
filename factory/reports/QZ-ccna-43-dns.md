# QZ-ccna-43-dns — end-of-chapter quiz, CCNA, chapter 43 (2026-12-08)

## Output
- `content/ccna/quizzes/43-dns.yaml`: 10 questions on 4.4.1, English only.
- Types: single 7, dragdrop 1 (6), multi 1 (8, choose two), ordering 1 (9). Difficulty 1,1,2,2,2,3,3,3,3,3.
- Check: `npx tsx factory/check-quiz.ts ccna 43-dns` → 0 problem(s), 0 warning(s).

## Decisions tested (kept apart from the 26 `ccna-4b-*` DNS mock questions)
TTL meaning; equal MX preferences (randomized); UDP-only ACL breaks truncated answers (TCP 53 retry); IPv6 reverse name (32 nibbles under ip6.arpa); REFUSED from an authoritative-only server used as a resolver; zone review verdicts (dragdrop: MX with an address, CNAME at the apex, relative CNAME target, valid records); CNAME chain whose target has no AAAA (add AAAA to the target, not next to the CNAME); TTL timing after a change (multi); iterative resolution from an empty cache (ordering); owner name without a final dot (NS host becomes ns2.example.com.example.com).

## Sources (downloaded from www.rfc-editor.org, 2026-12-08)
RFC 1034, RFC 1035, RFC 3596, RFC 5321 (and RFC 2181 for the alias rule). Facts checked in the texts: TTL as cache limit and lowering before a change (1034 §3.6), cached TTLs "count down" (1035 §6.1.3), UDP 512-byte limit, TC bit (1035 §4.2.1), RCODE 5 Refused (1035 §4.1.1), ip6.arpa nibble format and example (3596 §2.5), equal MX preferences randomized (5321 §5.1). The reverse name of 2001:db8:10::80 was computed and checked with Python's ipaddress module.

## Doubts and unverified facts
- Q3 and Q5 show `dig` output and ACL keywords (`eq domain`); dig's text ("WARNING: recursion requested but not available") and the truncation-then-TCP retry behaviour are standard tool behaviour, not taken from a rule-2 page. The TCP fallback itself follows from RFC 1035 (truncation, TC bit); RFC 7766 (TCP required) was not fetched.
- Q9: the root → com → example.com referral path is the standard RFC 1034 §5.3.3 algorithm; the step wording is the question's own.
- Q10: an authoritative NXDOMAIN for ns2.example.com assumes the server loads the zone despite the relative owner name (it does: the record is simply created under another name).

## Chapter issues
None found. The chapter's tool table (dig, nslookup, Resolve-DnsName) cites client tools that are not documented on rule-2 hosts; fine for 1.6/4.4 practice but not verifiable against Cisco or RFC sources.
