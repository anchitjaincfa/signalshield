export type WorkspaceKind = "demo";
export type CaseStatus = "draft" | "ready" | "submitted" | "waiting" | "resolved" | "closed";
export type ObservationStatus = "active" | "retracted";
export type ObservationSource = "demo_fixture" | "user_reported";
export type ObservationLabel = "spam_likely" | "scam_likely" | "business_name" | "no_label" | "other";

export interface BusinessProfile {
  id: string; legalName: string; publicName: string; website: string; category: string; address: string;
  contactName: string; contactEmail: string; callPurpose: string; callerName: string; provider: string;
  providerAccountConfirmed: boolean;
  registryStatus: "unknown" | "not_started" | "user_reported_submitted" | "user_reported_confirmed";
  attestation: "unknown" | "user_reported" | "not_recorded"; updatedAt: string;
}
export interface ControlledNumber {
  kind: "demo"; id: string; e164: string; display: string; label: string; provider: string; purpose: string;
  status: "active" | "needs_attention" | "archived"; profileId: string; createdAt: string; updatedAt: string;
}
export interface ReadinessCheck { key: string; label: string; complete: boolean; explanation: string; weight: number; }
export interface ReadinessResult { score: number; completed: number; total: number; checks: ReadinessCheck[]; label: "not_ready" | "in_progress" | "prepared"; disclaimer: "preparation_completeness_only"; }
export interface RemediationCase {
  recordKind: "demo"; id: string; numberId: string; title: string; target: string;
  kind: "registry" | "provider_attestation" | "caller_name" | "carrier_review";
  status: CaseStatus; priority: "low" | "medium" | "high"; nextStep: string; dueDate: string; createdAt: string; updatedAt: string;
  submittedAt?: string; resolutionNote?: string;
}
export interface Observation {
  kind: "demo"; id: string; numberId: string; observedAt: string; recordedAt: string; source: ObservationSource;
  reporterRole: "owner" | "staff" | "customer"; network: string;
  surface: "incoming_call_screen" | "voicemail" | "caller_id_app" | "customer_statement" | "unknown";
  label: ObservationLabel; labelText: string; note: string; status: ObservationStatus;
  retractionReason?: string; retractedAt?: string;
}
export interface DemoWorkspace {
  kind: "demo"; schemaVersion: 1; workspaceId: "demo-local"; profile: BusinessProfile;
  numbers: ControlledNumber[]; cases: RemediationCase[]; observations: Observation[];
  lastExportedAt?: string; updatedAt: string;
}
export interface PhoneValidationSuccess { ok: true; e164: string; display: string; warnings: string[]; }
export interface PhoneValidationFailure {
  ok: false; code: "empty" | "characters" | "country" | "digits" | "area_code" | "exchange" | "n11" | "reserved_555"; message: string;
}
export type PhoneValidation = PhoneValidationSuccess | PhoneValidationFailure;

export function validateNANP(input: string): PhoneValidation {
  const raw = input.trim();
  if (!raw) return { ok: false, code: "empty", message: "Enter a phone number." };
  if (!/^[+0-9().\-\s]+$/.test(raw)) return { ok: false, code: "characters", message: "Use digits and standard phone punctuation only." };
  const compact = raw.replace(/[().\-\s]/g, "");
  let digits = "";
  if (/^\+1\d{10}$/.test(compact)) digits = compact.slice(2);
  else if (/^1\d{10}$/.test(compact)) digits = compact.slice(1);
  else if (/^\d{10}$/.test(compact)) digits = compact;
  else if (compact.startsWith("+") && !compact.startsWith("+1")) return { ok: false, code: "country", message: "Release 1 accepts North American numbers beginning with +1." };
  else return { ok: false, code: "digits", message: "Enter a valid 10-digit North American number." };
  const area = digits.slice(0, 3); const exchange = digits.slice(3, 6); const subscriber = digits.slice(6);
  if (area[0] < "2" || area[0] > "9" || area === "911") return { ok: false, code: "area_code", message: "The area code is not structurally valid." };
  if (exchange[0] < "2" || exchange[0] > "9") return { ok: false, code: "exchange", message: "The exchange must begin with 2–9." };
  if ((area[1] === "1" && area[2] === "1") || (exchange[1] === "1" && exchange[2] === "1")) return { ok: false, code: "n11", message: "N11 service codes cannot be added as business numbers." };
  if (exchange === "555" && Number(subscriber) >= 100 && Number(subscriber) <= 199) return { ok: false, code: "reserved_555", message: "That 555 block is reserved for fictional use." };
  return { ok: true, e164: "+1" + digits, display: "(" + area + ") " + exchange + "-" + subscriber, warnings: ["Format validation only. Assignment, provider, and reputation are not verified."] };
}

