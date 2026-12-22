# Q-autocor-3e — report (questions, 350-901 AUTOCOR v2.0, objective 3.5.1)

Date: 2026-12-22. English only, every question `status: draft`.

## Output

37 questions in `content/autocor/questions/operations/autocor-3e-*.yaml`, all on 3.5.1:

- Types: single 27, multi 6 (four "Choose two." with 5 options, two "Choose three." with 6 options), dragdrop 3, ordering 1.
- Difficulty: 9 easy, 19 medium, 9 hard.
- 14 questions with an exhibit (Python errors and code, IOS XE output and trustpoints, ACME response, Ansible tasks, openssl.cnf, Runner `config.toml`), none longer than 15 lines.
- Correct options of the single items: a 7, b 7, c 6, d 7.
- Topics: verify=False, CSR contents and the private key, SAN vs CN and IP identities, unknown issuer in Requests (`certifi` vs OS store), `Session.verify`, IOS XE self-signed certificate, trustpoint commands, import before authenticate, two-tier chain on trustpoints, clock and CRL failures, verification commands, ACME objects, challenges, dns-01 record, `orderNotReady`, account key vs certificate key, revocation rights, Ansible `community.crypto` (acme_certificate two runs, `remaining_days`, openssl_csr SAN, get_certificate) and `ansible.builtin.uri` `ca_path`, Catalyst Center CSR/import/chain/p7b/key usages, GitLab Linux package (Let's Encrypt off, `/etc/gitlab/ssl`, `hup nginx`), GitLab Runner `tls-ca-file`, mutual TLS with an encrypted key, expiry practices, private vs public CA.

## Checks

- `CERT=autocor npx tsx factory/validate.ts --prefix autocor-3e-`: 37 files, 0 problem(s).
- `npm run -s content:validate -- --cert autocor --prefix autocor-3e-`: 0 problem(s), 0 warning(s).
- In the scratch folder only: the Python exhibit parsed with `ast`, the YAML exhibits loaded with `yaml.safe_load`. The Requests error texts in the exhibits (IP address mismatch, hostname mismatch, unable to get local issuer certificate, "Client private key is encrypted, password is required") were reproduced with Requests 2.34.2 against a local test CA and server. The same test confirmed that a certificate whose CN matches but whose SAN does not is rejected (basis of `autocor-3e-iosxe-cn-not-san`).

## Sources fetched

Cisco tech note 220422 (IOS XE PKI with CA-signed certificates); Catalyst 9300 IOS XE 17.15 SSL HTTP guide; IOS XE 17.18 Programmability guide (RESTCONF); Catalyst Center Security Best Practices Guide; RFC 8555 (HTML and text), RFC 8737, RFC 9525; Requests Advanced Usage; Python `ssl`; GitLab "Configure SSL for a Linux package installation" and Runner "Self-signed certificates or custom Certification Authorities"; Ansible `community.crypto` acme_certificate, openssl_csr, openssl_privatekey, x509_certificate, x509_certificate_info, get_certificate and `ansible.builtin.uri`. RFC 2986 and RFC 5280 are cited with the titles already used in the repository. They were not fetched again in this run.

## Doubts and deviations

- **`show ip http server secure status` output** (`autocor-3e-iosxe-verify-commands`): the Catalyst 9300 guide lists the command but shows no sample output. The claim that it shows the trustpoint in use follows the chapter and common IOS XE output. Confirm this on a command reference in the FIX pass.
- **Enroll vs authenticate order**: as C-autocor-5 noted, Cisco's tech note runs enroll before authenticate. No question asks for a strict order between the two. The only ordering item (`autocor-3e-process-order`) covers the generic process.
- **Catalyst Center menu path**: the fetched guide says System > Settings > Certificates > System Certificates, but chapter 34 says System > Settings > System Certificates. No question depends on the path. Align chapter 34 in the FIX pass.
- **GitLab NGINX keys**: the current GitLab page moves the NGINX SSL settings under `gitlab_rails['nginx']` and calls the top-level `nginx` key deprecated for 19.1 and earlier. No question uses these keys.
- **acme_certificate challenge choices** now include `dns-account-01` and `dns-persist-01`, which RFC 8555/8737 and chapter 34 do not cover. They are not used.
- **ACME account key type**: RFC 8555 makes ES256 mandatory and does not restrict account keys to EC. The explanation of `autocor-3e-acme-account-key-reuse` says only that, without claiming that RS256 is mandatory.
- The `orderNotReady` exhibit reuses the RFC's error description as its `detail` text. Real CAs word `detail` their own way. The 403 status and the problem type come from RFC 8555 §7.4.
- No LLM code and no model name. The content is defensive only.
