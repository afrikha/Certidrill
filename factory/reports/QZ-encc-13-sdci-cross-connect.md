# QZ-encc-13-sdci-cross-connect

10 questions, `content/encc/quizzes/13-sdci-cross-connect.yaml`, all on 1.2.3. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 1 of 7 singles. `check-quiz`: 0 problem, 0 warning. No question asks what "SDCI regional cross-connect" means, and none uses the points listed as unsettled in C-encc-1 (hosted VIF speeds, speed changes, number of transit gateways, encryption toward a native service).

## Sources

- www.cisco.com with WebFetch: SDCI definition page, Megaport and Equinix chapters of the 26.x Cloud OnRamp guide (first 100,000 characters of each: the end of both pages was not read).
- docs.megaport.com with curl, no refusal: MCR, Cisco MVE, ExpressRoute, AWS, connections overview.

## Doubts

- 13-07: the measurements are invented. Cisco's recommendation (Megaport location closest to the branch) decides, and the stem says that the company follows it. For a Google Cloud connection, the same page asks for a location close to the Google Cloud region, so the stem names no provider, only "a cloud region in Frankfurt".
- 13-08, target 2: the path from the interconnect gateway to the VPC is described as private, without a statement on encryption.
- 13-10: the counts follow the rules written in the exhibit.

## Chapter to complete / correct

- Chapter 13, sentence "Cisco recommends the Megaport location **closest to the branch**, not the one closest to the workload.": confirmed on the Megaport page. Add the exception given there for Google Cloud, where the location should be close to the Google Cloud region of the Cloud Router. The Equinix page recommends the location closest to the branch for branch links. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/sdwan-cloud-interconnect-megaport.html
- Chapter 13, exam trap on the keys: add that the same ExpressRoute service key is entered for the primary and the secondary virtual cross-connect. Used in 13-05. https://docs.megaport.com/cloud/megaport/microsoft
- Chapter 13, row "First mile": Cisco calls this part "last mile connectivity" (already noted in Q-encc-1b). No question uses these words. https://www.cisco.com/site/us/en/learn/topics/networking/what-is-sdci.html

## Access notes

- **Rule slip, twice:** the WebFetch of the Equinix chapter and the one of the SDCI definition page were each sent in the same message as a shell command to other hosts. No message held two www.cisco.com fetches, and no fetch was refused.
- Megaport and Microsoft Learn pages carry a pointer to an `llms.txt` index for AI tools. Ignored.
