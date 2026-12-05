"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** The address without its language prefix (/en/pricing → /pricing). */
function withoutLocale(path: string): string {
  return path.replace(/^\/(?:en|fr)(?=\/|$)/, "") || "/";
}

/**
 * Whether `pathname` is in the section `section`: the page itself or one of
 * its sub-pages, whatever the language prefix (/fr/blog/x is in /blog).
 */
export function inSection(pathname: string, section: string): boolean {
  const path = withoutLocale(pathname);
  const base = withoutLocale(section);
  return path === base || path.startsWith(`${base}/`);
}

/**
 * A link of the main navigation, marked as the current page
 * (aria-current="page", and visibly) while the reader is in its section.
 * `section` defaults to the link's own address (/admin/users → section /admin).
 * `exact`: the page itself only, not its sub-pages (the home of a section).
 */
export function NavLink({ href, section = href, exact = false, className, activeClassName, children }: Readonly<{ href: string; section?: string; exact?: boolean; className?: string; activeClassName?: string; children: React.ReactNode }>) {
  const pathname = usePathname() ?? "";
  const active = exact ? withoutLocale(pathname) === withoutLocale(section) : inSection(pathname, section);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} data-active={active || undefined} className={cn(className, active && activeClassName)}>
      {children}
    </Link>
  );
}
