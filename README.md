# Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Fawulana/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95-entry/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Fawulana/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95-entry/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

For each line of the input, writes the length of its longest palindromic
substring. Characters are compared exactly as written — letter case, spaces
and punctuation all count — and an empty line answers 0.

The solution is Manacher's algorithm over the raw bytes of each line:
linear time per line, no sentinel characters inserted into the text, so
lines containing characters such as `^`, `#` or `$` are handled exactly.
Node.js built-in modules only, no dependencies, fully offline and
deterministic.

## Run

The program reads the sole `<id>.in` file from `MAKEFUN_INPUT_DIR`
(falling back to `/input`) and writes `<id>.out`, one decimal integer per
input line, to `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Requires Node.js 22 or later (which runs TypeScript directly).
