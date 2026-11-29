"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { keptQuery, parseLocalizedPath } from "@/lib/i18n/routing";

/**
 * The page the language switcher returns to, from the address shown in the
 * browser: the layout holding the switcher is not rendered again when moving
 * between public pages (/en → /en/pricing, /en/blog → a post), so the server
 * cannot tell it. Checked again by the action (lib/actions/locale.ts).
 */
export function PublicPageFields() {
  const page = parseLocalizedPath(usePathname() ?? "");
  const params = useSearchParams();
  if (!page) return null;
  const query = new URLSearchParams(keptQuery((n) => params.get(n)));
  return (
    <>
      <input type="hidden" name="path" value={page.path} />
      {[...query].map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
    </>
  );
}
