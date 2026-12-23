#!/usr/bin/env bash
#
# Release flow for telekom/scale.
#
#   1. yarn force-version on main  -> version commit + vX tag, pushed to telekom/scale
#      (the tag starts release.yml: zips + GitHub release)
#   2. fast-forward `release` to main and push it
#      (starts publish.yml: npm publish + Storybook deploy)
#
# Usage: scripts/release.sh [--dry-run] [--yes] [--remote <name>]
#
#   --dry-run       run all checks and print the plan. Change nothing (only fetches).
#   --yes           do not ask for confirmation
#   --remote NAME   remote that points to github.com/telekom/scale
#                   (default: found by URL; env RELEASE_REMOTE also works)

set -euo pipefail

DRY_RUN=0
ASSUME_YES=0
REMOTE="${RELEASE_REMOTE:-}"
MAIN_BRANCH=main
RELEASE_BRANCH=release
REPO_RE='github\.com[:/]telekom/scale(\.git)?/?$'

red()    { printf '\033[1;31m%s\033[0m\n' "$*" >&2; }
green()  { printf '\033[1;32m%s\033[0m\n' "$*"; }
yellow() { printf '\033[1;33m%s\033[0m\n' "$*"; }
step()   { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }
die()    { red "ERROR: $*"; exit 1; }

# A blocking problem. A real run stops. A dry run records it and goes on,
# so one dry run shows every problem.
PROBLEMS=0
problem() {
  if [ "$DRY_RUN" -eq 1 ]; then red "PROBLEM: $*"; PROBLEMS=$((PROBLEMS + 1)); else die "$*"; fi
}

# Print the command. Run it only when this is not a dry run.
run() {
  printf '    $ %s\n' "$*"
  if [ "$DRY_RUN" -eq 0 ]; then "$@"; fi
}

while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) DRY_RUN=1 ;;
    --yes|-y)  ASSUME_YES=1 ;;
    --remote)  shift; REMOTE="${1:-}"; [ -n "$REMOTE" ] || die "--remote needs a name" ;;
    -h|--help) sed -n '2,15p' "$0"; exit 0 ;;
    *)         die "unknown argument: $1" ;;
  esac
  shift
done

# On Windows, a bare `bash` can be WSL. There, git on /mnt/c is very slow and
# the script seems stuck. Use Git Bash instead.
if grep -qi microsoft /proc/version 2>/dev/null; then
  die "this is WSL bash. Run with Git Bash: & 'C:\\Program Files\\Git\\bin\\bash.exe' scripts/release.sh"
fi

cd "$(git rev-parse --show-toplevel)"
[ "$DRY_RUN" -eq 1 ] && yellow "DRY RUN: no commit, tag, merge or push will happen."

# ---------------------------------------------------------------- remote
step "Find the telekom/scale remote"
if [ -z "$REMOTE" ]; then
  REMOTE=$(git remote -v | awk '$3=="(push)" && $2 ~ /github\.com[:\/]telekom\/scale/ {print $1; exit}')
fi
[ -n "$REMOTE" ] || die "no remote points to github.com/telekom/scale. Use --remote <name>."
REMOTE_URL=$(git remote get-url --push "$REMOTE")
echo "$REMOTE_URL" | grep -Eq "$REPO_RE" \
  || die "remote '$REMOTE' ($REMOTE_URL) is not github.com/telekom/scale"
echo "remote: $REMOTE ($REMOTE_URL)"

# ---------------------------------------------------------------- checks
step "Check the local state"
[ -x node_modules/.bin/lerna ] || problem "lerna is not installed. Run: yarn bootstrap"

START_BRANCH=$(git rev-parse --abbrev-ref HEAD)
[ "$START_BRANCH" = "$MAIN_BRANCH" ] \
  || problem "you are on '$START_BRANCH'. lerna.json allows versioning only on '$MAIN_BRANCH'."

if [ -n "$(git status --porcelain)" ]; then
  git status --short >&2
  problem "working tree is not clean. Commit or stash first (lerna stops on a dirty tree)."
else
  echo "branch: $START_BRANCH, working tree clean"
fi

