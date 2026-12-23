# QZ-sdsi-15-iot-ot: end-of-chapter quiz

Quiz `content/sdsi/quizzes/15-iot-ot.yaml`: 10 questions; 1.2.2 = 10; 6 single, 2 multi, 1 dragdrop, 1 ordering. The right answer is the longest option in 1 of 6 single questions (four options of equal length). `npx tsx factory/check-quiz.ts sdsi 15-iot-ot`: 0 problems, 0 warnings.

## Sources

NIST SP 800-82r3, RFC 8520, ISA 62443 page; Cisco MAB deployment guide, industrial security overview, OT remote access brief.

Pages of NIST, the RFC Editor, AWS, Microsoft, Duo, MITRE and ISA were downloaded on 2026-12-23 with `curl` and its own User-Agent, and searched for the point, not read in full. Pages of `www.cisco.com` were read with WebFetch, which returns extracts, each one alone in its message. No access was refused, and no instruction addressed to an AI was seen in the parts read.

## Doubts

- Question 9: SP 800-82 asks for a test of patches before installation, on an offline system for example. The place of the backup and of the verification is decided by the stem.
- Question 10: the levels of the controllers and of the historian are given in the stem. No question uses the number or the names of the security levels.
- Question 2: the text of IEC 62443 isn't free; the definition of a conduit is the usual one.

## Neighboring questions

- Question 5 and `sdsi-1b-identical-machine-addresses` (addresses decide there).
- Question 6 and `sdsi-1b-servers-that-call-out` (cloud, by name).
- Question 7 and `sdsi-1b-one-stolen-scanner`, `sdsi-1b-thermostats-intended-use` (matching of four methods here).
- Question 10 and `sdsi-1b-ward-devices-server-lost`, `sdsi-1b-where-to-block-in-plant` (combination here).

## Chapter to complete / correct

- Chapter 15, section `enforce-safely`: add how an update enters a plant: relay in the DMZ, test on a separate station, backup and installation during the stop, verification (question 9). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf (5.2.5.2)
- Chapter 15, section `admit-devices`: one pre-shared key for each device, already asked for by Q-sdsi-1b, is used in question 7.
- No wrong sentence found.
