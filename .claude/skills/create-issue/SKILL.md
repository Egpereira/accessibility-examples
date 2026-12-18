---
name: create-issue
description: Create a GitHub issue in this repo. Use when asked to create, file or draft an issue, or when work comes up that should be tracked rather than done now.
---

# Create an issue

The issue structure (title, summary, acceptance criteria, references, label, milestone) is in **Issues** in [CONTRIBUTING.md](../../../CONTRIBUTING.md); this skill adds the steps.

1. **Look for duplicates**: `gh issue list --state all --search "<keywords>"`. When an open issue already covers the work, propose editing it instead. Done when there is no duplicate or the user has chosen.
2. **Pick the label and milestone**: the label from CONTRIBUTING.md's list, plus `accessibility` when the work removes a barrier; the milestone from `gh api repos/{owner}/{repo}/milestones --jq '.[].title'`, or none for the backlog.
3. **Draft it.** A new example follows the **New example** form instead ([.github/ISSUE_TEMPLATE/new-example.yml](../../../.github/ISSUE_TEMPLATE/new-example.yml)): one `### <label>` section per field, in order, with the `content` label. Every acceptance criterion is checkable by looking at the result; rewrite any that isn't.
4. **Show the draft** (title, label, milestone, body) and wait. Done when the user approves or edits it. When the user already asked for this exact issue in this conversation, as a follow-up they agreed to, that request is the approval.
5. **Create it**: `gh issue create --title … --body-file … --label … [--milestone …]`.

Finish with the issue URL.
