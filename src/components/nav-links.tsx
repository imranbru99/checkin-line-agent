"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function currentHref(path: string, links: readonly (readonly [string, string])[]) {
  return links
    .filter(([href]) => path === href || (href !== "/" && path.startsWith(`${href}/`)))
    .sort((a, b) => b[0].length - a[0].length)[0]?.[0];
}

export function NavLinks({
  links,
  label,
  className,
  linkClass,
}: {
  links: readonly (readonly [string, string])[];
  label: string;
  className?: string;
  linkClass: string;
}) {
  const path = usePathname();
  const current = currentHref(path, links);
  return (
    <nav className={className} aria-label={label}>
      {links.map(([href, text]) => (
        <Link key={href} className={linkClass} href={href} aria-current={current === href ? "page" : undefined}>
          {text}
        </Link>
      ))}
    </nav>
  );
}
