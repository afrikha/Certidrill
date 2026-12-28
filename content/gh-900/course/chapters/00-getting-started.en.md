GitHub Foundations (GH-900) checks that you know what Git and GitHub do, and that you can pick the right feature for a need. It is meant for everyone who uses GitHub, developers or not: you won't write a workflow or resolve a difficult Git problem, but you must tell close features apart.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 100 minutes |
| Questions | Not published for this exam; Microsoft, which publishes its study guide, says that most of its exams have 40 to 60 |
| Passing score | 700 on a scale of 1 to 1,000; it is a scaled score, not 70 % of the questions |
| Wrong answers | No points deducted: always answer |
| Documentation | Closed book: Microsoft Learn can't be opened during GitHub exams |
| Languages | English, Spanish, Portuguese (Brazil), Korean, Japanese |
| Renewal | None required |
| Level | Beginner |

The outline in force dates from January 2026. Its seven domains don't weigh the same (the titles below are ours):

| Domain | Weight |
| --- | --- |
| Git and GitHub essentials | 25 to 30 % |
| Creating and looking after repositories | 10 to 15 % |
| Collaborating on changes and ideas | 10 to 15 % |
| Automation, Copilot and cloud editors | 10 to 15 % |
| Planning and tracking work | 5 to 10 % |
| Accounts, access and administration | 10 to 15 % |
| Open source and the GitHub community | 5 to 10 % |

Question types aren't announced in advance. Our mock exams use 50 to 60 questions with one answer or several answers; a question with several answers says how many to choose, and each correct choice usually gives a point.

Most questions cover features that are generally available. A preview feature can appear if it is widely used.

> **Exam tip.** If the exam isn't offered in your preferred language, you can ask for 30 extra minutes.

<!-- section: reading-questions -->
## Reading a question

Most questions state a need in one or two sentences, then ask which feature fits or what happens next. Turn the sentence into a keyword:

| Words in the question | Think of |
| --- | --- |
| "work without affecting the main branch" | Branch |
| "propose a change and get it reviewed" | Pull request |
| "report a bug", "track a task" | Issue |
| "open-ended conversation", "ask the community" | Discussion |
| "the right people are asked to review automatically" | CODEOWNERS file |
| "how to report a vulnerability" | SECURITY.md file |
| "start new projects with the same structure" | Template repository |
| "contribute without write access" | Fork, then pull request |
| "run something when an event occurs" | GitHub Actions workflow |
| "group work towards a date" | Milestone |
| "visible to the whole enterprise, not to the public" | Internal visibility |
| "the company creates and controls the accounts" | Enterprise Managed Users |
| "edit in the browser, no terminal needed" | github.dev editor |
| "run and test code in the cloud" | Codespace |

Then look for the detail that decides: the **plan** (is the repository private on GitHub Free?), the **branch** (does the pull request target the default branch?), the **role** (read, triage, write, maintain, admin) and the **visibility**.

> **Exam trap.** Words such as "always", "only" and "private" deserve a second look. A secret gist isn't private, and a closing keyword doesn't always close the issue.

<!-- section: confusing-pairs -->
## Features that are easy to confuse

| Don't confuse | With | Difference |
| --- | --- | --- |
| Git | GitHub | Git records versions on your computer; GitHub hosts Git repositories and adds collaboration |
| `git fetch` | `git pull` | Fetch downloads only; pull downloads and merges |
| Fork | Template | A fork keeps the history and its link with the original; a repository created from a template starts a new history |
| Fork | Clone | A fork is a new repository on GitHub; a clone is a copy on your computer |
| Issue | Discussion | An issue tracks work to do; a discussion is an open conversation |
| Assignee | Reviewer | The assignee is responsible for the work; the reviewer checks a pull request |
| Label | Milestone | A label classifies; a milestone groups items towards a goal or date |
| Watch | Star | Watching a repository sends notifications; starring saves it and shows appreciation |
| Secret gist | Private repository | Anyone with the address can open a secret gist |
| Wiki | GitHub Pages | A wiki follows the visibility of its repository; a Pages site is a website, normally public |
| github.dev | Codespaces | github.dev is a light editor without a terminal; a codespace is a full machine in the cloud |
| Agent mode | Copilot cloud agent | Agent mode works in your editor while you follow it; the cloud agent works in the background and hands you a pull request |
| Copilot Business | Copilot Enterprise | Both give central control; Enterprise requires GitHub Enterprise Cloud and includes more credits |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order. The first domain is worth more than a quarter of the exam: give it the time it deserves.
2. Create a free personal account and a practice repository. Write a README, open an issue, create a branch, open a pull request that closes the issue, merge it and delete the branch. This single exercise covers a large part of the exam.
3. Explore the menus of a public project you like: Issues, Pull requests, Discussions, Actions, Insights.
4. After each domain, take a mock exam and reread the sections linked to your mistakes.
5. Book the exam when three mock exams in a row are at 800 or more on questions you haven't seen before.

> **Exam tip.** GitHub changes faster than exams do. When a menu has a new name, reason from what the feature is for: that is what the questions test.
