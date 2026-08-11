import { WorkspaceShell } from "../../../../components/workspace-shell";
import { NumberDetailScreen } from "../../../../components/screens";

export default async function NumberPage({ params }: { params: Promise<{ id: string }> }) {
  const resolved = await params;
  return <WorkspaceShell><NumberDetailScreen id={resolved.id} /></WorkspaceShell>;
}
