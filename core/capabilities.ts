export const capabilityManifest = [
  {
    id: "carrier-measurement",
    phase: "Phase 4",
    title: "Carrier measurement",
    summary: "Owned-device measurement will make handset observations explicit and reproducible.",
    requirement: "A controlled device lab, number-ownership verification, and a separately reviewed ingest path."
  },
  {
    id: "provider-integrations",
    phase: "Phase 3",
    title: "Provider intelligence",
    summary: "Permitted provider data may add structural context and registry status reads.",
    requirement: "Provider contracts, privacy review, and a versioned adapter boundary."
  },
  {
    id: "accounts",
    phase: "Phase 2",
    title: "Accounts and sync",
    summary: "A server-backed workspace will support multi-device collaboration.",
    requirement: "Authentication, an organization model, database credentials, and an export-compatible migration."
  },
  {
    id: "conversion",
    phase: "Phase 6",
    title: "Answering and follow-up",
    summary: "Answering, CRM, billing, and agency workflows belong after the remediation loop proves retention.",
    requirement: "A separate product decision, integrations, and new safety review."
  }
] as const;
