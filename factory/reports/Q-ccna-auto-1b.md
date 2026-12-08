# Q-ccna-auto-1b — report

62 questions in `content/ccna-auto/questions/software/`, prefix `ccnaauto-1b-`, English only, all `status: draft`.

- Per objective: 1.4.1 = 21, 1.5.1 = 21, 1.6.1 = 20.
- Types: single 46, multi 10 (one "Choose three."), dragdrop 4, ordering 2. All or nothing, no NOTE sentence.
- Difficulty: easy 19, medium 31, hard 12.
- Exhibits (```` ```text ```` blocks, Python code included, as the task asks): 21 questions.
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-1b-` gives 62 files, 0 problem(s). `npm run -s content:validate -- --cert ccna-auto --prefix ccnaauto-1b-` gives 0 problem(s) and 34 warnings, all about reference hosts (see below).
- I ran every Python exhibit whose output decides the answer (class vs instance list, instance state, Observer trace, import-once, `from … import` NameError) in a scratch folder. The outputs match the answer keys.

## References and hosts (main doubt)

- **developer.cisco.com answers 404** to both curl and WebFetch. This includes the DevNet "Network Automation Delivery Model / Development process" page that search results list for agile, Scrum, Kanban and waterfall. No DevNet page could be used.
- Cisco pages that I fetched and used: the white paper "Agile Product Development at Cisco: Collaborative, Customer-Centered Software Development" (PDF, www.cisco.com; its metadata title is only `agile_product_development`, so I used the document heading as the title), and "How Cisco IT Uses Agile Development with Distributed Teams and Complex Projects". Both cover waterfall vs agile, sprints, the hybrid model and TDD. Neither covers Scrum roles and events, Kanban or lean.
- Python tutorial pages (docs.python.org, accepted): "4. More Control Flow Tools", "6. Modules", "9. Classes" for 1.5.1.
- **Paths that are not accepted:** no accepted host covers Scrum roles and events, Kanban, MVC or Observer, so I used Microsoft Learn pages that I fetched: `/en-us/devops/plan/what-is-agile`, `/what-is-scrum`, `/what-is-kanban`, `/en-us/aspnet/core/mvc/overview` ("Overview of ASP.NET Core MVC") and `/en-us/dotnet/standard/events/observer-design-pattern` ("Observer design pattern"). `learn.microsoft.com` is limited by `docsPaths` in `lib/vendors.ts`, so `content:validate` warns on these 34 references. BRIEF-CISCO says to report such a host rather than switch to another source. **Request:** add `/en-us/devops/plan/`, `/en-us/aspnet/core/mvc/` and `/en-us/dotnet/standard/events/` to the cisco `docsPaths` for learn.microsoft.com, or point me to a Cisco page for MVC and Observer.
- **Lean:** no accepted host defines lean software development (eliminate waste, the kinds of waste, MVP, deciding as late as possible). The course chapter's report (C-ccna-auto-1, doubt 3) has the same gap. `ccnaauto-1b-ln-waste` and `ccnaauto-1b-ln-practices` cite "What is Kanban?" (Toyota origin, WIP limits, pull model, flow). The waste and MVP wording rests on the widely published Poppendieck principles and has not been checked on an accepted host.
- `ccnaauto-1b-ag-user-story`: the reference ("What is Agile?") covers the definition of done but does not use the term "acceptance criteria".

## Other notes

- Scrum sprint length: the Microsoft page says "typically one-to-four weeks". The course chapter (Scrum Guide) says "one month or less". No question depends on the exact maximum.
- `ccnaauto-1b-pkg-init`: the distractor about `__main__.py` (it runs with `python -m` and does not make a directory a regular package) is standard Python behaviour, but the fetched tutorial page does not state it.
- `ccnaauto-1b-obs-definition` uses Singleton and Factory Method (real design patterns outside the exam topics) as distractors.
- Two questions ask the candidate to evaluate an AI assistant's recommendation (`ag-ai-recommendation`, `cl-ai-refactor`), and two more are close to that style (`mvc-overkill`, `obs-notify-order`).
