import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "FAQ" };

const FAQ = [
  ["What does a day line contain?", "A calendar date, one mood word, and one sentence. The word is stored by the DAY_WORD job. The sentence is stored as an ordinary note."],
  ["Can I keep two lines on the same date?", "No. Each person has one line per date. Open that day and edit the word or the sentence."],
  ["When does the mood word appear as stored?", "After DAY_WORD runs, and only if wordEnabled is on. Until then the desk says the word is not stored yet."],
  ["What is in the CSV?", "Two columns: date and mood word. The sentence is never a column."],
  ["Who can see my sentence?", "You can. Staff and admin who have access to every day book can also read ordinary sentences on this install. The public site cannot."],
  ["Can staff delete my account?", "No. Deleting a person and editing role permissions are refused in the server actions unless the signed-in role is admin."],
  ["Does Day Word email me?", "No. A stored word can create an in-app notice if you leave that preference on."],
  ["Is the mood word a clinical score?", "No. It is the word you typed. Day Word does not diagnose a mood condition."],
  ["How do I ask for a house install?", "Use the contact form. The desk stores the message. There is no checkout on this site."],
];

export default function FaqPage() {
  return (
    <div className="wrap page-block">
      <PageIntro kicker="FAQ" title="Questions the desk hears often." />
      <div className="stack">
        {FAQ.map(([question, answer]) => (
          <section key={question} className="panel">
            <h2>{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
