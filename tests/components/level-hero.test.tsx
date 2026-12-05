import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { LevelHero } from "@/app/(app)/dashboard/level-hero";
import { renderIntl } from "./render";

const certification = { code: "az-104", title: "Microsoft Azure Administrator", format: "multiple-choice" };

describe("LevelHero", () => {
  it("shows the level, the XP to the next one, the readiness and the last score", () => {
    renderIntl(
      <LevelHero
        name="Camille"
        certification={certification}
        progression={{ xp: 1947, level: { n: 6, from: 1700, next: 2400 }, levels: 10, title: "Network specialist", nextTitle: "Storage strategist" }}
        readiness={{ index: 30, verdict: "not_ready" }}
        last={{ score: 758, max: 1000, passed: true }}
        exams={5}
        badges={{ earned: 5, total: 7 }}
      />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Welcome, Camille" })).toBeVisible();
    expect(screen.getByTestId("hero-level")).toHaveTextContent("Level 6 of 10 — Network specialist");
    expect(screen.getByTestId("hero-xp")).toHaveTextContent("1947 XP — 453 XP to the next level (2400)");
    expect(screen.getByTestId("hero-readiness")).toHaveTextContent("30/100Not ready");
    expect(screen.getByText("Passed", { exact: false })).toBeVisible();
    expect(screen.queryByText(/No mock exam yet/)).toBeNull();
  });

  it("shows level 1 before any exam, and says how it goes up", () => {
    renderIntl(
      <LevelHero
        name="Alex"
        certification={certification}
        progression={{ xp: 0, level: { n: 1, from: 0, next: 150 }, levels: 10, title: "Stagiaire cloud", nextTitle: "Novice du portail" }}
        readiness={null}
        last={null}
        exams={0}
        badges={{ earned: 0, total: 7 }}
      />,
      "fr",
    );
    expect(screen.getByTestId("hero-level")).toHaveTextContent("Niveau 1 sur 10 — Stagiaire cloud");
    expect(screen.getByText(/Aucun examen blanc pour l'instant/)).toBeVisible();
    expect(screen.getByTestId("hero-readiness")).toHaveTextContent("—");
  });
});