step "Fetch $REMOTE (with tags)"
git fetch "$REMOTE" --tags --force --quiet
git rev-parse --verify --quiet "refs/remotes/$REMOTE/$RELEASE_BRANCH" >/dev/null \
  || die "$REMOTE/$RELEASE_BRANCH does not exist"

step "Check that $MAIN_BRANCH matches $REMOTE/$MAIN_BRANCH"
LOCAL_MAIN=$(git rev-parse "$MAIN_BRANCH")
REMOTE_MAIN=$(git rev-parse "$REMOTE/$MAIN_BRANCH")
NEED_MAIN_FF=0
if [ "$LOCAL_MAIN" = "$REMOTE_MAIN" ]; then
  echo "$MAIN_BRANCH is level with $REMOTE/$MAIN_BRANCH ($(git rev-parse --short "$LOCAL_MAIN"))"
elif git merge-base --is-ancestor "$LOCAL_MAIN" "$REMOTE_MAIN"; then
  BEHIND=$(git rev-list --count "$LOCAL_MAIN..$REMOTE_MAIN")
  yellow "$MAIN_BRANCH is $BEHIND commit(s) behind $REMOTE/$MAIN_BRANCH. Will fast-forward."
  NEED_MAIN_FF=1
else
  die "$MAIN_BRANCH has commits that are not in $REMOTE/$MAIN_BRANCH. Fix this first. A release must come from remote main."
fi
TARGET_MAIN="$REMOTE_MAIN"

step "Check that $RELEASE_BRANCH can fast-forward to $MAIN_BRANCH"
REMOTE_RELEASE=$(git rev-parse "$REMOTE/$RELEASE_BRANCH")
git merge-base --is-ancestor "$REMOTE_RELEASE" "$TARGET_MAIN" \
  || die "$REMOTE/$RELEASE_BRANCH has commits that are not in $MAIN_BRANCH. A fast-forward is not possible. Look at: git log $TARGET_MAIN..$REMOTE/$RELEASE_BRANCH"
echo "$REMOTE/$RELEASE_BRANCH is $(git rev-list --count "$REMOTE_RELEASE..$TARGET_MAIN") commit(s) behind $MAIN_BRANCH"

if git rev-parse --verify --quiet "refs/heads/$RELEASE_BRANCH" >/dev/null; then
  LOCAL_RELEASE=$(git rev-parse "$RELEASE_BRANCH")
  git merge-base --is-ancestor "$LOCAL_RELEASE" "$REMOTE_RELEASE" \
    || die "local $RELEASE_BRANCH has commits that are not in $REMOTE/$RELEASE_BRANCH. Fix this first."
fi

# ---------------------------------------------------------------- content
step "Check for releasable commits"
LAST_TAG=$(git describe --tags --abbrev=0 --match 'v*' "$TARGET_MAIN")
CURRENT_VERSION=$(node -p "require('./lerna.json').version")
[ "$LAST_TAG" = "v$CURRENT_VERSION" ] \
  || yellow "last tag is $LAST_TAG, but lerna.json version is $CURRENT_VERSION"

TOTAL=$(git rev-list --count "$LAST_TAG..$TARGET_MAIN")
[ "$TOTAL" -gt 0 ] || die "no commits since $LAST_TAG. Nothing to release."

# Conventional commit types that make lerna bump the version.
count_re() { git log --format=%s "$LAST_TAG..$TARGET_MAIN" | grep -Ec "$1" || true; }
FEATS=$(count_re '^feat(\(.+\))?!?:')
FIXES=$(count_re '^(fix|perf|revert)(\(.+\))?!?:')
# Breaking: a "type!:" subject or a BREAKING CHANGE footer.
BREAKING=$(( $(count_re '^[a-z]+(\(.+\))?!:') + $(git log --format=%B "$LAST_TAG..$TARGET_MAIN" | grep -Ec '^BREAKING[ -]CHANGE' || true) ))

echo "since $LAST_TAG: $TOTAL commit(s) = $FEATS feat, $FIXES fix/perf/revert, $BREAKING breaking"
[ $((FEATS + FIXES + BREAKING)) -gt 0 ] \
  || die "no feat/fix/perf/revert commits since $LAST_TAG. Nothing to release."
