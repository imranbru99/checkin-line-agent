import Link from "next/link";
import { errorText } from "@/lib/format";

export function Logo() {
  return (
    <Link href="/" className="brand">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect x="1" y="1" width="34" height="34" rx="8" fill="#fbf7f1" stroke="#6d5b90" strokeWidth="2" />
        <path d="M18 8v20" stroke="#6d5b90" strokeWidth="2" />
        <circle cx="18" cy="18" r="3" fill="#6d5b90" />
      </svg>
      <strong>
        Day <span>Word</span>
      </strong>
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Flash({
  saved,
  error,
  savedMessage,
}: {
  saved?: string;
  error?: string;
  savedMessage: string;
}) {
  return (
    <>
      {saved ? (
        <p className="note-ok" role="status">
          {savedMessage}
        </p>
      ) : null}
      {errorText(error) ? (
        <p className="note-bad" role="alert">
          {errorText(error)}
        </p>
      ) : null}
    </>
  );
}

export function Empty({ title, body, href, action }: { title: string; body: string; href?: string; action?: string }) {
  return (
    <div className="panel">
      <h2>{title}</h2>
      <p className="muted">{body}</p>
      {href && action ? (
        <Link className="btn btn-violet" href={href}>
          {action}
        </Link>
      ) : null}
    </div>
  );
}
