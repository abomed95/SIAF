import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Animations désactivées : axe mesure le contraste final, pas un état intermédiaire de fondu.
test.use({ contextOptions: { reducedMotion: "reduce" } });

const PAGES = [
  "/",
  "/ar",
  "/en",
  "/a-propos",
  "/projets",
  "/projets/nagad",
  "/carte",
  "/procedures",
  "/contact",
  "/faq",
  "/documents",
  "/actualites",
  "/investisseurs",
];

for (const path of PAGES) {
  test(`accessibilité WCAG 2.2 AA : ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const serious = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(serious.map((v) => `${v.id}: ${v.nodes.length} — ${v.help}`)).toEqual([]);
  });
}
