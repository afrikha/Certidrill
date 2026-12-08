Network automation is software, and the exam expects you to talk about it the way a development team does. This chapter covers four short topics that the exam asks about in scenarios: how a project is organized over time (waterfall, agile, lean), how test-driven development drives the writing of code, why code is split into functions, classes and modules, and what two design patterns, MVC and Observer, bring. Questions are rarely about definitions alone: they describe a team, a constraint or a piece of Python and ask which method, step, structure or pattern fits.

<!-- section: waterfall | objectives: 1.4.1 -->
## Waterfall: one pass through fixed phases

Waterfall runs the project as a sequence of phases, each finished and signed off before the next starts:

1. Requirements: everything the system must do is gathered and documented.
2. Design: architecture and detailed design are produced from the requirements.
3. Implementation: the code is written.
4. Verification: the whole system is tested against the requirements.
5. Deployment, then maintenance.

Its strengths are predictability and documentation: scope, cost and schedule are fixed early, each phase has a clear deliverable, and it suits projects whose requirements are stable and well understood, or that a contract or a regulation requires to be specified up front. Its weaknesses follow from the same design: working software appears only at the end, testing comes late so defects are found late and cost more to fix, and a change of requirements after the design phase means going back up the waterfall.

> **Exam trap.** In waterfall, testing is a **phase after implementation**, and the customer sees the product at the end. An option that says waterfall "delivers working software at the end of each iteration" describes agile, not waterfall.

<!-- section: agile | objectives: 1.4.1 -->
## Agile: short iterations and feedback

Agile delivers the product in small increments, in short time-boxed iterations (often one to four weeks), and adjusts the plan after each one from the feedback of users and stakeholders. The Manifesto for Agile Software Development (2001) states four values, each preferring the left side to the right side:

| Agile values | Over |
| --- | --- |
| Individuals and interactions | Processes and tools |
| Working software | Comprehensive documentation |
| Customer collaboration | Contract negotiation |
| Responding to change | Following a plan |

Agile is a family of methods. The two names you meet most often:

| Method | How it works |
| --- | --- |
| Scrum | Work in Sprints of one month or less. A Product Owner orders the Product Backlog; the Developers pick items in Sprint Planning, meet in a 15-minute Daily Scrum, show the Increment in the Sprint Review and improve the process in the Sprint Retrospective; a Scrum Master coaches the team. |
| Kanban | Continuous flow instead of fixed iterations: work items move across a board (to do, in progress, done), and each column has a work-in-progress (WIP) limit, so new work is pulled only when capacity frees up. |

Requirements are written as small **user stories** ("As a network operator, I want a report of interfaces with errors so that I can fix them before users call"), each one small enough to finish in an iteration, with acceptance criteria. Every iteration ends with tested, potentially shippable software.

<!-- section: lean | objectives: 1.4.1 -->
## Lean: remove waste, deliver value fast

Lean comes from manufacturing (the Toyota Production System) and was adapted to software by Mary and Tom Poppendieck. Its seven principles: eliminate waste, amplify learning, decide as late as possible, deliver as fast as possible, empower the team, build integrity in, and see the whole.

**Waste** is anything that does not add value for the customer: partially done work, extra features nobody asked for, relearning, handoffs between teams, waiting and delays, task switching, and defects. Lean teams map the value stream from request to delivery, limit work in progress, deliver a **minimum viable product** (MVP) first, and improve continuously. Agile and lean overlap: Kanban is the lean tool most agile teams use.

| Requirement in the question | Method |
| --- | --- |
| Requirements fixed and fully known, contract specifies the whole deliverable up front | Waterfall |
| Strict sequential sign-off of each phase, heavy documentation | Waterfall |
| Requirements expected to change, customer wants to see progress every few weeks | Agile |
| Time-boxed sprints, backlog, daily stand-up, retrospective | Agile (Scrum) |
| Reduce waste, limit work in progress, optimize the flow from idea to production | Lean |
| Ship a minimum viable product quickly and learn from real use | Lean (also agile) |

