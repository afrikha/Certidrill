# FIX-ccna-auto-bank-platforms — report

**Scope:** `content/ccna-auto/questions/platforms/` (165 files, batches Q-ccna-auto-3a to 3c).

**Changes:** 39 files changed, none created or deleted. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged.

**Check:** `npm run -s content:validate -- --cert ccna-auto` gives 1102 files, 0 problem(s), 0 warning(s).

**Main decisions:**
- **Catalyst Center SDK.** The Catalyst Center SDK questions now use `dnacentersdk`, which is maintained, describes Catalyst Center, and has its docs on an accepted host. They no longer use `catalystcentersdk`, whose docs host is not accepted.
- **Meraki and Intersight SDK references.** These questions now cite the official GitHub repositories, which are accepted paths.
- **Unverifiable claims removed.** These claims could not be verified and are gone:
  - always-on sandboxes are "shared" or have "restricted admin access";
  - reservations give "full administrator access";
  - DevNet "case-based developer support" (the support page now redirects to the community);
  - the Meraki 404 versus 401 behaviour for a bad key.

## Changed files

### Catalyst Center SDK (3a)

| File | Change | Source |
|---|---|---|
| `ccnaauto-3a-sdk-cc-custom-caller.yaml` | stem names `dnacentersdk`; explanation rewritten around `custom_caller.call_api()` / `add_api()`; refs to dnacentersdk Quickstart and Introduction | https://dnacentersdk.readthedocs.io/en/latest/api/quickstart.html |
| `ccnaauto-3a-sdk-cc-verify.yaml` | code uses `from dnacentersdk import api` / `api.DNACenterAPI(...)`; explanation (`verify=False`, `DNA_CENTER_VERIFY` default True) | https://dnacentersdk.readthedocs.io/en/latest/api/quickstart.html |
| `ccnaauto-3a-sdk-cc-response.yaml` | stem names `dnacentersdk`; explanation (dot or bracket access, `.response`) | https://dnacentersdk.readthedocs.io/en/latest/api/intro.html |
| `ccnaauto-3a-sdk-cc-token-renewal.yaml` | uses `dnacentersdk` / `DNACenterAPI`; the SDK regenerates the token itself | https://dnacentersdk.readthedocs.io/en/latest/api/intro.html |
| `ccnaauto-3a-sdk-cc-env-multi.yaml` | options are now settings (username, encoded auth, base URL, verify, password, version), not retired variable names; explanation cites the `DNA_CENTER_*` variables | https://dnacentersdk.readthedocs.io/en/latest/api/quickstart.html |
| `ccnaauto-3a-sdk-credentials-dd.yaml` | target renamed "dnacentersdk (Catalyst Center SDK)"; refs to the SDK pages | https://dnacentersdk.readthedocs.io/en/latest/api/intro.html, https://github.com/CiscoDevNet/intersight-python |

### Intersight SDK (3a)

| File | Change | Source |
|---|---|---|
| `ccnaauto-3a-sdk-intersight-filter.yaml` | explanation cites the SDK's own `filter="ConnectionStatus eq 'Connected'"` example; SDK ref added | https://github.com/CiscoDevNet/intersight-python |
| `ccnaauto-3a-sdk-intersight-signing.yaml` | SDK ref added (`HttpSigningConfiguration`, `key_id`, `private_key_string`) | https://github.com/CiscoDevNet/intersight-python |
| `ccnaauto-3a-sdk-intersight-v3-key.yaml` | stem says "version 3 Intersight API key"; explanation cites the EC / `ALGORITHM_ECDSA_MODE_DETERMINISTIC_RFC6979` example; SDK ref added | https://github.com/CiscoDevNet/intersight-python |

### Meraki SDK (3a)

| File | Change | Source |
|---|---|---|
| `ccnaauto-3a-sdk-meraki-all-networks.yaml` | the scope rule is now "first OpenAPI tag of the operation", not "where the path starts"; README ref | https://github.com/meraki/dashboard-api-python |
| `ccnaauto-3a-sdk-meraki-dict-access.yaml` | the unverified Webex SDK claim is removed from option a's explanation; README ref | https://github.com/meraki/dashboard-api-python |
| `ccnaauto-3a-sdk-meraki-env-key.yaml` | distractors become `DNA_CENTER_ENCODED_AUTH` / `DNA_CENTER_PASSWORD`; the Webex SDK claim is removed; README and `config.py` refs | https://github.com/meraki/dashboard-api-python/blob/main/meraki/config.py |
| `ccnaauto-3a-sdk-meraki-exception.yaml` | option c `webexpythonsdk.ApiError` becomes `KeyError`; `meraki.APIError` is exported at package level; README and `exceptions.py` refs | https://github.com/meraki/dashboard-api-python/blob/main/meraki/exceptions.py |
| `ccnaauto-3a-sdk-meraki-order.yaml` | README ref replaces the how-to page | https://github.com/meraki/dashboard-api-python |
| `ccnaauto-3a-sdk-meraki-query-kwargs.yaml` | scope rule (first tag); option b explanation: unknown kwargs are silently ignored by default; `organizations.py` ref | https://github.com/meraki/dashboard-api-python/blob/main/meraki/api/organizations.py |
| `ccnaauto-3a-sdk-meraki-rate-limit.yaml` | smart flow is mentioned; README ref | https://github.com/meraki/dashboard-api-python |
| `ccnaauto-3a-sdk-vs-requests-multi.yaml` | correct option a ("429 retry") becomes the `simulate` dry-run of POST/PUT/DELETE, because it was a near-duplicate of sdk-meraki-rate-limit; README ref | https://github.com/meraki/dashboard-api-python |

