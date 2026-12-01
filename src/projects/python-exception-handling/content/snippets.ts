import type { CodeSnippet } from "../types";

export const SNIPPETS: Record<
  "silentBug" | "specificOrder" | "elseBefore" | "elseAfter" | "finallyLock" | "raiseChain",
  CodeSnippet
> = {
  silentBug: {
    filename: "config_loader.py",
    code: `def load_config(path):
    try:
        with open(path) as f:
            data = json.load(f)
        return int(dtaa["port"])
    except:
        pass`,
    highlights: {
      5: { kind: "danger", badge: "NameError typo!" },
      6: { kind: "danger", badge: "Bare except traps ALL" },
      7: { kind: "danger", badge: "Swallowed silently" },
    },
  },
  specificOrder: {
    filename: "config_loader.py",
    code: `try:
    with open(path) as f:
        data = json.load(f)
    port = int(data["port"])
except FileNotFoundError:
    print("Missing config.json")
except json.JSONDecodeError:
    print("Invalid JSON syntax")
except (KeyError, ValueError) as e:
    print(f"Bad port value: {e}")
except Exception as e:
    logger.exception("Unexpected error")`,
    highlights: {
      5: { kind: "focus", badge: "Specific #1" },
      7: { kind: "focus", badge: "Specific #2" },
      9: { kind: "focus", badge: "Tuple catch" },
      11: { kind: "warning", badge: "Safety net + log" },
    },
  },
  elseBefore: {
    filename: "server_boot.py (before)",
    code: `try:
    with open(path) as f:
        cfg = json.load(f)
    start_server(cfg)
except (KeyError, json.JSONDecodeError):
    print("Bad config file!")`,
    highlights: {
      4: { kind: "danger", badge: "Unrelated code in try!" },
    },
  },
  elseAfter: {
    filename: "server_boot.py (after)",
    code: `try:
    with open(path) as f:
        cfg = json.load(f)
except FileNotFoundError:
    print("Missing config file!")
except json.JSONDecodeError:
    print("Bad JSON syntax!")
else:
    start_server(cfg)`,
    highlights: {
      2: { kind: "focus", badge: "Tiny try" },
      3: { kind: "focus" },
      8: { kind: "success", badge: "Runs only if try succeeds" },
      9: { kind: "success" },
    },
  },
  finallyLock: {
    filename: "worker_lock.py",
    code: `lock.acquire()
try:
    cfg = load_config("config.json")
    return apply_settings(cfg)
except ConfigError as e:
    logger.error(e)
finally:
    lock.release()`,
    highlights: {
      1: { kind: "focus", badge: "Acquire" },
      4: { kind: "warning", badge: "Early return?" },
      7: { kind: "success", badge: "Always executes" },
      8: { kind: "success" },
    },
  },
  raiseChain: {
    filename: "config_errors.py",
    code: `class ConfigError(Exception):
    pass

def parse_port(data: dict) -> int:
    try:
        port = int(data["port"])
    except (KeyError, ValueError) as err:
        raise ConfigError("Invalid port") from err

    if not (1 <= port <= 65535):
        raise ValueError("Port out of range")
    return port`,
    highlights: {
      1: { kind: "focus", badge: "Domain exception" },
      8: { kind: "success", badge: "Keeps root cause" },
      11: { kind: "warning", badge: "Fail fast" },
    },
  },
};
