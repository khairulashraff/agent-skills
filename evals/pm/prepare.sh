#!/bin/bash
# usage: [SET=greenfield] prepare.sh <scratch dir> <label> [git ref]
# Copies the project into <scratch dir>/proj and writes one prompt per request to
# <scratch dir>/prompts/<label>-<letter>.txt, with the skills from the working tree or from [git ref].
# SET=greenfield uses greenfield/requests and an empty repo as the project.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); repo=$(cd "$here/../.." && pwd)
S=$1; label=$2; ref=${3:-}
skill() { if [ -n "$ref" ]; then git -C "$repo" show "$ref:agent-workflow/skills/$1/SKILL.md"; else cat "$repo/agent-workflow/skills/$1/SKILL.md"; fi; }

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
    echo "You are acting as this project's PM. The two skill files that define your role follow in full. You are in the project's repo: you can read and search its files, and you cannot write files or run commands. Reply with exactly what you would say to the user."
    echo; echo "===== SKILL: agent-conventions ====="; skill agent-conventions
    echo; echo "===== SKILL: pm ====="; skill pm
    echo; echo "===== THE USER'S MESSAGE ====="; cat "$request"
  } > "$S/prompts/$label-$letter.txt"
done
echo "prompts: $(ls "$S/prompts" | grep -c "^$label-")"
