An agent spends much of its time carrying data. It takes a sentence and turns it into the arguments of a tool, takes the result of that tool and turns it into the input of the next one. Each passage is a chance to lose a unit, swap a date or invent a missing value. This chapter explains what mapping and transformation mean inside an agent, who should do them, the model or ordinary code, and how to find the step where the data went wrong. Preparing a whole data set for an analysis is another subject (chapter 42).

<!-- section: where-it-happens | objectives: 6.5.1 -->
## Where data changes shape in an agent

A distributor's agent reorders goods. A buyer writes: "Order twelve more boxes of the blue gloves, for Friday." Follow the data:

1. **Text to arguments.** The model extracts a product, a quantity, a unit and a date.
2. **Tool to tool.** The catalogue tool returns a record. Its fields must feed the order tool, which uses other names and other units.
3. **Tool to answer.** The result of the order becomes a sentence for the buyer, or a line in a report.

Two words describe the work:

- **Mapping** says which source field feeds which target field: `item_ref` goes to `product_code`.
- **Transformation** changes the value itself: boxes become pieces, `"4,50"` becomes `4.50`.

Most passages need both. The reference point is the **schema** of the receiving tool: a description of the fields it expects, their types, the permitted values and which ones are required. With MCP, a tool publishes an input schema and may publish an output schema (chapter 64).

<!-- section: worked-example | objectives: 6.5.1 -->
## A mapping, field by field

The catalogue tool returns this record:

```json
{
  "item_ref": "00731",
  "label": "Nitrile gloves, blue",
  "pack": "box of 24",
  "price": "4,50",
  "stock_state": "A",
  "delivery": "02/04/2027"
}
```

The order tool expects this input:

```json
{
  "product_code": "00731",
  "quantity_pieces": 288,
  "unit_price_eur": 4.5,
  "availability": "in_stock",
  "delivery_date": "2027-04-02"
}
```

| Source | Target | What is done | Risk if it is skipped |
| --- | --- | --- | --- |
| `item_ref` | `product_code` | Renamed, kept as text | As a number, 00731 becomes 731: another product, or none |
| Request (12) and `pack` (24) | `quantity_pieces` | 12 × 24 = 288 | 12 pieces ordered instead of 12 boxes |
| `price` | `unit_price_eur` | Text to number, decimal comma to point | Rejected, or read as 450 |
| `stock_state` | `availability` | Code translated with a table: A means in stock | An unknown code refused, or a wrong status |
| `delivery` | `delivery_date` | Day/month/year to year-month-day | 2 April read as 4 February |
| `label` | none | Left out: the target doesn't ask for it | Useless tokens, more data exposed |

Nothing in the record says that the date is written day first, or that the price is per piece in euros. That knowledge comes from the supplier's documentation, and it belongs in the mapping rule. A model that sees only `02/04/2027` can't know: it can only guess.

> **Exam trap.** Two fields with the same name don't always mean the same thing. `total` may include tax in one system and exclude it in the other. Map by meaning, from the descriptions, not by the likeness of the names.

<!-- section: classic-losses | objectives: 6.5.1 -->
## The values that suffer on the way

| Value | What goes wrong | Precaution |
| --- | --- | --- |
| Identifiers, postal codes, phone numbers | Leading zeros lost when treated as numbers. JSON doesn't allow a number with leading zeros | Keep them as text |
| Very long identifiers | Many programs round very large whole numbers | Keep them as text |
| Dates | `03/04` has two readings. JSON has no date type: a date travels as text | One unambiguous format, year first |
| Times | "18:50" without an offset can't be placed in time. 18:50 at UTC−4 is 22:50 in UTC | Always carry the offset |
| Units and currencies | 40 °C and 40 °F are both valid numbers | Unit in the field name or in its own field |
| Missing values | Absent, `null`, empty text and 0 don't mean the same | Decide the meaning; never replace an unknown by 0 |
| Lists | The target takes one address and the source holds three; a tool returns only the first page | State the rule: which one, or one call per item |
| Categories | "P1", "urgent" and "high" in three systems | A translation table, and an error for an unknown value |

The missing value deserves a story. A sensor doesn't answer and its field is `null`. A mapping writes 0. The next step reads a cold room at 0 °C, inside the permitted range, and raises no alert. The honest value was "unknown", and the agent should have said so.

The opposite mistake is typical of a language model. When a required field has no source, the model may fill it with a plausible value: a likely cost center, an invented email address. The call succeeds and the record is false. A required field without a source must lead to a question to the user, a lookup, or a stop.

<!-- section: model-or-code | objectives: 6.5.1 -->
## The model or ordinary code

A language model is good at reading free text. It is less suited to repeating the same exact rule thousands of times, because its output can vary. Share the work accordingly.

