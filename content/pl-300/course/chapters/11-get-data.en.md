Every Power BI model starts with a connection: a connector, credentials, a privacy level, and a decision on whether the data is copied or queried in place. PL-300 describes a source and a constraint ("no more than one hour of latency", "the server changes in production", "reuse the certified model") and asks for the connection, the setting or the storage mode that fits.

<!-- section: data-sources | objectives: 1.1.1 -->
## Identify and connect to a data source

In Power BI Desktop, **Home > Get data** lists the connectors. After the connection window and the credentials, the **Navigator** shows the available tables: **Load** sends them to the model as they are, **Transform Data** opens them in the Power Query Editor first.

Prefer the connector made for the source over a generic one (ODBC, OLE DB): the SQL Server connector offers a better selection experience and supports **query folding**, that is, steps translated into a query that the source runs.

| Source or need | Connector and remarks |
| --- | --- |
| SQL Server, Azure SQL Database | **SQL Server database**: Import or DirectQuery; advanced options for a native SQL statement and a command timeout |
| One local Excel workbook | **Excel workbook**: Import only; choose a table, a sheet or a suggested table |
| Excel file in SharePoint or OneDrive for work | **Web**, with the file path copied from Excel and `?web=1` removed |
| Many files with the same structure | **Folder** or **SharePoint folder**, then **Combine files** |
| Text, CSV, JSON, XML file | The connector of that name: Import only |
| Table on a web page | **Web** |
| OData service | **OData feed**, with the root URL of the service |
| Lakehouse, warehouse or semantic model of the organization | **OneLake catalog** |
| Values typed by hand | **Enter data** |

Three points decide many questions about files:

- **Location.** A file on your own disk can't be read by the Power BI service without a gateway. SharePoint and OneDrive for work are cloud locations: the service reads them directly.
- **Combine files** uses one example file (the first by default) and applies its steps to every file of the folder **and its subfolders**. To exclude files, select **Transform Data** and filter the list by extension or folder path **before** combining.
- **Network path.** Use the fully qualified name of the server, not its short name, or the refresh can fail after publishing.

A **PBIDS** file (`.pbids`) gives colleagues a ready-made connection: they open it, enter their own credentials and choose the tables. It contains **one** data source and no credentials, no table list. Create it from **Data source settings > Export PBIDS**.

> **Exam trap.** The SQL Server connector offers both Import and DirectQuery; Excel, CSV, JSON and folder sources offer **Import only**. An answer that proposes DirectQuery to a CSV file is always wrong.

<!-- section: shared-semantic-model | objectives: 1.1.1 -->
## Connect to a shared semantic model

Instead of importing the same tables again, a report can use a semantic model that is already published. In Power BI Desktop, select **Get data > Power BI semantic models** (the OneLake catalog opens), choose the model, then **Connect**. The result is a **live connection**: the `.pbix` file contains the report, not the data or the model.

| Aspect | Live connection to a shared model |
| --- | --- |
| Permission needed | **Build** on the semantic model. Contributors, Members and Admins of its workspace have it; others receive it directly, through a share or through an app |
| What you can add | Report-level measures and visual calculations |
| What you can't do | Change the tables, columns or relationships of the shared model, or open Power Query |
| Security | The RLS of the shared model applies to the readers |
| Refresh | Managed once, on the shared model |
| Report location | Another workspace than the model is allowed |

Choose it when the requirement mentions a single source of truth, consistent measures, or many reports on the same data. If the model owner changes the model, every connected report reflects the change; if the model is deleted, the reports stop working.

To add your own table or change the structure, select **Make changes to this model**. Power BI Desktop then creates a local model that reaches the shared one through DirectQuery: this is a composite model, no longer a simple live connection.

> **Exam trap.** An analyst sees the report but can't connect Power BI Desktop to its semantic model. The missing item is the **Build** permission on the semantic model, not a higher workspace role: giving the Contributor role would also let the analyst modify the content.

<!-- section: source-settings | objectives: 1.1.2 -->
## Change data source settings and credentials

