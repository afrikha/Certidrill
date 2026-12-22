import { getTranslations } from "next-intl/server";
import { NavLink } from "@/components/nav-link";
import { Icon, type IconName } from "@/components/icon";

/** The sections of the back office, in the navigation and on its home page. */
export const ADMIN_SECTIONS = [
  { key: "certifications", icon: "stack" },
  { key: "questions", icon: "quiz" },
  { key: "course", icon: "book" },
  { key: "blog", icon: "pen" },
  { key: "users", icon: "users" },
  { key: "activity", icon: "pulse" },
  { key: "billing", icon: "card" },
  { key: "quotes", icon: "chat" },
  { key: "business", icon: "users" },
  { key: "calibration", icon: "target" },
  { key: "exam-dates", icon: "clock" },
  { key: "conversion", icon: "trend" },
] as const satisfies readonly { key: string; icon: IconName }[];

export type AdminSection = (typeof ADMIN_SECTIONS)[number]["key"];

/** Tabs of the back office: the current section stands out (aria-current). */
export async function AdminNav() {
  const t = await getTranslations("admin");
  const tab = "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground";
  const active = "bg-background text-foreground shadow-sm ring-1 ring-border";
  return (
    <nav aria-label={t("title")} className="mb-6 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-1 rounded-xl bg-muted p-1 sm:w-auto sm:flex-wrap">
        <li>
          <NavLink href="/admin" exact className={tab} activeClassName={active}>
            <Icon name="chart" className="size-4" />
            {t("home")}
          </NavLink>
        </li>
        {ADMIN_SECTIONS.map(({ key, icon }) => (
          <li key={key}>
            <NavLink href={`/admin/${key}`} className={tab} activeClassName={active}>
              <Icon name={icon} className="size-4" />
              {t(key)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
