import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap page-block">
      <p className="kicker">Missing page</p>
      <h1>That page is not in the book</h1>
      <p className="lede">The address does not match a public page, a day line, or the house desk.</p>
      <Link className="btn btn-violet" href="/">
        Back to the front page
      </Link>
    </main>
  );
}
