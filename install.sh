#!/usr/bin/env bash
# Installs /teach as a plain user skill, for people who do not use plugins.
set -euo pipefail

repo_url="https://github.com/thebhdn/teach-me"
skill_dir="${HOME}/.claude/skills/teach"
prefs_dir="${HOME}/.claude/teach"

tmp="$(mktemp -d)"
trap 'rm -rf "${tmp}"' EXIT

git clone --depth 1 --quiet "${repo_url}" "${tmp}/teach-me"
rm -rf "${skill_dir}"
mkdir -p "$(dirname "${skill_dir}")" "${prefs_dir}"
cp -r "${tmp}/teach-me/plugins/teach-me/skills/teach" "${skill_dir}"

echo "Installed /teach into ${skill_dir}"
echo "Your preferences go in ${prefs_dir}/PREFERENCES.md (optional, kept on update)."
echo "Run it again any time to update."
