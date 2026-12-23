# FIX-clhct-bank-security: correction pass, CLHCT domain `security`, batches 6a and 6b (2026-12-23)

68 questions read in full (36 `clhct-6a`, 32 `clhct-6b`), their deciding facts compared with copies of the source pages saved the same day (long pages partly by keyword search). 3 files changed. No wrong answer key found. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-6`: 68 files, 0 problem(s). `npm run -s content:validate -- --cert clhct`: 682 question files, 0 problem(s), 0 warning(s). Correct answer strictly the longest option: 8 of 50 single questions (16 %).

`WX/` = `https://help.webex.com/en-us/article/`; `PAPER` = `https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cloudCollaboration/spark/esp/cisco-spark-security-white-paper.pdf` (December 2022).

## Changed files

- `clhct-6a-mtg-room-device-refused`: the page says that video devices must be enabled for the site and for the users, but not that the setting of the *host* decides. The exhibit now compares Paula with Marc, whose meetings the same device joins; the only difference is the user setting. Stem and explanations adapted. WX/n4f016ab
- `clhct-6b-cmp-integration-decrypts-locally`: rewritten. The answer was "use the Webex Messaging SDK", a statement of the 2022 paper that the SDK pages read on developer.webex.com don't repeat. The exhibit now says, for two prototypes, which component gets the key; the question asks which one follows the policy. No option names an SDK. PAPER
- `clhct-6b-hds-other-database-engine`: the stem now says that the keys of the existing content are only in the current database. That was a deduction before. WX/n5hs5mg

## Not confirmed / left as is

Not confirmed:

- Local decryption by the current Webex SDKs (see above). No question depends on it any more.

Doubts of the batch reports, settled without a change:

- `6b-hds-cloud-agents-disabled`: the guide names recordings after a meeting, transcripts, file previews and automatic malware scanning as lost functions. Its list is introduced by "such as", but the correct option names only functions of the list. WX/n5hs5mg
- `6b-hds-standby-after-rotation`: the table of alerts and the rotation procedure both ask for a new passive ISO made from the latest active ISO. WX/n5hs5mg
- `6b-hds-ord-change-hypervisor`: the order (old node off and deregistered first) is valid because the stem says that the address and the name are reused. WX/n5hs5mg
- `6b-cmp-dd-who-asked-for-the-key`: labels and typical operations agree with the table of the guide. WX/n5hs5mg
- `6b-kms-byok-key-states`, `6b-kms-byok-revoked-by-mistake`: states and return from Revoked confirmed. The page contradicts itself on the re-encryption of existing content; no answer depends on it. WX/yih9oo
- `6a-ep-lock-policy-ignored`: WX/7y056e writes the value `Enforced` in one place and "Enforce" in another. The answer doesn't depend on the exact word. Priority device > location > organization, and one-time application of a template: WX/pyfxdf
- `6b-idx-values-for-one-search`: 3 words x 4 spaces = 12, the same calculation as the example of the paper. PAPER

Similar questions kept, because the decision or the facts differ: `6a-idn-copy-of-the-storage` / `6b-cs-disk-encryption-defeated`; `6a-idn-dd-token-for-exchange` / `6b-cmp-ediscovery-proof-for-kms`; `6b-idx-decrypted-at-search` / `6b-idx-what-leaves-the-site`.

Reference titles: compared by script with the live pages of help.webex.com, no difference. For developer.webex.com, the browser title is only the name of the section, so the title of the article is used. The title of the PAPER is the one in the properties of the PDF.

## Priority for the human review

- The 16 questions that cite the PAPER (identity, key exchange, indexing, preview images, service tokens): the document dates from December 2022, and most of these internal mechanisms are described nowhere else in the sources read.
- `clhct-6b-cmp-integration-decrypts-locally`: new text, to be read like a new question.
- `clhct-6a-mtg-room-device-refused`: the role of the host's setting comes from the facts of the exhibit, not from a sentence of the page.
- `clhct-6b-hds-incomplete-trial-test`, `clhct-6b-hds-user-removed-from-trial`: they follow the trial mode as the guide of November 2026 describes it; check them again if the activation of the service changes.

## Chapter to complete / correct

- `63-security-realms`, section `compliance`: the report `Q-clhct-6b` proposes to add the difference between the SDK and the REST API. If it is added, present the local decryption as a statement of the paper of December 2022, or describe the principle only: the component that gets the key decrypts. Source: PAPER
- Nothing else beyond the reports `Q-clhct-6a` and `Q-clhct-6b`.

No git command, no sub-agent, no page saved in the repository, no request to www.cisco.com in this pass (saved copy of the PAPER used). No refusal by a site; three guessed addresses on developer.webex.com don't exist (404). No instruction addressed to an AI noticed. The HDS guide prints a registry login, a registry token and a default console password: they appear neither in the questions nor here.
