import Link from "next/link";
import { dayWhere } from "@/lib/access";
import { isoDate, parseDay, prettyDate, todayIso } from "@/lib/dates";
import { dayInclude } from "@/lib/days";
import { prisma } from "@/lib/db";
import { publicBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export default async function DashboardPage() {
  const user = await requireUser();
  const where = dayWhere(user);
  const today = parseDay(todayIso());
  const [todayDay, recent, unread, brand, storedCount] = await Promise.all([
    today
      ? prisma.day.findFirst({ where: { AND: [where, { dayOf: today }] }, include: dayInclude })
      : Promise.resolve(null),
    prisma.day.findMany({ where, include: dayInclude, orderBy: { dayOf: "desc" }, take: 5 }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
    publicBrand(),
    prisma.day.count({ where: { AND: [where, { moodWord: { not: "" } }] } }),
  ]);

  return (
    <div className="stack">
      <header>
        <p className="kicker">{brand.bookName}</p>
        <h1>Hello, {user.name.split(" ")[0]}</h1>
        <p className="lede">
          {storedCount} stored mood {storedCount === 1 ? "word" : "words"} in view. wordEnabled is {brand.wordEnabled ? "on" : "off"}.
          {unread ? ` ${unread} unread notice${unread === 1 ? "" : "s"}.` : ""}
        </p>
      </header>
      <section className="panel">
        <p className="kicker">Today · {today ? prettyDate(today) : ""}</p>
        {todayDay ? (
          <>
            <p className="word-tile">{todayDay.moodWord || "Not stored yet"}</p>
            <p>{todayDay.note?.sentence || "No sentence is stored for today."}</p>
            <Link href={`/days/${todayDay.id}`}>Open today</Link>
          </>
        ) : (
          <>
            <p>No line for today yet.</p>
            <Link className="btn btn-violet" href="/days/new">
              Write today
            </Link>
          </>
        )}
      </section>
      <section>
        <h2>Recent days</h2>
        {recent.length === 0 ? (
          <p className="muted">The book is empty. The first line can be a quiet one.</p>
        ) : (
          <ul className="stack" style={{ listStyle: "none", padding: 0 }}>
            {recent.map((day) => (
              <li key={day.id}>
                <Link href={`/days/${day.id}`}>
                  {prettyDate(day.dayOf)} · {day.moodWord || "not stored"} · {isoDate(day.dayOf)}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
