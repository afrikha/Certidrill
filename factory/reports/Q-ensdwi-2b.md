# Q-ensdwi-2b — report

## Result

- 50 standalone questions, all `status: draft`, English only, in `content/ensdwi/questions/controllers/`, prefix `ensdwi-2b-`.
- Per objective: 25 for 2.3.1 (`ensdwi-2b-cert-*`) and 25 for 2.4.1 (`ensdwi-2b-ctl-*`).
- Types: single 37, multi 8, dragdrop 3, ordering 2.
- Difficulty: 12 easy, 25 medium, 13 hard.
- Correct answer positions of the single questions: a 9, b 9, c 9, d 10.
- Exhibits: 15 questions (30 %).
  - 9 `show sdwan control connection-history`.
  - 1 `show sdwan control connections`.
  - 2 `show sdwan control local-properties` excerpts.
  - 3 tunnel-interface configurations.
- Check: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-2b-` → `50 files, 0 problem(s)`.
- Check: `npm run -s content:validate -- --cert ensdwi --prefix ensdwi-2b-` → 0 problem(s), 0 warning(s).
- The `controllers/` folder did not exist; it was created. It is shared with the `ensdwi-2a-` batch, and none of their files were touched.

## Sources (fetched 2026-12-22)

- **Certificate Management Guide, Release 26.x and Later.** These pages:
  - managing certificates, stage, invalidate
  - send Controller serial numbers to the Validator
  - Cisco PKI, renew, how SD-WAN Manager installs an edge certificate, revoking certificates
  - configure certificate settings, automated certificate management, enterprise certificates
  - expired certificate quarantine (and how to enable it), CRL-based quarantine
  - invalidate a control component, add root CA certificates
- **Onboarding Guide, Release 26.x and Later.** These pages:
  - the four authentication pages of the automated bring-up sequence
  - Quick Connect manual upload and Auto Sync
  - port hopping, port offset, port terminology, multi-vCPU ports
- **Qualified command reference (IOS XE).** System, SD-WAN tunnel interface and troubleshooting commands. The page text is truncated at about 220,000 characters, so the `show sdwan …` sections could not be read there.
- **Tech notes:**
  - 214509, Troubleshoot SD-WAN Control Connections (rev. 24 Sep 2026)
  - 222302, Troubleshoot Common SD-WAN Control and Data Plane Issues
  - 218137, basic parameters
- **Other pages:**
  - Control Components Certificates and Authorized Serial Number File Prescriptive Deployment Guide (CVD, 2023)
  - Customer Success page "Verify active controller status and upload authorized WAN Edge device provisioning file"

## Exhibits

- The layouts of `connection-history`, `connections` and `local-properties` copy the samples of tech note 222302.
  - That tech note's `connection-history` and `connections` include an ORGANIZATION column.
  - Chapter 22 shows the command-reference layout, which has no ORGANIZATION column; both are Cisco layouts.
  - The error legend is omitted on purpose; the exhibit titles say so.
- The state and error pairs come from tech notes 214509 and 222302:
  - `connect`/DCONFAIL
  - `tear_down`/DISTLOC
  - `tear_down`/CRTVERFL/NOERR
  - `up`/RXTRDWN/NOVMCFG
  - `challenge_resp`/RXTRDWN/BIDNTVRFD
  - `challenge`/LISFD
  - `tear_down`/VS_TMO, by analogy with the VM_TMO example of 214509
- Tunnel configurations follow the running-config layout of tech note 222302. `color mpls restrict` is in that layout, as `color blue restrict`.

## Doubts for review

1. **CTORGNMMIS side.** Tech note 214509 shows CTORGNMMIS as a local error on the Validator. `ctl-hist-org-mismatch` and chapter 22 show it as a local error on the edge. That is consistent with the onboarding guide, where the edge compares the organization name in the Validator certificate and tears the session down. I did not see an edge-side sample.
2. **ORGANIZATION column.** In the 222302 sample, this column of `connection-history` holds the device's configured organization name. `ctl-hist-org-mismatch` relies on that reading: the column shows `example-corp`, against `Example-Corp` on the controllers.
3. **OU and organization name, a contradiction kept out of the answers.**
   - The configure-certificate-settings page says the Organizational unit is read-only and must match the organization name.
   - The enterprise-certificates page says that from 20.12.2 / 20.13.1 the OU no longer has to match.
4. **Renewal page versus settings page.** The 26.x renewal page still names the signing options "Cisco (Recommended), Manual, Enterprise Certificate" and starts the Controller renewal from the WAN Edge List. The settings page uses Cisco PKI / Enterprise. Only the renewal order (Manager, Validator, Controller, edges) is used, in `cert-order-renewal`.
5. **Validate option on upload.** The Validate option is documented by the 2023 CVD and by the Customer Success page; the 26.x guides I fetched do not describe the upload dialog. `cert-validate-checkbox` uses no menu path.
6. **`csr upload` wording.** The command reference describes `request platform software sdwan csr upload` as uploading a CSR, and its sample prints "Generating CSR". `cert-order-cli-enterprise` calls it "Create the CSR with …", as chapter 22 does.
7. **Send to Validator.** The 26.x page says Send to Validator also sends "the UUIDs of the validated routers". Because of that, no question sets Send to Validator against Send to Controllers for WAN Edge serial numbers.
8. **Root chain after reset.** `ctl-hist-root-after-reset` relies on the enterprise-certificates page ("resetting a WAN edge device removes the enterprise root certificate"). The stem does not say whether the device certificate was reinstalled.
9. **NETCONF/SSH on the Validator** (`cert-netconf-csr`). The source is the 2023 CVD (SD-WAN Manager uses NETCONF TCP 830 to generate CSRs and SCP over SSH to load certificates). The stem lists the allowed services explicitly instead of relying on Viptela-OS defaults.
10. **Exhibit choice.** No `show sdwan certificate` exhibit was used, because its output layout was not readable on a fetched page. Clock problems are given in prose (`show clock` date).
11. **Port hopping.** The port-hopping page in the 26.x onboarding guide does not mention the "Full Port Hop" change noted by Q-ensdwi-1a. `ctl-multi-port-hop-firewall` uses only the documented default (enabled on edges) and `no port-hop`.
