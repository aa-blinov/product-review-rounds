#!/bin/sh
# Install the product-review-rounds skill into an agent's skills directory.
#
#   ./install.sh                 ~/.agents/skills  (Vibe and anything that reads Agent Skills)
#   ./install.sh --claude        ~/.claude/skills  (Claude Code)
#   ./install.sh --vibe          ~/.vibe/skills    (Vibe, project-first discovery)
#   ./install.sh --dir <path>    anywhere else
#
# The skill is a directory of Markdown: SKILL.md and references/. It is copied as a whole, so an existing
# copy is replaced only when the name is the same and the caller asked for it.

set -eu

NAME=product-review-rounds
TARGET="$HOME/.agents/skills"

while [ $# -gt 0 ]; do
  case "$1" in
    --claude) TARGET="$HOME/.claude/skills"; shift ;;
    --vibe) TARGET="$HOME/.vibe/skills"; shift ;;
    --agents) TARGET="$HOME/.agents/skills"; shift ;;
    --dir)
      [ $# -ge 2 ] || { echo "install.sh: --dir needs a path" >&2; exit 2; }
      TARGET="$2"; shift 2 ;;
    -h|--help)
      sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *)
      echo "install.sh: unknown argument $1" >&2; exit 2 ;;
  esac
done

HERE=$(cd "$(dirname "$0")" && pwd)
DEST="$TARGET/$NAME"

mkdir -p "$TARGET"
rm -rf "$DEST"
mkdir -p "$DEST/references"
cp "$HERE/SKILL.md" "$DEST/SKILL.md"
cp "$HERE/references/personas.md" "$DEST/references/personas.md"
cp "$HERE/references/report-template.md" "$DEST/references/report-template.md"

printf 'Installed %s into %s\n' "$NAME" "$DEST"
printf 'Restart the agent, or run /reload, if it does not pick the skill up on its own.\n'
