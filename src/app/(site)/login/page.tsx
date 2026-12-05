import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { safeNext } from "@/lib/validators";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const query = await searchParams;
  const next = safeNext(query.next || "/dashboard");
  return (
    <div className="wrap page-block">
      <PageIntro kicker="Sign in" title="Open your day book." lede="Use the email and password for this install." />
      <div className="split">
        <div className="panel">
          <LoginForm next={next} />
        </div>
        <aside className="panel">
          <h2>New here</h2>
          <p>A new account opens a personal book with the member role. You can write your own days and download your own CSV.</p>
          <Link className="btn btn-violet" href="/register">
            Create an account
          </Link>
        </aside>
      </div>
    </div>
  );
}
