#!/usr/bin/env bash
# LUÔN ĐỒNG BỘ HÓA MỌI THỨ VỚI PR — giữ branch đồng bộ với main,
# tránh lỗi "Nhân viên đã đạt đến giới hạn cuộc gọi cho vòng này".
# Chạy: bash scripts/sync-pr.sh
set -euo pipefail

BRANCH=$(git branch --show-current)
echo "Branch hiện tại: $BRANCH"

git fetch origin
echo "=== Đồng bộ với origin/main ==="
git merge origin/main --no-edit || echo "Có conflict — cần giải quyết thủ công."

echo "=== Push lên origin/$BRANCH ==="
git push origin "$BRANCH"

echo "=== Cập nhật PR ==="
PR_NUM=$(gh pr list --head "$BRANCH" --state open --json number --jq '.[0].number // empty' || true)
if [ -n "$PR_NUM" ]; then
  echo "PR #$PR_NUM đã đồng bộ."
  gh pr view "$PR_NUM" --json url --jq '.url'
else
  echo "Chưa có PR cho branch $BRANCH. Tạo PR:"
  gh pr create --base main --head "$BRANCH" --title "Video ôn thi cuối HK1 lớp 10 (90+ phút) — TypeScript + GitHub Actions" --body "Video ôn thi cuối HK1 lớp 10 (2026-2027) dài 90+ phút, TypeScript + GitHub Actions. Xem README.md để biết cách build và tải về từ Release duy nhất."
fi
