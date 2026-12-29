Power BI has a dedicated tool for each analytical question: why a value changed, which members look alike, what drives a metric, where a value should be, and what is abnormal. Exam questions describe the need and the visual already on the page, then ask which feature answers it. The difficulty is rarely the clicks. It is knowing which visual, which data and which storage mode each feature accepts.

<!-- section: analyze-feature | objectives: 3.3.1 -->
## Explain a change with the Analyze feature

The Analyze feature applies machine learning to **one data point** and explains it. Right-click a point in a bar, column or line chart and choose **Analyze**:

| You want to know | Menu entry |
| --- | --- |
| Why this value is higher than the previous one | Analyze > Explain the increase |
| Why this value is lower than the previous one | Analyze > Explain the decrease |
| Which categories behave differently from the overall distribution | Analyze > Find where this distribution is different |

- The comparison is always with the **immediately previous data point**, so the entry isn't available on the first point of the visual.
- Power BI tests the other columns of the model and keeps those whose **relative contribution** changed most, which isn't always the largest absolute change.
- The result opens as a **waterfall chart** by default. You can switch it to a scatter chart, a 100% stacked column chart or a ribbon chart.
- The feature works in reading view and in editing view. Only a user in editing view can select **+** to add the result to the report as a normal visual.

It isn't available in these situations:

| Area | Not supported |
| --- | --- |
| Model | DirectQuery, live connection, models that use row-level or object-level security |
| Axis | Categorical X-axis, unless its sort column is scalar, such as a month number |
| Filters | Top N filters, include/exclude filters, measure filters |
| Measures | Non-numeric measures, "Show value as" calculations |
| Distribution | Reports distributed as an app, embedded reports |

> **Exam trap.** "Explain the increase" doesn't work on a report that consumers open from an app, or on a DirectQuery model. If the scenario mentions either one, choose an AI visual that the author adds to the page and that supports the storage mode.

<!-- section: group-bin-cluster | objectives: 3.3.2 -->
## Grouping, binning and clustering

The three techniques create a **new categorical field** in the model. They differ in who decides the categories.

| Requirement | Technique | Who decides |
| --- | --- | --- |
| Combine 14 small product categories into "Accessories" | Grouping | You pick the members |
| Show the number of customers per 10-year age range | Binning | You set an equal bin size |
| Find customers that look alike by revenue and order count | Clustering | The algorithm finds the similarity |

**Grouping.** Select several points with Ctrl+click, right-click and choose **Group**, or right-click a field in the Data pane and choose **New group**. The new field carries the suffix `(groups)`. **Edit groups** changes the members, and the **Other** group collects everything that you left out.

**Binning.** Right-click a numeric, date or time field, choose **New group** and set the **Bin size**. The new field carries the suffix `(bins)`. Bins also work on a calculated column, but **not on a measure**: a measure has no stored values to split.

**Clustering.** On a scatter chart, select **More options (...) > Automatically find clusters**. Leave **Number of clusters** empty to let Power BI choose, or type a number. The cluster field goes to the legend and to the Data pane, and other visuals can use it. Right-click it and choose **Edit clusters** to change it.

- A scatter chart clusters on **two measures**. To cluster on more than two, use a **table visual** with all the fields.
- The algorithm assigns the members, and you set only the name, the description and the number of clusters. To choose the members yourself, use grouping.

> **Exam trap.** "Equal ranges" points to binning. "Specific products chosen by the business" points to grouping. "Natural segments that nobody has defined yet" points to clustering.

<!-- section: ai-visuals | objectives: 3.3.3 -->
## AI visuals: key influencers, decomposition tree and narrative

| Requirement | Visual |
| --- | --- |
| Rank the factors that make a rating "Low" more likely | Key influencers, **Key influencers** tab |
| Find the combination of factors where the low rating is most frequent | Key influencers, **Top segments** tab |
| Break one measure down by several dimensions, in an order chosen while exploring | Decomposition tree |
| Ask Power BI which dimension to open next | Decomposition tree, AI split |
| Give the page a text summary that follows the slicers | Narrative visual, custom mode |

