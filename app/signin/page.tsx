import Link from "next/link";
import { Button, Card, Eyebrow } from "../../components/ui";

export default function SignInPage() {
  return <main className="center-page"><Card className="signin-card"><Eyebrow>Accounts are a future phase</Eyebrow><h1>No account needed for the preview.</h1><p className="lead">Release 1 keeps the workspace in this browser so you can inspect the workflow without credentials or a server database.</p><Button href="/demo">Open the demo</Button><Link className="text-link" href="/">Back to landing</Link></Card></main>;
}
