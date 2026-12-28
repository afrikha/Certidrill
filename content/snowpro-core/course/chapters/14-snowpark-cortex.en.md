Snowflake lets you bring programs, models and assistants to the data instead of exporting the data to them. The exam rarely asks you to write this code. It describes a need and asks which feature answers it, where the code runs, and which privilege or cost comes with it.

<!-- section: snowpark | objectives: 1.4.1 -->
## Snowpark: DataFrames that become SQL

**Snowpark** is a set of client libraries for **Python, Java and Scala**. Your program manipulates a **DataFrame**, and the library translates the operations into SQL that a virtual warehouse executes. The rows stay in Snowflake until you ask for them.

```python
from snowflake.snowpark.functions import col

orders = session.table("sales.public.orders")
big = orders.filter(col("amount") > 1000).select("order_id", "amount")  # nothing runs yet
big.write.save_as_table("sales.public.big_orders")                       # the query runs here
```

Evaluation is **lazy**:

| Kind of call | Examples | Effect |
| --- | --- | --- |
| Transformation | `select`, `filter`, `join` | Extends the query definition. Nothing is sent |
| Action | `collect`, `count`, `show`, `save_as_table` | Sends the SQL and waits for the result |

`collect` brings the rows back to the client, and `show` prints only 10 rows by default. To process a large table, finish with a write to a table, not with `collect`.

Your own functions can be registered as UDFs or stored procedures. Their code is uploaded and runs on the server side, next to the data. A procedure registered from Snowpark is **temporary** by default. A permanent one needs `is_permanent=True` and a stage location for the code.

Unlike a Spark cluster with a connector, there is no second cluster to run. When a step such as model training needs a lot of memory on one node, use a **Snowpark-optimized warehouse**: by default it offers 16 times the memory per node of a standard one.

> **Exam trap.** A script that chains five transformations and shows no query in the history is not broken. No action has been called yet.

<!-- section: application-runtimes | objectives: 1.4.2 -->
## Where application code runs

| Need | Choice |
| --- | --- |
| An interactive data app in Python for colleagues, without a web server to manage | **Streamlit in Snowflake** |
| Exploration, data science and scheduled notebooks, in Python and SQL | **Notebooks in Workspaces** |
| Any language or an existing container image, a long-running API, GPU processing | **Snowpark Container Services** |

**Streamlit in Snowflake.** The app is an object in a schema, so you share it with grants to roles. It runs by default with the **owner's rights**: a viewer sees what the owner role can read, without needing access to the tables. Two runtimes exist:

- the **warehouse runtime** starts a personal instance for each viewer, and takes its packages from Conda (`environment.yml`);
- the **container runtime** runs one shared server on a compute pool node, and installs packages from PyPI.

In both cases, the SQL queries of the app run on a warehouse.

**Notebooks in Workspaces.** They are compatible with Jupyter and run in a prebuilt container on a CPU or GPU **compute pool**, through a notebook service that belongs to one user. Workspaces can be connected to a Git repository, and notebooks can be scheduled. They replace legacy notebooks.

**Snowpark Container Services** runs OCI images. Its objects are:

| Object | Role |
| --- | --- |
| Image repository | Stores the images inside the account |
| Compute pool | The machines: a machine type, a minimum and a maximum number of nodes |
| Service (`CREATE SERVICE`) | Long-running containers, restarted when they stop |
| Job service (`EXECUTE JOB SERVICE`) | Containers that end when the work is done |
| Service function | Calls the service from a SQL query |

A YAML specification describes the containers. The cost comes from the compute pool, not from a warehouse: an idle pool is billed until it suspends itself, after one hour by default (`AUTO_SUSPEND_SECS`). A container that has to call an outside address needs an **external access integration**.

<!-- section: ai-functions | objectives: 1.4.3 -->
## Cortex AI Functions: pick by need

**Cortex AI Functions** call language models from SQL (or Python), row by row or across rows. Snowflake hosts the models: no API key to manage.

| Stated need | Function |
| --- | --- |
| Free generation from a prompt, over text or images | `AI_COMPLETE` |
| Put each row in one of the categories **you** list | `AI_CLASSIFY` |
| Keep the rows that match a condition in plain language, in `WHERE` or `JOIN ... ON` | `AI_FILTER` |
| Answer one question over **many rows** | `AI_AGG` |
| Summarize many rows together | `AI_SUMMARIZE_AGG` |
| Summarize one text | `AI_SUMMARIZE` |
| Pull **named fields** out of a text or a file (invoice number, date) | `AI_EXTRACT` |
| Get the **whole text** or layout of a document | `AI_PARSE_DOCUMENT` |
| Turn a recording into text | `AI_TRANSCRIBE` |
| Measure sentiment, translate | `AI_SENTIMENT`, `AI_TRANSLATE` |
| Remove personal data from a text | `AI_REDACT` |
| Vectors, and closeness between two inputs | `AI_EMBED`, `AI_SIMILARITY` |