> **Exam tip.** Look for the keyword. "Phases", "sign-off", "sequential" point to waterfall; "iterations", "sprints", "feedback", "changing requirements" to agile; "waste", "value", "flow", "work in progress", "MVP" to lean.

<!-- section: tdd | objectives: 1.3.1 -->
## Test-driven development

In test-driven development (TDD), the test is written **before** the code it tests. Development advances in very short cycles of three steps:

1. **Red**: write a test for one small piece of the requirement. Run it: it must fail, because the code does not exist yet. A failing test proves the test really checks something.
2. **Green**: write the minimum code that makes the test pass, nothing more. Run all the tests.
3. **Refactor**: improve the code (names, duplication, structure) without changing its behaviour; the tests, still green, prove nothing broke.

Then repeat with the next test. Example: a function must turn an interface name into its short form.

```python
# test_naming.py  (step 1: written first, fails because naming.py has no short_name yet)
import unittest
from naming import short_name

class TestShortName(unittest.TestCase):
    def test_gigabit(self):
        self.assertEqual(short_name("GigabitEthernet1/0/1"), "Gi1/0/1")

    def test_unknown_prefix_unchanged(self):
        self.assertEqual(short_name("Vlan10"), "Vlan10")

if __name__ == "__main__":
    unittest.main()
```

```python
# naming.py  (step 2: the minimum code that passes both tests)
PREFIXES = {"GigabitEthernet": "Gi"}

def short_name(name):
    for long, short in PREFIXES.items():
        if name.startswith(long):
            return short + name[len(long):]
    return name
```

The tests run with `python -m unittest` or `python test_naming.py`. Step 3 could, for example, rename the loop variables or move `PREFIXES` to a shared module, with the tests guaranteeing that the behaviour stays the same. The next cycle starts with a new test that fails, for example `TenGigabitEthernet1/1/1` expected as `Te1/1/1`, which returns the name unchanged until a `TenGigabitEthernet` entry is added.

| Benefit of TDD | Why |
| --- | --- |
| Requirements are clarified first | Writing the test forces you to define the expected input and output |
| Fewer defects, found earlier | Every piece of code has a test from the moment it exists |
| Safe refactoring and changes | The test suite catches regressions immediately |
| Simpler design | Only the code needed to pass a test is written; testable code tends to be modular |
| Living documentation | The tests show how the code is meant to be used |

> **Exam trap.** The order is fixed: test first, then the test fails, then code, then refactor. "Write the code, then add tests to cover it" is ordinary unit testing, not TDD. And the first run of a new test is **expected to fail**: a test that passes before the code exists is checking nothing.

<!-- section: code-organization | objectives: 1.5.1 -->
## Functions, classes and modules

A long script that does everything from top to bottom works once, but it is hard to read, test, reuse and change. Code is organized in three levels:

