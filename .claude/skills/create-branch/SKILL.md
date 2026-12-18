---
name: create-branch
description: Start work in this repo on a branch from main, named from its issue. Use when asked to start, begin or pick up an issue, or to create a branch.
---

# Create a branch

Branch names follow **Branches** in [CONTRIBUTING.md](../../../CONTRIBUTING.md); this skill adds the steps.

1. **Check the working tree** with `git status --short`. When it has changes, ask whether to bring them along, commit them first, or stash them. Done when the tree is clean or the user has chosen.
2. **Find the issue**: the one the user named (`gh issue view <n> --json number,title,labels,state`), or a matching open one (`gh issue list --search "<keywords>"`). A closed issue: say so and ask before going on. No issue fits: offer to create one with the `create-issue` skill, since every piece of work starts as one; when the user declines, go on without.
3. **Pick the type**, a commit type, from what the work is:

   | Work | Type |
   | --- | --- |
   | something new a reader sees: an example, a section, a visual or content change (`feat`, `design`, `content`) | `feat` |
   | something that was wrong (`bug`) | `fix` |
   | docs only (`documentation`) | `docs` |
   | CI (`ci`), tooling or agent setup (`chore`) | `ci`, `chore` |

   Use `refactor`, `test` or `perf` when the planned work clearly is one. `style` is reserved for formatting-only changes (see **Formatting-only commits**); a visual change is `feat` or `fix`.
4. **Build the name**: `<type>/<issue-number>-<slug>`, or `<type>/<slug>` without an issue. The slug is the key words of the title in lower case, joined by hyphens, filler words (`add`, `the`, `a`, `and`) dropped, at most 40 characters.
5. **Create it from the latest `main`**: `git fetch origin`, check the name is free locally and on `origin`, then
   - with an issue: `gh issue develop <n> --name <name> --checkout`, which links the branch to the issue;
   - without: `git switch --no-track -c <name> origin/main`.
6. **Assign the issue** to mark it started: `gh issue edit <n> --add-assignee @me`.

Finish by naming the branch and its issue.
