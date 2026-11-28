#!/usr/bin/env bash
# hermes-web launcher (no npm link needed). Starts in the background.
# Override defaults inline, e.g.:  PORT=9000 BIND_HOST=127.0.0.1 ./start.sh
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -f dist/server/index.js ]; then
  echo "尚未构建。请先运行：./install.sh" >&2
  exit 1
fi

export NODE_ENV=production
exec node bin/hermes-web-ui.mjs start "$@"
