#!/usr/bin/env bash
# commit + push an toàn lên nhánh hiện tại
set -e
MSG="${1:-chore: sync}"
git add -A
if git diff --cached --quiet; then echo "nothing to commit"; else
  git -c user.name=arena -c user.email=arena@example.com commit -q -m "$MSG"
fi
git pull --rebase -q || true
git push -q origin HEAD
echo pushed
