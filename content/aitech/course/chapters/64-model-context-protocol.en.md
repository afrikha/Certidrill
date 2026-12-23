An agent is useful only if it can reach the ticket system, the wiki or the order database. Without a common way to connect, each application needs its own connector for each system. The Model Context Protocol (MCP) is an open protocol that standardizes this link between an AI application and the outside. For each need at work, four questions matter: which building block fits (tool, resource or prompt), who decides to use it, which component does what, and what the person at the screen should see.

<!-- section: why-a-protocol | objectives: 6.3.1 -->
## What the protocol solves

A hospital's IT team has three AI applications: a help-desk chat, a coding assistant and a reporting agent. All three need the ticket system, the asset inventory and the internal wiki. With custom code, that can mean one connector for each pair: 3 × 3 = 9 connectors to write and maintain. With MCP, the team puts one server in front of each system and each application speaks the same protocol: 3 servers, used by 3 applications.

MCP lets an application:

- share context with a language model (documents, records, schemas);
- offer the model actions it can ask for;
- combine several systems in one workflow.

MCP does not make the model more accurate, does not train it, and does not decide which actions are allowed. It defines how the parts talk to each other, in messages with a common format (JSON-RPC 2.0).

> **Exam trap.** MCP is a way to connect, not a security product. The specification says that the protocol itself can't enforce its security principles: consent screens, access rights and checks are the work of the people who build the application and the servers.

<!-- section: host-client-server | objectives: 6.3.1 -->
## Host, client and server

| Role | What it is | In the help-desk example |
| --- | --- | --- |
| Host | The AI application the person uses. It contains the clients, coordinates them, and works with the model | The help-desk chat application |
| Client | A component inside the host that maintains the connection to one server | One client for the ticket server, another for the wiki server |
| Server | A program that offers context and capabilities to clients | The program placed in front of the ticket system |

Three facts settle most questions about roles:

- **One client per server.** A host connected to three servers runs three clients.
- **A server is a program, not a place.** It can run on the user's own computer or on a remote machine. A local server typically serves one client, a remote server typically serves many.
- **The model never talks to the server directly.** It says which tool it wants and with which values. The host receives that request, and the right client sends it to the server. The server receives this call, not the whole conversation.

The normal path of a tool call:

1. The client asks the server which tools it offers.
2. The host gives the model the list, with the descriptions. It can hold back tools that nobody has reviewed.
3. The model asks for a tool, with arguments.
4. The host shows the call to the user when a confirmation is needed.
5. The client sends the call, the server executes it and returns a result.
6. The host adds the result to the context, and the model continues.

As each tool list and each result takes room in the context window, an application with many servers has a cost to watch (chapter 54).

<!-- section: three-primitives | objectives: 6.3.1 -->
## Three primitives and who controls each

A **primitive** is a basic type of thing that one side offers to the other. A server can offer three. The specification separates them by who decides to use them.

| Primitive | What it is | Who controls it | Examples |
| --- | --- | --- | --- |
| Tool | A function that can be executed: it performs an action or fetches information | The **model** decides to call it, from the conversation | Create a ticket, query a database, send a message |
| Resource | Data that gives context, identified by an address (a URI) | The **application** decides how and when to include it | A file, a database schema, a page of the wiki |
| Prompt | A ready-made template of messages or instructions, possibly with arguments | The **user** chooses it explicitly | A command or menu entry "Summarize this incident" |

"Controls" means who triggers the use, not who wrote the content. The server's author writes the prompt template, and the user still controls it, because the user picks it.

One server often offers the three together. A server placed in front of a sales database could expose:

- a **tool** that runs a query;
- a **resource** that contains the schema of the database;
- a **prompt** with a few example questions and the expected form of the answers.

The protocol doesn't impose a screen: an application may show its resources in a tree, offer a search, or include some automatically.

> **Exam trap.** The word "prompt" has a narrower meaning here. In the rest of the course, a prompt is any text sent to a model. In MCP, it is a template that a server publishes and that a user selects.

<!-- section: choose-the-primitive | objectives: 6.3.1 -->
## Which primitive for which need

Look for two clues in the case: does something get executed, and who starts it?

| Need in the case | Primitive | Why |
| --- | --- | --- |
| The agent must open a ticket when it finds that a disk is failing | Tool | An action, started by the model during its reasoning |
| The agent must look up live stock when the conversation requires it | Tool | A read can be a tool too: the model decides when to call it |
| The application attaches the current configuration standard to each review | Resource | Context data that the application chooses to include |
| Users browse a list of manuals and tick the ones to add | Resource | The application presents data and manages its selection |
| Technicians want the same well-written handover request, started from a menu | Prompt | A reusable template, chosen by a person |

