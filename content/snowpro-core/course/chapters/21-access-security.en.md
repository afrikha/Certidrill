Three questions decide whether a request succeeds: can this user **connect**, which **roles** are active in the session, and which **privileges** do those roles hold? Most exam scenarios hide the answer in one missing link of that chain.

<!-- section: access-models | objectives: 2.1.1 -->
## Three access control models that work together

| Model | Principle | Where you see it |
| --- | --- | --- |
| **Role-based** (RBAC) | Privileges are granted to roles, and roles to users or to other roles | The normal way to give access |
| **Discretionary** (DAC) | Each object has an owner, which can grant access to it | The owner is **one role**, not a user |
| **User-based** (UBAC) | Privileges are granted directly to a user | Private work and close collaboration on a few objects |

Access that is not granted is denied. There is no super-user: `ACCOUNTADMIN` too sees only what it owns, was granted or inherits. Privileges only add up. No statement grants a "deny" that would subtract from another role.

A privilege granted directly to a user counts **only when the session has all secondary roles active** (`USE SECONDARY ROLES ALL`). `OWNERSHIP` and `CREATE` privileges cannot be granted to users.

To explain a refusal, check in this order: the active roles, what they inherit, the privilege on each level (database, schema, object), then the warehouse.

<!-- section: system-roles | objectives: 2.1.2 -->
## System-defined roles and the hierarchy

A role granted to another role passes its privileges **upward**: the parent inherits from the child.

| Role | Duty |
| --- | --- |
| `ACCOUNTADMIN` | Top of the account. Inherits `SYSADMIN` and `SECURITYADMIN`. Account parameters, billing, resource monitors |
| `SECURITYADMIN` | Holds `MANAGE GRANTS`, so it can change any grant. Inherits `USERADMIN` |
| `USERADMIN` | Creates users and roles |
| `SYSADMIN` | Creates warehouses, databases and other objects |
| `PUBLIC` | Granted automatically to every user and every role |
| `GLOBALORGADMIN` | Manages accounts and usage at organization level, in the organization account |

`ORGADMIN`, the earlier role for organization tasks, is outside the hierarchy and is being phased out. System-defined roles cannot be dropped.

**Custom roles.** Create them with `USERADMIN`, then grant the highest custom role of each branch to `SYSADMIN`:

```sql
USE ROLE USERADMIN;
CREATE ROLE sales_read;      -- access role: privileges on objects
CREATE ROLE sales_analyst;   -- functional role: a job
GRANT ROLE sales_read TO ROLE sales_analyst;
GRANT ROLE sales_analyst TO ROLE SYSADMIN;
GRANT ROLE sales_analyst TO USER lina;
```

The split between **access roles** (privileges) and **functional roles** (jobs) keeps grants readable: when a job changes, you change one role grant.

> **Exam trap.** A custom role that is not attached to `SYSADMIN` creates tables that administrators cannot manage. The fix is to grant that role to `SYSADMIN`, not to work as `ACCOUNTADMIN` every day.

Good practice for `ACCOUNTADMIN`: give it to at least two people, require multifactor authentication for them, never make it a default role, and do not create objects or run scripts with it.

<!-- section: privileges | objectives: 2.1.3 -->
## The chain of privileges, ownership and future grants

To run `SELECT` on one table, the active roles need all four:

```sql
GRANT USAGE  ON WAREHOUSE report_wh            TO ROLE sales_read;
GRANT USAGE  ON DATABASE sales                 TO ROLE sales_read;
GRANT USAGE  ON SCHEMA sales.public            TO ROLE sales_read;
GRANT SELECT ON ALL TABLES IN SCHEMA sales.public    TO ROLE sales_read;
GRANT SELECT ON FUTURE TABLES IN SCHEMA sales.public TO ROLE sales_read;
```

| Warehouse privilege | Allows |
| --- | --- |
| `USAGE` | Run queries on it |
| `OPERATE` | Start, suspend, resume, and abort its queries |
| `MODIFY` | Change its properties, such as the size |
| `MONITOR` | See its queries and usage |

