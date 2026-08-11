# SignalShield — exhaustive product plan

## Source brief

The latest Ideabrowser email describes a service for small businesses whose outbound numbers may be shown as “Spam Likely”. The product concept includes registration, attestation, dispute workflows, monitoring, and later voice/CRM expansion.

Release 1 deliberately avoids the unsafe shortcut of dialing arbitrary third-party numbers or claiming that static metadata reveals a handset label. It is a truthful remediation workbench.

## Release 1

Included: responsive marketing, seeded demo workspace, browser-only local state, business identity profile, single-entry NANP validation, preparation-completeness readiness, number inventory, remediation cases, copyable submission packets, user-reported observations with provenance, timeline views, export/import/reset/delete controls, capability gates, CI, and Vercel deployment.

Excluded: carrier lookups, carrier verdicts, risk scores, outbound calls, call recording, telecom SDKs, third-party handset tests, automatic submission, authentication, server persistence, billing, CRM, AI answering, agency mode, telemetry, and customer-list bulk import.

## Core invariants

- Readiness measures profile completeness only.
- Every observation is demo fixture or user reported and visibly unverified.
- Retracted observations remain in exports but are excluded from packet output.
- Cases advance only after explicit user action.
- Packet generation never submits anything.
- Demo workspace state is discriminated with kind demo.
- Import accepts only schema signalshield.demo-export version 1 and demo kind.
- Release 1 has no application server endpoints or external integrations.
- Phone numbers are not sent to analytics.

## Routes

Public: /, /roadmap, /signin.

Demo: /demo, /demo/numbers, /demo/numbers/[id], /demo/profile, /demo/cases, /demo/observations, /demo/workspace.

## Flows

First visit: landing → demo → persistent demo ribbon → browser-only disclosure → seeded data.

Number intake: enter one number → structural NANP validation → de-duplicate → save locally → readiness checklist.

Packet: open case → review checklist → copy/print packet → user submits externally → record action manually.

Observation: choose number/ecosystem/surface → enter exact reported wording → store user_reported → retract with reason if needed.

Workspace: export → clear or delete → import strict schema → atomic replacement.

## Future phases

1. Accounts and sync: auth, organizations, Postgres, audit log, multi-device state.
2. Structural intelligence: number intelligence, CNAM, port history, registry reads, permitted assisted filing.
3. Measurement: owned handset lab, ownership verification, call-in observations, scheduling, drift alerts.
4. Automation and vendor feeds: consented provider linking, contracts, lawful feeds, no third-party handset calls.
5. Conversion: AI answering, CRM, follow-up, billing, agency workflows after retention is proven.

## Trust gates

Do not ship copy that implies a carrier was contacted, a handset was measured, a label was removed, or a reported observation was verified. Keep browser persistence visible and exportable. Keep future integrations gated and date-free.