export function calculateReadiness(input: { profile: BusinessProfile; number: ControlledNumber }): ReadinessResult {
  const p = input.profile;
  const checks: ReadinessCheck[] = [
    { key: "identity", label: "Legal and public business names", complete: Boolean(p.legalName && p.publicName), explanation: "Used for the identity section of a packet.", weight: 15 },
    { key: "contact", label: "Authorized contact", complete: Boolean(p.contactName && p.contactEmail), explanation: "Gives a destination a responsible contact.", weight: 10 },
    { key: "category", label: "Business category", complete: Boolean(p.category), explanation: "Adds context to the business identity.", weight: 10 },
    { key: "purpose", label: "Customer-facing calling purpose", complete: Boolean(p.callPurpose), explanation: "Explains why customers receive calls.", weight: 15 },
    { key: "caller_name", label: "Preferred caller name", complete: Boolean(p.callerName), explanation: "Records the name the business wants customers to recognize.", weight: 10 },
    { key: "provider", label: "Originating provider entered", complete: Boolean(p.provider && p.providerAccountConfirmed), explanation: "Records a user-entered provider account note.", weight: 10 },
    { key: "registry", label: "Registry action recorded", complete: p.registryStatus === "user_reported_submitted" || p.registryStatus === "user_reported_confirmed", explanation: "Records a user-entered registry action.", weight: 10 },
    { key: "attestation", label: "Attestation posture recorded", complete: p.attestation === "user_reported", explanation: "Records a user-entered attestation note.", weight: 10 },
    { key: "reference", label: "Website or business address", complete: Boolean(p.website || p.address), explanation: "Adds a public business reference.", weight: 5 },
    { key: "number", label: "Number passes format validation", complete: validateNANP(input.number.e164).ok, explanation: "Checks structure only, not assignment or reputation.", weight: 5 }
  ];
  const totalWeight = checks.reduce((sum, check) => sum + check.weight, 0);
  const completedWeight = checks.filter(check => check.complete).reduce((sum, check) => sum + check.weight, 0);
  const score = Math.round(completedWeight / totalWeight * 100);
  return { score, completed: checks.filter(check => check.complete).length, total: checks.length, checks, label: score >= 80 ? "prepared" : score >= 40 ? "in_progress" : "not_ready", disclaimer: "preparation_completeness_only" };
}

