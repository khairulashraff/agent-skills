#!/bin/bash
# usage: run.sh <scratch dir> <model> <label> <request letter> <repeat>
# <model> is a Claude model name for the claude CLI, or "deepseek" for opencode.
# The reply lands in <scratch dir>/out/<label>-<model>-<letter>-r<repeat>.txt.
S=$1; m=$2; v=$3; n=$4; r=$5; out=$S/out/$v-$m-$n-r$r.txt
cd "$S/proj"; exec < /dev/null
case $m in
  deepseek) OPENCODE_DISABLE_CLAUDE_CODE=1 opencode run --pure --agent plan -m opencode-go/deepseek-v4.1-flash "$(cat "$S/prompts/$v-$n.txt")" > "$out" 2>&1 ;;
  *) claude -p "$(cat "$S/prompts/$v-$n.txt")" --setting-sources "" --strict-mcp-config --model "$m" --tools "Read,Grep,Glob" > "$out" 2>&1 ;;
esac
echo "$(basename "$out") $(wc -c < "$out")"
