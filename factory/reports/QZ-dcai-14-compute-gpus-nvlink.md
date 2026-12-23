# QZ-dcai-14-compute-gpus-nvlink — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/14-compute-gpus-nvlink.yaml`, all on 1.5.2: 6 single, 1 multi, 2 dragdrop, 1 ordering. The correct option is the longest in 0 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- NVIDIA: HGX AI Factory components, Fabric Manager guide (text of the page read directly: architectures, service, initialization, high availability modes, comparison by platform), GPUDirect RDMA, GB200 NVL tuning guide (overview, system), NCCL variables, `nvidia-smi` manual (the last two read, not cited).
- Cisco: 2-8-5-200 white paper, AI POD training design guide (characters 0–100,000), both through WebFetch extracts.
- No site refused access.
- Figures recomputed by script: 200 Gb/s and 25 GB/s per GPU, phases of question 9 (1.36 / 0.88 / 0.96 / 1.08 s), memory and prices of question 10 (150 and 75 GB per GPU, 564 GB, 38 and 40 units).

## Doubts

1. Question 6: a general note of the Fabric Manager guide mentions the GPU reset after the new start of the service. The procedure for DGX H100, HGX H100 and later places it between the stop and the start. The stem names the platform and says that the service starts after the reset.
2. Question 9: the PCIe rate (64 GB/s) is arithmetic and the bridge rate is given in the exhibit; neither comes from a Cisco page. The transfers are ideal.
3. Question 10: prices are invented. The 4-way bridge for the H200 NVL is given in the exhibit; the server is not named, because of the doubt in C-dcai-2.
4. Question 8: that two HGX baseboards are not connected by NVLink is taught by the chapter. The Fabric Manager guide supports it: "H100 systems don't have NVLink trunk links."

## Chapter to complete / correct

- `14-compute-gpus-nvlink`, section `nvlink-nvswitch`: "If one GPU loses an NVLink to an NVSwitch on a bare-metal HGX server, Fabric Manager takes that GPU out of the NVLink routing by default: the GPU still computes, but it no longer exchanges data with the others over NVLink." **Wrong for the platforms of the chapter.** This is `ACCESS_LINK_FAILURE_MODE=0` on DGX A100 / HGX A100. The comparison at the end of the guide says of H100 systems: "ignore this setting. On access link failure nvidia-smi shows an inactive NVLink." What holds on HGX H100 and later: a GPU that fails to **register** with the NVLink fabric loses NVLink peer-to-peer and stays available for other work. Source: https://docs.nvidia.com/datacenter/tesla/fabric-manager-user-guide/index.html
- Same section, "Stopping it loses the fabric state, and the GPUs must be reset to recover.": add the order for HGX H100 and later (stop the CUDA applications and GPU services, stop Fabric Manager, reset the GPUs, start Fabric Manager, start the services, launch the applications), and that running CUDA jobs continue while new ones fail to launch, unless persistence mode is enabled. Same source.
- Section `server-families`, after the table of designs: say that the eight HGX backend adapters are the "8" inside the "9", the ninth being the frontend DPU. Source: https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory-h100-h200-b200/latest/components.html

No mock-exam question found wrong. No git command, no sub-agent.
