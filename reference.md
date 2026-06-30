# xh-md-to-pdf 技能 — 参考与排障

## 依赖与版本

| 组件 | 说明 |
|------|------|
| Node.js | ≥ 18（建议 LTS） |
| md-to-pdf | 随本仓库 `package.json` 锁定；基于 Puppeteer/Chromium 将 HTML 打印为 PDF |
| 浏览器 | `scripts/xh-md-to-pdf.mjs` 会优先使用环境变量 **`PUPPETEER_EXECUTABLE_PATH`** / **`CHROME_PATH`** / **`MD2PDF_CHROME`**；未设置时在 macOS/Windows/Linux 上尝试常见 **Chrome / Edge / Chromium** 路径。若本机已安装 Chrome，通常 **无需** 单独下载 Puppeteer 自带的 Chromium |
| 样式 | `scripts/default.css`，可通过 `--css` 覆盖 |

## 图片与相对路径

`xh-md-to-pdf.mjs` 将 `basedir` 设为 **输入 `.md` 所在目录**，因此 Markdown 中的 `![](./assets/x.png)` 一般能正确解析。若图片缺失，PDF 中会出现裂图或空白，请检查路径与文件是否存在。

## 首次运行与 Chromium

`md-to-pdf` 会在首次运行时下载 Chromium。若下载失败：

- 检查网络与代理（`HTTPS_PROXY` 等）。
- 或设置 Puppeteer 已知环境变量（以 Puppeteer 文档为准）指向本机 Chrome/Chromium。

具体变量名可能随 `md-to-pdf` / `puppeteer` 版本变化，以官方文档为准。

## Mermaid、数学公式、幻灯片版式

| 需求 | 建议 |
|------|------|
| Mermaid | 先用 CLI/服务将图导出为 PNG/SVG，再嵌入 Markdown；或采用支持 Mermaid 的预处理流程 |
| LaTeX 数学 | 使用 Pandoc + Math（如 `pandoc --pdf-engine=xelatex`）或在线渲染为图片后嵌入 |
| 极简单文件 | 可继续用本技能；复杂排版以专用工具链为准 |

## Pandoc 替代（可选）

若用户明确要求 **LaTeX 级别排版** 或 **现成 PDF 模板**：

```bash
pandoc input.md -o output.pdf --pdf-engine=xelatex -V mainfont="PingFang SC"
```

需本机安装 Pandoc 与 TeX 发行版，体积较大，**不作为本技能默认路径**。

## 与 OpenClaw 路径占位符

在 `SKILL.md` 指令中可使用 `{baseDir}` 引用技能根目录（OpenClaw 文档约定）。复制技能到 `skills/xh-md-to-pdf/` 后，实际执行时将 `{baseDir}` 替换为磁盘上该目录的真实路径。

技能安装、刷新与排查以当前 [OpenClaw Skills CLI](https://docs.openclaw.ai/cli/skills) 文档为准；发布到 ClawHub 时以 [ClawHub publishing](https://docs.openclaw.ai/clawhub/publishing) 为准。
