# SignalShield

SignalShield is a truthful, browser-local remediation workbench for small businesses preparing caller-reputation follow-up.

Release 1 is intentionally a demo-only experience at /demo/*:

- seed a synthetic business profile and three controlled numbers;
- review preparation completeness without treating it as a carrier verdict;
- track explicit manual remediation steps;
- record customer-reported observations with provenance;
- generate copyable and printable packets that are visibly synthetic and not filing-ready;
- export, import, reset, or delete the browser-local workspace.

No account, server persistence, telecom integration, carrier lookup, handset measurement, outbound call action, or automatic submission is included.

Development: install dependencies, then run npm run check or npm run dev.

npm run check runs lint, TypeScript validation, unit tests, release-policy checks, and a production build. The GitHub Actions workflow runs the same gates on every push and pull request.

See docs/plan.md for the product plan, trust boundaries, and future phases.
