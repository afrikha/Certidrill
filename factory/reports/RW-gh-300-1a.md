# RW-gh-300-1a — rewrite of the scenario questions (2026-12-28)

## What changed
- 39 of the 48 questions rewritten (27 single, 12 multi): stem facts, options, explanations. Ids, objectives, types and `status: draft` kept.
- 9 questions left as they were, because their options are plain terms: `address-exposed`, `disclosed-no-owner`, `dose-unit`, `invented-method`, `label-ai-parts`, `named-owner`, `overreliance-term`, `screen-reader-form`, `similar-applicants`.
- Several keys changed because the situation changed. The previous check of the keys doesn't cover the rewritten questions.
- Usual "wise" sentence as a wrong option (16): `are-you-sure`, `review-false-positive`, `debug-with-fictional`, `fairness-test`, `legal-duty`, `reliability-practice`, `agent-sandbox`, `biased-demo-data`, `block-public-matches`, `convention-drift`, `fake-package`, `filter-not-enough`, `firewall-one-host`, `mcp-and-exclusion`, `offensive-terms`, `explain-refusal`.
- Key positions a/b/c/d: 9 each. Difficulty 8 / 29 / 11 (before: 15 / 24 / 9).
- No blind review was run: only the author reread the options without the stems.

## Second answer still close
- `debug-with-fictional`: a rebuilt fictional record is ruled out only by "the error disappears when a value is retyped or replaced".
- `biased-demo-data`: correcting records by hand could work for a small set; the question asks for the cause.
- `mcp-and-exclusion`: either of the two right measures already helps alone; both are asked.
- `explain-refusal`: letting households correct their data is useful, but isn't transparency.

## Doubts for the human reviewer
- `firewall-one-host`: the documentation says that a domain entry covers its subdomains and a URL entry covers one host and path. That a redirect to another host is blocked is deduced from this, not quoted.
- `filter-not-enough`: now about reacting (revert first). The page cited explains the revert, not the priority, which is our judgement.
- `catch-invented-api`: a type checker finds the call only if it checks the function (some skip functions without annotations by default).
- `known-limits-two`: the documentation describes the large pull request limit as missing or less accurate suggestions; the "half of the changes" incident is our example.
- `two-flaws-snippet`: new code, not run. The two flaws match two CodeQL queries for Python (clear-text logging, uncontrolled path).
- `fake-package`: the `csv` module of Python is general knowledge, without a reference on an allowed host.
- `agent-human-gates`: depends on two current defaults of Copilot (workflow approval, Copilot approvals not counted).
- `reduce-overreliance`: training and small pull requests are our advice, as in chapter 11.
