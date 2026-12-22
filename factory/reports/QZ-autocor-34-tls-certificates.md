# QZ-autocor-34-tls-certificates — report

Date: 2026-12-22. `content/autocor/quizzes/34-tls-certificates.yaml`: 10 questions, objective 3.5.1, English only, all `status: draft`.

- Types: single 6, multi 2, dragdrop 1, ordering 1 (positions 6–10: dragdrop, ordering, multi, single, multi). Difficulty 1, 1, 2, 2, 2, then 3.
- Check: `npx tsx factory/check-quiz.ts autocor 34-tls-certificates` → 0 problem(s), 0 warning(s).

## Decisions tested

1 which certificate the clients hold as trust anchor; 2 what an IOS XE trustpoint contains; 3 `REQUESTS_CA_BUNDLE` for scripts that cannot be modified; 4 GitLab as a TLS client (`trusted-certs`); 5 an ACME order in `processing`; 6 four client failures and their causes; 7 the dns-01 exchange in order; 8 a certificate that is imported but not served, with scripts that still trust the old one; 9 a key generated again after the CSR; 10 one ACME order for two names, with two challenge types and the full chain served.

Closest mock-exam questions, for the reviewer: `3e-local-issuer-python` (position 3, which names the variable inside an option), `3e-acme-order-not-ready` (5), `3e-process-order` (7, generic process), `3e-iosxe-command-roles` (8), `3e-acme-challenge-match` (10).

## Checked by running (OpenSSL 3.0.13, Python 3.13, Requests 2.34.2, local two-tier test CA)

- Position 3: `REQUESTS_CA_BUNDLE` makes the call succeed; `SSL_CERT_FILE` and `PYTHONHTTPSVERIFY=0` leave it failing. `PYTHONWARNINGS` was not run.
- Positions 6 and 10: with only the root trusted, a server that sends its leaf alone gives `unable to get local issuer certificate`; the leaf plus the issuing CA is accepted. The same message appears when the root is missing from the client.
- Position 9: the three digests are real output. Loading the certificate with the other key fails with `key values mismatch`.

## Doubts and unverified facts

- Position 8: the pages read do not say whether the HTTPS server must be restarted after `ip http secure-trustpoint` is changed. The question asks for the configuration changes only. The running configuration is assembled from the sample of the Catalyst 9300 guide and the commands of tech note 220422; it was not captured on a device.
- Position 5: the exhibit follows the order object of RFC 8555; the host, the order path and the `Retry-After` value are illustrative.
- Position 4: the GitLab page says that a custom chain must be split into separate files in `trusted-certs` (known issue). The stem uses a certificate signed directly by the root, so only one file is needed.
- The Cisco pages were read through WebFetch, as extracts.

## Chapter and mock exam

- Chapter 34, `client-trust`, GitLab row: add that `trusted-certs` takes one certificate per file (server, intermediate and root in separate files). https://docs.gitlab.com/omnibus/settings/ssl/
- Chapter 34, `acme`, suggestions for FIX-autocor-course: between steps 3 and 4, say that the client sends a POST to the challenge URL to ask for validation (RFC 8555 section 7.5.1), and that the names in the CSR must be exactly those of the order (section 7.4). Positions 7 and 10 use these two points.
- Chapter 34, `client-trust`: `REQUESTS_CA_BUNDLE` replaces the `certifi` list, so a script that also calls public sites needs a bundle with both. https://requests.readthedocs.io/en/latest/user/advanced/
- Already logged and not used here: the Catalyst Center menu path to System Certificates.
- No mock-exam question found wrong.
