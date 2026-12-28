Snowflake lets another account query your data where it is, without an export or a file transfer. Exam questions describe who must get the data (a partner, the public, a company without Snowflake, another region) and what they may do with it, then ask for the right mechanism, the right grant or who pays.

<!-- section: shares | objectives: 5.2.1 -->
## Create, grant and consume a share

A **share** is an object of the provider account that contains grants on objects and a list of consumer accounts.

```sql
-- Provider account
CREATE SHARE sales_share;
GRANT USAGE  ON DATABASE crm TO SHARE sales_share;
GRANT USAGE  ON SCHEMA crm.public TO SHARE sales_share;
GRANT SELECT ON VIEW crm.public.partner_sales TO SHARE sales_share;
ALTER SHARE sales_share ADD ACCOUNTS = partnerorg.analytics;

-- Consumer account
CREATE DATABASE partner_sales FROM SHARE providerorg.main.sales_share;
GRANT IMPORTED PRIVILEGES ON DATABASE partner_sales TO ROLE analyst;
```

**Why nothing is copied.** Storage and compute are separate in Snowflake. The share only gives the consumer's warehouses the right to read the provider's micro-partitions, through the metadata of the services layer. As a result:

| Point | Consequence |
| --- | --- |
| Freshness | A row committed by the provider is visible at once to consumers |
| Storage | Paid by the **provider** only |
| Compute | Each **consumer** pays for its own warehouse |
| Access | **Read-only**: no `INSERT`, no object created in the imported database |
| Revocation | Immediate, by removing the account or the grant |

Limits to know:

- A share gives `USAGE` on a **single** database. A secure view in it can read other databases of the account, if each of them receives `REFERENCE_USAGE` to the share **before** the view is granted.
- An object created later isn't shared by itself, even if it replaces an object of the same name: grant it again. Future grants don't work on a share.
- The consumer creates **one** database per share, and can't clone it, replicate it or use Time Travel on it.
- The provider needs `ACCOUNTADMIN` or the `CREATE SHARE` privilege, the consumer `ACCOUNTADMIN` or `IMPORT SHARE`. A role with `CREATE SHARE` owns the share that it creates, but to add consumer accounts it also needs `MANAGE SHARE TARGET` on the account.
- A direct share reaches accounts of the **same region** only.

> **Exam trap.** After `CREATE DATABASE ... FROM SHARE`, only the role that created the database can read it. The other roles need `IMPORTED PRIVILEGES`, not a `SELECT` on each table.

<!-- section: secure-objects | objectives: 5.2.2 -->
## Secure views, secure functions and database roles

Sharing a whole table exposes every column and row. To show only a part, share a **secure view**:

| | Standard view | Secure view |
| --- | --- | --- |
| Definition | Visible to those who can use the view | Visible only to the role that owns it |
| Optimizer | All rewrites allowed, some of which can reveal hidden rows indirectly | Rewrites that could leak data are not used |
| Speed | Better | Can be slower |
| In a share | Refused by default | Accepted |

By default a share takes secure objects only. A share created or altered with `SECURE_OBJECTS_ONLY = FALSE` also accepts standard views, for performance, and the setting can't be reversed. A **secure function** (`CREATE SECURE FUNCTION`) follows the same logic: consumers call it without seeing its code or the tables it reads. Don't make a view secure for simple convenience: you would lose speed for nothing.

**One view for several consumers.** Filter on the account that runs the query, with a mapping table:

```sql
CREATE SECURE VIEW crm.public.partner_sales AS
SELECT s.sold_at, s.product, s.amount
FROM crm.private.sales s
JOIN crm.private.partner_access a ON a.partner_id = s.partner_id
WHERE a.account_locator = CURRENT_ACCOUNT();

ALTER SESSION SET SIMULATED_DATA_SHARING_CONSUMER = xy12345;   -- test as a consumer
```

Don't use `CURRENT_ROLE` or `CURRENT_USER` in a shared view: the provider's roles and users mean nothing in the consumer account.

**Database roles** split one share into parts. The provider creates roles **inside** the database, grants each one some of the objects, then grants the roles to the share:

```sql
CREATE DATABASE ROLE crm.finance;
GRANT USAGE  ON SCHEMA crm.public TO DATABASE ROLE crm.finance;
GRANT SELECT ON VIEW crm.public.invoices TO DATABASE ROLE crm.finance;
GRANT DATABASE ROLE crm.finance TO SHARE sales_share;
-- Consumer: GRANT DATABASE ROLE partner_sales.finance TO ROLE accountants;
```

| Grants made directly to the share | Grants through database roles |
| --- | --- |
| The consumer gives access to **everything** with `IMPORTED PRIVILEGES` | The consumer gives each of its roles only the parts it needs |
| Can include views over several databases | Limited to one database: `REFERENCE_USAGE` can't go to a database role |

> **Exam tip.** "Consumers must give different teams different parts of the same share" points to database roles, not to several shares.

<!-- section: reader-accounts | objectives: 5.2.3 -->
## Reader accounts

A share needs a Snowflake account on the other side. For a partner that has none, the provider creates a **reader account**:

```sql
CREATE MANAGED ACCOUNT partner_reader
  ADMIN_NAME = padmin, ADMIN_PASSWORD = '<password>', TYPE = READER;
```

