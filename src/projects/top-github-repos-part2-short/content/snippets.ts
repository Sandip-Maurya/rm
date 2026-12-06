import type { RepoSnippet } from "../types";

export const REPO_SNIPPETS = {
  crawl4ai: {
    filename: "crawler.py",
    label: "LLM-READY",
    code: `async with AsyncWebCrawler() as bot:\n  res = await bot.arun(url)\n  print(res.markdown) # clean MD`,
    highlights: {
      1: { kind: "focus", badge: "ASYNC" },
      2: { kind: "warning", badge: "CRAWL" },
      3: { kind: "success", badge: "CLEAN MD" },
    },
  } satisfies RepoSnippet,

  fastmcp: {
    filename: "server.py",
    label: "1 DECORATOR",
    code: `mcp = FastMCP("Tools")\n\n@mcp.tool\ndef search_books(q: str):\n  return lookup(q)`,
    highlights: {
      1: { kind: "focus" },
      3: { kind: "purple", badge: "MCP TOOL" },
      4: { kind: "success", badge: "PYTHON" },
    },
  } satisfies RepoSnippet,

  tldraw: {
    filename: "App.tsx",
    label: "INFINITE CANVAS",
    code: `import { Tldraw } from "tldraw"\n\nexport default () => (\n  <Tldraw persistenceKey="app" />\n)`,
    highlights: {
      1: { kind: "focus", badge: "REACT SDK" },
      4: { kind: "success", badge: "1 TAG!" },
    },
  } satisfies RepoSnippet,

  marimo: {
    filename: "notebook.py",
    label: "PURE .PY",
    code: `s = mo.ui.slider(1, 100)\ny = s.value * 2 # auto-runs!\nmo.md(f"### Score: {y}")`,
    highlights: {
      1: { kind: "focus", badge: "SLIDER" },
      2: { kind: "success", badge: "REACTIVE" },
      3: { kind: "purple", badge: "LIVE UI" },
    },
  } satisfies RepoSnippet,
} as const;
