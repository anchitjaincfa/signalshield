import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) { return <p className="eyebrow">{children}</p>; }
export function Card({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) { return <section id={id} className={"card " + className}>{children}</section>; }
export function CardHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return <div className="card-header"><div>{eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}<h2>{title}</h2></div>{children}</div>;
}
export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "workflow" | "feedback" | "source" }) { return <span className={"pill pill-" + tone}>{children}</span>; }
export function Button({ children, href, variant = "primary", type = "button", onClick, disabled = false }: { children: ReactNode; href?: string; variant?: "primary" | "secondary" | "ghost" | "danger"; type?: "button" | "submit"; onClick?: () => void; disabled?: boolean }) {
  const className = "button button-" + variant;
  return href ? <a className={className} href={href}>{children}</a> : <button className={className} type={type} onClick={onClick} disabled={disabled}>{children}</button>;
}
export function ReadinessMeter({ score, compact = false }: { score: number; compact?: boolean }) {
  return <div className={compact ? "readiness compact" : "readiness"}><div className="readiness-top"><span>Filing readiness</span><strong>{score}%</strong></div><div className="meter" aria-label={"Filing readiness " + score + " percent"}><span style={{ width: score + "%" }} /></div>{!compact ? <p className="microcopy">A completeness measure for information you have prepared. It is not a carrier measurement.</p> : null}</div>;
}
export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) { return <div className="empty-state"><div className="empty-mark">—</div><h3>{title}</h3><p>{body}</p>{action}</div>; }
export function SourceChip({ source }: { source: "demo_fixture" | "user_reported" | "structural" | "self_reported" }) {
  const labels = { demo_fixture: "Demo fixture", user_reported: "User-reported", structural: "Structural", self_reported: "Self-reported" };
  return <Pill tone="source">{labels[source]}</Pill>;
}
export function CapabilityGate({ title, body, phase }: { title: string; body: string; phase: string }) {
  return <div className="capability-gate"><div className="capability-icon">○</div><div><div className="capability-title-row"><h3>{title}</h3><Pill tone="workflow">{phase}</Pill></div><p>{body}</p><span className="microcopy">Not measured in Release 1.</span></div></div>;
}
export function Stat({ label, value, hint }: { label: string; value: string | number; hint: string }) { return <div className="stat"><span className="stat-label">{label}</span><strong>{value}</strong><span className="microcopy">{hint}</span></div>; }
export function FormField({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) { return <label className="field"><span className="field-label">{label}</span>{children}{hint ? <span className="field-hint">{hint}</span> : null}</label>; }
export function PageIntro({ eyebrow, title, body, action }: { eyebrow: string; title: string; body: string; action?: ReactNode }) {
  return <div className="page-intro"><div><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p className="lead">{body}</p></div>{action ? <div className="page-action">{action}</div> : null}</div>;
}