### Meraki platform (3a)

| File | Change | Source |
|---|---|---|
| `ccnaauto-3a-plat-meraki-404.yaml` | rewritten so nothing depends on 404 versus 401 for a bad key (the how-to page says both). The cause is now a URL without `/api`; the page's status table gives 404 for "No such URL", and `config.py` gives the base URL `https://api.meraki.com/api/v1` | how-to page and https://github.com/meraki/dashboard-api-python/blob/main/meraki/config.py |
| `ccnaauto-3a-plat-meraki-key-multi.yaml` | option d ("key reaches every org of its admin", a near-duplicate of plat-meraki-key-scope) becomes "at most two keys, a third needs a revoke"; new false option e ("read-only until write access is granted") | https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/How_to_Use_the_Cisco_Meraki_Dashboard_API |
| `ccnaauto-3a-plat-meraki-rate-limit.yaml` | option c explanation fixed: there is a 100 req/s per-source-IP limit, so the claim "per-IP limit only for claim endpoints" was wrong; README ref | https://github.com/meraki/dashboard-api-python |

### UCS Manager (3a)

| File | Change | Source |
|---|---|---|
| `ccnaauto-3a-cmp-ucsm-filter.yaml` | XML skeleton moved from the stem to an exhibit (Q-3a remark 7); Ansible `ucs_service_profile_association` ref added (assignState values assigned/unassigned/failed) | https://docs.ansible.com/ansible/6/collections/cisco/ucs/ucs_service_profile_association_module.html |

### NX-API, Meraki and NSO (3b, 3c)

| File | Change | Source |
|---|---|---|
| `ccnaauto-3b-nx-nxapi-facts-multi.yaml` | option e "enabled by default on every switch" becomes a false statement about cookie reuse across switches, so no answer depends on the 10.6 guide's contradiction about NX-API being on by default; option d explanation reworded | https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-n9k-nx-api-cli-101x.html |
| `ccnaauto-3b-nx-feature-nxapi.yaml` | "disabled by default" removed; the stem now asks which command enables NX-API | same NX-API CLI page |
| `ccnaauto-3c-dev-meraki-org-array.yaml` | dead developer.cisco.com `get-network-devices` ref removed (404) | https://docs.ansible.com/projects/ansible/latest/collections/cisco/meraki/organizations_devices_info_module.html |
| `ccnaauto-3c-dev-nso-fields.yaml` | NSO Device Manager ref added (`tailf-ncs`, `devices/device` keyed by name) | https://nso-docs.cisco.com/guides/operation-and-usage/operations/nso-device-manager |

### DevNet resources (3c)

