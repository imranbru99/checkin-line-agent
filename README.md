# Day Word

Day Word is a linen desk for a one-word day log. A person saves one mood word and one sentence for a calendar day. The `DAY_WORD` job stores the mood word when the `wordEnabled` flag is on. Ordinary sentences stay in the note table. The CSV download has two columns only: date and mood word.

This is a day book. It is not a clinic and it does not score a mood. If a sentence needs urgent help, that sentence is not written to the note table, not shown, and not included in the CSV. The screen then shows a short support notice and nothing from the sentence.

Website: https://imrandev.bd

## Features

- **Day line.** Each person keeps one date, one mood word, and one sentence. Future dates are refused. Duplicate dates are refused.
- **DAY_WORD.** The job stores the mood word. The queue is visible to the house desk, and the same runner is npm run jobs.
- **wordEnabled.** When the flag is off, DAY_WORD skips the write and records that the mood word was not stored.
- **Week and calendar.** Seven days in a strip, and a month grid with the stored word in each cell that has one.
- **Lexicon.** Stored words are counted. The chart on the house desk uses the same grouping, drawn as simple bars.
- **CSV.** The download has two columns only: date and mood word. Sentences are not included.
- **Roles.** Admin, staff, and member. Staff can run the book. Staff cannot edit roles or delete people.
- **Journal.** The public journal is a real set of notes about keeping a one-word day log. The house desk can edit posts.
- **Notices.** When a mood word is stored, the person can receive an in-app notice. Nothing is emailed.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs password hashes, and jose HS256 sessions in an httpOnly cookie. Roles are ADMIN, STAFF, and USER. There is no Redis, email delivery, checkout, file upload, or live model.

## Setup

```bash
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Copy `.env` if you move the app. `DATABASE_URL` points at the SQLite file, and `JWT_SECRET` must be at least 32 characters.

## Jobs

Saving a day queues `DAY_WORD`. The job copies the chosen word into the stored mood word when `wordEnabled` is true. When the flag is false, the job skips the write.

Run due jobs from the house desk button, or from the server:

```bash
npm run jobs
```

Both paths use the same runner.

## Accounts

| Role | Email | Password |
| --- | --- | --- |
| ADMIN | admin@dayword.test | Admin12345! |
| STAFF | staff@dayword.test | Staff12345! |
| USER | user@dayword.test | User12345! |

Staff can edit days, run jobs, and manage the journal. Server actions refuse staff attempts to edit roles or delete users.

The seed book contains one ordinary day for Mina Sol. The mood word is `steady`. The sentence is `The morning was quiet.` A seed-time check confirms that a refused sentence is not written to the note table. That sentence is not seeded and is not shown.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
