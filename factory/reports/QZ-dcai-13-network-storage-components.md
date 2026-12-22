# QZ-dcai-13-network-storage-components — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/13-network-storage-components.yaml`: 7 single, 1 multi, 1 dragdrop, 1 ordering. Objectives: 1.5.1 (4), 1.5.6 (6). The correct option is the longest in 1 of the 7 singles (by one character). `check-quiz`: 0 problem, 0 warning.

## Sources and access

- Cisco: AI POD training design guide (characters 0–200,000 of 235,327), NVMe over Fibre Channel solution overview.
- NVIDIA: GPUDirect Storage overview guide and design guide. The web pages were read as extracts; the sentence on the extra copy through a bounce buffer was found in the PDF text of the overview guide, extracted earlier by C-dcai-1.
- NIST SP 800-209 and NVMe-oF 1.1a: WebFetch saved the PDFs, and the text was extracted locally (sections 2.1 to 2.3 of the first read directly, the second searched by keyword).
- No site refused access.

- Process deviation: some www.cisco.com pages were fetched in a message that also held other calls (other hosts, local commands). Never two www.cisco.com pages in one message, never curl.

## Doubts

1. Question 5 cites NVMe-oF 1.1a, which nvmexpress.org keeps as a historical document: fabrics are now in the Base and Transport specifications (NVMe 2.4). NQN and namespaces are not specific to that release. The document says that a host presents its Host NQN and that a subsystem may refuse a host; how an array gives a host access to a namespace is a product setting, so the question names only the two objects.
2. Question 8: the solution overview gives the HBAs and says that MDS switches carry NVMe and SCSI at the same time. The condition on the array (NVMe namespaces over Fibre Channel) comes from the chapter and from the protocol, not from a sentence of that page. Nothing is asked on zoning of FC-NVMe (no source, see C-dcai-1).
3. Question 7: the test results are invented. The exhibit is a summary table, not the output of a tool. The stem gives separate adapters for storage, because storage often shares the frontend.
4. Question 10: the figures are invented. Recomputed by script: 133.3 GB/s needed, 100 GB/s for the array ports (480 s), 160 GB/s after the change (300 s), 400 GB/s for the adapters, 384 GB/s for the drives. Decimal units.
5. Not used, as asked: 12.5 Gb/s per GPU, the 4:1 oversubscription, FC-NVMe zoning.

## Chapter to complete / correct

No error found in `13-network-storage-components`. Optional additions:

- Section `gpudirect-storage`, after "The slowest of the three elements, server NIC, network or array, sets the result.": add that an array has two limits, its controllers and its network ports, usually written in different units (GB/s and Gb/s), and that a copy to local NVMe also depends on the write rate of the drives. Calculation only, no source needed.
- Section `nvme-nvmeof`, table row "NVMe over TCP", "No special network or adapter": unchanged, but the NVMe-oF 1.1a specification could be linked after the sentence on NQN, which has no source. https://nvmexpress.org/wp-content/uploads/NVMe-over-Fabrics-1.1a-2021.07.12-Ratified.pdf

No mock-exam question found wrong. No git command, no sub-agent.
