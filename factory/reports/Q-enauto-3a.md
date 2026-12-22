# Q-enauto-3a — question report (2026-12-22)

35 standalone questions (objective 3.1.1, controller-based Day-0 provisioning) in `content/enauto/questions/controller/enauto-3a-*.yaml`: single 26, multi 6, dragdrop 2, ordering 1; difficulty 8 / 19 / 8; 14 with exhibits. Catalyst Center 18, SD-WAN Manager 8, Meraki 8, all three 1. Validator: 0 problem(s). All draft.

## Checked

- Catalyst Center: User Guide 3.3.x and 2.3.7 (Plug and Play), tech note 225887, DevNet API pages 3.1.6 (import, site-claim, reset, preview, version, onboarding guide), `catalystcentersdk` page for the first record number of the Plug and Play list.
- SD-WAN Manager: DevNet API pages 26.2 (associate, variables, deploy), onboarding guide 26.x, getting started guide 17.x (bring-up, certificates).
- Meraki: API pages (claim, inventory claim, bind, create network, update device) and the configuration template guide.
- `python` exhibits parse and `json` exhibits load. No request was sent to a controller or a device; exhibits are written from the documentation.

## How pages were read

- `developer.cisco.com` often returns its home page instead of the page requested. The pages for Bind Network, Update Device, Import Devices in bulk, Preview Config and the three configuration-group operations were read complete with curl after several attempts; WebFetch got the home page for them. A link check can show the same behaviour.
- `www.cisco.com` refused curl (403); its pages were read with WebFetch only, which returns a summary, not the full text.
- Some facts come from OpenAPI and SDK files downloaded earlier for the course (scratch folder of C-enauto-3): the action `push` of `/certificate/vedge/list`, the `bootstrapConfig` reply, the `data` field of a task. No public DevNet page was found for the first two operations, so `sdwan-list-not-sent` and `sdwan-bootstrap-filename` cite the guides for the behaviour, not the endpoint.

## Points that no answer depends on

SD-WAN task reply fields, SD-WAN Manager session limits, debug digit of the option 43 string (`5A1N` / `5A1D`), endpoints for network profiles, choice of Ansible collection.

## Doubts

- `sdwan-organization-name`: the format of the bootstrap extract (`vinitparam`, `uuid`, `otp`, `vbond`, `org`) follows the OpenAPI example, which has no `otp` line; the guide says that the software file contains one.
- `sdwan-bootstrap-filename`: the guide's procedure names every file `ciscosdwan.cfg`, and its note gives `ciscosdwan_cloud_init.cfg` for software and OTP devices. The question uses a hardware router, for which both agree.
- `meraki-claim-loop-limit`: the limit (ten uses in five minutes) is documented; the exact error isn't, so the stem only says "refused".
- `cc-import-partial`: the documentation gives the fields of `failureList`, not whether `index` starts at 0. No answer depends on it.
- `cc-template-not-committed` is close to `enauto-3c-commit-before-profile` (same rule, Day-N in the editor). The two differ by context and by form of answer; a reviewer can keep one.
