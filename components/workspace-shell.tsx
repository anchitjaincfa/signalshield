"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWorkspace } from "./workspace-provider";
import { Button, Pill } from "./ui";

const nav = [
  { href: "/demo", label: "Overview" },
  { href: "/demo/numbers", label: "Numbers" },
  { href: "/demo/profile", label: "Business profile" },
  { href: "/demo/cases", label: "Cases" },
  { href: "/demo/observations", label: "Observations" },
  { href: "/demo/workspace", label: "Workspace" }
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { workspace } = useWorkspace();
  return (
    <div className="app-frame">
      <aside className="sidebar">
        <Link className="brand" href="/"><span className="brand-mark">S</span><span>SignalShield</span></Link>
        <div className="sidebar-label">Local preview</div>
        <nav className="nav-list" aria-label="Workspace">
          {nav.map(function(item) {
            const active = item.href === "/demo" ? pathname === "/demo" : pathname.startsWith(item.href);
            return <Link key={item.href} className={active ? "nav-link active" : "nav-link"} href={item.href}><span className="nav-dot" />{item.label}</Link>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <Link className="nav-link" href="/roadmap"><span className="nav-dot" />Roadmap</Link>
          <p className="sidebar-note">No carrier lookups, calling, or external persistence are connected here.</p>
        </div>
      </aside>
      <div className="app-content">
        <div className="demo-ribbon"><span><strong>Demo mode</strong> · browser-only preview</span><span>No carrier data connected</span></div>
        <header className="mobile-header"><Link className="brand" href="/"><span className="brand-mark">S</span><span>SignalShield</span></Link><Pill tone="workflow">Demo</Pill></header>
        <main className="main-content">{children}</main>
        <footer className="app-footer"><span>SignalShield Release 1</span><span>Prepared locally · last change {new Date(workspace.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></footer>
      </div>
    </div>
  );
}
