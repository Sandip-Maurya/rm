import type { ShortSnippet } from "../types";

export const SHORT_SNIPPETS: Record<
  "hook" | "specific" | "elseBlock" | "finallyBlock" | "raiseChain",
  ShortSnippet
> = {
  hook: {
    filename: "prod_loader.py",
    code: `try:
    data = json.load(f)
    return int(dtaa["port"])
except:
    pass`,
    highlights: {
      3: { kind: "danger", badge: "Typo -> None" },
      4: { kind: "danger", badge: "Traps Ctrl+C!" },
      5: { kind: "danger", badge: "Zero logs" },
    },
  },
  specific: {
    filename: "config_loader.py",
    code: `try:
    port = load_port(path)
except FileNotFoundError:
    print("Missing file")
except (KeyError, ValueError):
    print("Invalid port")
except Exception as e:
    logger.exception(e)`,
    highlights: {
      3: { kind: "focus" },
      5: { kind: "focus" },
      7: { kind: "warning" },
    },
  },
  elseBlock: {
    filename: "server_boot.py",
    code: `try:
    cfg = json.load(f)
except JSONDecodeError:
    print("Broken JSON")
else:
    start_server(cfg)`,
    highlights: {
      1: { kind: "focus" },
      2: { kind: "focus" },
      5: { kind: "success" },
      6: { kind: "success" },
    },
  },
  finallyBlock: {
    filename: "worker_lock.py",
    code: `lock.acquire()
try:
    return apply_settings(cfg)
finally:
    lock.release()`,
    highlights: {
      3: { kind: "warning", badge: "Early return?" },
      4: { kind: "success", badge: "ALWAYS runs" },
      5: { kind: "success" },
    },
  },
  raiseChain: {
    filename: "config_errors.py",
    code: `except (KeyError, ValueError) as err:
    raise ConfigError(
        "Invalid port"
    ) from err`,
    highlights: {
      2: { kind: "focus", badge: "Fail loud" },
      4: { kind: "success", badge: "Keeps root cause" },
    },
  },
};
