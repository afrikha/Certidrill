# QZ-gcp-cdl-31-ai-ml-concepts — report

File: `content/gcp-cdl/quizzes/31-ai-ml-concepts.yaml` (10 questions, en + fr; 8 single, 2 multi at positions 7 and 9). Check: `npx tsx factory/check-quiz.ts gcp-cdl 31-ai-ml-concepts` → 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (Q1, Q10), 3.1.2 (Q3), 3.1.3 (Q4, Q9), 3.1.4 (Q5, Q8), 3.1.5 (Q2, Q7), 3.1.6 (Q6). The mock bank (about 50 questions on 3.1.x) already covers each single term, dimension and benefit. The quiz therefore tests combinations and traps it doesn't use: classifying four projects at once, two dimensions failing together with the others ruled out, two benefits matched to two goals, ML as a poor fit (few examples, rare decision), and the customer's own responsible AI duties when it builds on Google's models.

## Facts checked (WebFetch, 2026-12-01)
- What is Machine Learning? (cloud.google.com/learn): ML is a subset of AI that learns from data without being explicitly programmed.
- Understand the problem (developers.google.com): prefer a non-ML solution when it works; the more relevant examples, the better the model. The page shows spam / not spam as a predictive example.
- Auto data quality overview: the product is now **Knowledge Catalog** (formerly Dataplex Universal Catalog, renamed 2026-04-10). Its dimensions are Freshness, Volume, Completeness, Validity, Consistency, Accuracy and Uniqueness. Accuracy is defined as "truthfully represents real-world entities".
- What is agentic AI?: agents set goals, plan, use tools and act in other systems; Google describes agentic AI as a subset of generative AI that executes actions.
- AI Hypercomputer overview: an integrated supercomputing system made of TPUs, GPUs, networking and storage, with flexible consumption options, for training and serving.
- BigQuery embeddings and vector search: semantic search in BigQuery, and answers generated with Gemini inside BigQuery.
- What is Gemini Enterprise?: prebuilt agents (Agent Gallery), and search across SharePoint, Jira and Confluence for employees.
- Responsible AI (Agent Platform docs): developers must perform safety testing appropriate to their use case, consider risks specific to their users and business context, and keep meaningful human supervision where individual rights are at stake. The cloud.google.com/responsible-ai page says nothing about the customer's own responsibility, so Q6 cites both pages.

## Doubts and chapter remarks
- Data quality: the exam guide and the chapter say "timeliness", and Knowledge Catalog names that dimension "Freshness". It also adds "Volume". Suggestion: add a note "(Freshness in Knowledge Catalog)" to the chapter table. The bank question `gcpcdl-3b-dq-knowledge-catalog` uses the current name, so it is fine.
- BI vs data analytics: the Google page "What is Business Intelligence (BI)?" says BI helps understand "what happened, why it happened…". This is broader than the chapter's line "BI describes what happened and is happening". Q10 relies on the chapter's distinction (recurring dashboard = BI, an analyst investigating a cause = data analytics). Its answer is still the only defensible one, because no option classifies both projects as BI. The chapter could say that the two overlap.
- Q5 (classification): the ML page doesn't use the word "classification". The term comes from the chapter's list of use cases, and the developers page shows spam / not spam as an example.
- The chapter's 3.1.2 section could mention Google's own framing, "agentic AI is a subset of generative AI that executes actions", next to "generative AI answers a prompt; an agent completes a task". There is no contradiction.
- No mock-exam question was found to be wrong.
