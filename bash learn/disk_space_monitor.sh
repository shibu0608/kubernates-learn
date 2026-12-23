#!/usr/bin/env bash
set -euo pipefail

path="${1:-/}"
threshold="${THRESHOLD:-80}"

if [[ ! "$threshold" =~ ^[0-9]+$ ]] || (( threshold < 1 || threshold > 100 )); then
  printf 'Error: THRESHOLD must be a whole number from 1 to 100.\n' >&2
  exit 2
fi

if [[ ! -e "$path" ]]; then
  printf 'Error: path does not exist: %s\n' "$path" >&2
  exit 2
fi

usage=$(df -P "$path" | awk 'NR == 2 { gsub(/%/, "", $5); print $5 }')

if [[ ! "$usage" =~ ^[0-9]+$ ]]; then
  printf 'Error: could not read disk usage for: %s\n' "$path" >&2
  exit 2
fi

printf 'Path: %s | Disk usage: %s%% | Threshold: %s%%\n' "$path" "$usage" "$threshold"

if (( usage >= threshold )); then
  printf 'WARNING: disk usage has reached the threshold.\n'
  exit 1
fi

printf 'OK: disk usage is below the threshold.\n'