**Key influencers.** The visual has three wells:

- **Analyze**: the metric to explain. It can be categorical ("Is the rating Low?") or numeric ("What makes the price increase?"). A measure or a summarized column is always analyzed as a continuous value.
- **Explain by**: the candidate factors.
- **Expand by**: extra fields, such as a customer ID, that set the **level of analysis** of a measure without being tested as influencers. The well has no effect when the metric is an unsummarized column.

The visual needs enough data: at least **100 observations** for the selected state and at least **10** for the states it is compared with. It doesn't support DirectQuery, live connections to Analysis Services, or Publish to web.

**Decomposition tree.** Put one measure in **Analyze** and several dimensions in **Explain by**. The reader selects **+** and chooses the next level, in any order. The two AI splits, **High value** and **Low value**, are marked with a light bulb and pick the dimension for the reader. They look for the largest or smallest absolute value or, with the **Relative** analysis type, for the value that stands out most from the others in its column. The author can **lock** the first levels, and readers then can't remove or change them.

**Narrative visual.** It has two modes:

| Mode | Text | After a filter change |
| --- | --- | --- |
| Custom | You write it and insert dynamic values | Updates automatically |
| Copilot | Generated from a prompt; needs a Copilot capacity | The reader must refresh the visual |

> **Exam trap.** Key influencers and the decomposition tree answer different questions. "Which factors influence the metric" is key influencers. "Drill into the total, one dimension after another" is the decomposition tree.

> **Exam tip.** The Q&A visual is being retired, and Microsoft recommends Copilot instead. Don't choose Q&A as the answer to a new requirement.

<!-- section: analytics-pane | objectives: 3.3.4 -->
## Reference lines, error bars and forecasts

Select a visual and open the **Analytics** pane, in Power BI Desktop or in the service. The pane lists only what the visual accepts.

| Feature | What it adds | Main visuals |
| --- | --- | --- |
| Constant line | A fixed target, for example a threshold of 500 | Bar, column, line, area and scatter charts |
| Min, Max, Average, Median, Percentile line | A line **calculated** from the measure, which moves with the filters | Clustered bar and column, line, area and scatter charts |
| Trend line | The general direction over time | Line, area, clustered column, line and clustered column charts, with time data |
| Error bars | The uncertainty around each value | Clustered bar and column, line, line and clustered column charts |
| Forecast | Future values, with a confidence interval | **Line chart only**, with time data |
| Anomalies | Unexpected spikes and dips | **Line chart only**, with time data |

- You can add several lines of the same type, for example the 25th, 50th and 75th percentiles.
- **Percentile** lines need imported data or a live connection to an Analysis Services model or a published semantic model. They aren't available in DirectQuery.
- A waterfall chart accepts only a constant line on the Y-axis. Maps accept no analytics line.

**Error bars** are set in one of two ways. **By field** uses two fields for the upper and lower bounds, either as absolute values or relative to the measure. **By percentage** applies the same percentage to every point. On a line chart, the interval can also appear as a shaded **error band**.

**Forecast** has two settings that questions use: the **forecast length** (how many points or periods to predict) and the **confidence interval** (how wide the shaded area is). A higher confidence level gives a wider area.

| Requirement | Answer |
| --- | --- |
| Compare each month with a fixed target of 500 | Constant line at 500 |
| Compare each store with the average of the visible stores | Average line |
| Predict the next three months of sales | Line chart with a date axis, then Forecast |
| Show a lab measurement with its tolerance of 5% | Error bars, by percentage |

> **Exam trap.** If the forecast option doesn't appear, check the visual first: it must be a **line chart** with a date or time axis. A column chart with the same data offers a trend line, not a forecast.

<!-- section: outliers-anomalies | objectives: 3.3.5 -->
## Detect outliers and anomalies

