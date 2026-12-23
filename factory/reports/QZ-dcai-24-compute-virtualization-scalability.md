# QZ-dcai-24-compute-virtualization-scalability — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/24-compute-virtualization-scalability.yaml`, all 2.2.2: 7 single, 1 multi, 2 dragdrop. The correct option is the longest in 1 of the 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources and access

- NVIDIA: MIG user guide (introduction, concepts, supported profiles, deployment considerations), GPU Operator time-slicing, vGPU reference, scheduling and NVSwitch pages of NVIDIA AI Enterprise release 9, Megatron Bridge resiliency.
- Cisco: FlashStack AI POD design guide (characters 0 to 100,000 of 159,653), AI POD training design guide (0 to 200,000 of 235,327). Kubernetes topology spread constraints.
- WebFetch returns extracts, not the full text. No site refused access. One local command was sent in the same message as a www.cisco.com WebFetch, against the rule of one call alone; never two Cisco pages in one message.

## Doubts

1. Question 4 (75 percent) and question 9 (loss of a rack): the figures are arithmetic on the data of the stem and the exhibit. The Cisco guide gives only the principle (separate compute nodes, separate failure domains "where practical", headroom).
2. Question 7: the statement on peer-to-peer access is valid for driver R570, which the stem names. A later driver could change it.
3. Question 10: the proposals are invented, without GPU names. The number of virtual machines per GPU is given in the exhibit. The rule on NVSwitch (only time-sliced vGPUs with the whole GPU memory) is the one of release 9.
4. Question 8: the C885A M8 is only the unused answer (its GPU options are past last order, R-cisco-21). That its GPU board is always complete comes from the chapter; the pages read describe the server with eight GPUs.
5. Question 5 names no GPU model and no release, because NVIDIA pages disagree on the support of MIG-backed vGPU.

## Chapter to complete / correct

No error found in `24-compute-virtualization-scalability`. Additions:

- Section `redundancy-inference`, sentence "For N+1 questions, compute what is **left** after losing the largest failure domain, not the total installed.": add that a rack can be this domain, and that a spread by host name does not see racks (`topologyKey` must name the label of the rack or zone). Tested by question 9. https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/
- Section `redundancy-training`, sentence "Straggler detection finds a slow GPU before it fails.": add that it does not stop the training by default, and that preemption handling saves a checkpoint when the job receives SIGTERM. Tested by question 6. https://docs.nvidia.com/nemo/megatron-bridge/latest/training/resiliency.html
- Section `mig-sizing`, sentence "With driver R570, peer-to-peer access works only between instances of the same GPU.": add that access between a MIG instance and a GPU without MIG mode is not supported either. Tested by question 7. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/deployment-considerations.html
- Section `mig-sizing`, bullet "Changes are disruptive.": add that the MIG instances created by hand do not persist after a reboot. Not tested. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/getting-started-with-mig.html

No mock-exam question found wrong. No git command, no sub-agent.
