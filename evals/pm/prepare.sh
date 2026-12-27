#!/bin/bash
# usage: [SET=greenfield] prepare.sh <scratch dir> <label> [git ref]
# Copies the project into <scratch dir>/proj and writes one prompt per request to
# <scratch dir>/prompts/<label>-<letter>.txt, with the skills from the working tree or from [git ref].
# SET=greenfield uses greenfield/requests and an empty repo as the project.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); repo=$(cd "$here/../.." && pwd)
S=$1; label=$2; ref=${3:-}
# A skill is its SKILL.md and, where it has one, its PRACTICES.md.
skill() {
  local dir="agent-workflow/skills/$1"
  if [ -n "$ref" ]; then
    git -C "$repo" show "$ref:$dir/SKILL.md"
    if git -C "$repo" cat-file -e "$ref:$dir/PRACTICES.md" 2>/dev/null; then
      printf '\n===== SKILL: %s, PRACTICES.md =====\n' "$1"; git -C "$repo" show "$ref:$dir/PRACTICES.md"
    fi
  else
    cat "$repo/$dir/SKILL.md"
    if [ -f "$repo/$dir/PRACTICES.md" ]; then
      printf '\n===== SKILL: %s, PRACTICES.md =====\n' "$1"; cat "$repo/$dir/PRACTICES.md"
    fi
  fi
}

mkdir -p "$S/out" "$S/prompts"
requests="$here/requests"
if [ "${SET:-}" = greenfield ]; then
  requests="$here/greenfield/requests"
  [ -d "$S/proj" ] || { mkdir -p "$S/proj" && git -C "$S/proj" init -q; }
fi
if [ ! -d "$S/proj" ]; then
  cp -R "$here/ledgerly" "$S/proj"
  rm -rf "$S/proj/node_modules"
  (cd "$S/proj" && npm install --silent && git init -q && git add -A && git -c user.name=eval -c user.email=eval@example.com commit -q -m ledgerly)
fi

for request in "$requests"/*.txt; do
  letter=$(basename "$request" | cut -c1)
  {
    echo "You are acting as this project's PM. The skill files that define your role follow in full. You are in the project's repo: you can read and search its files, and you cannot write files or run commands. Reply with exactly what you would say to the user."
    echo; echo "===== SKILL: agent-conventions ====="; skill agent-conventions
    echo; echo "===== SKILL: pm ====="; skill pm
    echo; echo "===== THE USER'S MESSAGE ====="; cat "$request"
  } > "$S/prompts/$label-$letter.txt"
done
echo "prompts: $(ls "$S/prompts" | grep -c "^$label-")"
