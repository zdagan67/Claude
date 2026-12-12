#!/bin/bash
# Keeps the Mac copy up to date: when Claude Code opens this project, pull the
# latest skills from GitHub. Safe by design: only on the main branch, only when
# there are no unsaved local changes, only fast-forward. Never pushes.
cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0
[ "$(git rev-parse --abbrev-ref HEAD 2>/dev/null)" = "main" ] || exit 0
git remote get-url origin >/dev/null 2>&1 || exit 0
if [ -n "$(git status --porcelain --untracked-files=no 2>/dev/null)" ]; then
  echo "Auto-update skipped: this copy has unsaved changes to tracked files. Ask the user before pulling."
  exit 0
fi
before=$(git rev-parse HEAD)
if git pull --ff-only --quiet origin main >/dev/null 2>&1; then
  after=$(git rev-parse HEAD)
  if [ "$before" != "$after" ]; then
    echo "Auto-update: pulled the latest skills from GitHub ($(git rev-list --count "$before..$after") new commit(s))."
  fi
else
  echo "Auto-update: couldn't pull from GitHub (offline, or the copy has diverged). Carry on, and tell the user."
fi
exit 0
