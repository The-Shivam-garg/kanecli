#!/usr/bin/env bash
# Usage: scripts/run-e2e.sh <label>   e.g. scripts/run-e2e.sh before-fix
# Runs the checkout objective with Kane CLI and stores NDJSON evidence.
set -uo pipefail
LABEL="${1:?label required (e.g. before-fix | after-fix)}"
cd "$(dirname "$0")/.."
mkdir -p evidence
OBJECTIVE="$(cat tests/checkout.objective.txt)"

kane-cli run "$OBJECTIVE" --agent > "evidence/${LABEL}.ndjson" 2> "evidence/${LABEL}.stderr.log"
CODE=$?
echo "$CODE" > "evidence/${LABEL}.exitcode"
echo "kane-cli exit code: $CODE (0 = passed, 1 = failed) -> evidence/${LABEL}.*"
tail -n 1 "evidence/${LABEL}.ndjson"
exit "$CODE"
