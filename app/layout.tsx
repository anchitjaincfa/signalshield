import type { Metadata } from "next";
import "./globals.css";
import { WorkspaceProvider } from "../components/workspace-provider";

export const metadata: Metadata = {
  title: "SignalShield — remediation workbench",
  description: "Prepare and track caller-reputation remediation without pretending to measure carrier labels."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><WorkspaceProvider>{children}</WorkspaceProvider></body></html>;
}
