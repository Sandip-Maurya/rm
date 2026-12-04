import type { RepoSnippet } from "../types";

export const REPO_SNIPPETS = {
  hookOld: {
    filename: "copilot.ts",
    label: "BORING AUTOCOMPLETE",
    code: `// Just finishing single lines...\nfunction add(a: number, b: number) {\n  return a + b;\n}`,
    highlights: {
      1: { kind: "normal" },
      3: { kind: "warning", badge: "ONLY THIS?" },
    },
  } satisfies RepoSnippet,

  rea: {
    filename: "terminal • rea-mcp",
    label: "ZERO SOURCE CODE",
    code: `$ npx rea-agents setup\n# Bridges Claude / Cursor -> Ghidra\n> analyze("target_app.exe")\n  ✓ Decompiled 42 functions\n  ✓ Rebuilt API spec in minutes`,
    highlights: {
      1: { kind: "focus", badge: "1-LINE SETUP" },
      3: { kind: "danger", badge: "NO SOURCE" },
      4: { kind: "success", badge: "TRACED" },
      5: { kind: "success", badge: "REBUILT" },
    },
  } satisfies RepoSnippet,

  openclaw: {
    filename: "openclaw • gateway",
    label: "SELF-EXTENDING",
    code: `$ openclaw gateway --telegram\n[TG] "Fix auth bug & run tests"\n> running pytest + git diff...\n+ wrote new skill: auth_patch.md\n✓ Fixed & pushed from phone`,
    highlights: {
      2: { kind: "focus", badge: "FROM PHONE" },
      3: { kind: "warning", badge: "SHELL" },
      4: { kind: "purple", badge: "NEW SKILL!" },
      5: { kind: "success", badge: "SHIPPED" },
    },
  } satisfies RepoSnippet,

  remotion: {
    filename: "TopGithubReposShort.tsx",
    label: "REACT -> MP4",
    code: `<Series>\n  <Series.Sequence durationInFrames={358}>\n    <Scene04Remotion />\n  </Series.Sequence>\n</Series>`,
    highlights: {
      1: { kind: "focus" },
      3: { kind: "success", badge: "THIS VIDEO!" },
    },
  } satisfies RepoSnippet,

  browserUse: {
    filename: "agent_browser.py",
    label: "PYTHON • REAL CHROME",
    code: `from browser_use import Agent\n\nagent = Agent(\n  task="Login, fill form, verify UI",\n  llm=llm,\n)\nawait agent.run()  # no CSS selectors!`,
    highlights: {
      1: { kind: "focus", badge: "PYTHON" },
      4: { kind: "warning", badge: "VISION + DOM" },
      7: { kind: "success", badge: "AUTO-CLICK" },
    },
  } satisfies RepoSnippet,

  markitdown: {
    filename: "terminal • markitdown",
    label: "PYTHON • MICROSOFT",
    code: `$ pip install markitdown\n$ markitdown report.pdf > clean.md\n\n# Q4 Revenue Summary\n- Total Growth: **+42%**`,
    highlights: {
      2: { kind: "purple", badge: "1 COMMAND" },
      4: { kind: "success", badge: "CLEAN MD" },
      5: { kind: "success" },
    },
  } satisfies RepoSnippet,
} as const;
