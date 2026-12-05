import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <div className="wrap page-block">
      <PageIntro
        kicker="Register"
        title="Open a personal day book."
        lede="You will get the member role. The house desk can change it later if this install is shared."
      />
      <div className="split">
        <div className="panel">
          <RegisterForm />
        </div>
        <aside className="panel">
          <h2>Already have a book</h2>
          <p>Sign in to write today, review the week, or download the date and mood word file.</p>
          <Link href="/login">Sign in</Link>
        </aside>
      </div>
    </div>
  );
}