| Task | Better done by | Reason |
| --- | --- | --- |
| Find the product, the date and the problem in a customer's email | Model | No fixed form, wording varies |
| Suggest a mapping between two systems, once, for review | Model, then a person | Saves reading; a specialist confirms the meaning |
| Convert cents to euros, Fahrenheit to Celsius | Code | One exact rule, same result each time |
| Translate status codes from a known table | Code | Closed list, an unknown code raises an error |
| Copy a 12-character order number to the next tool | Code | A model that rewrites it can change a character |
| Sort free-text complaints into five categories | Model, with the list imposed | Judgment on the wording; code checks that the category exists |

The usual design is a chain: the model extracts, code converts and checks, the tool receives. Passing large results directly from tool to tool, without making the model rewrite them, also saves tokens (chapter 54) and avoids copying errors. The model then sees only what it needs to decide.

> **Exam tip.** If the case gives a fixed rule and a high volume, the conversion belongs to code. If it gives messages written freely by people, the extraction belongs to the model, with a check behind it.

<!-- section: validation | objectives: 6.5.1 -->
## Checking at each passage

Checks work in layers, and each catches something the previous one can't see.

| Layer | Question | Example of a fault it catches |
| --- | --- | --- |
| Syntax | Is it readable JSON? | A missing bracket, a sentence added before the data |
| Schema | Right fields, types, permitted values? | `"quantity": "twelve"`, a missing required field |
| Business rule | Is the value plausible and consistent? | A delivery date in the past, 28,800 pieces when the usual order is 300 |
| Reference | Does the thing exist? | A product code absent from the catalogue |
| Permission and safety | May this user do this, and is the content harmless? | An amount above the limit, a text field that carries an instruction |

A schema checks the **form**. This order has every field and every type that the tool expects:

```json
{
  "product_code": "00713",
  "quantity_pieces": 288,
  "unit_price_eur": 4.5,
  "availability": "in_stock",
  "delivery_date": "2027-04-02"
}
```

The code is 00713 instead of 00731. Every type is right and the wrong product will arrive. OWASP makes the same point for security: a response that respects its schema can still carry a harmful query or an email designed to leak data.

When a check fails, the agent needs a precise message. "Error 400" teaches nothing. "`delivery_date` must be in the future, received 2026-04-02" lets the model correct its call. Limit the number of attempts, then stop or hand over to a person (chapter 65). What it must not do is remove the check or alter the value until it passes.

> **Exam trap.** "The output is valid JSON, so it can be sent to the database" skips four layers. Valid form says nothing about truth, rights or safety.

<!-- section: find-the-step | objectives: 6.5.1 -->
## Finding the faulty step in a trace

A customer is owed 1,250 euros and the agent asks to refund 125,000. The trace:

```text
step 1  get_invoice(invoice_id="F-2088")
        -> { "customer_id": "C-514", "amount": 125000, "currency": "EUR" }
           (tool documentation: "amount is expressed in cents")
step 2  check_policy(amount=125000)
        -> { "allowed": false, "reason": "above the 2,000 euro limit" }
step 3  request_approval(customer_id="C-514", amount_eur=125000)
        -> pending
```

Go from the end to the beginning, and compare each input with the output it came from.

- Step 1 is correct: 125,000 cents are 1,250 euros.
- Between steps 1 and 2, the number was copied without conversion. The policy tool counts in euros. This is the fault.
- Step 2 answered correctly about a wrong value: 1,250 is below the 2,000 limit.
- Step 3 repeats the error. The person who approves is the last barrier.

No type was wrong, no message was an error, and the model didn't invent anything. The repair is a conversion in code between steps 1 and 2 (125,000 ÷ 100 = 1,250), and a clearer field name, such as `amount_cents`. A more powerful model, or a higher limit in the policy, would leave the cause in place.

Two habits make this search possible: log the input and the output of each step, and keep the source with the value (which tool, which record, what time). Then test the mapping on difficult cases before production: an empty field, an accent, a zero, two products, another currency. When a supplier renames a field or adds a status, the mapping breaks although nobody changed the agent, so an unexpected field or code should raise an alert (chapter 53).

Finally, map only what the next step needs. Sending the whole customer record to a tool that needs a postal code costs tokens and exposes personal data for nothing (chapters 32 and 43).

<!-- section: key-points -->
## Key points

- Mapping: which field feeds which field. Transformation: how the value changes. The receiving tool's schema is the target.
- Map by meaning, not by name. Units, date order and tax are often in the documentation, not in the data.
- Identifiers stay text, dates have one unambiguous format, times carry their offset, amounts carry their unit.
- Absent, `null`, empty and 0 are different. A required field without a source calls for a question or a stop, not a plausible value.
- The model extracts from free text; code applies exact and repeated rules.
- Check in layers: syntax, schema, business rule, reference, permission. A valid schema isn't true or safe content.
- Return a precise error, limit the attempts, then hand over.
- To diagnose, go back through the trace and find the first step whose input no longer matches the previous output.
