"use client";

import { usePathname } from "next/navigation";

export function SkipLink() {
  const path = usePathname();
  if (path === "/held") return null;
  return (
    <a className="skip-link" href="#main">
      Skip to content
    </a>
  );
}
