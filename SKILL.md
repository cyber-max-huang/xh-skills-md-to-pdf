---
name: xh-md-to-pdf
description: Converts Markdown files to polished, print-ready PDF with headings, code blocks, tables, and CJK-friendly typography. Use when the user asks to export Markdown to PDF, generate a PDF from .md, print documentation, or produce a readable document from Markdown.
metadata:
  {"openclaw":{"emoji":"📄","requires":{"anyBins":["node"]},"homepage":"https://www.npmjs.com/package/xh-md-to-pdf"}}
---

# Markdown 转 PDF（xh-md-to-pdf）

## 目标

将 **完整 Markdown 语义**（标题、列表、引用、代码、表格、链接、图片等）渲染为 **版式清晰、适合阅读与打印** 的 PDF。默认使用本技能目录下的 `scripts/default.css`（中文友好字体栈与打印边距）。

## 何时使用

- 用户要求把 `.md` / Markdown 内容导出为 PDF。
- 需要技术文档、说明、README、笔记的 **可分发 PDF 版本**。
- 需要 **A4、留白与正文字号** 适合长时间阅读（非幻灯片版式）。

## 前置条件

- **Node.js ≥ 18** 在 `PATH` 上。
- 首次运行会由 `md-to-pdf` 拉取 **Chromium**（需网络）；企业离线环境需自行准备镜像或预装浏览器（见 [reference.md](reference.md)）。

## 推荐执行方式（按优先级）

### 1）本技能已安装到工作区时（有 `{baseDir}`）

在 OpenClaw 中，`{baseDir}` 表示本技能根目录（含 `SKILL.md` 的目录）。

```bash
node "{baseDir}/scripts/xh-md-to-pdf.mjs" "/绝对路径/输入.md" "/绝对路径/输出.pdf"
```

可选：自定义 CSS（覆盖默认排版）。

```bash
node "{baseDir}/scripts/xh-md-to-pdf.mjs" "/path/in.md" "/path/out.pdf" --css "/path/custom.css"
```

未指定输出路径时，脚本会在与 `.md` **同目录** 生成 **同名 `.pdf`**，并在标准输出打印生成路径。

### 2）通过本仓库的 npm 包提供的全局命令

若已通过 npm 安装本包（见仓库 `README.md`），可直接：

```bash
xh-md-to-pdf "/绝对路径/输入.md" "/绝对路径/输出.pdf"
```

### 3）仅用 npx、不复制技能目录时（兜底）

在已含 `package.json` 且安装了 `md-to-pdf` 与样式文件的项目中，可用 `npx md-to-pdf`；**版式一致性**不如本技能内置脚本 + `default.css`，仅作应急。

## 代理执行清单

1. 确认输入 Markdown **路径可读**；图片与相对链接相对于 **该 `.md` 所在目录** 解析。
2. 与用户确认 **输出 PDF 路径**（或接受默认：同目录同名 `.pdf`）。
3. 运行 `scripts/xh-md-to-pdf.mjs`（或 `xh-md-to-pdf`），检查命令退出码为 0。
4. 若失败：阅读终端错误；常见为 Node 版本过低、首次下载 Chromium 失败、或图片路径无法访问（见 [reference.md](reference.md)）。
5. **不要**在对话中声称已生成文件而未实际执行命令；生成后可用简短说明告知输出路径。

## 版式与内容说明

- **默认样式**：`scripts/default.css` — 标题层级、代码块暗色背景、表格斑马纹、引用条、适合中文的 sans 字体栈。
- **Mermaid / 复杂图表**：`md-to-pdf` 通常 **不会** 把 Mermaid 代码块渲染成图。若文档依赖 Mermaid，应先导出为图片再嵌入 Markdown，或换用 Pandoc/LaTeX 链路（见 [reference.md](reference.md)）。
- **数学公式**：若使用 `$...$` / `$$...$$`，需确认所用渲染链是否支持；本默认流程以 CommonMark + GFM 类渲染为主，复杂公式建议 Pandoc + Math（参考文档）。

## 进阶与疑难

更详细的选项、离线 Chromium、Pandoc 替代方案见 [reference.md](reference.md)。
OpenClaw 技能安装与刷新行为以当前 [Skills CLI 文档](https://docs.openclaw.ai/cli/skills) 为准。
