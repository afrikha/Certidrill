# Q-spri-3b — 44 questions, SPRI domain `policy` (2026-12-23)

Files: `content/spri/questions/policy/spri-3b-*.yaml`. `CERT=spri npx tsx factory/validate.ts --prefix spri-3b-` and `content:validate`: 44 files, 0 problem.

| Objective | 3.2.3 | 3.2.4 | 3.2.5 | 3.2.6 | 3.2.7 | 3.2.8 |
|---|---|---|---|---|---|---|
| Questions | 8 | 8 | 6 | 5 | 11 | 6 |

- Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 12 / 22 / 10 (easy, medium, hard). Exhibits: 16.
- Correct positions of the `single`: a 8, b 8, c 9, d 7. The correct option is the longest, ties included, in 10 of 32; alone at the top in 3.
- Checked by script: every AS path expression on the paths of its question, every prefix range, the two sums of tags and 4-byte AS numbers by hand (65545 = 1.9; 0.0.1.44 = 300).

## Sources opened

- IOS XR: routing policy chapter of the ASR 9000 guide 26.x (whole, in parts); RPL command reference of the Cisco 8000 series (`references`, `attachpoints`, `unused`, `inactive`); RPL command reference 5.1 of the XR 12000 (values of `route-type is`, `set tag`, `exact`, `prefix-set`); OSPF command references NCS 5500 (`distribute-list`) and XR 12000 4.0 (`redistribute`).
- IOS XE and tech notes: 13754 (regular expressions), 26634 (BGP case studies), 13750 (access lists and prefix lists on a BGP neighbor), 49111 (route maps in redistribution), `irg_bgp2` (`ip prefix-list`, `ip as-path access-list`), route tag enhancements 17.x, IS-IS route tags.
- RFC 2328 (external route tag) and RFC 5130.

## Doubts

1. `type-keyword-and-policy`: "the policy first, then the keywords" was read in the 4.0 reference only. The answer is the same in either order.
2. `type-internal-and-e1`, `type-level-1`, `type-local-bgp`, `type-keep-e1`: the values of `route-type is` come from the 5.1 reference. The meaning is in the exhibit of the first one only.
3. `tag-from-community`: "for BGP, the tag can be set only at the table policy" is in the 5.1 reference; the table of the 26.x guide shows `set tag` at this attach point.
4. `tag-dotted-to-decimal`: the dotted form is documented in the EIGRP route tag chapter. Its use toward OSPF rests on `set tag` being a general route-map command and on the 32-bit field of RFC 2328.
5. `set-reference-count`: the output follows the layout of the reference, with our names and counts.
6. `regex-dd-position` and `prefix-set-dd-lengths` are close to tables of chapters 35 and 34, with other values.
7. Not tested: tag sets, wildcard masks in a prefix set, `ge` below the mask length, wildcards on set names, `ipv4 prefix-list` on IOS XR, NSSA route types.

## Overlap with other batches

Two drafts were replaced because `spri-3c-order-delete-used-child` and `spri-3c-isis-tag-needs-wide` test the same decision. `spri-3b-set-not-defined-yet` is near one option of `spri-3a-refused-at-attachment`; the question asked is different. No `spri-3d-` file existed at the last comparison.

## Chapter to complete / correct

- `34-prefixes-tags-route-types`, "A prefix set accepts entries of the ACL kind: an address and a wildcard mask, with the same meaning of bits 0 and 1.": confirmed, and an example can be added. The 5.1 reference gives `10.1.1.1 0.255.0.255` (first byte 10, third byte 1). This settles doubt 4 of C-spri-6. Source: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r5-1/routing/command/reference/b_routing_cr51xxr12k/b_routing_cr51xxr12k_chapter_01000.html
- `32-rpl-operations-semantics`, table of attributes, line "`tag`: OSPF `redistribute`, for example": add BGP `table-policy`, the only BGP attach point where a tag can be set. `spri-3b-tag-from-community` needs it. Same source, `set tag`, and the 26.x guide.
- `34-prefixes-tags-route-types`, section on tags: add that IOS XE accepts and shows a tag in dotted decimal (0.0.1.44 = 300). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-en-rou-tags.html

## Access and rules

- **One slip**: the first read of the XR 12000 5.1 command reference (www.cisco.com) was sent in the same message as a local `ls`. All the other www.cisco.com fetches were alone in their message. No `curl` to www.cisco.com.
- WebFetch returns extracts and summaries, not the full page. The IOS XE reference `iri-cr-a1` was cut before its `match` commands; note 49111 was used instead.
- No refusal, no instruction addressed to an AI noticed. No page saved in the repository, no git command, no sub-agent.