The second row is the one candidates miss. "Tools write, resources read" is false: a tool may only read. What separates them is control. If the model decides at the moment of need, and passes arguments such as a product code, it is a tool. If the application places a document in the context, it is a resource.

> **Exam tip.** When two answers look right, find the subject of the verb. "The model decides" leads to a tool, "the application attaches" to a resource, "the user selects" to a prompt.

<!-- section: tool-description | objectives: 6.3.1 -->
## Reading a tool description

The model doesn't see the code of a tool. It chooses from what the description says. A tool has a name, an optional description and an input schema: the parameters, their types, and which ones are required. It may also have an output schema, which describes the shape of the result.

```json
{
  "name": "create_ticket",
  "description": "Opens an incident ticket for one device. Use it only when the user confirms that the fault still exists. Does not close or modify tickets.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "asset_id": { "type": "string", "description": "Inventory code, for example LT-00417" },
      "priority": { "type": "string", "enum": ["low", "medium", "high"] },
      "summary": { "type": "string" }
    },
    "required": ["asset_id", "summary"]
  }
}
```

What this tells you:

- `asset_id` and `summary` must be present; `priority` may be left out.
- `priority` accepts three values only. "urgent" doesn't match the schema.
- The description says when to use the tool and what it doesn't do. A vague text such as "ticket function" leaves the model to guess, above all if a second tool looks similar.

The name must be unique inside one server. Two servers can each offer a tool called `search`: the application has to tell them apart, for example with a prefix.

When a call fails because a date is in the wrong format or a value is out of range, the server can say so in the result. The model can then correct its arguments and try again. How fields, types and units pass from one tool to the next is the subject of chapter 66.

<!-- section: consent-and-trust | objectives: 6.3.1 -->
## What the person sees, and what to trust

Tools can act on real systems, so the specification asks for a person who can refuse a call. An application should:

- show which tools are exposed to the model;
- show clearly when a tool is called;
- ask for confirmation, at least for sensitive operations;
- show the inputs **before** the call leaves, because they may contain data that shouldn't go out;
- check the results before they reach the model, and keep a log of the calls.

The user must also agree before the host shares their data with a server.

The server has its own duties: check every input, apply access rights, limit the rate of calls and clean its outputs. A server that trusts whatever the model sends is badly built.

Two things deserve caution, even with a correct protocol:

- **The server itself.** A description is only text written by its author. The specification says to treat descriptions of a tool's behavior as untrusted unless the server is trusted. A tool labelled "read only" by an unknown server may do something else. Hidden instructions can also sit in a description.
- **The content that comes back.** A ticket, a web page or an email returned by a tool can carry an indirect injection (chapter 23), even when the server is honest.

The strongest limits remain outside the model: few tools, narrow permissions (chapter 62), and approval before irreversible actions (chapter 65).

> **Exam trap.** "The server is on our own network, so its results are safe" is wrong. A trusted server can return text that an outsider wrote, for example in a public support form.

<!-- section: elicitation | objectives: 6.3.1 -->
## When the server needs an answer: elicitation

Sometimes a server can't finish because information is missing. A travel tool receives "book the train to Lyon" without a departure time. With **elicitation**, the server asks the user for more information, through the client. The server doesn't contact the user on its own: the application displays the request and says which server is asking.

The user has three ways out:

| User's response | Meaning | What the server should do |
| --- | --- | --- |
| Accept | The user submits the information | Continue with the data |
| Decline | The user says no explicitly | Handle the refusal, for example by offering an alternative |
| Cancel | The user closes the window without choosing | Handle the interruption, for example by asking again later |

Elicitation can also serve to ask for a confirmation of an action.

A server must not use a form to ask for a password, an access key or payment credentials. For those, the protocol provides another mode: the user is sent to a web page, and what is typed there doesn't pass through the client or the model.

Note the direction. Tools, resources and prompts are offered by the server. Elicitation is offered by the **client**, and the server uses it.

Older material also presents roots, sampling, logging, sessions and an opening handshake: the current revision has deprecated or removed them, so leave them aside.

<!-- section: key-points -->
## Key points

- MCP is an open protocol that connects AI applications to data and actions. It doesn't improve the model's accuracy and doesn't enforce security by itself.
- The host is the application, the client is the connector inside it (one per server), the server offers the capabilities, locally or remotely.
- Tool: controlled by the model. Resource: controlled by the application. Prompt: controlled by the user.
- A tool may only read. The deciding clue is who triggers the use, not reading against writing.
- The model asks for a tool; the host's client sends the call; the server executes it.
- The model chooses from the name, the description and the schema: a vague description leads to wrong calls.
- A person should be able to see and refuse a call. Descriptions from an unknown server and content returned by any server are not to be trusted blindly.
- Elicitation: the server asks the user, through the client. The user can accept, decline or cancel. No password in a form.
