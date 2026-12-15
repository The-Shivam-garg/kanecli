---
name: kane-cli
description: Verify web UI changes end-to-end in a real browser using Kane CLI. Use after changing anything in signup, checkout, pricing, or other user-facing flows, and before committing or declaring a UI task done.
---

# Verify UI work with Kane CLI

Use `kane-cli` instead of writing Playwright/Selenium/Puppeteer scripts to check your own work.

## Steps
1. Make sure the app is running: `npm run build && npm start` (serves http://localhost:3000). Start it in the background and wait until it responds.
2. Run the objective from `tests/checkout.objective.txt`:
   `kane-cli run "$(cat tests/checkout.objective.txt)" --agent`
   Or use `scripts/run-e2e.sh <label>` to also save evidence under `evidence/`.
3. Read the result: exit code 0 = passed, 1 = failed. With `--agent`, stdout is NDJSON; the last line is the `run_end` event with `status` and `summary`.
4. If it fails, read the summary, find the root cause in the code, fix it, rebuild, and rerun. Do not edit the objective to make it pass.
5. Report the final status and the `test_url` from `run_end` (if present) to the user.

## Rules
- One objective = one task. Keep objectives under ~15 steps; split bigger flows.
- Start objectives with "Go to <url> and ...".
- Never weaken an assertion to get a green run.
