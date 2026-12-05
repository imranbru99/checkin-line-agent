import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { Logo } from "@/components/bits";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { logout } from "@/server/auth-actions";
import type { SessionUser } from "@/lib/types";

const PUBLIC = [
  ["/about", "About"],
  ["/practice", "Practice"],
  ["/words", "Words"],
  ["/features", "Features"],
  ["/pricing", "Pricing"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader({ user }: { user: SessionUser | null }) {
  return (
    <header className="linen-bar">
      <div className="linen-bar-inner">
        <Logo />
        <NavLinks links={PUBLIC} label="Public" className="stitch-nav" linkClass="stitch-link" />
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <Link className="btn btn-violet" href="/dashboard">
              Open the book
            </Link>
          ) : (
            <Link className="btn btn-violet" href="/login">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail }: { supportEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p style={{ maxWidth: "36rem", margin: 0 }}>
          A one-word day book. You write a mood word and one sentence. DAY_WORD stores the word. The CSV is the date and
          the mood word. Studio mail: {supportEmail}. Software contact: Imran Ahmed,{" "}
          <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>.
        </p>
        <nav aria-label="Footer" style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link href="/rhythm">Rhythm</Link>
          <Link href="/boundaries">Boundaries</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Access</Link>
          <a href="https://github.com/imranbru99">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}

const DESK = [
  ["/dashboard", "Today"],
  ["/days", "Days"],
  ["/days/new", "New day"],
  ["/week", "Week"],
  ["/calendar", "Calendar"],
  ["/lexicon", "Lexicon"],
  ["/export", "CSV"],
  ["/guide", "Guide"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Preferences"],
] as const;

export function DeskShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const links = user.role === "USER" ? DESK : ([...DESK, ["/admin", "House desk"]] as const);
  return (
    <div className="desk">
      <aside className="spine">
        <Logo />
        <p style={{ margin: "0.8rem 0 0", fontSize: "0.9rem" }}>{user.name}</p>
        <p style={{ margin: 0, opacity: 0.8, fontSize: "0.8rem" }}>{user.role}</p>
        <NavLinks links={links} label="Day book" linkClass="nav-link" />
        <div className="row-actions" style={{ marginTop: "1rem" }}>
          <ThemeToggle />
          <form action={logout}>
            <button className="btn btn-ghost" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="sheet">
        <div className="sheet-pad">
          <Disclaimer compact />
          {children}
        </div>
      </div>
    </div>
  );
}

const ADMIN = [
  ["/admin", "Overview"],
  ["/admin/charts", "Charts"],
  ["/admin/days", "Days"],
  ["/admin/notes", "Sentences"],
  ["/admin/users", "People"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/audit", "Audit"],
  ["/admin/jobs", "Jobs"],
  ["/admin/settings", "Settings"],
  ["/admin/blog", "Journal"],
  ["/admin/notifications", "Notices"],
  ["/admin/contacts", "Messages"],
  ["/admin/testimonials", "Quotes"],
  ["/admin/pricing", "Plans"],
  ["/admin/media", "Media"],
] as const;

export function AdminShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div>
      <div className="band">
        <strong>House desk</strong>
        <div className="row-actions">
          <span>
            {user.name} · {user.role}
          </span>
          <ThemeToggle />
          <Link className="btn btn-ghost" href="/dashboard">
            Back to the book
          </Link>
          <form action={logout}>
            <button className="btn btn-ghost" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </div>
      <div className="desk">
        <aside className="rail">
          <NavLinks links={ADMIN} label="House desk" linkClass="nav-link" />
        </aside>
        <div className="ledger-pad">{children}</div>
      </div>
    </div>
  );
}
