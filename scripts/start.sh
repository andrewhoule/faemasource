#!/usr/bin/env bash
set -euo pipefail

port=8080

# Stop the current listener and allow it time to exit cleanly.
if fuser -s "$port/tcp" 2>/dev/null; then
  echo "Stopping the current listener on port $port..."
  fuser -k -TERM "$port/tcp" 2>/dev/null || true
  for attempt in {1..30}; do
    fuser -s "$port/tcp" 2>/dev/null || break
    sleep 0.1
  done
fi

# Force-stop a listener only if it has not responded to SIGTERM.
if fuser -s "$port/tcp" 2>/dev/null; then
  fuser -k -KILL "$port/tcp" 2>/dev/null || true
  for attempt in {1..10}; do
    fuser -s "$port/tcp" 2>/dev/null || break
    sleep 0.1
  done
fi

if fuser -s "$port/tcp" 2>/dev/null; then
  echo "Unable to free port $port." >&2
  exit 1
fi

FAEMASOURCE_OPEN_BROWSER=1 exec eleventy --serve --port="$port"
