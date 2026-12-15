# Project notes for Antigravity Code

- Next.js 14 (App Router), plain JS. `npm run build && npm start` serves on :3000.
- Pricing logic lives in `lib/pricing.js`.
- After any change to signup, checkout, or pricing, use the `kane-cli` skill to run `tests/checkout.objective.txt` and confirm it passes before finishing.
