import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="wrap page-block prose">
      <PageIntro
        kicker="Terms"
        title="Use of this day book."
        lede="By opening an account you agree to keep the book as a personal log and to leave the house desk to the people who run this install."
      />
      <p>
        Day Word provides software for recording a mood word and a sentence. It does not provide medical care, a
        diagnosis, or a treatment plan. You are responsible for the words you choose to store.
      </p>
      <p>
        You may not use the book to break the law, to impersonate another person, or to disrupt the desk. Admins may
        deactivate an account. Staff may edit days they are allowed to edit. Staff may not delete accounts or rewrite
        role permissions.
      </p>
      <p>
        Listed prices are descriptions of plans. This install does not complete a purchase. A house or studio arrangement
        is agreed outside the software.
      </p>
      <p>
        The journal is published for readers of the practice. Do not copy a post into another product and present it as
        your own essay. Short quotation with credit is welcome.
      </p>
      <p>The book is provided as the software on this install. Keep your own copy of any CSV you need to retain.</p>
    </div>
  );
}
