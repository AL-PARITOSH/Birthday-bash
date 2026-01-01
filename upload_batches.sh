#!/usr/bin/env bash
set -euo pipefail

# -----------------------------
# CONFIGURATION (edit if needed)
# -----------------------------
# If you already have a remote named 'origin', the script will use it.
# Otherwise set REPO_URL to your repository HTTPS URL (or run 'git remote add origin <url>' manually).
REPO_URL="https://github.com/AL-PARITOSH/Birthday-bash.git"
BATCH_SIZE=1000   # Number of files per commit
BRANCH_NAME="main"
COMMIT_MESSAGE_PREFIX="Batch commit"

# -----------------------------
# INITIAL SETUP
# -----------------------------
if [ -d ".git" ]; then
    echo "Existing git repository detected."
else
    echo "Initializing new git repository..."
    git init
fi

if git remote get-url origin >/dev/null 2>&1; then
    ORIGIN_URL=$(git remote get-url origin)
    echo "Using existing remote 'origin': $ORIGIN_URL"
else
    # If REPO_URL is still the placeholder or empty, abort.
    if [ "$REPO_URL" = "REPLACE_WITH_YOUR_REPO_URL" ] || [ -z "$REPO_URL" ]; then
        echo "ERROR: No 'origin' remote found and REPO_URL not set."
        echo "Set REPO_URL at the top of this script or run: git remote add origin <your-repo-url>"
        exit 1
    fi
    git remote add origin "$REPO_URL"
    echo "Added remote origin: $REPO_URL"
fi

git branch -M "$BRANCH_NAME"

# -----------------------------
# ADD FILES IN BATCHES (safe for filenames with spaces/newlines)
# -----------------------------
# Use null-delimited file list to handle arbitrary filenames.
mapfile -d '' FILES < <(find . -type f ! -path "./.git/*" -print0)
TOTAL_FILES=${#FILES[@]}
echo "Total files to add: $TOTAL_FILES"

i=0
BATCH_NUM=1

while [ $i -lt $TOTAL_FILES ]
do
    slice=("${FILES[@]:$i:$BATCH_SIZE}")
    if [ ${#slice[@]} -eq 0 ]; then
        break
    fi

    # Add files in this batch (use null delimiter)
    printf '%s\0' "${slice[@]}" | xargs -0 git add --

    # Only commit if there are staged changes
    if git diff --cached --quiet; then
        echo "Nothing to commit in batch $BATCH_NUM"
    else
        git commit -m "$COMMIT_MESSAGE_PREFIX $BATCH_NUM"
        echo "Committed batch $BATCH_NUM (items $((i+1)) to $((i+${#slice[@]})))"
    fi

    i=$((i + ${#slice[@]}))
    BATCH_NUM=$((BATCH_NUM + 1))
done

# -----------------------------
# PUSH ALL COMMITS TO GITHUB
# -----------------------------
echo "Pushing commits to origin/$BRANCH_NAME..."
git push -u origin "$BRANCH_NAME"
echo "All files pushed (or updated) successfully!"
