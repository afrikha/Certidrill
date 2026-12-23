In a serverless architecture, the provider runs your code when an event arrives: a request, a file, a message in a queue. You have no server, no fixed address, and no place to install a firewall or an agent. Topic 2.2 still asks for segmentation. This chapter shows where the boundary moves: to the identity of each function, to the source allowed to call it, and to the network path of its outgoing traffic. Examples come from AWS Lambda, Azure Functions and Google Cloud Run; the reasoning applies to any provider.

<!-- section: what-disappears | objectives: 2.2.3 -->
## What the provider takes, what you keep

| Layer | Who secures it | Consequence for the design |
| --- | --- | --- |
| Hardware, operating system, isolation between customers | The provider | No agent on the host, no patching of the system |
| Isolation of the execution environments | The provider | Verify the provider's description; don't rebuild it |
| Code and its libraries | You | Vulnerable code stays vulnerable |
| Identity and rights of each function | You | **The main segmentation tool** |
| Who or what may call the function | You | The second one |
| Network path to private resources | You, if you connect the function to your network | The third one |
| Data, secrets, logs | You | Encrypt, store apart, monitor |

Providers describe strong isolation under the function. Google, for example, separates Cloud Run instances with a boundary enforced by a virtual machine monitor. The provider therefore answers most of the kernel question of chapter 25. The remaining risk is above: a function with a flaw in its code and **too many rights**.

> **Exam trap.** "Serverless, so the provider secures it" is only half true. The provider doesn't know that your thumbnail function should never read the payment table.

<!-- section: function-identity | objectives: 2.2.3 -->
## The function's identity is the segment

On a network, two servers in different segments can't talk. In serverless, two functions are separated when their **identities have different rights**. If the first is compromised, the attacker acts with its identity, and gets what this identity may do, nothing more.

In AWS Lambda, each function has an **execution role** that lists what it may do in other services. In Azure Functions, a **managed identity** plays this part, and it belongs to the function app, which can contain several functions. Microsoft's advice follows from this: credentials stored in the settings of an app give the same rights to all its functions, so functions that don't need them should move to **another app**.

| Grouping | What a flaw in one function exposes | Use it when |
| --- | --- | --- |
| One identity for the whole application | Everything the application can reach | Never, if the stem asks for limited damage |
| One identity per group of functions with the same needs | The needs of the group | Functions really use the same data |
| One identity per function | What this function needs | Sensitive data, input from outside |

A right has two dimensions: the **action** and the **resource**. This extract allows one function to add records to one table. It can't read them, and it knows no other table.

```json
{
  "Effect": "Allow",
  "Action": ["dynamodb:PutItem"],
  "Resource": "arn:aws:dynamodb:eu-west-1:111122223333:table/claims"
}
```

With an identity managed by the platform, there is no password to store for services that accept it. For the others, a **secrets store** holds the password; both AWS and Microsoft recommend it rather than settings or variables of the function.

> **Exam trap.** "All functions use the same role, because they belong to the same application" is the flat network of serverless. Splitting the code into ten functions brings no segmentation if the ten share one identity.

<!-- section: event-sources | objectives: 2.2.3 -->
## Who may call the function

A function has many doors: a web address, a storage service, a queue, a timer, another function. Each door is a flow to authorize.

| Door | Control | What it doesn't do |
| --- | --- | --- |
| **Cloud service that sends an event** | A policy on the function that names the service **and** the exact source, such as one storage bucket of one account | Check the content of the event |
| **Queue or stream that the function reads** | Rights on the queue: who writes, who reads | Prove that a message is honest |
| **Web address of the function** | Authentication by the platform, or an API gateway in front that authenticates | Decide which record the caller may see |
| **Another function** | The right to call, given to the identity of the caller | Filter its parameters, or the data that it returns |

Three rules follow.

