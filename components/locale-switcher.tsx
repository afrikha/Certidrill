import { Suspense } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { setLocale } from "@/lib/actions/locale";
import { locales } from "@/lib/i18n/config";
import { currentPublicPage } from "@/lib/i18n/public-page";
import { PublicPageFields } from "./public-page-fields";

export async function LocaleSwitcher() {
  const current = await getLocale();
  const t = await getTranslations("common");
  // On a public page, the action then opens the same page (same parameters) in the chosen language.
  const page = await currentPublicPage();
  return (
    <form action={setLocale} className="flex items-center gap-1" aria-label={t("language")}>
      {/* Rendered first from the request, then from the browser's address once the page moves on the client. */}
      <Suspense fallback={page && <ServerFields path={page.path} query={page.query} />}>
        <PublicPageFields />
      </Suspense>
      {locales.map((l) => (
        <button
          key={l}
          name="locale"
          value={l}
          type="submit"
          aria-pressed={l === current}
          lang={l}
          className={
            "rounded px-2 py-1 text-xs font-semibold uppercase " +
            (l === current ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted")
          }
        >
          {l}
        </button>
      ))}
    </form>
  );
}

function ServerFields({ path, query }: Readonly<{ path: string; query: string }>) {
  return (
    <>
      <input type="hidden" name="path" value={path} />
      {[...new URLSearchParams(query)].map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
    </>
  );
}
