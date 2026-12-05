import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <div className="wrap page-block prose">
      <PageIntro
        kicker="Access"
        title="How the linen desk is meant to be used."
        lede="Day Word aims for a book you can read in light linen or in a darker violet theme, with a keyboard, and without a timer."
      />
      <p>
        A skip link moves focus to the main content. The theme control is a button labeled Light or Dark. The choice is
        stored in this browser under dayword-theme. The default is the linen light theme.
      </p>
      <p>
        Forms have visible labels. Errors are written as text next to the form, not as color alone. Focus outlines use
        the violet stitch. The month grid stacks on a narrow screen so the words remain readable.
      </p>
      <p>
        The day detail can be printed. The print view hides the navigation. The CSV is plain text with a header row, so
        a spreadsheet or a screen reader can open it.
      </p>
      <p>
        If a page is hard to use, write to the desk from the contact form and name the page and the barrier. The house
        desk reads those messages inside the product.
      </p>
    </div>
  );
}
