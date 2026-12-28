Infrastructure as code means describing servers, networks, databases and accounts in files, then letting a tool create and change them. Terraform is one of these tools: it reads a description of the result you want and works out the operations. Questions on this topic are conceptual. They ask you to recognize a declarative approach, to match a benefit with a team's problem, or to say why one tool can cover several platforms.

<!-- section: what-is-iac | objectives: 1.1.1 -->
## What infrastructure as code is

With **manual provisioning**, a person clicks through a console. The result depends on that person's memory, nobody can review the change beforehand, and building a second identical environment means starting again.

With **infrastructure as code (IaC)**, the desired infrastructure is written in files. A tool reads them and calls the platforms' APIs. The files become the reference for what should exist.

A script that calls a cloud's command line is already code, but it isn't the same approach:

| Approach | You write | Second run, nothing changed | Changing one setting |
| --- | --- | --- | --- |
| Console | Nothing, or a procedure document | You check by eye | You find the screen again |
| Imperative script | The steps, in order | May fail or create duplicates, unless you coded every check | You write the steps that go from the old value to the new one |
| Declarative configuration (Terraform) | The final result | No change to make | You edit the value; the tool finds the steps |

**Imperative** (or procedural) means describing *how* to get there. **Declarative** means describing *what* must exist at the end. Terraform is declarative:

```text
resource "aws_instance" "web" {
  count         = 3
  ami           = var.image_id
  instance_type = "t3.micro"
}
```

This block doesn't say "create three servers". It says "three servers of this kind must exist". What Terraform does depends on what it already manages:

| Already managed by this block | What the plan proposes |
| --- | --- |
| 0 servers | Create 3 |
| 2 servers | Create 1 |
| 3 identical servers | Nothing |
| 5 servers | Destroy 2 |

Running the same configuration again without any difference changes nothing. This property is called **idempotence**. It supposes that the described result stays the same: an argument set with `timestamp()` has a new value at each run, so every plan contains a change.

> **Exam trap.** The order of the blocks in the files doesn't set the order of the operations. Terraform builds a graph from the references between resources, handles dependencies first, and works in parallel on resources that don't depend on each other. An option that says "Terraform runs the blocks from top to bottom" is wrong.

<!-- section: how-terraform-does-it | objectives: 1.1.1, 1.1.3 -->
## How Terraform applies the idea

Three elements work together:

- the **configuration**: `.tf` files, written in the Terraform language, that describe the wanted result;
- the **state**: Terraform's record of the objects it manages, which links each block to a real object;
- the **providers**: plugins that translate resources into API calls for one platform.

The workflow has three stages. You **write** the configuration, you **plan** to see which objects would be created, changed or destroyed, and you **apply** after approval. Chapter 31 covers this cycle in detail.

Terraform follows an **immutable** approach to infrastructure: when a setting can't be changed in place, the object is replaced with a new one instead of being modified step by step. This limits the small differences that accumulate on servers modified for years.

| Task | Is it Terraform's role? |
| --- | --- |
| Create a network, servers, a load balancer and DNS records | Yes |
| Create a repository, a monitoring dashboard or a SaaS account setting | Yes, if a provider exists for the service |
| Create a Kubernetes cluster, then objects inside it | Yes, with the cloud's provider and the Kubernetes provider |
| Compile an application and run its unit tests | No, that belongs to a build tool; the pipeline can then call Terraform |
| Correct a manual change the second it happens, by itself | No, Terraform sees the difference at the next plan and acts when a run is applied |

<!-- section: benefits | objectives: 1.1.2 -->
## What teams gain

Once the infrastructure is text, the habits of software development apply to it. Exam questions usually give a problem and ask for the benefit that solves it, or the reverse.

| Team's problem | Benefit of IaC | How it works in practice |
| --- | --- | --- |
| "Nobody knows who opened this port, or why" | Versioning and history | Files in Git: author, date, reason, earlier versions |
| "A mistake reached production without anyone seeing it" | Review before the change | A pull request with the plan output |
| "Test and production are never the same" | Repeatability | The same configuration with different variable values |
| "Every team rewrites the same network" | Reuse | A module shared through a registry |
| "Building an environment takes a week" | Speed and automation | A pipeline runs the plan and the apply |
| "Test environments stay on all weekend" | Disposable environments | Create on demand, destroy after use |
| "The documentation is out of date" | Self-description | The files say what should exist |
| "We must rebuild after a disaster" | Fast reconstruction | Apply the configuration in another region or account |

