#!/usr/bin/env bash
# hermes-web one-click installer: install deps, build, link the CLI.
# Requires Node.js >= 23 and Hermes Agent on this machine.
set -euo pipefail
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "缺少 Node.js（需要 >= 23）。安装：https://nodejs.org" >&2
  exit 1
fi
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$NODE_MAJOR" -lt 23 ]; then
  echo "Node.js 版本过低（当前 $(node -v)，需要 >= 23）" >&2
  exit 1
fi

echo "==> 安装依赖（npm ci）"
npm ci --no-audit --no-fund

echo "==> 构建（vue-tsc + vite + server bundle）"
npm run build

echo "==> 链接 CLI（提供 hermes-web-ui 命令）"
npm link

cat <<'EOF'

安装完成。

  启动：  hermes-web-ui start
  状态：  hermes-web-ui status
  停止：  hermes-web-ui stop

浏览器打开 http://127.0.0.1:8648
默认账号 admin / 123456 —— 请装好后立即在「设置」里修改密码。
只想监听本机的话：BIND_HOST=127.0.0.1 hermes-web-ui start
EOF
