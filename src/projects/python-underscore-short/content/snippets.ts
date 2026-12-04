import type { ShortSnippet } from "../types";

export const SHORT_SNIPPETS: Record<
  "throwaway" | "numbers" | "repl" | "matchCase" | "naming",
  ShortSnippet
> = {
  throwaway: {
    filename: "unpacking.py",
    code: `for _ in range(5):
    ping_server()

first, *_, last = [1, 2, 3, 4]
# first = 1, last = 4`,
    highlights: {
      1: { kind: "focus", badge: "Ignore index" },
      4: { kind: "success", badge: "Skip middle" },
      5: { kind: "normal" },
    },
  },
  numbers: {
    filename: "readable_nums.py",
    code: `users = 1_000_000
color = 0xFF_EC_DE_5E

users == 1000000  # True`,
    highlights: {
      1: { kind: "focus", badge: "1 Million" },
      2: { kind: "purple", badge: "Hex groups" },
      4: { kind: "success", badge: "Exact match!" },
    },
  },
  repl: {
    filename: "python3 (REPL)",
    label: "SHELL",
    code: `>>> 42 * 10
420
>>> _ + 80
500`,
    highlights: {
      2: { kind: "normal" },
      3: { kind: "warning", badge: "_ = 420" },
      4: { kind: "success", badge: "Instant reuse" },
    },
  },
  matchCase: {
    filename: "router.py",
    code: `match status:
    case 200:
        return "OK"
    case _:
        return "Unknown"`,
    highlights: {
      2: { kind: "focus" },
      4: { kind: "warning", badge: "Wildcard" },
      5: { kind: "warning" },
    },
  },
  naming: {
    filename: "conventions.py",
    code: `_cache = {}
class_ = "btn"

def __init__(self):
    self.ready = True`,
    highlights: {
      1: { kind: "focus", badge: "Internal" },
      2: { kind: "warning", badge: "Avoid keyword" },
      4: { kind: "purple", badge: "Dunder magic" },
    },
  },
};
