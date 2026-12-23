# QZ-spcor-14-nfv-containers — end-of-chapter quiz, SPCOR, chapter 14

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/14-nfv-containers.yaml`: 1.3.1 (2), 1.3.2 (3), 1.3.3 (2), 1.3.4 (3). Types: 6 single, 1 multi, 2 dragdrop, 1 ordering. Difficulty 1, 1, 1, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 14-nfv-containers` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, c, b. The right answer is the longest option in 1 of 6.

## Pages read

- www.cisco.com, with WebFetch (extracts): NFVIS tech note 221679; IOS XE 26.x application hosting; IOS XR application hosting guide, "Hosting Applications on IOS XR".
- ETSI PDFs read as text, relevant sections: NFV 002 V1.2.1 (PNF and VNF), NFV 003 V1.4.1 (scaling), NFV-MAN 001 V1.1.1 (5.4.1 to 5.4.3, B.6).
- Docker pages: what is a container, resource constraints, storage drivers (the last one not cited).

## Doubts

- Position 6: the page says that activation checks the resource requests and fails if they aren't available. That a deactivated application gives its memory back is given in the stem. The sizes are invented.
- Position 7: ETSI presents several possible fault flows (B.6). The stem says who correlates, who decides and that an authorization is needed, so only one order remains.
- Position 8: the Docker page says that any process can be stopped when the host lacks memory. The exhibit gives the use and the limits.
- Position 10: "many small parts whose number changes within seconds" for containers rests on the chapter and on the short start time in the Docker page.
- Not tested: namespace names on IOS XR, LXC on IOS XE, CNF, Kubernetes.

## Chapter to complete / correct

- `14-nfv-containers.en.md`, section `application-hosting`, table row "Activate | ACTIVATED | The resources are reserved". Possible addition: "Activation fails if the requested resources aren't available." Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/26x/26x-programmability-cg/application-hosting.html
- Same file, section `containers`, paragraph on control groups. Possible addition: "By default, a Docker container has no limit on what it uses." Source: https://docs.docker.com/engine/containers/resource_constraints/

## Access and rules

One mistyped address of www.cisco.com answered 404; the right address was then read. No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch of this quiz was alone in its message. No git command, no sub-agent, no page saved in the repository.
