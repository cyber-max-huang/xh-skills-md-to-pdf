# xh-md-to-pdf

面向 **OpenClaw** / **AgentSkills** 的 Markdown → PDF 技能包：将 `.md` 转为版式清晰、适合阅读的 PDF（默认 A4、中文友好字体与代码高对比样式）。

## 功能概览

- 使用 **md-to-pdf**（Chromium 打印）保证 Markdown 结构完整呈现。
- 内置 **`scripts/default.css`**：标题层级、表格、引用、代码块、打印边距。
- 提供 **`xh-md-to-pdf` CLI**（安装本包后）与 **`scripts/xh-md-to-pdf.mjs`**（直接 `node` 调用）。

## 目录结构

```text
xh-md-to-pdf/
├── SKILL.md              # 技能说明（代理必读）
├── reference.md          # 排障与进阶（Mermaid/Pandoc 等）
├── README.md               # 本文件：安装与发布
├── package.json
└── scripts/
    ├── xh-md-to-pdf.mjs  # 转换入口
    └── default.css       # 默认排版样式
```

## 环境要求

- **Node.js ≥ 18**
- 首次转换时 **可访问网络**（用于下载 Chromium）；离线环境见 `reference.md`。

## 安装方式

### 方式 A：作为 OpenClaw 工作区技能（推荐）

将整个文件夹放到工作区的 **`skills/xh-md-to-pdf/`**（或你希望的技能名目录），保证该目录下存在 **`SKILL.md`**：

```text
<你的 OpenClaw 工作区>/skills/xh-md-to-pdf/SKILL.md
```

重启或刷新会话后，OpenClaw 会按 [Skills CLI 文档](https://docs.openclaw.ai/cli/skills) 加载。

### 方式 B：npm 安装本包后复制或链接

在任意目录：

```bash
npm install xh-md-to-pdf
```

将 **`node_modules/xh-md-to-pdf/`** 的内容复制到工作区的 `skills/xh-md-to-pdf/`（保留 `SKILL.md` 与 `scripts/`）。

或使用符号链接（按操作系统自行调整）：

```bash
ln -s "$(pwd)/node_modules/xh-md-to-pdf" ./skills/xh-md-to-pdf
```

### 方式 C：`npx` 仅运行转换（不安装技能到代理）

在 **已安装依赖** 的本仓库根目录执行：

```bash
npm install
npx xh-md-to-pdf /path/to/input.md /path/to/output.pdf
```

或直接：

```bash
node scripts/xh-md-to-pdf.mjs /path/to/input.md /path/to/output.pdf
```

> **说明**：若你所说的「npx-skill」指通过 **npx 拉取并安装技能**，常见有两种：
>
> 1. **本 npm 包**：`npm install xh-md-to-pdf`（或 `npm i` 于克隆目录），再把包内文件同步到工作区 `skills/`。
> 2. **[Vercel Skills CLI](https://github.com/vercel-labs/skills)**：将本仓库推到 GitHub 后执行 `npx skills add <org>/<repo>`，按该 CLI 的规则写入各 Agent 的 skills 目录。

本仓库同时兼容 **npm 安装**、**手动复制到 `skills/`** 与 **OpenClaw / ClawHub**（见上文）。

### 方式 D：发布到 ClawHub 后由用户安装

发布前先确认 `SKILL.md`、`package.json` 与 `scripts/` 均在包内，然后按
[ClawHub 发布文档](https://docs.openclaw.ai/clawhub/publishing) 执行。示例：

```bash
clawhub skill publish ./xh-md-to-pdf --slug xh-md-to-pdf --name "Markdown to PDF" --version 1.0.0 --tags latest
```

用户侧：

```bash
openclaw skills install xh-md-to-pdf
# 或
clawhub install xh-md-to-pdf
```

具体命令以当前 [ClawHub 发布文档](https://docs.openclaw.ai/clawhub/publishing) 为准。

## 使用示例

```bash
# 生成同目录同名 PDF
node scripts/xh-md-to-pdf.mjs ./文档.md

# 指定输出路径
node scripts/xh-md-to-pdf.mjs ./文档.md ./导出/文档.pdf

# 自定义 CSS
node scripts/xh-md-to-pdf.mjs ./文档.md ./out.pdf --css ./my-theme.css
```

安装 npm 包后：

```bash
xh-md-to-pdf ./文档.md ./导出/文档.pdf
```

## 开发与本机校验

```bash
cd xh-md-to-pdf
npm install
echo '# Hello\n\n**粗体** 与 `code`' > /tmp/t.md
node scripts/xh-md-to-pdf.mjs /tmp/t.md /tmp/t.pdf
```

## 许可证

MIT
