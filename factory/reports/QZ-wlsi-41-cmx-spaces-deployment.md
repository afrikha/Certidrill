# QZ-wlsi-41-cmx-spaces-deployment — report (2026-12-23)

10 questions: single 6, multi 2, ordering 1, dragdrop 1. Objectives: 4.1.1 (4: questions 1, 3, 5, 8), 4.1.2 (6). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 6 `single` questions (a tie).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the raw page:

- 17.18 configuration guide: `m_ewlc_nmsp.html` (twice), `m_cmx_cloud.html`; note 214729 (written for 16.12 and CMX 10.6)
- CMX 11.1.1: getting started, `appendix-1.html`
- Cisco Spaces: `m_wlc-config.html` (whole page, in parts), `m-defining-the-location-hierarchy.html`, Detect and Locate `m_deployment-information.html` and `m_datasource.html`; connector 3 `m_ewlc_9800.html`

## Doubts and choices

- Question 5: the interval of 180 seconds is an invented value inside the documented range (1 to 180). The effect on the map follows from the definition of the interval; no page describes a "jumping" dot. The mock exam has no question on this setting.
- Question 6: the order is the one of the 17.18 chapter (DNS, trustpool, URL, token, enable), then the check and the import of locations of the Cisco Spaces guide.
- Question 8: the hashes are invented and shortened. The second exhibit is a plain table, not the real layout of `cmxctl config authinfo get`. The note says that the key hash of CMX is stored in the attribute list; it describes no symptom of a wrong hash.
- Question 9: FastLocate and Location Analytics by connection method come from the feature table of `m_wlc-config.html`, whose columns are badly aligned in the extracts (same doubt as C-wlsi-4, no. 3). Only the first two value columns are used (connector, Direct Connect).
- Question 10: values invented, definitions from the Deployment Information page.
- Not tested: NMSP default state, Detect and Locate with Direct Connect, port between the controller and the connector, clocks, name of the attribute list, "Catalyst Center overwrites the maps".
- Reference titles follow the ones used in the mock exam; to compare with the pages in the correction pass.

## Chapter to complete / correct

Chapter `41-cmx-spaces-deployment`:

- section `maps`, "Catalyst Center **overwrites** the maps in CMX": still not found on the pages read. The CMX 11.1.1 guide says that imported maps are appended to the existing ones, and speaks of an override option when a campus already exists with another identifier. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/cmx_getting_started11-1-1.html
- section `connect-spaces`, to complete: the controller address must not be in the container subnet of the connector, and the certificate of the wireless management interface must use SHA-256 or stronger. Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m_ewlc_9800.html

No mock-exam question of 4.1.1 or 4.1.2 was found wrong.

## Access and rules

- Every www.cisco.com fetch was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
