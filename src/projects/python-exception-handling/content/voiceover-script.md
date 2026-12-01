# Voiceover Script & Scene Breakdown — Python Exception Handling

**Format**: 1920x1080 (16:9 Full Video) @ 30 FPS  
**Speaker**: `Dylan` (`skm4985/Qwen3-TTS` 1.7B Custom Voice, `temp=0.85`, `sub_temp=0.85`, `seed=42`)  
**Instruction**: `Confident and energetic technology trainer speaking naturally to a YouTube audience. Clear and conversational pacing with crisp pronunciation and emphasis on numbers, technical terms/phrases.`  
**Audio Strategy**: Per-scene semantic clips (`scene01_hook.wav` .. `scene07_outro.wav`), post-processed locally with pause tightening (`max <= 0.25s`) + `ffmpeg` dynamic loudness leveling (`-16 LUFS`).

---

## Scene-by-Scene Spoken Script (Revised & Visual-Aligned)

### Scene 1 — Hook: The 2 AM Silent Bug (~26s)
```text
Be honest. We have all written a try block, slapped a bare except pass at the bottom, and felt proud because the red traceback disappeared. Look at line five: a tiny typo, d-t-a-a instead of data, silently returns None with zero logs until two A.M. in production. Whether you are building an API client, a batch file processor, or a database worker, swallowed errors cost hours. Today, let us fix how you use try, except, else, finally, and raise in Python.
```

### Scene 2 — Mental Model & Exception Hierarchy (~34s)
```text
First, the mental model. An exception is not a syntax error, your code parsed fine. It is a runtime signal bubbling up the call stack, from line five through load config, boot app, and main, until something catches it. At the top sits BaseException, which holds KeyboardInterrupt and SystemExit. Never catch that by accident, or you will block Control-C. Right underneath sits Exception, the root for everyday app errors: OSError like FileNotFoundError, LookupError like KeyError, plus ValueError and TypeError.
```

### Scene 3 — Rule 1: Specific Before General (~42s)
```text
Rule one: catch specific exceptions before general ones. In load config, three distinct failures can happen: missing file, broken JSON, or an invalid port. Just like an API client separates a network timeout from a bad payload, handle FileNotFoundError, JSONDecodeError, and a tuple of KeyError and ValueError separately. Then place except Exception as e at the very bottom as a logging safety net, never at the top, or specific blocks below become unreachable.
```

### Scene 4 — Rule 2: Keep `try` Tiny With `else:` (~30s)
```text
Rule two: keep your try block tiny, and move follow-up work into else. Look at the before snippet: if start server sits inside try and throws a KeyError from an unrelated bug, your except block catches it and blames the config file. Move start server into else. Now else runs only when try succeeded cleanly, just like a batch processor parsing a file before transforming its records.
```

### Scene 5 — Rule 3: `finally:` & Guaranteed Cleanup (~28s)
```text
Rule three: put guaranteed cleanup in finally. Think about releasing a lock, closing an open file, or rolling back a database transaction. Whether try succeeds, raises a caught or uncaught error, or hits an early return right on line four, finally always executes. And pro tip: when you write try and finally just to acquire and release a resource, Python's with statement handles that cleanup automatically.
```

### Scene 6 — Rule 4: `raise`, Custom Exceptions & `from err` (~34s)
```text
Rule four: fail loud, fail early, and raise with context. Returning None on invalid input only pushes crashes downstream. Instead, define a clean domain class like ConfigError inheriting from Exception, and wrap low-level failures using raise ConfigError from err. That single from keyword preserves the original ValueError right in the traceback. Then validate ranges early: if the port is out of bounds, raise ValueError immediately.
```

### Scene 7 — 4-Rule Checklist & Outro (~22s)
```text
So here is your four-rule checklist. One: catch specific exceptions before general ones. Two: keep try tiny with else. Three: use finally, or with, for cleanup. And four: raise early with context using from err. Refactor one old except pass in your codebase today, and drop the sneakiest silent bug you have ever chased in the comments.
```