In Power BI Desktop, open **File > Options and settings > Data source settings** (also **Data source settings** on the Home tab of the Power Query Editor). Two scopes are available: the sources of the **current file**, and the **global permissions** saved on your computer.

| Need | Action |
| --- | --- |
| The file or server moved | **Change Source**, then enter the new path or server |
| Another account or authentication method | **Edit Permissions > Credentials > Edit** |
| Another privacy level | **Edit Permissions > Privacy Level** |
| Forget the saved credentials of a source | **Clear Permissions** |
| Change one query only | The gear icon of the **Source** step, or the Advanced Editor |

Authentication kinds depend on the connector. SQL Server accepts **Windows**, **Database** (user name and password), **Organizational account** and **Service principal**; a public web page uses **Anonymous**. For a URL, you also choose the **level**: the credentials apply to that address and everything below it, so choose a deeper level when two folders of one site need different accounts.

After publishing, the service doesn't use the credentials of your computer. Open the **Settings** of the semantic model:

- **Data source credentials** for cloud sources that Power BI reaches directly.
- **Gateway connection** for sources that need a gateway, such as an on-premises server.
- **Parameters** to change parameter values without republishing.

> **Exam tip.** "The report refreshes in Power BI Desktop but fails in the service" points to the settings of the semantic model: credentials not entered, expired password, or no gateway for an on-premises source.

<!-- section: privacy-levels | objectives: 1.1.2 -->
## Set privacy levels

A privacy level states how far a source is isolated from the others. When a query combines sources, Power Query may send values from one source to the other (query folding); the privacy level decides whether it is allowed to.

| Level | Data of this source can be sent to | Example |
| --- | --- | --- |
| **Private** | No other source, not even another Private one | Salaries, employee reviews |
| **Organizational** | Private and Organizational sources | Intranet SharePoint site |
| **Public** | Any source | Public web page |
| **None** | No setting: for controlled test environments only | Development data |

The **Data Privacy Firewall** enforces these levels. It produces two typical `Formula.Firewall` errors:

| Message | Fix |
| --- | --- |
| "is accessing data sources that have privacy levels which cannot be used together" | Set compatible levels, for example Organizational for both internal sources |
| "references other queries or steps, so it may not directly access a data source" | Rebuild the combination, for example load each source in its own query and merge these queries |

In **Options > Privacy**, for the current file or globally, you can also choose to **ignore the privacy levels**. Combining can become faster, but confidential values can reach another source.

> **Exam trap.** Ignoring privacy levels is a setting of Power BI Desktop: a published semantic model doesn't follow it. A solution "must not expose confidential data" excludes it, and also excludes labeling a confidential source as Public just to remove an error.

<!-- section: storage-modes | objectives: 1.1.3 -->
## Choose between Import, DirectQuery and Direct Lake

| Criterion | Import | DirectQuery | Direct Lake |
| --- | --- | --- | --- |
| Where the data is | Compressed copy in the model | In the source | Delta tables in OneLake, loaded into memory by column on demand |
| Freshness | Last refresh | Latest data at each query | Follows the Delta tables automatically by default |
| Speed of visuals | Fastest | Depends on the source | Comparable to Import |
| Sources | Any connector | Connectors that support it | Fabric items with Delta tables |
| License | Any | Any | Fabric capacity |
| Data preparation | All of Power Query | Only steps that fold into one native query | Upstream, in the lakehouse or warehouse |
| Calculated tables | Yes | No | Limited |

**Import** is the default and the right choice unless a constraint excludes it. Its limits are the size (1 GB per model in shared capacity) and the refresh frequency: 8 scheduled refreshes per day with Pro, 48 with Premium Per User, Premium or a Fabric capacity.

**DirectQuery** fits data that changes too often, is too large to import, or must not be copied. Expect these limits:

- A query can return at most **1 million rows** (a Premium capacity can change the limit) and times out after **4 minutes** in the service.
- Each visual sends at least one query: the source must answer quickly, ideally in less than 5 seconds.
- No automatic date hierarchy; create a date table.
- An on-premises source needs a **standard** gateway: the personal one doesn't support DirectQuery.