```sql
SELECT ticket_id,
       AI_CLASSIFY(body, ['billing', 'delivery', 'defect']) AS topic,
       AI_SENTIMENT(body) AS mood
FROM support.public.tickets
WHERE AI_FILTER(PROMPT('The customer asks for a refund: {0}', body));
```

Three details separate close answers:

- `AI_PARSE_DOCUMENT` works in `OCR` mode by default (text only). `LAYOUT` mode returns Markdown that keeps tables and headings, which suits retrieval.
- Files are read from a stage. `TO_FILE` turns a staged file into an argument for functions that accept files.
- By default, a row that fails returns `NULL` and the query goes on.

AI Functions are designed for throughput over tables. An application that needs a quick answer for one user calls the Cortex REST API instead. You will still meet the older `SNOWFLAKE.CORTEX.COMPLETE` style of name: the `AI_` functions replace it.

<!-- section: search-analyst | objectives: 1.4.4 -->
## Cortex Search or Cortex Analyst

The data decides. Is the answer **written in a text**, or must it be **computed from tables**?

| | Cortex Search | Cortex Analyst |
| --- | --- | --- |
| Data | Text: manuals, tickets, contracts | Structured tables |
| Method | Hybrid search, vectors plus keywords | Generates SQL from a question |
| You prepare | A search service over a query | A **semantic view** |
| Returns | The most relevant passages | SQL, whose result answers the question |
| Typical question | "What does the warranty say about water damage?" | "What was the margin by region last quarter?" |

```sql
CREATE CORTEX SEARCH SERVICE support.public.manual_search
  ON chunk_text
  ATTRIBUTES product, language
  WAREHOUSE = search_wh
  TARGET_LAG = '1 day'
AS (SELECT chunk_text, product, language FROM support.public.manual_chunks);
```

`ON` names the text to search, `ATTRIBUTES` the columns usable as filters, and `TARGET_LAG` how far the index may be behind its source. Split long documents into chunks first (512 tokens at most is the recommendation). A search service is the retrieval part of a **RAG** application: the passages found are handed to a model as context. It also has a serving cost, based on the volume indexed, that runs **even when nobody searches**, unless you set `AUTO_SUSPEND` on the service.

A search service works with its **owner's rights**. A person who may use it can find passages that a row access policy would hide from them in the source table. If each group must see only its own documents, build one service per group, or filter in the application.

A **semantic view** is a schema object that gives business meaning to tables: logical tables, relationships, dimensions, facts, metrics and verified queries. It is how Cortex Analyst learns that "margin" means a specific formula. The generated SQL runs on your warehouse, under the access rules of the role, so masking and row access policies still apply. Older YAML model files on a stage remain supported.

> **Exam trap.** Embedding a sales table in a vector index does not answer "total sales by month". Similarity search finds passages; it does not add up rows.

<!-- section: agents | objectives: 1.4.5 -->
## Agents, CoWork and CoCo

A **Cortex Agent** handles a question that needs several steps or several sources. It plans, calls tools, checks the results, and continues or answers. Its tools include semantic views (through Cortex Analyst), Cortex Search services, code execution, and your own procedures and functions. An agent is a schema object, and conversation threads keep the context.

| Product | For whom | What it does |
| --- | --- | --- |
| **Cortex Agents** | Teams that build an assistant | The configurable engine, called by REST or SQL |
| **Snowflake CoWork** (earlier name: Snowflake Intelligence) | **Business users** | A ready-made conversational application that queries data through agents and draws charts |
| **CoCo** (earlier name: Cortex Code) | **Developers, data engineers, administrators** | A coding assistant in Snowsight, on the desktop and in a command line: writes and explains SQL, notebooks and pipelines |

> **Exam tip.** Single source, documents: Cortex Search. Single source, tables: Cortex Analyst. Both in one conversation: a Cortex Agent.

<!-- section: machine-learning | objectives: 1.4.6 -->
## ML Functions or Snowflake ML

**ML Functions** give predictions from SQL to analysts with no machine learning skills. Snowflake chooses and trains the model.

