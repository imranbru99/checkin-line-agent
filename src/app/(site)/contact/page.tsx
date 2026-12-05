import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { publicBrand } from "@/lib/settings";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const query = await searchParams;
  const brand = await publicBrand();
  return (
    <div className="wrap page-block">
      <PageIntro
        kicker="Contact"
        title="Write to the day desk."
        lede={`Messages stay on this install for the house desk to read. They are not emailed. Studio mail for this book is ${brand.supportEmail}.`}
      />
      {query.sent ? <p className="note-ok">The desk has the message.</p> : null}
      <div className="split">
        <ContactForm />
        <aside className="panel">
          <h2>What to include</h2>
          <p>Say whether you want a personal book, a house desk, or a question about the CSV. Include a reply email you actually read.</p>
          <p className="muted">Day Word does not take payment on this form and does not accept file uploads.</p>
        </aside>
      </div>
    </div>
  );
}
