---
name: release
description: Release everything merged into main to the live site, from the checks to the GitHub release.
disable-model-invocation: true
---

# Release

Ships `main` to `production`, the branch Netlify publishes, following **Releases** in [CONTRIBUTING.md](../../../CONTRIBUTING.md), which owns the convention (title, version, merge method).

Typing `/release` approves every step below, so run them start to finish without asking. Each step ends on a **gate**: when a gate fails, stop there, leave what exists as it is (an open release PR stays open), and report the step, the failing gate and its output.

## 1. Preflight

```sh
git fetch origin --tags
git rev-list --count origin/production..origin/main      # commits to release
git rev-list --no-merges origin/main..origin/production  # commits only on production
gh pr list --base production --state open                # release PRs already open
```

Gate: at least one commit to release, no commits only on production (a fix made there would be lost; it belongs in `main` first), and no open PR into `production`.

## 2. Version and notes

The version is today's date in São Paulo time, with `.2`, `.3`… when that day already has a release:

```sh
version=$(TZ=America/Sao_Paulo date +%Y.%m.%d)
n=2; base=$version
while git rev-parse -q --verify "refs/tags/$version" >/dev/null; do version="$base.$n"; n=$((n+1)); done
```

The release PR's notes list each PR merged into `main` since the last release, from its merge commit (`Merge pull request #N …`, the PR title on the next line):

```sh
git log --first-parent --merges --format='- %b (%s)' origin/production..origin/main \
  | sed -E 's/\(Merge pull request (#[0-9]+) from .*\)$/(\1)/'
```

Gate: a version with no tag yet, and one line per merged PR.

## 3. Release PR

```sh
gh pr create --base production --head main --title "chore: release $version" \
  --label chore --body "<the notes>"
gh pr checks <number> --required --watch --fail-fast
```

Gate: every required check passes.

## 4. Merge

Merge with a merge commit and keep `main`: the command carries no branch-deletion flag.

```sh
gh pr merge <number> --merge
git fetch origin
```

Gate: the PR is merged and `origin/production` is its merge commit.

## 5. GitHub release

```sh
gh release create "$version" --target production --title "$version" --generate-notes
```

Gate: the release exists and its tag points at `origin/production`.

## 6. Live site

Netlify publishes `production` within a few minutes. Wait, then check that https://accessibility-examples.netlify.app answers 200 and still loads GoatCounter, which only production builds include.

Gate: both hold. Report the version, the release URL and the PRs it shipped.