| ML Function | Question it answers |
| --- | --- |
| Forecasting | What will the next values of this time series be? |
| Anomaly detection | Which points of the series are unusual? |
| Classification | Which class does this row belong to? |
| Top Insights | Which segments explain a change in a metric? |

```sql
CREATE SNOWFLAKE.ML.FORECAST daily_forecast(
  INPUT_DATA => TABLE(sales_by_day),
  TIMESTAMP_COLNAME => 'day',
  TARGET_COLNAME => 'amount');

SELECT * FROM TABLE(daily_forecast!FORECAST(FORECASTING_PERIODS => 14));
```

**Snowflake ML** is for data scientists who build **their own** models:

| Need | Component |
| --- | --- |
| Version models, keep their metrics, deploy them for inference | **Model Registry** |
| Reuse the same features in training and inference, kept fresh | **Feature Store** |
| Train with open-source libraries on CPU or GPU | Notebooks on the container runtime, ML Jobs |
| Watch drift in production | ML observability |

The registry accepts models trained inside or **outside** Snowflake. Registered models are schema objects, governed by grants, and run on a warehouse or in Snowpark Container Services.

> **Exam trap.** Models created by ML Functions do not appear in the Model Registry. They are objects of their own type.

Do not confuse the two classifications: `AI_CLASSIFY` sorts text or images with a language model and needs no training; the ML classification function learns from your labeled rows.

<!-- section: ai-controls | objectives: 1.4.7 -->
## Access, regions and consumption

A role needs **two things** to call an AI Function:

1. the account privilege `USE AI FUNCTIONS` (or the narrower `USE AI FUNCTION` for a single function);
2. a database role of the `SNOWFLAKE` database: `CORTEX_USER`, which opens the Cortex features widely, or `AI_FUNCTIONS_USER`, limited to scalar AI Functions.

By default, `USE AI FUNCTIONS` and `CORTEX_USER` are both granted to `PUBLIC`, so **everyone can use AI Functions**. To limit them to one team, revoke, then grant:

```sql
USE ROLE ACCOUNTADMIN;
REVOKE USE AI FUNCTIONS ON ACCOUNT FROM ROLE PUBLIC;
REVOKE DATABASE ROLE SNOWFLAKE.CORTEX_USER FROM ROLE PUBLIC;

GRANT USE AI FUNCTIONS ON ACCOUNT TO ROLE ai_analysts;
GRANT DATABASE ROLE SNOWFLAKE.CORTEX_USER TO ROLE ai_analysts;
```

Services and agents add ordinary object privileges, such as `USAGE` on a search service. Application roles in the `SNOWFLAKE` database can also limit which models a role may call.

**Cross-region inference** lets a request be processed in another region when a model is not available in yours. The parameter `CORTEX_ENABLED_CROSS_REGION` is set for the whole **account**, by `ACCOUNTADMIN` only. Its values go from `DISABLED` to a geography such as `AWS_EU` or to `ANY_REGION`. Stored data does not move: the prompt and the response travel and are not kept in the other region. When residency rules apply, set the value explicitly, because the default is not the same for every organization.

**Consumption** is measured mainly in tokens:

- generation counts input **and** output tokens; embeddings count input only; `AI_PARSE_DOCUMENT` counts pages;
- the warehouse that runs the query is billed as well. A larger one does not speed up AI Functions: stay at `MEDIUM` or below;
- `AI_COUNT_TOKENS` estimates a call before you run it on a full table;
- `SNOWFLAKE.ACCOUNT_USAGE` holds the history, for example in `CORTEX_AI_FUNCTIONS_USAGE_HISTORY`;
- **resource monitors do not cover AI services**. Use a budget (see the chapter on cost).

<!-- section: key-points -->
## Key points

- Snowpark transformations are lazy; an action such as `collect`, `count` or `save_as_table` sends the SQL.
- Data app: Streamlit in Snowflake. Exploration: notebooks. Any image, language or long-running service: Snowpark Container Services.
- Categories you define: `AI_CLASSIFY`. Fields from a document: `AI_EXTRACT`. Full document text: `AI_PARSE_DOCUMENT`. One answer over many rows: `AI_AGG`.
- Text retrieval: Cortex Search. Questions on tables: Cortex Analyst with a semantic view. Both: a Cortex Agent.
- CoWork is for business users, CoCo for people who write code or administer the platform.
- ML Functions need SQL only; Model Registry and Feature Store serve custom models.
- An AI Function requires an account privilege **and** a `SNOWFLAKE` database role, both open to `PUBLIC` by default. Cross-region inference is an account parameter reserved for `ACCOUNTADMIN`.
