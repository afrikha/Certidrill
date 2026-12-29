GH-300 checks that you can work with GitHub Copilot every day and explain its limits: choose the right surface, give it useful context, verify what it produces, and apply the settings that protect an organization's code. It isn't a test of a programming language, and you don't need to know how a language model is trained.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 100 minutes of exam time |
| Questions | Not published for this exam; Microsoft says that most of its exams have 40 to 60 |
| Question types | Not published; the exam page says that there may be interactive components |
| Passing score | 700 on a scale of 1 to 1,000. It's a scaled score, not 70 % of the points |
| Wrong answers | No points deducted: always answer |
| Documentation | Closed book: Microsoft Learn can't be opened during GitHub exams |
| Languages | English, Spanish, Brazilian Portuguese, Korean and Japanese |
| Retake | 24 hours after a first failure, then longer waits |
| Renewal | On Microsoft Learn, during the six months before the expiry date shown in your profile |

The skills measured are those of August 7, 2026. The study guide says that most questions cover generally available features, and that a widely used preview feature may still appear.

| Domain | Weight | Chapters |
| --- | --- | --- |
| Responsible use of AI assistance | 15 to 20 % | 11 |
| Copilot features, from the IDE to the organization | 25 to 30 % | 21 to 26 |
| How Copilot handles data and builds suggestions | 10 to 15 % | 31 |
| Writing prompts and supplying context | 10 to 15 % | 41 and 42 |
| Coding, learning and testing faster | 10 to 15 % | 51 and 52 |
| Privacy settings, exclusions and safeguards | 10 to 15 % | 61 |

Our mock exams have 50 to 60 questions of two types: one answer, or several answers when the stem says how many to choose. These two choices are ours, because the official format isn't published.

> **Exam tip.** You can take a break, but the clock keeps running and you can't go back to the questions you have already seen. Answer or review them before you leave.

<!-- section: reading-questions -->
## Reading a question

A typical question gives a person, a surface, a plan and a need in a few sentences. Underline those four elements before you look at the answers, because each one can change the result:

| Element | Why it matters |
| --- | --- |
| Role: developer, repository administrator, organization owner, enterprise owner | Decides who can change the setting |
| Plan: an individual plan, Copilot Business or Copilot Enterprise | Decides whether content exclusion and policies exist, and how data may be used |
| Surface: IDE, Copilot CLI, github.com | A policy or a feature may exist on one surface only |
| Scope: one file, one repository, one organization, everyone | Decides at which level to configure |

Then turn the need into a keyword:

| Words in the question | Think of |
| --- | --- |
| "while typing", "complete this line" | Inline suggestion |
| "the related changes elsewhere in the file" | Next edit suggestions |
| "explain", "compare", "why does this" | Copilot Chat, Ask |
| "several files, run the tests, correct the errors" | Agent mode |
| "in a script", "in a pipeline", "without interaction" | Copilot CLI with `-p` |
| "keep working after the laptop is closed" | Copilot cloud agent, `/delegate` from the CLI |
| "every answer must follow our conventions" | Custom instructions |
| "the same request, run by the whole team" | Prompt file |
| "Copilot must not read these files" | Content exclusion |
| "suggestions that resemble open source code" | The setting for suggestions matching public code |
| "who changed this policy" | Audit log |
| "is this code correct and safe" | A person who reviews, plus tests and scanning |

When two answers would work, choose the one that meets the need with the smallest permission, the narrowest scope and a person who still reviews the result. Be wary of absolute claims such as "guarantees", "never needs review" or "completely prevents": Copilot documentation rarely promises that.

<!-- section: confusing-pairs -->
## Pairs that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Ghost text | Next edit suggestion | Ghost text completes at the cursor; a next edit suggestion predicts another change and its location |
| Agent mode | Copilot cloud agent | Agent mode works in your IDE while you watch; the cloud agent works on GitHub and proposes a pull request |
| Autopilot mode | `/delegate` | Both work alone; autopilot stays on your machine, `/delegate` sends the task to the cloud agent |
| GitHub Copilot CLI (`copilot`) | GitHub CLI (`gh`) | One is an AI agent in the terminal, the other is the command-line client of GitHub |
| Content exclusion | `.gitignore` | Exclusion limits what Copilot uses; `.gitignore` limits what Git tracks |
| Content exclusion | Public code setting | One protects your files as input; the other filters or annotates output |
| Custom instructions | Prompt file | Instructions are added to requests automatically; a prompt file runs when someone calls it |
| Copilot code review | Human approval | By default, Copilot leaves a comment; it doesn't approve the pull request |
| Repository exclusion | Organization exclusion | The first affects everyone who works in that repository; the second follows the users who have a seat from that organization |

<!-- section: old-names -->
## Old names and retired features

Copilot changes quickly, and many articles describe products that no longer exist. Learn the current state:

| You may read | State in December 2026 |
| --- | --- |
| `gh copilot suggest`, `gh copilot explain` | Commands of an extension that stopped working on October 25, 2025. GitHub Copilot CLI replaces it |
| GitHub Spark | Retired in August 2026, although the study guide still names it |
| Copilot coding agent | Copilot cloud agent. Some pages, such as those of the REST API, keep the old name; recent pages also say "Copilot in the cloud" |
| Copilot Edits | An older name for edits across several files. In VS Code, choose Ask, Agent or Plan; agent mode makes this kind of change |
| Premium requests | Replaced by AI credits on June 1, 2026, except on older annual plans |

<!-- section: study-plan -->
## A study plan that works

1. Read chapter 11 first: the habit of verifying output is the right answer in every domain.
2. Set up Copilot in an IDE. Copilot Free is enough for inline suggestions, chat and a first session of Copilot CLI.
3. Read chapters 21 to 26 with the product open. Accept part of a suggestion, switch Copilot off for one language, and run one CLI session in a repository that contains nothing sensitive.
4. For the administration topics, you may not have an organization to practise on. Learn the tables: who configures, at which level, on which surface, and which policy wins.
5. Take a mock exam after each domain and reread the sections linked to your mistakes.
6. Book the exam when three mock exams in a row are at 800 or more on questions you haven't seen before.

<!-- section: key-points -->
## Key points

- 100 minutes, 700 out of 1,000, no penalty for a wrong answer, no documentation during the exam.
- The features domain has the highest weight; responsible use comes next.
- Look for the role, the plan, the surface and the scope before you read the answers.
- Prefer the narrowest scope, the smallest permission and a human review.
- Don't answer with a retired product, even if you find it in an older course.
