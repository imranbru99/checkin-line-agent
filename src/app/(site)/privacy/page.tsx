import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="wrap page-block prose">
      <PageIntro
        kicker="Privacy"
        title="What this install keeps."
        lede="Day Word stores the book on this server. It does not sell the lines, and it does not send them to a live model."
      />
      <h2>Account</h2>
      <p>
        An account holds a name, email, password hash, optional phone, optional address, role, and whether you want an
        in-app notice when a mood word is stored. Passwords are hashed with bcrypt. The session is an HS256 JWT in an
        httpOnly cookie named dayword_session, kept for seven days.
      </p>
      <h2>Day book</h2>
      <p>
        A day stores the date, the word you typed, and the mood word after DAY_WORD runs. An ordinary sentence is stored
        in the note table. A sentence the desk refuses is not written there, is not shown, and is not placed in the CSV.
      </p>
      <h2>CSV</h2>
      <p>The export file has two columns: date and mood word. It is generated when you download it. It is not emailed.</p>
      <h2>Messages and journal</h2>
      <p>
        Contact messages are stored for the house desk. Journal posts are public when published. Audit rows record desk
        actions such as sign-in, settings changes, and job runs. They do not copy a refused sentence.
      </p>
      <h2>What this install does not do</h2>
      <p>No payment card is collected. No file upload is offered. No marketing email is sent. No Redis queue is used.</p>
    </div>
  );
}
