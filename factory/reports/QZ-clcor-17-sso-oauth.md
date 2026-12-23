# QZ-clcor-17-sso-oauth — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/17-sso-oauth.yaml`: 10 questions, 1.4.1 (6) and 1.4.3 (4). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in at most 2 of the 7 `single` questions.

## Sources read

- www.cisco.com, through WebFetch, which returns extracts: notes 212794 and 217268; SAML SSO Deployment Guide 15, SAML SSO Configuration; Feature Configuration Guide 15, SIP OAuth Mode.
- help.webex.com lfu88u and nstvmyo. RFC 6749 (refresh token).

## Doubts and choices

- **Tokens of four users** (08): the lifetimes and the fact that using a refresh token doesn't extend it are in the stem, because note 212794 doesn't say the second point.
- **User without administration right** (03): note 217268 says that the `uid` must match "a user with the correct privileges". The access control group as the place of these rights comes from the chapter.
- **Node that can't resolve the identity provider** (07): the guide says that the browser must resolve the service provider and the identity provider. That the node doesn't need it follows from the evidence in the stem (Lille works).
- **Ports used by the MRA sign-in** (10): the firewall table is an example, not the complete list of ports for Expressway.
- No question uses the 75 % rule, the place where the key commands are run, the signer of the ITL, a new CA for SIP OAuth phones, or the maximum life of a refresh token (doubts of C-clcor-2 and Q-clcor-1c).
- Note 217268 has examples from AD FS on Windows Server 2016; the claim rule is asked only on principle.

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **17-sso-oauth**, section `oauth-tokens`: "The application asks for a new access token when 75% of its lifetime has passed, after 45 minutes with the default value." Not found in note 212794 today either. Remove it or give a source. Source read: https://www.cisco.com/c/en/us/support/docs/unified-communications/jabber/212794-cisco-collaboration-solutions-12-0-oaut.html
- **17-sso-oauth**, section `oauth-diagnosis`, point 5: complete. Expressway-C must be declared on Unified CM with the name in its certificate, and `tomcat-trust` must contain its CA, otherwise the connection to 5091 fails. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_m_sip-oauth-mode-on-unified.html
- **17-sso-oauth**, section `saml-flow`: optional, the browser must resolve the names of both servers. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/SAML_SSO_deployment_guide/15/cucm_b_saml-sso-deployment-guide-release-15/cucm_m_saml-sso-configuration-1251.html
