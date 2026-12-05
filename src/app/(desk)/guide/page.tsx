import { PageIntro } from "@/components/bits";
import { publicBrand } from "@/lib/settings";

export default async function GuidePage() {
  const brand = await publicBrand();
  return (
    <div className="prose stack">
      <PageIntro
        kicker="Guide"
        title="How to keep the line."
        lede={`${brand.bookName} is ready when wordEnabled is ${brand.wordEnabled ? "on" : "off"}.`}
      />
      <h2>Write</h2>
      <p>
        Open New day. Choose the date, type one mood word, and write one sentence. Save. If that date already exists,
        the desk asks you to edit the existing line.
      </p>
      <h2>The job</h2>
      <p>
        Saving queues DAY_WORD. The job stores the mood word when wordEnabled is on. You will see Not stored yet until
        someone runs the due jobs from the house desk, or until the server runs npm run jobs. A notice appears if your
        preference allows it.
      </p>
      <h2>Read</h2>
      <p>
        Today shows the current line. Week shows seven dates. Calendar shows the month. Lexicon counts stored words.
        The sentence is visible on the day page. It is not in the CSV.
      </p>
      <h2>Edit</h2>
      <p>
        Changing the mood word clears the stored word and queues DAY_WORD again. Changing only the sentence keeps the
        stored word. Removing a day removes its sentence with it.
      </p>
      <h2>House desk</h2>
      <p>
        Staff and admin can open the house desk. Staff can help with days, jobs, the journal, and settings. Staff cannot
        edit roles and cannot delete people. Those actions are refused on the server.
      </p>
    </div>
  );
}