[ "$BREAKING" -eq 0 ] || yellow "breaking change(s) found. Check the version bump that lerna shows before you confirm."
git log --format='    %h %s' "$LAST_TAG..$TARGET_MAIN" | head -40
[ "$TOTAL" -le 40 ] || echo "    ... and $((TOTAL - 40)) more"

# ---------------------------------------------------------------- plan
step "Plan"
cat <<EOF
  1. $( [ "$NEED_MAIN_FF" -eq 1 ] && echo "fast-forward $MAIN_BRANCH to $REMOTE/$MAIN_BRANCH" || echo "(main is already level)" )
  2. yarn force-version --git-remote $REMOTE --yes
       -> version commit + new tag on $MAIN_BRANCH, pushed to $REMOTE   [starts release.yml]
  3. git switch $RELEASE_BRANCH; fast-forward to $REMOTE/$RELEASE_BRANCH, then to $MAIN_BRANCH
  4. git push $REMOTE $RELEASE_BRANCH                                    [starts publish.yml]
  5. git switch $MAIN_BRANCH
EOF

if [ "$DRY_RUN" -eq 1 ]; then
  step "Commands that would run"
  [ "$NEED_MAIN_FF" -eq 1 ] && run git merge --ff-only "$REMOTE/$MAIN_BRANCH"
  run yarn force-version --git-remote "$REMOTE" --yes
  run git switch "$RELEASE_BRANCH"
  run git merge --ff-only "$REMOTE/$RELEASE_BRANCH"
  run git merge --ff-only "$MAIN_BRANCH"
  run git push "$REMOTE" "$RELEASE_BRANCH"
  run git switch "$MAIN_BRANCH"
  echo
  if [ "$PROBLEMS" -gt 0 ]; then
    red "Dry run finished with $PROBLEMS problem(s). A real run would stop."
    exit 1
  fi
  green "Dry run finished. All checks passed."
  exit 0
fi

if [ "$ASSUME_YES" -eq 0 ]; then
  printf '\nThis pushes to %s and starts the release. Continue? [y/N] ' "$REMOTE_URL"
  read -r ANSWER
  [ "$ANSWER" = "y" ] || [ "$ANSWER" = "Y" ] || die "aborted"
fi

# ---------------------------------------------------------------- release
STAGE="before the version push"
on_exit() {
  code=$?
  if [ "$code" -ne 0 ]; then
    red "Release stopped $STAGE (exit $code). Current branch: $(git rev-parse --abbrev-ref HEAD)."
  fi
}
trap on_exit EXIT

if [ "$NEED_MAIN_FF" -eq 1 ]; then
  step "Fast-forward $MAIN_BRANCH"
  run git merge --ff-only "$REMOTE/$MAIN_BRANCH"
fi

step "Version and tag on $MAIN_BRANCH"
run yarn force-version --git-remote "$REMOTE" --yes
STAGE="after the version push. main and the tag are already on $REMOTE. Only the $RELEASE_BRANCH update is missing"

NEW_VERSION=$(node -p "require('./lerna.json').version")
git ls-remote --exit-code --tags "$REMOTE" "refs/tags/v$NEW_VERSION" >/dev/null \
  || die "tag v$NEW_VERSION is not on $REMOTE"
green "pushed v$NEW_VERSION"

step "Update $RELEASE_BRANCH"
if git rev-parse --verify --quiet "refs/heads/$RELEASE_BRANCH" >/dev/null; then
  run git switch "$RELEASE_BRANCH"
else
  run git switch --track -c "$RELEASE_BRANCH" "$REMOTE/$RELEASE_BRANCH"
fi
run git merge --ff-only "$REMOTE/$RELEASE_BRANCH"
run git merge --ff-only "$MAIN_BRANCH"
run git push "$REMOTE" "$RELEASE_BRANCH"
run git switch "$MAIN_BRANCH"
STAGE="(done)"

echo
green "Release v$NEW_VERSION started."
echo "  Actions: https://github.com/telekom/scale/actions"
echo "  Release: https://github.com/telekom/scale/releases/tag/v$NEW_VERSION"
