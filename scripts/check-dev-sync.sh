#!/usr/bin/env bash
# Fails if the current branch is missing any commits from origin/dev.

set -euo pipefail

source "$(dirname "${BASH_SOURCE[0]}")/common.sh"

echo "Fetching $REMOTE/$BASE_BRANCH..."
git fetch --quiet "$REMOTE" "+refs/heads/$BASE_BRANCH:refs/remotes/$REMOTE/$BASE_BRANCH"

# Check whether this is a shallow repository
if [[ "$(git rev-parse --is-shallow-repository)" == "true" ]]; then
    echo "Shallow repository detected. Restoring complete Git history..."

    if ! git fetch --quiet --unshallow "$REMOTE"; then
        red "ERROR: Failed to restore complete Git history."
        exit 1
    fi
fi

# Check whether Git supplied pushed refs through stdin
if [[ -t 0 ]]; then
    # No pushed-ref input: use HEAD as fallback
    BEHIND=$(git rev-list --count "HEAD..$REMOTE/$BASE_BRANCH")

    if [[ "$BEHIND" -gt 0 ]]; then
        red "Your branch is missing $BEHIND commit(s) from $REMOTE/$BASE_BRANCH:"
        git --no-pager log --oneline "HEAD..$REMOTE/$BASE_BRANCH" >&2
        red "Merge $REMOTE/$BASE_BRANCH into your branch first."
        exit 1
    fi
else
    # Read each ref update provided by Git
    while read -r LOCAL_REF LOCAL_SHA REMOTE_REF REMOTE_SHA; do

        # Skip branch deletions
        if [[ "$LOCAL_SHA" =~ ^0+$ ]]; then
            continue
        fi

        echo "Checking $LOCAL_REF..."

        # Compare the actual commit being pushed
        BEHIND=$(git rev-list --count "$LOCAL_SHA..$REMOTE/$BASE_BRANCH")

        if [[ "$BEHIND" -gt 0 ]]; then
            red "ERROR: $LOCAL_REF is behind $REMOTE/$BASE_BRANCH by $BEHIND commits."
            exit 1
        fi

    done
fi

green "Branch is up to date with $REMOTE/$BASE_BRANCH."