**Ownership.** The role that creates an object owns it. `ALL PRIVILEGES` does not include `OWNERSHIP`. To transfer an object that already has grants, say what happens to them:

```sql
GRANT OWNERSHIP ON TABLE sales.public.orders TO ROLE sales_admin COPY CURRENT GRANTS;
```

`REVOKE CURRENT GRANTS` removes them instead. With neither option, the transfer fails if other roles hold privileges on the object.

**Future grants** apply to objects created **after** the grant; `ON ALL TABLES` covers those that exist now. A complete setup needs both. When future grants for the same object type exist at both levels, the ones on the **schema** win, and the ones on the database are **ignored**.

**Managed access schema** (`CREATE SCHEMA ... WITH MANAGED ACCESS`): object owners can no longer grant access to their objects. Only the schema owner, or a role with `MANAGE GRANTS`, decides. This is the answer to "developers create tables, but must not share them themselves".

| Symptom | Missing piece |
| --- | --- |
| `SELECT` is granted, but the table "does not exist or is not authorized" | `USAGE` on the database or schema |
| The role reads old tables, not the one created today | A future grant |
| The user sees the objects but cannot run a query | `USAGE` on a warehouse |
| An object owner cannot grant access | The schema has managed access |

<!-- section: database-session-roles | objectives: 2.1.4 -->
## Database roles, primary and secondary roles

A **database role** lives inside one database and holds privileges on objects of that database only. It **cannot be activated in a session**: grant it to an account role, which people use.

```sql
CREATE DATABASE ROLE sales.reader;
GRANT USAGE ON SCHEMA sales.public TO DATABASE ROLE sales.reader;
GRANT SELECT ON ALL TABLES IN SCHEMA sales.public TO DATABASE ROLE sales.reader;
GRANT DATABASE ROLE sales.reader TO ROLE sales_analyst;
```

The account role also receives `USAGE` on the database. The reverse is impossible: an account role cannot be granted to a database role. Database roles suit teams that manage their own database, and shares that must offer several levels of access.

A session has one **primary role** and possibly **secondary roles**:

| Action | Roles that count |
| --- | --- |
| Create an object | The **primary role only**, which becomes the owner |
| Everything else (query, insert, use a warehouse) | Primary **and** secondary roles together |

`USE ROLE` changes the primary role. `USE SECONDARY ROLES ALL` activates every other role of the user, and `NONE` turns them off. For users, the default property `DEFAULT_SECONDARY_ROLES` is `('ALL')`. When a connection names no role, the default role of the user applies, and `PUBLIC` if there is none.

> **Exam trap.** A user whose primary role is `analyst` holds `loader` as a secondary role. They can insert into a table with a privilege held by `loader`, but they cannot create a table with the `CREATE TABLE` privilege of `loader`.

<!-- section: users | objectives: 2.2.1 -->
## Person users and service users

| | `TYPE = PERSON` (default) | `TYPE = SERVICE` |
| --- | --- | --- |
| For | A human | An application or pipeline |
| Password | Possible | **Impossible** |
| Multifactor | **Required with a password** | Does not apply |
| Methods | Single sign-on, password with MFA, others | Key pair, OAuth, programmatic access token, workload identity federation |

`LEGACY_SERVICE` lets an old application keep a password during a migration. It is being deprecated, so it is never the target design.

**MFA** methods are a passkey, an authenticator app, or Duo. With single sign-on, the identity provider normally handles MFA; an authentication policy can require the Snowflake factor too. For a user who lost a phone, an administrator opens a short window instead of deleting the account:

```sql
ALTER USER lina SET MINS_TO_BYPASS_MFA = 30;
```

**Password policy.** It is a schema object, applied to the account or to a user, and the user's policy wins. The built-in rules require at least 14 characters with an uppercase letter, a lowercase letter and a digit. After 5 failed attempts, the user is locked for 15 minutes.

<!-- section: authentication | objectives: 2.2.2 -->
## Choosing an authentication method