An **outlier** is a point far from the others, in any kind of data. An **anomaly** is an unexpected value in a **time series**.

**Outliers.** The scatter chart is the best visual for them, because it shows two measures for each member and leaves isolated points visible. To let the reader set the threshold, write a **measure** rather than a calculated column. The column is computed at refresh and ignores slicers, while the measure is evaluated again with every filter. This measure flags stores whose return rate exceeds a value chosen in a slicer:

```text
Outlier Store Returns =
VAR Threshold = SELECTEDVALUE ( 'Return Threshold'[Rate], 0.1 )
RETURN
    IF ( [Return Rate] > Threshold, [Return Rate] )
```

**Anomalies.** On a line chart, turn on **Anomalies** in the Analytics pane. The visual marks the anomalies and shades the **expected range**.

- **Sensitivity**: a higher value detects more anomalies, because even a slight deviation is marked.
- **Explain by**: the fields that Power BI may use to explain an anomaly. If the well is empty, it tests all the fields of the model.
- Select an anomaly to open its possible explanations, ranked by strength. An author can add an explanation to the report.

Anomaly detection needs a time series on the axis and **at least four data points**. It doesn't work with a legend, with several values, or with a secondary axis. It also can't be combined with the forecast, min, max, average, median and percentile lines.

> **Exam trap.** If anomaly detection isn't available on a line chart that shows sales by month and by region, remove the field from the **Legend**. The sensitivity setting isn't the cause.

<!-- section: copilot-model-summary | objectives: 3.3.6 -->
## Summarize the semantic model with Copilot

In the Copilot pane of a report, ask Copilot to **summarize the model**, or choose the matching suggested prompt. The summary helps you understand the data, spot the useful insights and decide what to explore. Use it before you build pages on a model that somebody else created.

| You ask for | What Copilot reads |
| --- | --- |
| A summary of the semantic model | The model: its tables, columns and measures |
| A summary of the report page or report | The visuals on the pages |
| A narrative visual | The content of the report, not the whole model |

Prerequisites that appear in the questions:

- The workspace is on a **paid Fabric capacity (F2 or higher)** or a **Premium capacity (P1 or higher)**. A Pro or PPU license alone isn't enough, and neither is a trial capacity.
- The administrator allows Copilot in the **tenant settings**. Outside the United States and the European Union, a second setting must allow data to be processed outside the region.
- In Power BI Desktop, you need write access to a workspace on such a capacity.

The quality of the answer depends on the model. Clear table and column names, descriptions on measures and hidden technical columns help Copilot as much as they help report authors. Check every generated summary before you share it.

> **Exam trap.** If Copilot is missing for a user who has a Pro license, buying PPU doesn't solve the problem. Move the workspace to a paid F2 or P1 capacity, or higher, and check the tenant setting.

<!-- section: key-points -->
## Key points

- Analyze explains one point against the previous point. It doesn't work on the first point, with DirectQuery, or in reports distributed as an app.
- Grouping = members you choose. Binning = equal ranges on a numeric, date or time field, never on a measure. Clustering = similarity found by the algorithm; use a table visual for more than two measures.
- Key influencers ranks the factors behind a metric; Expand by sets the level of analysis of a measure. The decomposition tree breaks a measure down in any order, with optional AI splits and locked levels.
- Constant line = fixed target. Average, median and percentile lines follow the filters.
- Forecast and anomaly detection exist only on a line chart with a time axis. Anomalies need four points, no legend and a single value.
- Use a measure, not a calculated column, for an outlier threshold that the reader can change.
- A model summary with Copilot needs a paid F2 or P1 capacity, or higher, and the tenant setting.
- References: [Analytics pane](https://learn.microsoft.com/power-bi/transform-model/desktop-analytics-pane), [Key influencers](https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-influencers), [Anomaly detection](https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-anomaly-detection), [Copilot for reports](https://learn.microsoft.com/power-bi/create-reports/copilot-reports-overview).
