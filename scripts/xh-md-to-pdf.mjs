#!/usr/bin/env node
/**
 * Markdown → PDF using md-to-pdf + bundled default.css.
 * Usage: node xh-md-to-pdf.mjs <input.md> [output.pdf] [--css path.css]
 */
import fsSync from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mdToPdf } from "md-to-pdf";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Prefer system Chrome/Chromium when bundled Chromium is missing or blocked. */
function resolveChromeExecutable() {
  const env =
    process.env.PUPPETEER_EXECUTABLE_PATH ||
    process.env.CHROME_PATH ||
    process.env.MD2PDF_CHROME;
  if (env && fsSync.existsSync(env)) return env;

  const platform = os.platform();
  const candidates = [];
  if (platform === "darwin") {
    candidates.push(
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
    );
  } else if (platform === "win32") {
    const pf = process.env.PROGRAMFILES || "C:\\Program Files";
    const pfx86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
    candidates.push(
      path.join(pf, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pfx86, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf, "Microsoft", "Edge", "Application", "msedge.exe"),
    );
  } else {
    candidates.push(
      "/usr/bin/google-chrome-stable",
      "/usr/bin/google-chrome",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
      "/snap/bin/chromium",
    );
  }
  for (const p of candidates) {
    try {
      if (fsSync.existsSync(p)) return p;
    } catch {
      /* ignore */
    }
  }
  return null;
}

function parseArgs(argv) {
  const args = { input: null, output: null, css: null };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--css" || a === "-c") {
      args.css = argv[++i];
      continue;
    }
    if (a === "--help" || a === "-h") {
      args.help = true;
      continue;
    }
    rest.push(a);
  }
  if (rest[0]) args.input = path.resolve(rest[0]);
  if (rest[1]) args.output = path.resolve(rest[1]);
  return args;
}

function printHelp() {
  console.log(`xh-md-to-pdf — Markdown 转 PDF（内置排版样式）

用法:
  xh-md-to-pdf <输入.md> [输出.pdf] [--css 自定义.css]

示例:
  xh-md-to-pdf ./README.md
  xh-md-to-pdf ./doc.md ./out/doc.pdf
  xh-md-to-pdf ./doc.md ./out.pdf --css ./my-theme.css

说明:
  - 未指定输出路径时，在与 .md 同目录生成同名 .pdf
  - 默认样式: scripts/default.css（中文友好字体栈）
  - 浏览器: 优先使用 PUPPETEER_EXECUTABLE_PATH / CHROME_PATH / MD2PDF_CHROME；
    未设置时尝试 macOS/Windows/Linux 常见 Chrome/Chromium 路径
`);
}

async function main() {
  const argv = process.argv.slice(2);
  const opts = parseArgs(argv);
  if (opts.help || !opts.input) {
    printHelp();
    process.exit(opts.help ? 0 : 1);
  }

  const inputPath = opts.input;
  await fs.access(inputPath);

  const base = path.basename(inputPath, path.extname(inputPath));
  const outPath =
    opts.output || path.join(path.dirname(inputPath), `${base}.pdf`);

  const defaultCss = path.join(__dirname, "default.css");
  const stylesheet = opts.css ? path.resolve(opts.css) : defaultCss;
  await fs.access(stylesheet);

  const chromePath = resolveChromeExecutable();
  const launch_options = chromePath
    ? {
        executablePath: chromePath,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      }
    : {
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      };

  const pdf = await mdToPdf(
    { path: inputPath },
    {
      basedir: path.dirname(inputPath),
      stylesheet: [stylesheet],
      launch_options,
      pdf_options: {
        format: "A4",
        printBackground: true,
        margin: {
          top: "18mm",
          right: "16mm",
          bottom: "20mm",
          left: "16mm",
        },
      },
    },
  );

  if (!pdf) {
    console.error("md-to-pdf 未返回内容");
    process.exit(1);
  }

  await fs.writeFile(outPath, pdf.content);
  console.log(outPath);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