| Requirement | Answer |
| --- | --- |
| Employees sign in with the company identity provider | **Federated authentication (SSO)**, with SAML 2.0 or OpenID Connect |
| An application acts for a user without seeing the password, and Snowflake issues the token | **Snowflake OAuth** |
| Tokens come from an authorization server you already run | **External OAuth** |
| A pipeline connects without a human | **Key pair** (RSA, 2,048 bits or more), or workload identity federation |
| A workload in a cloud platform must hold **no secret** | **Workload identity federation** |
| A tool only offers a password field | **Programmatic access token** in place of the password |
| Users and roles must be created and disabled from the identity provider | **SCIM**, which is provisioning, not sign-in |

Details that decide close questions:

- **Key pair**: Snowflake stores the public key; the client keeps the private key. A user can have two active keys (`RSA_PUBLIC_KEY` and `RSA_PUBLIC_KEY_2`), so a rotation has no interruption: add the new key, change the client, remove the old key. Snowflake now recommends **named key pairs** (`ALTER USER ... ADD KEY PAIR`), which can be limited to one role and rotated with one command.
- **Programmatic access token**: it expires (15 days by default, 365 at most). By default, a **service** user must be subject to a network policy to create or use one, and the token must be restricted to one role.
- **OAuth** relies on a **security integration**, an account object that stores the configuration.
- **SSO and SCIM** are complementary. SSO checks identity at sign-in; SCIM makes the account exist, then disables it when the person leaves.

> **Exam trap.** "Automatically remove access when an employee leaves the directory" is SCIM. SSO alone does not manage the user object in Snowflake.

<!-- section: network | objectives: 2.2.3 -->
## Restricting where and how clients connect

By default, users can connect from any address. The controls stack:

| Object | Role |
| --- | --- |
| **Network rule** | A list of identifiers of one type: IPv4 ranges, private endpoint identifiers, or host names for egress. Says neither allow nor block |
| **Network policy** | Refers to rules in an allowed list and a blocked list |
| **Authentication policy** | Which methods, clients and MFA settings are accepted |
| **Session policy** | How long an idle session lives |

```sql
CREATE NETWORK RULE sec.net.office
  TYPE = IPV4 MODE = INGRESS VALUE_LIST = ('203.0.113.0/24');
CREATE NETWORK RULE sec.net.guest_wifi
  TYPE = IPV4 MODE = INGRESS VALUE_LIST = ('203.0.113.200');

CREATE NETWORK POLICY office_only
  ALLOWED_NETWORK_RULE_LIST = ('sec.net.office')
  BLOCKED_NETWORK_RULE_LIST = ('sec.net.guest_wifi');

ALTER ACCOUNT SET NETWORK_POLICY = office_only;
```

- A policy has **no effect until it is activated** on the account, a user or a security integration.
- As soon as one IPv4 range is allowed, every other IPv4 address is blocked. No blocked list is needed for that.
- An address in both lists is **blocked**.
- The most specific policy applies alone: security integration, then user, then account.

Network policies control **inbound** traffic. For code that calls **out** to an external address, use an egress network rule inside an **external access integration**.

**Private connectivity** (AWS PrivateLink, Azure Private Link, Google Cloud Private Service Connect) keeps traffic off the public internet and requires **Business Critical** or higher. It does not close the public route: also block public addresses with a network policy.

An **authentication policy** can apply to the account, to all the users of one type (`FOR ALL SERVICE USERS`) or to one user, and the user's policy wins. Before a strict account policy, give one administrator a less strict one, so that an identity provider failure does not lock everyone out.

<!-- section: key-points -->
## Key points

- RBAC grants to roles; DAC gives each object one owner role; grants to a user count only with all secondary roles active.
- `USERADMIN` creates users and roles, `SECURITYADMIN` manages grants, `SYSADMIN` creates objects. Attach custom roles to `SYSADMIN`.
- A query needs `USAGE` on warehouse, database and schema, plus `SELECT` on the table.
- Future grants cover new objects only; those on the schema hide those on the database.
- `CREATE` uses the primary role alone; other actions use primary and secondary roles.
- Service users have no password: key pair, OAuth, token or workload identity. SCIM provisions, SSO authenticates.
- A network policy works only once activated, blocked wins over allowed, and private connectivity needs Business Critical.
