import type { DemoWorkspace } from "./domain";

export const DEMO_NOW = "2026-08-10T10:00:00.000Z";

export function createDemoWorkspace(): DemoWorkspace {
  return {
    kind: "demo", schemaVersion: 1, workspaceId: "demo-local", updatedAt: DEMO_NOW,
    profile: {
      id: "profile-acme", legalName: "Acme Heating & Cooling LLC", publicName: "Acme HVAC",
      website: "https://acme-hvac.example", category: "Home services", address: "101 Market Street, San Francisco, CA",
      contactName: "Jordan Lee", contactEmail: "jordan@acme-hvac.example",
      callPurpose: "Appointment confirmations, estimates, and service follow-up", callerName: "Acme HVAC",
      provider: "Business voice provider", providerAccountConfirmed: true,
      registryStatus: "user_reported_submitted", attestation: "user_reported", updatedAt: DEMO_NOW
    },
    numbers: [
      { kind: "demo", id: "num-dispatch", e164: "+14152222186", display: "(415) 222-2186", label: "Dispatch line", provider: "Business voice provider", purpose: "New service calls and appointment confirmations", status: "needs_attention", profileId: "profile-acme", createdAt: "2026-08-02T09:00:00.000Z", updatedAt: "2026-08-10T08:30:00.000Z" },
      { kind: "demo", id: "num-after-hours", e164: "+12132222148", display: "(213) 222-2148", label: "After-hours line", provider: "Business voice provider", purpose: "Existing customer follow-up", status: "active", profileId: "profile-acme", createdAt: "2026-08-04T09:00:00.000Z", updatedAt: "2026-08-09T15:30:00.000Z" },
      { kind: "demo", id: "num-estimates", e164: "+16502222172", display: "(650) 222-2172", label: "Estimates line", provider: "Business voice provider", purpose: "Estimate follow-up", status: "active", profileId: "profile-acme", createdAt: "2026-08-05T09:00:00.000Z", updatedAt: "2026-08-08T13:10:00.000Z" }
    ],
    cases: [
      { recordKind: "demo", id: "case-registry", numberId: "num-dispatch", title: "Prepare registry profile", target: "Free Caller Registry", kind: "registry", status: "ready", priority: "high", nextStep: "Review the packet and submit it yourself.", dueDate: "2026-08-13", createdAt: "2026-08-06T09:00:00.000Z", updatedAt: "2026-08-10T08:20:00.000Z" },
      { recordKind: "demo", id: "case-provider", numberId: "num-dispatch", title: "Document provider posture", target: "Provider support", kind: "provider_attestation", status: "draft", priority: "medium", nextStep: "Add the provider account reference to your profile.", dueDate: "2026-08-15", createdAt: "2026-08-07T09:00:00.000Z", updatedAt: "2026-08-09T10:00:00.000Z" },
      { recordKind: "demo", id: "case-caller-name", numberId: "num-after-hours", title: "Review caller name details", target: "Caller name update", kind: "caller_name", status: "submitted", priority: "low", nextStep: "Record a response if the provider sends one.", dueDate: "2026-08-20", createdAt: "2026-08-03T09:00:00.000Z", updatedAt: "2026-08-08T11:00:00.000Z", submittedAt: "2026-08-08T11:00:00.000Z" },
      { recordKind: "demo", id: "case-profile", numberId: "num-estimates", title: "Complete business identity", target: "Business profile", kind: "carrier_review", status: "waiting", priority: "medium", nextStep: "Keep the profile current and record any customer report.", dueDate: "2026-08-22", createdAt: "2026-08-01T09:00:00.000Z", updatedAt: "2026-08-07T14:00:00.000Z", submittedAt: "2026-08-07T14:00:00.000Z" }
    ],
    observations: [
      { kind: "demo", id: "obs-1", numberId: "num-dispatch", observedAt: "2026-08-09", recordedAt: DEMO_NOW, source: "demo_fixture", reporterRole: "customer", network: "Verizon (reported by customer)", surface: "customer_statement", label: "spam_likely", labelText: "Customer reported seeing “Spam Likely”", note: "Customer asked whether the dispatch line was safe to answer.", status: "active" },
      { kind: "demo", id: "obs-2", numberId: "num-dispatch", observedAt: "2026-08-07", recordedAt: DEMO_NOW, source: "demo_fixture", reporterRole: "customer", network: "Unknown", surface: "customer_statement", label: "no_label", labelText: "Customer reported no warning", note: "A second customer said the call arrived without a warning.", status: "active" },
      { kind: "demo", id: "obs-3", numberId: "num-after-hours", observedAt: "2026-08-05", recordedAt: DEMO_NOW, source: "demo_fixture", reporterRole: "staff", network: "AT&T (reported)", surface: "caller_id_app", label: "business_name", labelText: "Business name appeared", note: "Recorded from a staff member’s report; not independently verified.", status: "active" },
      { kind: "demo", id: "obs-4", numberId: "num-estimates", observedAt: "2026-08-03", recordedAt: DEMO_NOW, source: "demo_fixture", reporterRole: "customer", network: "Unknown", surface: "voicemail", label: "no_label", labelText: "Customer reported no warning", note: "Synthetic fixture only; no handset or provider system was measured.", status: "active" },
      { kind: "demo", id: "obs-5", numberId: "num-after-hours", observedAt: "2026-08-02", recordedAt: DEMO_NOW, source: "demo_fixture", reporterRole: "staff", network: "T-Mobile (reported)", surface: "caller_id_app", label: "business_name", labelText: "Business name appeared", note: "Recorded as a staff report and not independently verified.", status: "active" },
      { kind: "demo", id: "obs-6", numberId: "num-dispatch", observedAt: "2026-07-31", recordedAt: DEMO_NOW, source: "demo_fixture", reporterRole: "customer", network: "Verizon (reported)", surface: "customer_statement", label: "spam_likely", labelText: "Customer reported seeing “Spam Likely”", note: "Synthetic fixture only; preserve as an unverified customer report.", status: "active" }
    ]
  };
}
