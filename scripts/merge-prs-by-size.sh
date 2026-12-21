#!/usr/bin/env bash
# LUÔN HỢP NHẤT TẤT CẢ CÁC PR, SẮP XẾP THEO KÍCH THƯỚC MP4 LỚN NHẤT.
# Script này liệt kê các PR đang mở, lấy kích thước MP4 từ artifact/release,
# sắp xếp giảm dần theo kích thước, rồi merge lần lượt từ lớn nhất.
# Chạy thủ công: bash scripts/merge-prs-by-size.sh
# Hoặc qua workflow .github/workflows/merge-all-prs.yml (workflow_dispatch).
set -euo pipefail

echo "=== Liệt kê PR đang mở ==="
gh pr list --state open --json number,title,headRefName,url --jq '.[] | "\(.number) \(.headRefName) \(.title)"' || true

echo ""
echo "=== Đo kích thước MP4 của mỗi PR (từ artifact mới nhất) ==="
# Lấy danh sách PR numbers
PRS=$(gh pr list --state open --json number --jq '.[].number' || true)
if [ -z "$PRS" ]; then
  echo "Không có PR đang mở."
  exit 0
fi

# Tạo file tạm để sắp xếp: <size_bytes> <pr_number>
TMP=$(mktemp)
for PR in $PRS; do
  # Lấy run mới nhất của PR branch
  BRANCH=$(gh pr view "$PR" --json headRefName --jq '.headRefName')
  RUN_ID=$(gh run list --branch "$BRANCH" --limit 1 --json databaseId --jq '.[0].databaseId // empty' || true)
  SIZE=0
  if [ -n "$RUN_ID" ]; then
    # Lấy artifact mp4 lớn nhất trong run
    SIZE=$(gh api "repos/{owner}/{repo}/actions/runs/$RUN_ID/artifacts" --jq '[.artifacts[] | select(.name | test("mp4|video")) | .size_in_bytes] | max // 0' 2>/dev/null || echo 0)
    # Fallback: đo file mp4 trong output/ nếu có local
    if [ "$SIZE" = "0" ] || [ -z "$SIZE" ]; then
      SIZE=$(find output -name "*.mp4" -exec stat -c%s {} \; 2>/dev/null | sort -nr | head -n1 || echo 0)
      SIZE=${SIZE:-0}
    fi
  fi
  echo "$SIZE $PR" >> "$TMP"
  echo "PR #$PR ($BRANCH): ${SIZE} bytes"
done

echo ""
echo "=== Sắp xếp theo kích thước MP4 lớn nhất ==="
sort -nr "$TMP" | while read -r SIZE PR; do
  echo "  PR #$PR — ${SIZE} bytes"
done

echo ""
echo "=== Merge theo thứ tự lớn nhất trước ==="
sort -nr "$TMP" | while read -r SIZE PR; do
  echo "Merging PR #$PR (${SIZE} bytes)..."
  gh pr merge "$PR" --merge --delete-branch=false || echo "  (bỏ qua PR #$PR — có thể đang conflict hoặc chưa đủ điều kiện)"
done

rm -f "$TMP"
echo "=== Xong ==="
