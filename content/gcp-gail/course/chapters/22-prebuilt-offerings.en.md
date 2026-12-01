Google's prebuilt gen AI offerings deliver value without building anything: an assistant for individuals, AI inside the productivity apps, an enterprise assistant that searches company data and runs agents, search for websites and apps, and AI for the contact center. The exam gives a user group and a goal and asks which offering fits. Several products were renamed in 2025–2026; the exam guide still uses some older names, shown here next to the current ones.

<!-- section: gemini-app | objectives: 2.2.1 -->
## The Gemini app and Gems

The **Gemini app** (web and mobile) is Google's AI assistant for **individuals**: chat, write, brainstorm, summarize, analyze files and images, generate images and videos, and run **Deep Research** (a multi-step research report on a topic).

**Gemini Advanced**, named in the exam guide, was the paid tier of the app; the brand was retired in 2025. Paid features now come with the **Google AI** plans (Plus, Pro, Ultra), which add higher usage limits, the most capable models, video generation and more.

**Gems** are **custom versions of Gemini** for a repeated task. A user creates a Gem by giving it a name, **instructions** (role, tone, format, steps) and optional **knowledge files**, then reuses it instead of retyping the same long prompt. Gems can be **shared**, and Google provides premade Gems (for example a learning coach).

| Use case | Example Gem |
| --- | --- |
| Consistent writing | A brand-voice editor that rewrites drafts in the company's style |
| Repeated analysis | A contract reviewer that always checks the same clauses |
| Coaching | An interview-practice coach or a learning coach |

Business value: personal productivity, consistent outputs, and no technical skill required.

> **Exam tip.** "Reuse the same instructions and reference files every time without rewriting the prompt" points to a **Gem**. Google is replacing Gems with **skills**: skills rolled out in the Gemini app from October 2026, and in Business and Enterprise accounts skills fully replace Gems no sooner than March 1, 2027. Converted skills keep their names, instructions, knowledge files and sharing settings. The exam guide still uses the term Gems.

<!-- section: gemini-enterprise | objectives: 2.2.2 -->
## Gemini Enterprise

**Gemini Enterprise** is an **intranet search, AI assistant and agentic platform** for an organization's **knowledge workers**. It connects to the company's data and applications and lets employees find information, get answers and run agents from one place.

| Capability | What it does |
| --- | --- |
| **Multimodal enterprise search** | One search interface across documents, emails, tickets and other content, **permissions-aware**: users only see what they are allowed to see |
| **Connectors** | Prebuilt connectors to sources such as Microsoft SharePoint, Confluence, Jira and ServiceNow, plus Google Workspace |
| **Assistant** | Conversational answers grounded in company data, summaries, drafting |
| **Google-made agents** | Deep Research and other agents in the **Agent Gallery** |
| **No-code agents** | Employees build their own agents and workflows with **Workflow Builder** |
| **Custom agents** | Administrators register agents that developers built with the Agent Development Kit and host on Agent Runtime; registering Agent2Agent (A2A) agents is a Preview feature |
| **Gemini Notebook for business** (formerly NotebookLM Enterprise) | An enterprise-ready research and knowledge assistant whose answers stay confined to the sources a user chooses; the exam guide also mentions its API (in Preview) |

Editions include Business (small teams) and Standard, Plus, Frontline and pay-as-you-go for larger organizations. Security relies on single sign-on and user-level access controls.

Business value: less time searching across silos, answers grounded in the company's own knowledge, and agents that automate multi-step work, under central administration.

<!-- section: workspace-with-gemini | objectives: 2.2.3 -->
## Google Workspace with Gemini

The exam guide calls it **Gemini for Google Workspace**; it was an add-on and is now **included in Google Workspace business and enterprise plans** as **Google Workspace with Gemini**. Gemini works **inside the apps** people already use:

| App | Examples |
| --- | --- |
| **Gmail** | Summarize long threads, draft and refine replies |
| **Docs** | Write, rewrite and summarize documents |
| **Sheets** | Organize and analyze data, generate tables and formulas |
| **Slides** | Create slides and images |
| **Meet** | Take notes automatically, summarize meetings, translate captions |
| **Drive** | Summarize and ask questions about files |
| **Vids** | Create videos from a prompt or a document |
| **Chat** | Summarize conversations |