Take a retail company that opens a second country. Its first environment was built by hand over two years. With a configuration under version control, the team copies nothing: it calls the same modules with another region and other sizes, reviews the plan and applies it. If the result is wrong, it corrects the file, and both countries can receive the correction.

Know the limits too, because distractors exaggerate the benefits:

- **IaC doesn't remove errors.** A wrong value is deployed just as fast as a right one. Review and validation reduce the risk.
- **IaC doesn't make infrastructure free or cheaper by itself.** It makes it easier to remove what isn't used.
- **Going back to an earlier commit isn't an instant undo.** You restore the earlier files, then plan and apply again. Data lost with a destroyed database doesn't come back.
- **Existing objects aren't adopted automatically.** Terraform ignores what it didn't create until you import it (chapter 71).
- **Version control holds the configuration, not the state.** The state can contain secrets and belongs in a suitable backend (chapters 21 and 61).

> **Exam trap.** Version control isn't built into Terraform. Terraform reads files in a directory and works without Git. Versioning and review come from the fact that the infrastructure is described in text files that you store in a version control system.

<!-- section: multi-cloud | objectives: 1.1.3 -->
## One workflow for several platforms

The Terraform program itself knows nothing about AWS, Azure or a DNS service. Each platform is handled by a provider, and thousands of them are listed in the Terraform Registry. They cover public clouds, on-premises virtualization, Kubernetes, network equipment, code hosting, monitoring and many SaaS products. If an API has no provider, you can write one.

The consequences are frequent exam answers:

- **One language and one workflow.** Init, plan and apply are the same whatever the platform.
- **Several platforms in one configuration.** A single plan can cover several providers.
- **Dependencies between platforms.** The output of one provider can feed another, and Terraform orders the operations.

```text
resource "azurerm_public_ip" "shop" {
  name                = "shop-ip"
  resource_group_name = var.resource_group
  location            = "westeurope"
  allocation_method   = "Static"
}

resource "aws_route53_record" "shop" {
  zone_id = var.zone_id
  name    = "shop"
  type    = "A"
  ttl     = 300
  records = [azurerm_public_ip.shop.ip_address]
}
```

The DNS record, on AWS, refers to an address created on Azure. Terraform therefore creates the address first, without any instruction from you.

Spreading an application over several clouds can improve its tolerance to the failure of one vendor. It also adds complexity when each cloud has its own tool; using one tool for all of them reduces that complexity.

> **Exam trap.** "One workflow" doesn't mean "one portable configuration". An `aws_instance` can't be deployed on Azure by changing the provider: each platform has its own resource types and arguments. What stays the same is the language, the commands and the way of working.

| Statement | True or false |
| --- | --- |
| Terraform can manage on-premises resources | True, through a provider for the platform |
| Terraform can manage resources that aren't servers or networks | True: DNS records, repositories, SaaS settings |
| A configuration can use only one provider | False |
| Terraform converts AWS resources into Azure resources | False |
| Terraform needs an agent installed on every server it creates | False: it calls the platforms' APIs |

<!-- section: editions | objectives: 1.1.3 -->
## Where Terraform runs

The same configuration language is used in three offerings. Chapter 81 covers the last two; for now, recognize the names.

| Name | What it is |
| --- | --- |
| Terraform Community Edition | The command-line program that you install and run on a computer or in a pipeline |
| HCP Terraform | HashiCorp's hosted service: remote runs, shared state, private registry, permissions and policies |
| Terraform Enterprise | The self-hosted distribution of the same application, for organizations that need a private instance |

HCP Terraform isn't required to use Terraform. A single person can work with the command line and a local state file. A team usually wants shared state, consistent runs and access control, which HCP Terraform provides.

<!-- section: key-points -->
## Key points

- Infrastructure as code describes infrastructure in files that a tool applies through APIs.
- Terraform is declarative: you describe the final result, and it computes the operations and their order from the dependencies.
- Applying an unchanged configuration to unchanged infrastructure does nothing.
- The main benefits are versioning, review, repeatability, reuse and automation. They come from storing the infrastructure as text.
- IaC doesn't prevent every mistake, doesn't adopt existing objects by itself and doesn't restore lost data.
- Providers let one workflow cover several clouds, on-premises platforms and SaaS products, even in one configuration.
- Resource types remain specific to each platform: the workflow is portable, the configuration isn't.
