# Qwen3-TTS Voice Consistency Tuning

## Goal

Generate multiple audio clips with the same:

- Voice identity
- Voice style
- Speaking speed
- Pitch/rhythm
- Energy and delivery

We will use a duplicated Hugging Face Qwen3-TTS Space and expose the model's generation parameters through Gradio.

## 1. Duplicate the Qwen3-TTS Hugging Face Space

Start from the official Qwen3-TTS Space and duplicate it so we can modify `app.py`.

The public Space currently does not expose the sampling controls in its Gradio endpoint, even though the underlying Qwen3-TTS model supports them.

## 2. Expose generation parameters

Add these controls to the Voice Design function/UI:

### Main generation

- `do_sample`
- `temperature`
- `top_k`
- `top_p`
- `repetition_penalty`

### Subtalker

- `subtalker_dosample`
- `subtalker_temperature`
- `subtalker_top_k`
- `subtalker_top_p`

### Other

- `max_new_tokens`
- Seed / fixed-seed option

Example starting configuration:

```text
temperature            = 0.3
top_k                  = 20
top_p                  = 0.8
repetition_penalty     = 1.05

subtalker_temperature  = 0.3
subtalker_top_k        = 20
subtalker_top_p        = 0.8

max_new_tokens         = 2048
```

These are starting points for testing, not final values.

## 3. Modify `generate_voice_design()`

The function should accept the new parameters and pass them to Qwen:

```python
wavs, sr = voice_design_model.generate_voice_design(
    text=text.strip(),
    language=language,
    instruct=voice_description.strip(),

    do_sample=True,
    temperature=temperature,
    top_k=top_k,
    top_p=top_p,
    repetition_penalty=repetition_penalty,

    subtalker_dosample=True,
    subtalker_temperature=subtalker_temperature,
    subtalker_top_k=subtalker_top_k,
    subtalker_top_p=subtalker_top_p,

    non_streaming_mode=True,
    max_new_tokens=max_new_tokens,
)
```

## 4. Add a fixed seed

Add an optional fixed seed so experiments are reproducible.

Conceptually:

```python
if fixed_seed:
    set_seed(seed)
```

The seed helps separate random variation from changes caused by other parameters.

## 5. Lock the voice instruction

Do not change the voice description while tuning generation parameters.

Use one detailed, stable instruction describing:

### Voice

- Gender / age
- Pitch
- Timbre
- Resonance

### Delivery

- Speaking rate
- Energy
- Rhythm
- Pauses
- Emotional intensity

Example:

```text
Adult female narrator.

Voice:
- warm, clear timbre
- medium pitch
- soft resonance
- natural conversational voice

Delivery:
- calm and confident
- moderate speaking rate
- consistent speaking rate throughout
- moderate energy
- natural sentence-final intonation
- restrained emotional expression

Maintain the same voice identity, pitch range,
speaking rate, energy, and overall vocal character
across all generated sentences.
```

Keep this instruction fixed during parameter experiments.

## 6. Use a fixed test set

Use the same 4–10 sentences for every experiment.

For example:

```text
Welcome back. Today we're going to explore something interesting.

The first thing you need to understand is how this system works.

Once you understand that, everything else becomes much easier.

Let's take a closer look at the example on screen.
```

Do not change the text while comparing parameters.

## 7. Tune parameters one at a time

Do not change everything simultaneously.

Suggested order:

1. Temperature
2. Top-K
3. Top-P
4. Subtalker temperature
5. Subtalker Top-K
6. Subtalker Top-P
7. Repetition penalty
8. Other parameters if needed

Keep the best configuration from each stage.

## 8. Initial temperature experiment

Try:

| Experiment | Temperature | Top-K | Top-P |
|---|---:|---:|---:|
| Baseline | 0.9 | 50 | 1.0 |
| A | 0.7 | 50 | 1.0 |
| B | 0.5 | 30 | 0.9 |
| C | 0.3 | 20 | 0.8 |
| D | 0.2 | 10 | 0.8 |
| E | 0.1 | 10 | 0.7 |

Goal: find the lowest variation that still sounds natural.

## 9. Test the subtalker separately

After finding a good main-generation configuration, tune:

```text
subtalker_temperature
subtalker_top_k
subtalker_top_p
```

Do not assume the best main-generation settings are automatically the best subtalker settings.

## 10. Keep experiments organized

Save outputs like:

```text
experiments/
├── baseline/
├── temp_0.7/
├── temp_0.5/
├── temp_0.3/
├── temp_0.2/
└── temp_0.1/
```

For each experiment, record:

- Parameters
- Seed
- Voice instruction
- Input text
- Resulting audio

## 11. Gradio client

After modifying the Space, inspect the endpoint:

```python
from gradio_client import Client

client = Client("YOUR_USERNAME/qwen3-tts")

client.view_api(all_endpoints=True)
```

Then update `client.predict()` to pass the new parameters exposed by the modified Space.

## 12. Important architecture consideration

Generating every sentence independently with Voice Design can still cause style drift:

```text
Voice description → Sentence 1
Voice description → Sentence 2
Voice description → Sentence 3
```

A potentially more consistent workflow is:

```text
Voice Design
     ↓
Generate one reference clip
     ↓
Create reusable voice-clone prompt
     ↓
Generate many sentences with the same voice
```

Qwen3-TTS supports a Voice Design → Voice Clone workflow intended for consistent character voices across multiple lines.

## 13. Future improvement

After tuning Voice Design, test the reusable Voice Clone workflow.

Target pipeline:

```text
Voice Design
     ↓
Reference audio
     ↓
Reusable voice prompt
     ↓
Sentence 1
Sentence 2
Sentence 3
Sentence 4
...
```

This may provide better consistency than independently regenerating the voice from the same description.

## 14. Recommended overall workflow

```text
1. Duplicate Qwen3-TTS HF Space
          ↓
2. Expose generation parameters
          ↓
3. Add fixed seed
          ↓
4. Lock voice instruction
          ↓
5. Create fixed test sentences
          ↓
6. Tune temperature
          ↓
7. Tune Top-K / Top-P
          ↓
8. Tune subtalker parameters
          ↓
9. Compare consistency + naturalness
          ↓
10. Test Voice Design → Voice Clone workflow
```

## Key principle

Optimize for:

> **Minimum style/speed variation while keeping speech natural.**

Do not optimize only for minimum randomness. Very restrictive sampling can reduce naturalness and expressiveness.
