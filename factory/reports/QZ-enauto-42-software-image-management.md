# QZ-enauto-42-software-image-management — quiz report (2026-12-22)

10 questions in `content/enauto/quizzes/42-software-image-management.yaml`, all on 4.3.1 (the only objective of the chapter): 6 single (01–05, 10), 2 multi (07, 09), 1 dragdrop (06), 1 ordering (08). `check-quiz.ts enauto 42-software-image-management`: 0 problem(s), 0 warning(s).

## Checks

- 10: the script of the exhibit was run for two nights against a small in-memory simulation (640 outdated switches, pages of 500, 8 failed copies): 500 sent and 492 activated, then 148 sent. No real controller.
- The other questions were checked in the documentation. Nothing was run on Catalyst Center, SD-WAN Manager or the Meraki dashboard.
- `developer.cisco.com` often didn't answer, or returned its home page in place of the operation. The operation pages in the references were read, by WebFetch, which extracts passages. Method names, parameters and limits of the Catalyst Center questions were also read in the docstrings of `catalystcentersdk` (3.1.6.0 version).

## Unverified facts and premises

- 01: the page "Returns list of software images" never loaded, so it isn't cited. The SDK docstring gives the values `UNKNOWN` and `VERIFIED` for the `integrity` filter; the response fields `integrityStatus` and `isGoldenTagged` come from the chapter and the mock-exam questions. The user guide, which is cited, describes the verification but not the field.
- 03: the log is written for the question, not a capture. The return to the previous image without a control connection is documented (time limit of 5 minutes, 12 for vEdge).
- 05: the page says that `compatibleFeatures` covers ISSU and takes `ENABLE` or `DISABLE`. The exact `key` for ISSU wasn't seen, so the question doesn't give one. The user guide adds conditions (long-lived releases, compatibility matrix file); the stem states that ISSU is supported.
- 06: the page "Process Change Partition" didn't load today. Request 5 relies on the user guide, the chapter and the mock-exam questions, which cite this page. The exhibit gives no body.
- 07: the page that creates a staged group didn't load. That a group contains assigned switches was read in the docstring of the `meraki` package.
- 08: Cisco also recommends upgrading half of the Controllers, waiting 24 hours, and starting with about 10 percent of the edges. The question leaves this out; it doesn't change the order.
- 09: "only the images which are part of `installedImages` will be running" is in the API page. What the API answers to an SMU sent without its base image isn't documented; option a is wrong in any case, because the switches would not run 17.18.02 with its SMU.
- 10: the page gives a maximum of 500 records. No maximum number of devices for `distribute/bulk` and `activate/bulk` was found.

None of the answers depends on the points marked doubtful in C-enauto-5 (interface word "standard", older SWIM calls, reply of `/device/action/status/{id}`).

## Chapter 42: points to correct (not edited; no answer depends on them)

- **`catalyst-center-upgrade`, Python example**: `limit=500` is used without `offset`, for the list of outdated devices and in `follow`. With more than 500 devices, the script ignores the others without an error, and `follow` can finish while some updates are still running. Add a loop on `offset` (first record = 1), or a sentence. Question 10 shows the effect on the first list.
- **`catalyst-center-upgrade`, `installedImages`**: add that only the images in this list run at the end, so a base image and its SMU must both be listed.
- **`sdwan-manager`, rules**: add that SD-WAN Manager can't be in a group upgrade, and that after a failed activation Cisco advises to remove the image and install it again before another attempt.
- **`meraki`, rollback**: "The dashboard offers it for 14 days" is right for the return to the previous version. The best-practices page adds that a rollback after 14 days goes to the last production-ready version.
- **`meraki`, scheduling**: the documentation says that an upgrade can be scheduled up to one month in advance. This limit isn't in the chapter.

## Mock-exam questions

The 23 questions of 4.3.1 were read; no error noticed. Closest pairs, with different decisions:

- 06 and `dd-image-requests` (state of the device on three controllers, not the purpose of Catalyst Center calls);
- 08 and `order-sdwan-upgrade` (whole fabric with the control components, not the routers only);
- 09 and `cc-addon-wrong-scope` (tag and activate an SMU with its base image, not repair a refused tag);
- 10 and `cc-activate-after-failures` (missing pages and second run, not the wait condition).
