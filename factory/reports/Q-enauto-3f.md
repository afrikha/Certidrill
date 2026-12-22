# Q-enauto-3f — question report (2026-12-22)

34 standalone questions on objective 3.6.1 in `content/enauto/questions/controller/enauto-3f-*.yaml`, English only, draft.
Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 8 easy, 17 medium, 9 hard. 21 questions have one or two exhibits.
Platforms: Catalyst Center, SD-WAN Manager, Meraki, ISE, ThousandEyes, plus TLS trust, logs and layer order.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-3f-` and `content:validate`: 0 problem(s).

## Checks

- Nothing was run on a controller. The logs and replies in the exhibits are written from the documented behaviour; they are not captures. The page arithmetic of `cc-offset-overlap` was run in Python.
- Sources were read with WebFetch, which extracts passages. `developer.cisco.com` often answered with its home page or a timeout; most pages were obtained after several attempts.
- **Meraki "Overview" page (action batches)**, cited by two questions: WebFetch returned only the DevNet home page. Its text was read from a copy saved by an earlier session, and a search result confirmed the title and the rules.

## Point to correct in chapter 36

- Section `sdwan-manager`, row "Logins refused after many script runs: sessions never closed". The authentication page says the opposite: at the maximum number of sessions, SD-WAN Manager **invalidates the least recently used session** and accepts the new login. The visible symptom is another client that loses its session. No question depends on this row.

## Doubts

1. **SD-WAN Manager**: the status code of a POST without a valid XSRF token isn't documented (doubt 7 of C-enauto-4). `sd-stale-xsrf` says only that the POST is refused. No job status field is named.
2. **ISE writes on a secondary node**: the 3.3 guide says that the API gateway forwards write requests to the primary PAN, while other nodes offer ERS (Read) only. The chapter row ("writes fail") depends on the address used; no question on it.
3. **Meraki, incorrect key**: the DevNet page gives 401, documentation.meraki.com gives 404. `mk-hidden-organization` uses a valid key without access to the organization, where 404 is documented.
4. **`ise-csrf-enabled`**: the token mechanism is in the ISE 3.3 guide; the value `fetch` was read in the code of `ciscoisesdk` 2.4.7 and in a search extract of an older DevNet page.
5. **`ise-root-object`**: the root object `NetworkDevice` comes from a Cisco tech note. The error code of a missing root object isn't documented, so the stem gives only 400.
6. **`order-five-faults`**: that a command rejected by the switch ends with a task in `FAILURE` follows from the task documentation; the exact message wasn't observed.

## Avoided or left to other batches

Task in success with an unsuitable target, batch sizes, `total_pages`, template versions and the attach sequence (3.2.1, `enauto-3b-`), `uri` options (3.4.1, `enauto-3d-`).

## Beyond chapter 36

ERS disabled by an upgrade, bulk scroll ID that expires after 10 minutes, one transaction per resource in an ISE bulk, `VLANs are not enabled for this network`, XSRF token tied to its session. A line on each would help the chapter.
