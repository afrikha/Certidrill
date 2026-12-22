# Q-enauto-3c — question report (2026-12-22)

34 standalone questions on objective 3.3.1 in `content/enauto/questions/controller/enauto-3c-*.yaml`, English only, draft.
Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 8 easy, 18 medium, 8 hard. 17 questions have one or two exhibits.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-3c-` and `content:validate`: 0 problem(s).

## Checks

- **Jinja results**: templates, results and the decisive wrong options of the rendering questions were run with Jinja2 3.1.6. `ansible-extra-indent` was also run with `ansible-playbook` (template module, with and without `lstrip_blocks`).
- **Jinja and Ansible pages**: read in full text (Template Designer Documentation, API, template module, filters guide).
- **Catalyst Center**: User Guide 3.1.x and tech note 225714, read with WebFetch, which extracts passages (`curl` gets 403). The quotes were not compared with the original page. Nothing was run on a controller.

## Doubts

- **`dollar-in-hash`**: the guide advises against `$` in Velocity templates because the text after it is treated as a variable. That Jinja leaves it unchanged was checked with Jinja2 only, not in the Catalyst Center editor.
- **`partial-failure`**: the guide says that the rest of the template is not applied and that nothing is rolled back; the exact state on a switch was not observed.
- **`day0-restrictions`**: loops, conditions and ordinary variables in Day-0 templates are deduced from the documented restrictions (no special keywords, no binding).
- **`dd-editor-keywords`**: `clear mac address-table dynamic` and the trustpoint removal are the examples of chapter 33; only the keyword behaviour comes from the guide.
- The title of the Jinja pages contains the version (3.1.x) and will change.

## Beyond chapter 33

Seven questions use documented Jinja features that the chapter doesn't teach: `raw`, `batch` and `slice`, `tojson`, custom filters (`env.filters`), `include` with a list, `loop.depth`, slices of a list. A line on each would help the chapter.

## Avoided

System variables and `include` paths of the Catalyst Center editor, option names of `cisco.catalystcenter`, and the template API (left to the Python and Ansible batches, 3.2.1 and 3.4.1).