| File | Change | Source |
|---|---|---|
| `ccnaauto-3c-dn-always-on-403.yaml` | the stem gives the sandbox descriptions (read-only credentials on the always-on instance, a reservable instance with configuration rights); "shared / restricted admin" claims removed | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-always-on-quick.yaml` | option c "support case" becomes "Code Exchange repository"; "restricted, shared" claim removed | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-always-on-traits.yaml` | option b becomes "real Cisco gear, provisioned with credentials and APIs" | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-match-sandbox-type.yaml` | targets rewritten from the page: no booking / within seconds (always-on); held for you up to seven days / can be extended or ended early (reserved) | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-reserve-config-changes.yaml` | "full administrator rights / shared" removed; requirement is now "devices held for the team alone" | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-reserve-extend.yaml` | same as above; still answers "extend the reservation" | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-support-case.yaml` | rewritten: tests finished early, release lab resources, so the answer is to end the reservation early (case-based support could not be verified) | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-forums-unlisted-api.yaml` | rewritten: post a problem and its workaround for discussion (developer community versus Code Exchange, sandbox and Learning Labs) | https://developer.cisco.com/ |
| `ccnaauto-3c-dn-forums-ask.yaml` | option a "Developer support" becomes "API documentation"; case wording removed | https://developer.cisco.com/ |
| `ccnaauto-3c-dn-learn-and-practice.yaml` | option c "Developer support" becomes "API documentation" | https://developer.cisco.com/ |
| `ccnaauto-3c-dn-reuse-and-test.yaml` | option e "Developer support" becomes "API documentation" | https://developer.cisco.com/codeexchange/ |
| `ccnaauto-3c-dn-sandbox-what.yaml` | option d (support description) becomes the API documentation description | https://developer.cisco.com/site/sandbox/ |
| `ccnaauto-3c-dn-code-exchange-submit.yaml` | option b no longer relies on support cases (now: post the code in the forums) | https://developer.cisco.com/codeexchange/ |
| `ccnaauto-3c-dn-code-exchange-reuse.yaml` | rewritten as "check the repository license before reusing the code", because it was a near-duplicate of dn-reuse-and-test and dn-match-scenario | https://developer.cisco.com/codeexchange/ |

## Doubts settled on fetched pages

- **Intersight** `/api/v1/compute/RackUnits` with `$filter` / `$select`: confirmed by a developer.cisco.com Query Syntax snippet.
- **UCS Manager** `lsServer` `assignState` values: confirmed by the Ansible `ucs_service_profile_association` module, which lists assigned, unassigned and failed. The filter `<ne ... property="assignState" value="assigned"/>` is the UCSM API book's own "unassigned servers" example.
- **NSO RESTCONF** (`fields`, `rollback-id`, port 8080) and the `tailf-ncs:devices/device` model: confirmed on nso-docs.
- **SD-WAN** `/dataservice/client/token`, `X-XSRF-TOKEN`, session timeouts and logout: confirmed on the CSRF prevention page.
- **IOS XE ZTP** option 67 (script path) and PnP option 60: confirmed on the 17.15 ZTP page.
- **Catalyst Center client `startTime`:** epoch milliseconds, default now, confirmed in the Ansible `cisco.dnac.clients_info` module.
- **Meraki SDK facts** listed as unconfirmed in Q-3a remark 2 are now confirmed in the repository source: `meraki.APIError` at package level, `total_pages` default 1, `productTypes` array, `getNetworkDevices`, `getNetwork`, `getDevice`.

## Not confirmed / left as is

- **Hosts not accepted.** `ucsmsdk.readthedocs.io` and `catalystcentersdk.readthedocs.io` are not accepted.
  - `sdk-ucsm-commit` and `sdk-ucsm-query-dn` were checked against the ucsmsdk user guide: changes are sent only on `handle.commit()`; `query_dn` returns one object; `query_classid` returns a list; `class_id="LsServer"` is used in its examples. They still cite the UCSM XML API guide.
  - Suggest adding `ucsmsdk.readthedocs.io` for the cisco vendor.
- **Secure Endpoint authentication page** (`https://developer.cisco.com/docs/secure-endpoint/authentication/`) answers 404 to fetch tools. Search still indexes it as "Secure Endpoint API - Authentication - Secure Endpoint API - Cisco DevNet", and the snippets confirm the EU hosts `visibility.eu.amp.cisco.com` and `api.eu.amp.cisco.com/v3/access_tokens`.
  - Kept in `3b-se-region-eu`, `3b-se-v3-token-order`, `3b-sec-api-auth-match` and `3b-xdr-token-expires`.
  - Needs a human check in a browser.
- **SD-WAN `/dataservice/device`:** confirmed only by a developer.cisco.com search snippet; kept.
- **NX-API default state:** the 10.6 NX-API CLI chapter contradicts itself about whether NX-API is on by default. No answer depends on it any more; the 9.2(1) "HTTPS 443 on, HTTP 80 off" statement is kept.
- **Intersight API docs** on intersight.com `/apidocs/` render only with JavaScript and could not be read; the SDK README and the tech note were used instead.
- **Webex guide titles.** Pages on developer.webex.com have the generic HTML title "Webex Messaging | Webex for Developers", so the document titles in the references were kept. The same applies to the CUCM AXL (SOAP) references, which were not re-fetched.
- **Reference titles.** Existing titles already follow the convention (HTML `<title>` without the site suffix), so they were not changed.
- **Near-duplicates left on purpose,** because they belong to different objectives:
  - ACI class query (3a) versus `dev-aci-class` (3c);
  - `xe-restconf-enable` versus `md-restconf-nginx`;
  - Meraki list-of-dicts (`sdk-meraki-dict-access` versus `dev-meraki-org-array`).
- **Possible overlap:** `dn-forums-ask` and the rewritten `dn-forums-unlisted-api` both answer "community forums" (asking a how-to question versus posting a workaround for discussion). Worth a reviewer's look.
- **QZ-ccna-auto-3\* remarks** about mock-exam quizzes concern files outside this scope (quizzes); nothing to change in the question bank beyond the items above.