| Point | Reader account |
| --- | --- |
| Owner | The provider, which creates it, manages it and answers its users' support questions |
| Who pays | The **provider**: storage as usual, and also the credits of the reader's warehouses |
| Data | Only from the provider that created it |
| Not allowed | Load, insert, update, delete or merge data, create a share, a stage or a pipe |
| Edition and region | Same as the provider account |
| Number | 75 per provider by default |

Once it exists, add it to the share like any account. Then sign in to it to create users, a warehouse and the database from the share. Its warehouses have **no credit limit by default**: create a resource monitor in the reader account, with automatic suspension on the warehouses.

> **Exam trap.** With a normal consumer, queries are billed to the consumer. With a reader account, they are billed to the provider. The partner receives no Snowflake invoice at all.

<!-- section: listings | objectives: 5.2.4 -->
## Listings: private, public, organizational

A **listing** presents a share, or a Native App, as a product: title, description, sample queries, terms, and usage statistics for the provider.

| Listing | Who sees it | Where |
| --- | --- | --- |
| Private | Accounts that you name, in any region | In the sharing pages of these accounts |
| Public | Every Snowflake customer | Snowflake Marketplace |
| Organizational | Accounts and roles that you choose in **your own organization** | Internal Marketplace |

| Access | What the consumer gets | Offered |
| --- | --- | --- |
| Free | The full product at once | Privately or on the Marketplace |
| Limited trial | A part of the product, or all of it for 1 to 90 days, then a request for full access | On the Marketplace |
| Paid | The product under a pricing plan: by usage (per query, per month) or a flat fee | Privately or on the Marketplace |

Paid listings are open only to providers and consumers of certain regions, and organizational listings have no pricing plan. Publishing on the Marketplace also requires a provider profile and the acceptance of specific terms.

An existing direct share can be converted to a listing. Compared with a direct share, a listing adds other regions and clouds, public visibility, payment and usage metrics.

<!-- section: other-regions | objectives: 5.2.5 -->
## Reaching other regions and clouds

A share stays in its region, since nothing is copied. To reach a consumer elsewhere, data must be copied **once per region**, never once per consumer.

| | Cross-Cloud Auto-Fulfillment | Replication by hand |
| --- | --- | --- |
| Works with | Listings | Direct shares, and free or trial Marketplace listings |
| Your work | Turn it on for the listing and set a refresh frequency | An account in each region, a replication group with the shares and **every** database that the shared views read, a refresh schedule, then the consumers added to the share there |
| Extra accounts | None: Snowflake manages a secure area in each region | One per region |
| When data is copied | When a consumer in the region gets the listing | At each refresh |
| Billed to the provider | Compute, storage and transfer | Compute, storage and transfer |

Refreshes run at an interval (up to 8 days), on a schedule or on demand. Private listings to another region and paid listings use auto-fulfillment: replication by hand isn't an option for them. A replication group with databases and shares works in all editions.

> **Exam trap.** In another region, consumers see data as fresh as the last refresh. Only sharing within a region is live.

<!-- section: choose-mechanism | objectives: 5.2.6 -->
## Share, listing, clean room or Native App

| Need | Mechanism |
| --- | --- |
| Give two known accounts in the same region live access to some views | Direct share |
| Same need, but in another region or on another cloud | Private listing |
| Publish a dataset for everyone, or sell it | Public listing on the Marketplace, free, trial or paid |
| Let the departments of one company find each other's data | Organizational listing |
| Serve a partner without a Snowflake account | Share and reader account |
| Analyze two companies' data together, without either seeing the other's rows | **Data clean room** |
| Deliver logic as well as data: procedures, functions, a Streamlit interface | **Native App** |

**Clean room.** With a share or a listing, the consumer writes any query on the shared objects. In a Snowflake Data Clean Room, collaborators mainly run approved **templates** on the data offered, and the data provider decides which analyses are allowed. Typical case: a retailer and an advertiser measure how many customers they have in common, without exchanging lists. Three roles share the work: the owner creates the collaboration, data providers bring data, analysis runners run the templates and pay for the analysis. Data providers need the Enterprise edition, while owners and analysis runners can use Standard.

**Native App.** The provider builds an **application package**: a manifest file, a setup script, code and possibly shared data. It publishes the package through a private or Marketplace listing, free or paid. The consumer installs the application in its own account, where the setup script creates the objects, and grants it the privileges it asks for: without them, the application can't read the consumer's tables. The consumer's data stays in the consumer's account. The provider can release versions and patches.

> **Exam tip.** Look for the decisive words. "Same region, known accounts" is a direct share. "Monetize" or "other region" is a listing. "Without exposing rows" is a clean room. "Business logic" or "install" is a Native App.

<!-- section: key-points -->
## Key points

- A share contains grants, not data: live, read-only, storage paid by the provider, compute by the consumer.
- Secure views are the norm in a share. `REFERENCE_USAGE` is for views over several databases.
- Without database roles, the consumer opens the whole share with `IMPORTED PRIVILEGES`.
- Reader account: for a partner without Snowflake. The provider pays for everything, so set a resource monitor.
- Private listing for chosen accounts, public for the Marketplace, organizational for your own company.
- Other regions: auto-fulfillment for a listing, a replication group for a direct share.
- A clean room limits the analyses, a Native App delivers code and data together.
