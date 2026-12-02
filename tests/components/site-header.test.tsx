import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { serverLocale } from "./server-intl";

const { auth, signOut, hasVisibleCourse, active, readSwitches, posts } = vi.hoisted(() => ({
  // Published blog posts in the page's language (the Blog link shows only then).
  posts: { current: 0 },
  auth: vi.fn(),
  readSwitches: vi.fn(async () => ({ signupOpen: false })),
  signOut: vi.fn(async () => undefined),
  hasVisibleCourse: vi.fn(async () => false),
  // The active certifications the footer reads (their vendors).
  active: { current: [{ code: "az-104", title: "Azure Administrator", vendor: "Microsoft", blueprints: [] }] as { code: string; title: string; vendor: string; blueprints: unknown[] }[] },
}));
vi.mock("@/auth", () => ({ auth, signOut }));
vi.mock("@/lib/db", () => ({ prisma: { certification: { findMany: async () => active.current }, blogPost: { count: async () => posts.current } } }));
vi.mock("@/lib/course/read", () => ({ hasVisibleCourse }));
vi.mock("@/lib/settings", () => ({ readSwitches }));
// The address being read (the current link of the navigation).
const pathname = vi.hoisted(() => ({ current: "/en" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));
vi.mock("next-intl/server", async () => {
  const m = await import("./server-intl");
  return { getTranslations: m.getTranslationsMock, getLocale: async () => m.serverLocale.current };
});
// The real switcher is an async server component (tested on its own).
vi.mock("@/components/locale-switcher", () => ({ LocaleSwitcher: () => <div data-testid="locale-switcher" /> }));

import { SiteFooter, SiteHeader } from "@/components/site-header";

beforeEach(() => {
  auth.mockReset();
  signOut.mockClear();
  hasVisibleCourse.mockReset();
  hasVisibleCourse.mockResolvedValue(false);
  readSwitches.mockReset();
  readSwitches.mockResolvedValue({ signupOpen: false });
  serverLocale.current = "en";
  posts.current = 0;
  pathname.current = "/en";
  active.current = [{ code: "az-104", title: "Azure Administrator", vendor: "Microsoft", blueprints: [] }];
});

describe("SiteHeader", () => {
  it("shows the sign-in link to visitors (EN)", async () => {
    auth.mockResolvedValue(null);
    render(await SiteHeader());
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Certi\s?drill$/ })).toHaveAttribute("href", "/en");
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/login");
    expect(screen.getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/en/pricing");
    expect(screen.queryByRole("link", { name: "Dashboard" })).not.toBeInTheDocument();
    expect(screen.getByTestId("locale-switcher")).toBeInTheDocument();
    // Registrations closed: no sign-up button.
    expect(screen.queryByRole("link", { name: "Sign up" })).not.toBeInTheDocument();
  });

  it("offers to sign up when registrations are open, to visitors only", async () => {
    readSwitches.mockResolvedValue({ signupOpen: true });
    auth.mockResolvedValue(null);
    const { unmount } = render(await SiteHeader());
    expect(screen.getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/signup");
    unmount();
    auth.mockResolvedValue({ user: { id: "u", email: "a@b.c", role: "user", locale: "en" } });
    render(await SiteHeader());
    expect(screen.queryByRole("link", { name: "Sign up" })).not.toBeInTheDocument();
    expect(readSwitches).toHaveBeenCalledTimes(1);
  });

  it("shows the member links without admin for a regular user (FR)", async () => {
    serverLocale.current = "fr";
    auth.mockResolvedValue({ user: { id: "u", email: "a@b.c", role: "user", locale: "fr" } });
    render(await SiteHeader());
    expect(screen.getByRole("link", { name: "Tableau de bord" })).toHaveAttribute("href", "/dashboard");
    expect(screen.getByRole("link", { name: "Compte" })).toHaveAttribute("href", "/account");
    // The public pages are linked in the language being read.
    expect(screen.getByRole("link", { name: "Tarifs" })).toHaveAttribute("href", "/fr/pricing");
    expect(screen.getByRole("link", { name: /^Certi\s?drill$/ })).toHaveAttribute("href", "/fr");
    expect(screen.queryByRole("link", { name: "Administration" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Se déconnecter" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Se connecter" })).not.toBeInTheDocument();
    // No chapter open to this user yet: no course entry.
    expect(screen.queryByRole("link", { name: "Cours" })).not.toBeInTheDocument();
  });

  it("shows the course entry once a chapter is open to the user", async () => {
    auth.mockResolvedValue({ user: { id: "u", email: "a@b.c", role: "user", locale: "en" } });
    hasVisibleCourse.mockResolvedValue(true);
    render(await SiteHeader());
    expect(screen.getByRole("link", { name: "Course" })).toHaveAttribute("href", "/course");
    expect(hasVisibleCourse).toHaveBeenCalledWith(expect.anything(), { userId: "u", isAdmin: false });
  });

  it("shows the admin link to admins and signs out through the form action", async () => {
    auth.mockResolvedValue({ user: { id: "u", email: "a@b.c", role: "admin", locale: "en" } });
    render(await SiteHeader());
    expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute("href", "/admin/users");
    await userEvent.click(screen.getByRole("button", { name: "Sign out" }));
    await vi.waitFor(() => expect(signOut).toHaveBeenCalledWith({ redirectTo: "/" }));
  });
  it("marks the link of the section being read as the current page, whatever the language prefix", async () => {
    auth.mockResolvedValue({ user: { id: "u", email: "a@b.c", role: "admin", locale: "fr" } });
    serverLocale.current = "fr";
    pathname.current = "/fr/pricing";
    const first = render(await SiteHeader());
    expect(screen.getByRole("link", { name: "Tarifs" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Tableau de bord" })).not.toHaveAttribute("aria-current");
    first.unmount();
    // A sub-page of a section: /admin/blog is in the section of the Admin link (/admin/users).
    pathname.current = "/admin/blog";
    render(await SiteHeader());
    expect(screen.getByRole("link", { name: "Administration" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Tarifs" })).not.toHaveAttribute("aria-current");
    // One current page at a time.
    expect(screen.queryAllByRole("link", { current: "page" })).toHaveLength(1);
  });
});

describe("SiteFooter", () => {
  it("shows the disclaimer of the Microsoft certifications, as before", async () => {
    render(await SiteFooter());
    expect(screen.getByTestId("disclaimer")).toHaveTextContent(
      "Certidrill is an independent website. It is not affiliated with, endorsed or sponsored by Microsoft. Microsoft and Azure are trademarks of the Microsoft group of companies. All questions are original and written from public documentation; none comes from a real exam.",
    );
  });

  it("shows the French disclaimer", async () => {
    serverLocale.current = "fr";
    render(await SiteFooter());
    expect(screen.getByTestId("disclaimer")).toHaveTextContent(
      "Certidrill est un site indépendant, non affilié à Microsoft ni approuvé ou parrainé par Microsoft. Microsoft et Azure sont des marques du groupe Microsoft. Toutes les questions sont originales et rédigées à partir de la documentation publique ; aucune ne provient d'un examen réel.",
    );
  });

  it("names the vendor of every active certification, and its trademarks", async () => {
    serverLocale.current = "fr";
    active.current = [...active.current, { code: "saa-c03", title: "Solutions Architect – Associate", vendor: "AWS", blueprints: [] }];
    render(await SiteFooter());
    const text = screen.getByTestId("disclaimer").textContent;
    expect(text).toContain("non affilié à Microsoft ou AWS");
    expect(text).toContain("Microsoft et Azure sont des marques du groupe Microsoft. AWS, Amazon Web Services et les noms de services AWS sont des marques d'Amazon.com, Inc. ou de ses filiales.");
  });

  it("names AWS alone when only AWS certifications are active, and no vendor without any", async () => {
    active.current = [{ code: "saa-c03", title: "Solutions Architect – Associate", vendor: "AWS", blueprints: [] }];
    render(await SiteFooter());
    expect(screen.getByTestId("disclaimer").textContent).toMatch(/sponsored by AWS\. AWS, Amazon Web Services .* affiliates\. All questions/);
    expect(screen.getByTestId("disclaimer").textContent).not.toContain("Microsoft");
    active.current = [];
    render(await SiteFooter());
    expect(screen.getAllByTestId("disclaimer")[1]).toHaveTextContent("Certidrill is an independent website. All questions are original and written from public documentation; none comes from a real exam.");
  });

  it("links to the blog in the header and the footer only once a post is published in the language", async () => {
    auth.mockResolvedValue(null);
    const header = render(await SiteHeader());
    const footer = render(await SiteFooter());
    expect(screen.queryByRole("link", { name: "Blog" })).not.toBeInTheDocument();
    header.unmount();
    footer.unmount();
    posts.current = 1;
    serverLocale.current = "fr";
    render(await SiteHeader());
    render(await SiteFooter());
    const links = screen.getAllByRole("link", { name: "Blog" });
    expect(links).toHaveLength(2);
    for (const l of links) expect(l).toHaveAttribute("href", "/fr/blog");
  });

  it("links to the privacy policy", async () => {
    render(await SiteFooter());
    expect(screen.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy");
  });

  it("links to the legal notice", async () => {
    render(await SiteFooter());
    expect(screen.getByRole("link", { name: "Legal notice" })).toHaveAttribute("href", "/legal");
  });
});