**Direct Lake** fits large tables that already exist in a Fabric lakehouse or warehouse. A refresh only updates references to the latest files, so it takes seconds. In Power BI Desktop, choose the item in the OneLake catalog and select the tables; the model is created in a Fabric workspace, not in **My workspace**, and is edited there live. The study guide writes "DirectLake"; Microsoft Learn writes "Direct Lake".

| Scenario | Answer |
| --- | --- |
| 200 MB from Excel and SQL Server, updated every night | Import |
| Order status that must be current to the minute, in Azure SQL Database | DirectQuery |
| Rules forbid any full copy of the data outside the database | DirectQuery |
| 2 billion rows in a Fabric lakehouse, fast visuals, no import window | Direct Lake |
| Many complex Power Query steps that don't fold | Import |

You see the storage mode of a table in **Model view > Properties > Advanced > Storage mode**. A DirectQuery table can also become **Dual**: it then answers from the cache or from the source, depending on the query, which suits dimensions shared by Import and DirectQuery tables.

> **Exam trap.** In a local Power BI Desktop file, you can change a table from DirectQuery to Import, but **not back**. Only web modeling and live editing in Power BI Desktop allow it, because their version history can restore the previous mode. A model that was fully imported can't be switched to DirectQuery either: you add the tables again with a DirectQuery connection. Save a copy of the file before you change the mode.

<!-- section: parameters | objectives: 1.1.4 -->
## Create and modify parameters

A Power Query parameter stores a value that several queries reuse: a server name, a file path, a start date, a threshold. Create it with **Home > Manage Parameters > New Parameter**, or right-click a query that returns a single value and select **Convert to Parameter**.

| Property | Role |
| --- | --- |
| Name, Description | Identify the parameter |
| Required | A value must be provided |
| Type | Text, Decimal Number, Date...; always set it |
| Suggested Values | **Any value**, **List of values** (with a **Default Value**), or **Query** (a query that returns a list) |
| Current Value | The value actually used by the queries |

Use the parameter in a source dialog box or in a filter step. If the choice doesn't appear, enable **View > Parameters > Always allow**. In M, you only write its name:

```text
let
    Source = Sql.Database(ServerName, DatabaseName),
    Orders = Source{[Schema = "Sales", Item = "Orders"]}[Data],
    RecentOrders = Table.SelectRows(Orders, each [OrderDate] >= StartDate)
in
    RecentOrders
```

`ServerName` and `DatabaseName` are Text parameters and `StartDate` is a Date parameter: comparing a date column with a Text parameter would raise an error.

Typical uses:

- **Move from test to production**: change `ServerName` once instead of editing each query.
- **Work on a sample**: a row limit or a start date that you widen before publishing.
- **Custom function**: right-click a query that uses a parameter and select **Create Function**; the parameter becomes the argument, and **Invoke Custom Function** applies it to each row of another table.

After publishing, change the value in the **Settings** of the semantic model, under **Parameters**, then refresh. You can edit parameters in the service, **not create** them, and those of type **Any** or **Binary** can't be edited there.

> **Exam trap.** The suggested list doesn't restrict anything: a user can still type another value. And the **Default Value** isn't the value used: the queries read the **Current Value**. A report reader can't change a parameter with a slicer either, except with dynamic M query parameters, which require DirectQuery tables.

<!-- section: key-points -->
## Key points

- Prefer the dedicated connector; use Folder for many files of the same structure, and filter the list before combining.
- Reuse a published model with a live connection and the Build permission; the shared model can't be changed from the report.
- Data source settings: Change Source for a location, Edit Permissions for credentials and privacy level. In the service, use the settings of the semantic model.
- Private data goes to no other source; Organizational data stays among Private and Organizational sources; Public data can go anywhere.
- Import by default; DirectQuery for current data or data that can't be copied; Direct Lake for large Delta tables in Fabric, with a Fabric capacity.
- DirectQuery to Import is a one-way change in a local Power BI Desktop file.
- Parameters are created in Power BI Desktop, edited in the service, and used through their Current Value.
