#!/usr/bin/env bash
set -u

if [ "$#" -eq 0 ]; then
  echo "Usage: $0 \"<command>\"" >&2
  exit 2
fi

cmd_display="$*"
tmpfile="$(mktemp)" || exit 1
trap 'rm -f "$tmpfile"' EXIT

unset FORCE_COLOR

if [ "$#" -eq 1 ]; then
  NO_COLOR=1 CI=true bash -c "$1" >"$tmpfile" 2>&1
  status=$?
else
  NO_COLOR=1 CI=true "$@" >"$tmpfile" 2>&1
  status=$?
fi

if [ "$status" -eq 0 ]; then
  printf 'PASS (%s)\n' "$cmd_display"
else
  tail -n 50 "$tmpfile"
fi

exit "$status"
