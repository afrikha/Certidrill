# QZ-sap-c03-41-migration-strategies — report

File: `content/sap-c03/quizzes/41-migration-strategies.yaml` (10 questions, EN only). `npx tsx factory/check-quiz.ts sap-c03 41-migration-strategies`: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- DMS "Creating tasks for ongoing replication" (CHAP_Task.CDC), AWS Transform "What is AWS Transform?", MGN "Replication template reference", Prescriptive Guidance "Strangler fig pattern", DMS "Converting database schemas using DMS Schema Conversion", Prescriptive Guidance "About the migration strategies", Transfer Family FAQs.

## Facts taken from the chapter or general knowledge, not re-fetched
- Q5: Elastic Beanstalk worker environments support periodic tasks (cron.yaml); Lambda/EventBridge Scheduler replatform (chapter table).
- Q6: DataSync incremental scheduled transfers with integrity verification (chapter; DataSync page not fetched).
- Q7: MGN support for out-of-vendor-support Windows Server versions (not re-checked; the stem names no version).
- Q9: MGN agentless replication no longer available for new deployments (chapter; MGN agentless page not re-fetched).

## Chapter remarks (not edited)
- Data migration section: "A CDC start point is a timestamp or a native position" — DMS doc adds that PostgreSQL sources do not support a custom CDC start time (native start point only), Db2 needs `StartFromContext`, and several sources (Db2 z/OS, SAP ASE, DocumentDB...) support no native start point. Worth a nuance.
- Bidirectional row of the DMS table: the doc also requires that only one task of the pair be full load + CDC, `BatchApplyEnabled` false with loopback prevention, and DDL filtered in one task. The chapter could add these (Q10 relies on them).
- Mock questions checked for 4.1.x (42 files): no error spotted; quiz avoids their decisions (assessment, discovery tool, MGN launch/replication lag/post-launch, DataSync modes, DTT, DMS reverse fallback, SAP ASE, Babelfish, mainframe, strangler facade/data sync).
