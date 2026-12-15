# Kane CLI + Antigravity Code: end-to-end checkout demo

A tiny Next.js store (signup → checkout with coupon → confirmation) used to show an AI coding agent
**finding a real bug with a plain-English browser test, fixing it, and proving the fix**.

What's inside:

| Piece | Where |
|---|---|
| Next.js signup + checkout app | `app/`, `lib/pricing.js` |
| Kane CLI test objective | `tests/checkout.objective.txt` |
| Antigravity skill | `.Antigravity/skills/kane-cli/SKILL.md`, `Antigravity.md` |
| Evidence runner | `scripts/run-e2e.sh` |
| Evidence output | `evidence/` |

The repo has two commits tagged **`v1-buggy`** and **`v2-fixed`**.
The bug: coupon `SAVE10` *adds* 10% to the price instead of subtracting it
(`$49.00` → `$53.90` instead of `$44.10`).

## 1. Prerequisites

- Node.js 18+ and npm
- Google Chrome (stable). Kane CLI drives your local Chrome. If it's in a non-standard location: `export KANE_CLI_CHROME_PATH=/path/to/chrome`
- A TestMu AI (formerly LambdaTest) account for `kane-cli login`
- Optional: [Claude Code](https://docs.claude.com/en/docs/claude-code/overview)

## 2. Install Kane CLI

```bash
npm install -g @testmuai/kane-cli
# or: brew install LambdaTest/kane/kane-cli
kane-cli --version
kane-cli login          # interactive; flag-based login exists for CI (see kane-cli --help)
```

Sanity check:

```bash
kane-cli run "Go to https://example.com and assert the page title contains 'Example'"
echo $?   # 0 = passed, 1 = failed
```

## 3. Run the app

```bash
git clone <this-repo> && cd kane-checkout-demo
npm install
git checkout v1-buggy
npm run build && npm start        # http://localhost:3000
```

## 4. The failing run

In a second terminal:

```bash
scripts/run-e2e.sh before-fix
```

Expected: exit code **1**; the final NDJSON line (`run_end`) has `"status":"failed"` and a summary saying the
total was `$53.90`, not `$44.10`. Evidence lands in `evidence/before-fix.*`.

## 5. Fix it (manually or with Claude Code)

**With Claude Code**, from the repo root:

```
claude
> The checkout test in tests/checkout.objective.txt is failing. Use the kane-cli skill to reproduce it,
> find the root cause, fix it, and rerun until it passes.
```

The skill tells Claude to run Kane CLI, read the failure, fix the code, rebuild and rerun, without editing the test.

**Manually**: in `lib/pricing.js` change

```diff
-  return +(price + discount).toFixed(2);
+  return +(price - discount).toFixed(2);
```

(`git checkout v2-fixed` has this applied.)

## 6. The passing rerun

Stop the server, rebuild, restart, then:

```bash
npm run build && npm start
scripts/run-e2e.sh after-fix
```

Expected: exit code **0**, `"status":"passed"`. Commit `evidence/before-fix.*` and `evidence/after-fix.*`
together with the fix so reviewers can see both runs. `run_end` may include a `test_url` link to the full run in TestMu AI.

## Notes

- `--agent` makes Kane CLI print NDJSON (one event per line) to stdout, which is what the script stores.
- Kane CLI is an AI agent, so wording of summaries varies between runs; rely on the exit code and `status`.
- Don't commit credentials. Kane CLI keeps them under `~/.testmuai/kaneai/`.
- Official agent skill docs: https://testmuai.com/kane-cli/agents.md. This repo ships a minimal skill of its own so it works standalone.