**Name the source, not only the service.** "The storage service may call this function" is wide. "This bucket of this account may call it" is a boundary. The account counts: [on AWS](https://docs.aws.amazon.com/lambda/latest/dg/permissions-function-services.html), the identifier of a bucket contains no account number, and another account can take the name of a deleted bucket.

**Count the right to call as a right on the data.** A function that may call another one receives what it returns, even if its own role can't read that data.

**Validate every event.** Microsoft says it plainly: triggers and bindings don't validate data. A file name, a message or a field in a record can carry an injection as well as a web form can. A web application firewall protects the web address. It doesn't see the event that arrives through storage or a queue.

Azure's **access keys** show the difference between a filter and an identity. They make an address harder to call, but the documentation says that only real authentication of the clients secures it.

> **Exam trap.** A web application firewall in front of the API is a correct control for web attacks. It isn't an answer to "a malicious file placed in the bucket triggers the function", because this event never crosses it.

<!-- section: network-path | objectives: 2.2.3 -->
## The network path: outgoing and incoming are two decisions

By default, a Lambda function has access to the public internet, and not to your private resources. Connecting it to your virtual network changes its **outgoing** path:

| Need | Design |
| --- | --- |
| The function reads a private database | Connect it to the virtual network; the rules of the database accept only the segment of the function |
| The function must have no way to the internet | Connect it to a network without internet access |
| The function needs both | Connect it, and give the network a controlled exit. For AWS Lambda, this is a [NAT gateway](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html): a public subnet alone gives no internet access |
| Internal systems call the function without crossing the internet | A **private endpoint** for incoming calls, and [public access disabled](https://learn.microsoft.com/en-us/azure/app-service/overview-private-endpoint), because the two can coexist |

A connection to your network answers "where can the function go?". It doesn't answer "who may call it?". The Azure documentation says so directly: integration with a virtual network concerns outgoing traffic and provides no private incoming access. Incoming access needs its own controls: private endpoint, access restrictions, authentication.

Once connected, a function appears in your network with a segment and security rules like any other resource. Give functions with different needs **different segments and rules**. With one group for all, the database can't tell the billing function from the thumbnail function.

An outgoing filter also reduces theft of data: a compromised function that can reach only the database and the necessary services has fewer ways to send data out. It keeps those it is allowed.

> **Exam trap.** "The function is in our private subnet, so nobody outside can call it" confuses the two directions. A call to the function is authorized by the platform, not by the rules of your subnet.

<!-- section: limits-failures | objectives: 2.2.3 -->
## Limits and failure modes

- **Reuse of the environment.** The platform keeps an environment for later calls of the same function. Files and variables left there survive from one call to the next. Don't keep one user's data for the next one.
- **Runaway scaling.** The platform answers a flood with more copies. The bill or the database behind it may not survive. A **concurrency limit** or a usage quota protects both. Its failure mode: legitimate calls are refused as well. When a queue starts the function, set the maximum [at the event source](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html), so that messages wait in the queue; a lower limit on the function itself can refuse them.
- **Refused rights look like bugs.** A role that is too narrow makes the function fail. Asynchronous events are tried again, then discarded. Send failed events to a separate queue and raise an alert, or business data disappears in silence.
- **Rights grow.** Developers add a wide right "to make it work". Review them with the analysis tools of the provider, and block wildcards in the pipeline (chapter 44).
- **The chain hides the path.** An attack may cross five functions. Without central logs and an identifier for each transaction, nobody sees it whole.
- **Dependence on one provider.** Identities, policies and events aren't portable. In a multicloud design, keep one written model of the flows, and translate it for each cloud (chapter 16).

**Still useful:** a firewall at the exit of the virtual network, web protection in front of the API, scanning of code and libraries. **Not available:** host firewalls and agents that need the operating system.

<!-- section: worked-example | objectives: 2.2.3 -->
## Worked example: insurance claims

An insurer receives photos of damaged cars. Three functions process them.

```text
Function   Triggered by               Needs
Intake     A photo in the bucket      Read the photo, add a record to "claims"
Settle     A message in a queue       Read "claims", write to the private payment database
Notify     A message in a queue       Send mail through a provider on the internet

R1  Only the claims bucket can trigger Intake
R2  A flaw in Intake, which handles files from outside, gives no
    access to the payment database
R3  Settle has no path to the internet
R4  Three developers, no operations team: no servers, no cluster
```

| Option | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| A. The three functions in one private subnet, with one shared role | Not covered | **Fails**: same role, same path | Conflict: Notify needs the internet | Met |
| B. API gateway and web application firewall, one role per function | **Fails**: the bucket's events don't pass there | Met by the roles | **Fails**: default internet access | Met |
| C. One role per function; Intake accepts only this bucket; only Settle connected to the private network, without an exit | Met | Met | Met | Met |
| D. Containers with network policies in a cluster | Possible | Met | Met | **Fails** |

**C** is the answer. In A, the private subnet looks safe, but the shared role gives Intake the rights of Settle. In B, every control is good, and none covers the real door.

**What remains open in C.** Intake still opens hostile photos: validate type and size, and update the image library. It can write false records in "claims", which Settle reads: Settle must check them, and a human approves large payments. Notify can reach the whole internet: filter its exit if the requirement appears.

**Change one requirement.** If claims arrived through a web form, the gateway and firewall of B would be added to C.

<!-- section: decision-table | objectives: 2.2.3 -->
## Requirement to design

| Requirement | Design | Tempting but insufficient |
| --- | --- | --- |
| A stolen function reaches only its own table | One identity per function, limited actions and resources | One private subnet for all |
| Only one storage bucket starts the function | Policy that names this source | Web application firewall |
| The function reads a database without a public address | Connection to the virtual network, rules by segment | Public address with a list of allowed sources |
| Partners call the function over the web | API gateway with authentication | An address that is hard to guess |
| Internal callers only, no internet path | Private endpoint for incoming calls | Outgoing network integration |
| A flood must not overwhelm the database | Concurrency limit, at the event source for a queue | More powerful functions |
| No password in the code | Managed identity, or a secrets store | Variable in the function's settings |

<!-- section: key-points -->
## Key points

- No server and no agent: segmentation rests on identity, event source and network path.
- One identity per function, or per group with the same needs. A shared role is a flat network.
- Authorize the exact source of each event, and validate its content: a web application firewall sees web calls only.
- Outgoing integration with a private network and incoming private access are two separate decisions.
- Plan for reused environments, runaway scaling, and refused events that disappear.
- Containers become the better answer only if the stem needs control of the system and accepts its operation.
