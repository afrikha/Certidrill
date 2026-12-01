# Q-gcp-adp-4c — report

36 questions in `content/gcp-adp/questions/management/` (`gcpadp-4c-*`): 4.4.1 ×12, 4.4.2 ×12, 4.4.3 ×12; single 29, multi 7; difficulty 11/18/7. Validator: 0 problem(s) (`factory/validate.ts` and `content:validate`).

Pages fetched on 2026-11-30 (all cited): Cloud KMS CMEK, key rotation, resources, destroy/restore, key version states, permissions and roles, protection levels, Cloud EKM, Autokey overview, audit logging; Cloud Storage CSEK and CMEK; BigQuery CMEK; Cloud SQL for MySQL CMEK and SSL/TLS; Dataflow CMEK; default encryption at rest; encryption in transit; MACsec for Cloud Interconnect.

## Doubts

- **Launch stages not shown** on the fetched pages for Autokey (`kms-autokey-many-projects`, correct answer) and MACsec for Cloud Interconnect (`interconnect-macsec`, correct answer). Both are widely documented as GA and no Preview label appeared, but the pages didn't state it explicitly.
- **BigQuery `ALTER TABLE ... SET OPTIONS (kms_key_name)`**: the BigQuery page lists it but also says a table can't be switched in place from default encryption to CMEK. `bq-default-key-existing-tables` therefore uses `bq cp -f --destination_kms_key` as the answer and offers no `ALTER TABLE` option.
- **Dataflow and CSEK**: the Dataflow CMEK page doesn't mention CSEK; the claim "Dataflow can't read CSEK-encrypted objects" comes from the Cloud Storage CSEK page.
- **MACsec / Interconnect and ALTS scenarios** (`interconnect-macsec`, `external-ip-not-encrypted`) touch networking. The exam guide excludes network design, but these test only the in-transit vs at-rest distinction in 4.4.3. A reviewer may judge them too deep for an associate exam.
- Cloud SQL references use the MySQL pages; `cloudsql-auth-proxy-tls` is set on PostgreSQL. The behavior is the same for both engines.
