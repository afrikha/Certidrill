# FIX-sdsi-bank-risk-1: correction pass, `sdsi-3a-`, `sdsi-3b-` and `sdsi-3d-` (2026-12-23)

112 questions reread (44 + 34 + 34). 39 files changed: 15 in their content, explanation or choice of reference, 24 in a reference title only. No id, objective, type or difficulty changed, and no `single` changed its answer letter. `factory/validate.ts`: 0 problems for the three prefixes; `content:validate -- --cert sdsi`: no problem in these files, one warning on a reference of `sdsi-3b-admin-reads-mail` (host not Cisco, the page is the right one); the remaining lines concern quizzes not written yet. The right answer is the longest option, ties included, in 10 of 32 `single` (3a), 8 of 25 (3b) and 3 of 25 (3d).

## Changed files

- `sdsi-3a-flood-over-capacity`: **new decision**. The old one was the same as `sdsi-2a-saturated-internet-link`. Now: the provider can filter at once but waits for an agreement; authorize it in advance. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.MI-01)
- `sdsi-3a-quarantine-by-nac` (priority): **new decision**. The old one was too close to `sdsi-4a-api-which-control-can-act`. ISE is now given, and the question is which action of adaptive network control to prepare. The section was found in the 3.4 guide, which replaces the 3.2 guide. https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_maintain_monitor.html
- `sdsi-3a-remote-host-memory`: **new decision**. The old one was the same as `sdsi-2b-laptop-in-hotel`. Now: what to tell the user until the memory is copied. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `sdsi-3a-password-reset-session`: **new decision**. The old one was the same as `sdsi-1a-em-mu-stolen-mailbox`. Now: sessions revoked before the password change, so a second revocation is needed. https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- `sdsi-3b-unused-published-service`: **new situation**. The old one repeated the principle of `sdsi-4a-api-old-version-answers` and `sdsi-2a-booking-form-requests` (an unused service to remove). Now: one unused function to turn off on a server that must stay. https://attack.mitre.org/mitigations/M1042/ (reference unchanged)
- `sdsi-3a-playbook-safeguards`: target t4 repeated `sdsi-3a-mass-isolation-limit`. It now matches the step that only reads the context, and the limit is the unused element. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (references unchanged)
- `sdsi-3a-mass-isolation-limit`: the limit is now documented by a product, in the explanation and the references. https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf (Rate Limit of the automated isolation)
- `sdsi-3a-order-database-online` (priority): the exhibit now says what the EDR isolation cuts and that a new microsegmentation rule also closes open connections; both were deductions. Reference unchanged: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `sdsi-3a-app-own-session` (priority): explanation "can't directly revoke", as on the page. https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- `sdsi-3a-handling-decisions`: explanation "elevation usually means", as in RS.MA-04. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- `sdsi-3a-priority-asset-value`: the exhibit looked like a Cisco XDR screen with a value "Lowest" that the page doesn't show; it is now a set of notes. https://docs.xdr.security.cisco.com/Content/Incidents/incidents.htm
- `sdsi-3a-connector-rights`: reference replaced by the document that defines least privilege (AC-6). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- `sdsi-3b-lockout-as-weapon` (priority): the stem says that all the devices support passkeys; explanation and second reference now rest on the NIST text about online guessing. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf
- `sdsi-3d-control-room-screen-lock`: explanation, NIST gives a similar example (physical security instead of a device lock). https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53B.pdf
- Wording or title only:
  - `sdsi-3b-stored-cards-token`: "it" in the right option was ambiguous. Reference unchanged: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html
  - `sdsi-3a-clicked-message`, `-consoles-behind-directory`, `-takeover-evidence`: full title of the Microsoft or MITRE page (same URLs).
  - 18 files `sdsi-3d-` that cite SP 800-37 (`control-room-screen-lock` included): full title with the subtitle. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf
  - `sdsi-3d-eighty-shops-one-shelf`, `-product-no-longer-sold`, `-servers-that-talk-at-night`, `-tested-design-one-flow-missing`: full title of the data center guide. https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-secure-dc-architecture-guide.html

## Pairs compared

Kept, because the decision or the deciding fact differs:

- `3a-badge-and-vpn-rule`, `3a-two-tools-for-one-soc` and `4b-thirteen-month-search`: own detection, choice of tools, long searches.
- `3a-consoles-behind-directory`, `3c-hosts-opened-by-directory` and `1a-id-emergency-access`: access to the SOC tools during an incident, new design of the hosts, emergency account.
- `3a-app-own-session` and `1a-id-disabled-account-session`: action to take now, against a signal to design.
- `3a-connector-rights`, `1d-automation-tool-rights`, `4a-api-three-tools-one-key` and `4a-ai-agent-limits`: same principle of least privilege on four different objects.
- `3a-no-events-old-source`, `3c-sensor-without-traffic` and `4b-silent-source-delay`: cause, type of check, choice of the delay.
- `3a-which-backup` and `3c-all-copies-infected`: choice of a copy, against schedule of the copies.
- `3a-two-laptops-scope` and `3c-same-weakness-elsewhere`: scope of an incident, against correction of the design.
- `3a-mass-isolation-limit` and `4a-ai-isolation-threshold`: number of actions, against confidence of the model.
- `3a-approval-expires` and `4b-nobody-acknowledged`: approval of an action, against acknowledgement of an alert.
- `3a-five-vendors` and `4b-before-buying-soar`, `4b-context-takes-time`: choice of a tool, against preparation and enrichment.
- `3a-roaming-domain-block` and `1a-ep-roaming-malicious-domains`: action in an existing service, against choice of a control.
- `3a-forensic-server-allow-list` and `1a-ep-isolation-keep-support`: solved by the rewriting of the second one.
- `3b-flood-hits-staff-too`, `3a-flood-over-capacity`, `2a-saturated-internet-link` and `3c-second-attack-without-volume`: separate paths, agreement in advance, place of the filter, cost of one request.
- `3b-signed-but-harmful-update`, `3c-update-with-valid-signature` and `4a-iac-error-at-sixty-sites`: staged installation or limited rights; each stem gives the reason.
- `3b-admin-reads-mail`, `1d-contractors-jump-host` and `3c-one-door-to-three-zones`: opposite results; the rule in each stem gives the reason.
- `3b-shared-instrument-account`, `3d-control-room-screen-lock` and `1b-scanner-that-cannot-be-patched`: compensating measures for three different risks.
- `3b-temporary-measure-late`, `3c-emergency-measures-to-end` and the `4b-exception-` questions: decision on a late replacement, end of emergency measures, process of the exceptions.
- `3b-two-old-scanners`, `1a-id-mu-mfa-bypass` and `2a-old-parking-machines`: old devices, with a different constraint each time.
- `3b-what-both-sites-share` and `3c-nine-days-to-rebuild`: hidden dependency, against recovery time.
- `3b-residual-within-tolerance` and `3b-insurance-and-outage`: calculation of the residual risk, against the limit of a transfer.
- `3b-lockout-as-weapon` and `2a-logins-from-many-addresses`: harm done by the lock, against guesses spread over many addresses.
- `3b-safety-system` and the one-way gateways of 1b: separation of control and safety, against direction of a flow.
- `3d-service-of-another-agency` and `3e-second-service-same-provider`: authorization to use, against the scope of a FedRAMP authorization.
- Inside 3d: `agencies-will-book`, `offer-before-the-flows` and `tested-design-one-flow-missing`: new flow, order of the phases, reuse of a design.

The pairs 4b/3c and 4b/4a of the notes don't involve these batches.

## Doubts settled without a change

- `3b-safety-system` (priority): SP 800-82 Rev. 3 (4.2.2) says that combining control and safety could give a sophisticated attacker access to both. The exhibit decides.
- `3b-residual-within-tolerance` (priority): the matrix agrees with table I-2 of SP 800-30; SP 800-39 confirms that a transfer lowers neither likelihood nor consequences.
- `3b-flood-hits-staff-too`, `-same-flaw-both-layers`, `-what-both-sites-share`, `-three-sites-capacity`: SC-29 and CP-8(2) support the principle; numbers recomputed.
- `3d-servers-that-talk-at-night` (priority): the data center guide says that systems communicate east/west within and between data centers.
- `3d-tested-design-one-flow-missing` (priority): the guide says that one logical architecture can have many physical designs and that its figures show the products selected in Cisco's laboratories.
- `3d-phase-to-return-to`, `3d-shop-at-a-provider`: the content of the three phases and the role of service level agreements were read again.
- RMF questions: plan as implemented, reassessment that keeps the original results, own set of controls, ongoing authorization, authorization to use and disposal are confirmed in SP 800-37 Rev. 2.
- Times, sums, dates and scores of the exhibits that decide an answer were recomputed: no error.

## Not confirmed / left as is

- `3d-eighty-shops-one-shelf` (priority): no sentence read says that one device can combine all the capabilities of a flow; the stem gives this fact.
- `3a-quarantine-by-nac`: the ISE guide names Port_Bounce and Re_Authenticate, but the part read (first 100,000 characters) doesn't describe them. That a device gets its usual access back after them follows from the unchanged rules.
- `3b-stored-cards-token`: that only the shop can use the tokens is given in the option.
- `3b-shared-instrument-account`: the recording of the sessions is design advice, not a quotation of IA-2(5).
- `3d-log-server-is-retired`: SP 800-88 Rev. 2 has no direct sentence on files deleted with the normal command. SP 800-86 says that a deleted file is typically not erased from the media.
- Page titles were compared with the pages. The Splunk pages add the product and a date after the title; this part is left out.

## Priority for the human review

- `sdsi-3a-quarantine-by-nac`: new decision, never reviewed; two distractors rest on the point above.
- `sdsi-3a-password-reset-session`: new decision; the answer depends on the order of the log lines and on the rule in the stem.
- `sdsi-3a-flood-over-capacity`, `sdsi-3a-remote-host-memory`, `sdsi-3b-unused-published-service`: new, never reviewed.
- `sdsi-3a-order-database-online`: the effect of a new rule on open connections depends on the product; the exhibit states it.
- `sdsi-3b-lockout-as-weapon`: removing the lock is a conclusion; NIST gives strong authenticators as an answer to guessing, not the removal.
- `sdsi-3d-eighty-shops-one-shelf`: the combination in one device comes from the stem only.

## Chapter to complete / correct

- **31-soc-incident-tools**, "| A valid account | Identity provider: disable the account, revoke its sessions | Malware on the host |": add that the order counts. Sessions revoked before the credential is blocked let the attacker sign in again. https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access (the page disables the account first, then revokes)
- **31**, "| A device without an agent, on site | Quarantine by network access control or a switch port | Nothing once the device is off the network |": add that a port shutdown exists only for wired devices and must be undone by hand, while a quarantine covers wired and wireless. https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_maintain_monitor.html
- **31**: nothing on a maximum number of automatic isolations as a protection against false detections. https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf

## Method

- PDFs and pages outside `www.cisco.com` were downloaded to the scratch folder and searched for the points used, not read in full. Nothing was saved in the repository.
- `www.cisco.com`: three pages with WebFetch (ISE 3.4, two SAFE guides), each call alone in its message; WebFetch returns extracts. One web search limited to this site, also alone.
- No access was refused. The Microsoft Learn pages contain a pointer to an `llms.txt` file; not followed.
- No git command was used.
