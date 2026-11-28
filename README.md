# hermes-web

[Hermes Agent](https://github.com/NousResearch/hermes-agent) 专用 Web 控制台 —— 从 [Ekko Studio](https://github.com/EKKOLearnAI/ekko-studio) 裁剪而来的私人 fork，只保留 Hermes 相关功能，并**根除了 Web UI 改写 Hermes 本地配置/凭据的行为**。

## 保留的功能

- **聊天**：多 profile（default/office/plc/…）、历史会话、Thinking 展开、token 统计、文件上传
- **模型页**：可用模型目录、provider 凭据管理、API 网关（Model API）
- **用量统计**、**API Relay**、**设置**（含隐私、外观、更新）
- 登录鉴权、Socket.IO 实时 run、Hermes bridge 自动拉起

## 安装

要求：Node.js ≥ 23，且本机已安装 Hermes Agent。

```bash
git clone https://github.com/CHENBIN-1979/hermes-web.git
cd hermes-web
./install.sh
```

或手动：

```bash
npm ci && npm run build && npm link
```

## 启动

```bash
hermes-web-ui start        # 后台守护（pid/log 写入数据目录）
hermes-web-ui status
hermes-web-ui stop
```

打开 <http://127.0.0.1:8648>，默认账号 `admin` / `123456`（**装好请立即在设置里改密码**）。忘了密码用 `hermes-web-ui reset-default-login`。

## 环境变量

| 变量 | 默认 | 说明 |
|---|---|---|
| `PORT` | `8648` | 监听端口 |
| `BIND_HOST` | `0.0.0.0` | 建议 `127.0.0.1` 只监听本机 |
| `HERMES_WEB_UI_HOME` | `~/.hermes-web-ui` | 数据目录（登录态、DB、日志） |
| `HERMES_WEB_UI_ENABLE_MODEL_CATALOG_REFRESH` | 关 | 开启后启动时探测各 profile 的 provider 凭据（**会轮换/改写 Hermes 凭据池**，默认关） |
| `HERMES_WEB_UI_ENABLE_SKILL_INJECTION` | 关 | 开启后向 Hermes 各 profile 的 `skills/` 写入捆绑 skill（默认关） |
| `HERMES_WEB_UI_ENABLE_MCP_AUTOINJECT` | 关 | 上游的托管 MCP 自动注入（默认关） |

后三个开关是 v0.1/v0.2 的安全默认：**hermes-web 正常情况下绝不触碰 `~/.hermes/**` 的 config/env/auth 文件**（验收标准：启动+登录+聊天全链后 15 个 Hermes 配置文件 sha256 字节级不变）。

## 与上游的差异（为什么有这个 fork）

| 版本 | 内容 |
|---|---|
| v0.1 | 砍掉 provider projection（上游会把自己的 provider 配置**回写进** Hermes 各 profile 的 `config.yaml`） |
| v0.2 | 砍掉 Ekko agent、coding-agents、桌宠（56 MB GIF）、群聊、workflow、插件中心、MCU/Electron；启动凭据探测与 skill 注入改默认关 |
| v0.3 | 砍掉 Little Box App 配对/中继/推送、社交消息（飞书/Telegram/微信）、公告、JEV 记忆链、媒体生成。296 个 API 端点（原 334） |
| v0.4 | 品牌改为 Hermes Web（标题/图标/文案），新增一键安装脚本与本 README |

详细逐版记录见 [CHANGELOG.md](./CHANGELOG.md)。

## 开发

```bash
npm run dev      # 前后端热更新（:8648）
npm run build    # vue-tsc + vite build + server tsc + bundle
```

## 许可与来源

上游 Ekko Studio 采用 BSL 1.1，**仅个人非商用**可用；本 fork 同样受该条款约束，仅作私人用途，不发布 npm 包。上游版权与许可文本保留在 [LICENSE](./LICENSE)。