Workspace plans also include the Gemini app and Gemini Notebook. Google commits that Workspace data is **not used to train Gemini models or for ads targeting**, and Gemini only retrieves content the user already has access to.

> **Exam trap.** Gemini in Workspace helps **inside the Workspace apps**. Searching and running agents **across many enterprise systems** (SharePoint, Jira, ServiceNow) is **Gemini Enterprise**.

<!-- section: external-search | objectives: 2.3.1 -->
## Search for customers: Agent Search and Google Search

**Agent Search** on Gemini Enterprise Agent Platform (formerly **Vertex AI Search**) lets an organization build **Google-quality search** into its own websites and applications, for its **customers**:

- **Custom search** over public websites and private data stores (structured data and unstructured documents such as PDF, HTML or Office files).
- **Media search** (videos, news, music); recommendations exist too, but custom recommendations are in Preview. **Healthcare search** over FHIR records is deprecated and won't be available after May 15, 2027: never a correct answer.
- **Generative answers and summaries**, with conversational follow-up questions.
- **Grounding and RAG**: the same search engine retrieves the relevant passages that ground a model's answers.
- Natural language understanding and semantic search out of the box; no ML expertise required.

For retailers, **AI Commerce Search** (formerly Vertex AI Search for Commerce, now part of Gemini Enterprise for Customer Experience) provides search, browse and recommendations tuned for product catalogs.

**Google Search** is the external source for **world data**: **Grounding with Google Search** lets Gemini base its answers on fresh public web information, with sources. Google stores some query data from Grounding with Google Search for up to three days; customers who need zero data retention, such as regulated industries, should consider **Web Grounding for Enterprise**.

| Need | Offering |
| --- | --- |
| Customers search our website, catalog or document library with natural language | **Agent Search** |
| A shopper searches and browses an online store with personalized results | **AI Commerce Search** |
| A model must answer with current public information (news, prices, events) | **Grounding with Google Search** |

<!-- section: customer-engagement | objectives: 2.3.2 -->
## Gemini Enterprise for Customer Experience

The exam guide names **Customer Engagement Suite**; Google now presents these products as **Gemini Enterprise for Customer Experience** (Gemini for CX):

| Exam guide name | Current offering | What it does |
| --- | --- | --- |
| **Conversational Agents** | **Customer Experience Agent Studio** (the evolution of Dialogflow CX) | Build virtual agents (chat and voice) that combine gen AI with deterministic logic, for 24/7 self-service |
| **Agent Assist** | **Agent Assist** | Helps **human** service representatives in real time: suggested responses, knowledge assist, summaries, coaching |
| **Conversational Insights** | **Customer Experience Insights** | Analyzes customer conversations to surface topics, call drivers, KPIs and sentiment |
| **Google Cloud Contact Center as a Service** | **Contact Center AI (CCAI) Platform** | A cloud-native contact center as a service: voice, chat and SMS channels, web and mobile SDKs |

Business value: more inquiries resolved by self-service, shorter handling times, higher customer satisfaction, faster onboarding of representatives, and data-driven improvement of service.

> **Exam trap.** **Gemini Enterprise** serves **employees** (internal knowledge and agents). **Gemini for CX** serves **customers** (support agents, contact center). Agent Assist helps the **human representative**; a virtual agent built in Customer Experience Agent Studio talks **directly to the customer**.

<!-- section: key-points -->
## Key points

- **Gemini app**: assistant for individuals; **Gems** = reusable custom Gemini with instructions and files, being replaced by skills; Gemini Advanced is now the Google AI plans.
- **Gemini Enterprise**: permissions-aware search, assistant and agents across company data for employees; Workflow Builder, Agent Gallery, custom ADK agents, Gemini Notebook for business.
- **Google Workspace with Gemini**: AI inside Gmail, Docs, Sheets, Slides, Meet, Drive, Vids; data not used for training or ads.
- **Agent Search**: Google-quality search in your own sites and apps (healthcare search deprecated, custom recommendations in Preview); **Grounding with Google Search** for world data.
- **Gemini for CX**: Customer Experience Agent Studio (virtual agents), Agent Assist (human representatives), Customer Experience Insights (analytics), CCAI Platform (contact center as a service).
