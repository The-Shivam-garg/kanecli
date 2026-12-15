import Link from "next/link";
import { PLAN } from "../lib/pricing";

export default function Home() {
  return (
    <main>
      <h1>Acme Pro</h1>
      <p>{PLAN.name} — ${PLAN.price}</p>
      <Link href="/signup" data-testid="get-started">Get started</Link>
    </main>
  );
}