export type CaseEvent = { type: "generate_packet"; at: string } | { type: "mark_submitted"; at: string } | { type: "mark_waiting"; at: string } | { type: "resolve"; at: string; note: string } | { type: "close"; at: string };
export function advanceCase(item: RemediationCase, event: CaseEvent): { ok: true; value: RemediationCase } | { ok: false; error: string } {
  if (new Date(event.at).getTime() < new Date(item.updatedAt).getTime()) return { ok: false, error: "This event is older than the case." };
  if (event.type === "generate_packet" && item.status === "draft") return { ok: true, value: { ...item, status: "ready", updatedAt: event.at } };
  if (event.type === "mark_submitted" && item.status === "ready") return { ok: true, value: { ...item, status: "submitted", submittedAt: event.at, updatedAt: event.at, nextStep: "Record any response when it arrives." } };
  if (event.type === "mark_waiting" && item.status === "submitted") return { ok: true, value: { ...item, status: "waiting", updatedAt: event.at, nextStep: "Add a response note or keep the case open." } };
  if (event.type === "resolve" && (item.status === "submitted" || item.status === "waiting")) {
    if (!event.note.trim()) return { ok: false, error: "Add a note explaining the outcome." };
    return { ok: true, value: { ...item, status: "resolved", resolutionNote: event.note.trim(), updatedAt: event.at, nextStep: "Review the case history before closing." } };
  }
  if (event.type === "close" && item.status === "resolved") return { ok: true, value: { ...item, status: "closed", updatedAt: event.at, nextStep: "Closed by the user." } };
  return { ok: false, error: "That status transition is not available." };
}
export function retractObservation(item: Observation, at: string, reason: string): { ok: true; value: Observation } | { ok: false; error: string } {
  if (item.source === "demo_fixture") return { ok: false, error: "Demo fixtures are immutable." };
  if (item.status === "retracted") return { ok: false, error: "This observation is already retracted." };
  if (!reason.trim()) return { ok: false, error: "Add a reason before retracting." };
  return { ok: true, value: { ...item, status: "retracted", retractionReason: reason.trim(), retractedAt: at } };
}
export interface Packet { title: string; target: string; generatedAt: string; header: string; footer: string; fields: { label: string; value: string }[]; checklist: string[]; observations: Observation[]; text: string; }
export function makePacket(item: RemediationCase, number: ControlledNumber, profile: BusinessProfile, observations: Observation[], generatedAt: string): Packet {
  const included = observations.filter(observation => observation.numberId === number.id && observation.status === "active");
  const lines = ["DEMO MODE — SYNTHETIC, BROWSER-LOCAL PREVIEW — NOT FILING-READY", "Prepared by " + (profile.legalName || "the business") + " using SignalShield.", "", "SUBMISSION PACKET", "Target: " + item.target, "Number: " + number.e164, "Purpose: " + (number.purpose || profile.callPurpose || "Not entered"), "", "Business legal name: " + profile.legalName, "Public business name: " + profile.publicName, "Business category: " + profile.category, "Authorized contact: " + profile.contactName + " <" + profile.contactEmail + ">", "Website: " + profile.website, "", "Customer-reported incidents (unverified, reported by the filer)", "The statements below were entered by the filer. SignalShield has not independently verified them."];
  included.forEach(observation => { lines.push("- " + observation.observedAt + " · " + observation.labelText + " · " + observation.network + " · " + observation.surface.replaceAll("_", " ")); if (observation.note) lines.push("  Note: " + observation.note); });
  lines.push("", "Checklist", "1. Review every field before submitting.", "2. Confirm the destination accepts this request.", "3. Submit through the destination yourself.", "4. Record the submission date and reference manually.", "", "SignalShield has not independently verified these statements.");
  return { title: item.title, target: item.target, generatedAt, header: lines[0], footer: "DEMO MODE — SYNTHETIC, BROWSER-LOCAL PREVIEW — NOT FILING-READY", fields: [{ label: "Business legal name", value: profile.legalName }, { label: "Public business name", value: profile.publicName }, { label: "Phone number", value: number.e164 }, { label: "Business category", value: profile.category }, { label: "Calling purpose", value: number.purpose || profile.callPurpose }], checklist: ["Review every field before submitting.", "Confirm the destination accepts this request.", "Submit through the destination yourself.", "Record the submission date and reference manually."], observations: included, text: lines.join("\n") };
}
export interface WorkspaceFile { schema: "signalshield.demo-export"; version: 1; workspaceKind: "demo"; exportedAt: string; payload: DemoWorkspace; }
export function toWorkspaceFile(workspace: DemoWorkspace, exportedAt: string): WorkspaceFile { return { schema: "signalshield.demo-export", version: 1, workspaceKind: "demo", exportedAt, payload: workspace }; }
export function parseWorkspaceFile(input: string): { ok: true; value: DemoWorkspace } | { ok: false; error: string } {
  if (input.length > 2000000) return { ok: false, error: "This file is larger than the 2MB Release 1 limit." };
  let raw: unknown; try { raw = JSON.parse(input); } catch { return { ok: false, error: "The selected file is not valid JSON." }; }
  if (!raw || typeof raw !== "object") return { ok: false, error: "The selected file is not an object." };
  const envelope = raw as Record<string, unknown>;
  if (envelope.schema !== "signalshield.demo-export" || envelope.version !== 1) return { ok: false, error: "This is not a supported SignalShield export." };
  if (envelope.workspaceKind !== "demo") return { ok: false, error: "Only demo workspaces can be imported in Release 1." };
  if (!envelope.payload || typeof envelope.payload !== "object") return { ok: false, error: "The export payload is missing." };
  const workspace = envelope.payload as DemoWorkspace;
  if (workspace.kind !== "demo" || workspace.schemaVersion !== 1 || !Array.isArray(workspace.numbers) || !Array.isArray(workspace.cases) || !Array.isArray(workspace.observations) || !workspace.profile || workspace.numbers.some(item => !item || item.kind !== "demo") || workspace.cases.some(item => !item || item.recordKind !== "demo") || workspace.observations.some(item => !item || item.kind !== "demo")) return { ok: false, error: "The export payload failed demo provenance validation." };
  return { ok: true, value: workspace };
}
export function makeId(prefix: string): string { return prefix + "-" + Math.random().toString(36).slice(2, 9); }
export function shortDate(value: string): string { return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value)); }
export function statusText(status: CaseStatus): string { return status === "waiting" ? "Awaiting response" : status.charAt(0).toUpperCase() + status.slice(1); }
export function observationLabelText(label: ObservationLabel): string { if (label === "spam_likely") return "Spam Likely"; if (label === "scam_likely") return "Scam Likely"; if (label === "business_name") return "Business name"; if (label === "no_label") return "No label reported"; return "Other"; }