| Unit | What it groups | Main benefits |
| --- | --- | --- |
| Function (a method when it belongs to a class) | A sequence of statements behind a name, with parameters and a return value | Reuse instead of copy-paste (DRY: don't repeat yourself), one place to fix a bug, readability, testable in isolation |
| Class | Data (attributes) and the functions that act on it (methods); each object is an instance | Encapsulation of state, many independent objects from one blueprint, inheritance to extend behaviour, a clean interface that hides details |
| Module (a `.py` file) and package (a directory of modules) | Related functions, classes and constants | Reuse across scripts with `import`, separate namespaces (no name clashes), teams can work on separate files, smaller files are easier to maintain |

```python
# netlib/device.py  -- a module in the package netlib
class Device:
    def __init__(self, hostname, mgmt_ip):
        self.hostname = hostname          # attributes: the object's state
        self.mgmt_ip = mgmt_ip
        self.interfaces = []

    def add_interface(self, name):        # method: behaviour tied to the data
        self.interfaces.append(name)

def build_inventory(rows):                # function: reusable logic
    return [Device(r["hostname"], r["ip"]) for r in rows]

if __name__ == "__main__":
    # runs only when the file is executed directly, not when it is imported
    sw1 = Device("SW1", "10.10.0.11")
    sw1.add_interface("Gi1/0/1")
    print(sw1.hostname, sw1.interfaces)
```

```python
# report.py -- another script reuses the module
from netlib.device import Device, build_inventory

devices = build_inventory([{"hostname": "R1", "ip": "10.10.0.1"}])
print(devices[0].mgmt_ip)                 # 10.10.0.1
```

`__init__` is the constructor, called when an object is created; `self` is the instance. `import` runs a module once and gives access to its names; the test `if __name__ == "__main__":` keeps demo or command-line code from running when the file is imported by another script.

> **Exam tip.** When a question asks for "the benefit" of a function, class or module, pick reuse, readability, maintainability or testability. Performance is not the reason: organizing code into functions does not make it faster.

<!-- section: mvc | objectives: 1.6.1 -->
## The Model-View-Controller pattern

A design pattern is a proven, reusable solution to a recurring design problem. Model-View-Controller (MVC) splits an application with a user interface into three components:

| Component | Responsibility | Example in a network inventory web application |
| --- | --- | --- |
| Model | The data and the business logic; independent of how it is displayed | Device records in a database, the rule that a hostname is unique |
| View | Presentation: renders the model's data for the user | The HTML page listing devices, or a JSON representation |
| Controller | Receives user input, updates the model and selects the view | The handler for "add device" that validates the form, calls the model, then returns the list view |

The flow: the user acts on the view, the controller handles the request and changes the model, and the view is updated from the model.

Advantages: **separation of concerns**, so each part can be changed without rewriting the others (a new view, such as a mobile page or an API, reuses the same model and controller logic); developers can work in parallel on the user interface and the logic; several views can show the same model; and each layer is easier to test. The cost is more components and files than a small script needs.

<!-- section: observer | objectives: 1.6.1 -->
## The Observer pattern

The Observer pattern defines a one-to-many relationship: a **subject** keeps a list of **observers** and notifies all of them when its state changes, without knowing what each observer does.

```python
class InterfaceMonitor:                      # subject
    def __init__(self):
        self._observers = []

    def subscribe(self, observer):
        self._observers.append(observer)

    def unsubscribe(self, observer):
        self._observers.remove(observer)

    def state_changed(self, interface, state):
        for observer in self._observers:     # push the event to every observer
            observer.update(interface, state)

class Logger:                                # observer
    def update(self, interface, state):
        print(f"LOG {interface} is {state}")

class Pager:                                 # observer
    def update(self, interface, state):
        if state == "down":
            print(f"PAGE on-call: {interface} down")

monitor = InterfaceMonitor()
monitor.subscribe(Logger())
monitor.subscribe(Pager())
monitor.state_changed("Gi1/0/24", "down")    # both observers react
```

Advantages: **loose coupling** (the subject only knows that observers have an `update` method), observers can be added or removed at run time without changing the subject, and changes are pushed when they happen instead of every consumer polling for them. The same idea is behind event subscriptions and webhooks: a platform notifies registered receivers when an event occurs. A known drawback: with many observers, the order of notification and the cost of each update are not controlled by the subject.

| Requirement | Pattern |
| --- | --- |
| Separate data, user interface and input handling in a web application | MVC |
| Add a mobile view without changing the business logic | MVC |
| Several components must react automatically when one object changes | Observer |
| Replace periodic polling with notifications pushed to subscribers | Observer |

> **Exam trap.** In MVC the **controller** handles input and the **model** holds data and business rules; the view only displays. In Observer, it is the **subject** that calls the observers, not the observers that repeatedly ask the subject.

<!-- section: key-points -->
## Key points

- Waterfall: sequential phases with sign-off, testing late, suits fixed requirements. Agile: short iterations, working software each iteration, embraces change. Lean: eliminate waste, limit work in progress, deliver value fast (MVP).
- Scrum: Sprints of one month or less, Product Backlog, Daily Scrum, Sprint Review and Retrospective. Kanban: continuous flow with WIP limits.
- TDD: red (write a failing test), green (minimum code to pass), refactor (tests stay green), repeat.
- Functions give reuse and testability, classes bundle state and behaviour, modules and packages give reuse across scripts and separate namespaces.
- MVC separates model (data and logic), view (presentation) and controller (input); Observer lets a subject notify subscribed observers, with loose coupling.
