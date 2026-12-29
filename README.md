# Reverse Lines — First to Pass

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/erniemuse536-a11y/reverse-lines-first-pass/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/erniemuse536-a11y/reverse-lines-first-pass/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

A tiny, dependency-free Node 22 program that reverses the order of lines in each input file. It reads every `<id>.in` file from the input directory, writes the reversed lines to `<id>.out` in the output directory, preserves whether the file ends with a newline, normalizes CRLF line endings to LF, handles empty and single-line files, and also prints the first input file's result to stdout.

## Run it

```sh
mkdir -p input output
printf 'alpha\nbeta\ngamma\n' > input/example.in
MAKEFUN_INPUT_DIR=input MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/example.out
```

Expected output:

```text
gamma
beta
alpha
```

<sub>Entered on [make.fun](https://make.fun/?ref=fw5z9wc4&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) for the [reverse the lines of a file bounty](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c). Referral: https://make.fun/?ref=fw5z9wc4</sub>
