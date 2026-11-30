import { expect, test } from "@playwright/test";

test("accueil FR : titre, langue, 4 chemins", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("terrains viabilisés");
  await expect(page.getByRole("link", { name: /Acquérir une parcelle/ }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Comprendre la procédure/ }).first()).toBeVisible();
});

test("arabe : RTL complet", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("أراضٍ");
});

test("changement de langue : reste sur la même fiche projet", async ({ page, isMobile }) => {
  await page.goto("/projets/nagad");
  if (isMobile) await page.getByText("Menu").click();
  await page
    .getByRole("link", { name: /English/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/en\/projets\/nagad$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Nagad");
});

test("les données manquantes sont marquées « À remplir »", async ({ page }) => {
  await page.goto("/projets/nagad");
  const markers = page.locator("[data-placeholder]");
  expect(await markers.count()).toBeGreaterThan(0);
  await expect(markers.first()).toContainText("À remplir");
});

test("filtres projets", async ({ page }) => {
  await page.goto("/projets");
  await page.getByLabel("Statut").selectOption("en-etude");
  await expect(page.getByRole("status")).toHaveText("1 projet");
  await expect(page.getByRole("heading", { name: "La Corniche du Héron" })).toBeVisible();
});

test("parcours procédure : onglets et progression", async ({ page }) => {
  await page.goto("/procedures");
  await page.getByRole("tab", { name: "Acquérir un logement" }).click();
  await expect(page.getByRole("tab", { name: "Acquérir un logement" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.getByRole("checkbox").first().check();
  await expect(page.getByText("1 sur 5 étapes consultées")).toBeVisible();
});

test("redirection de l'ancienne URL Odoo /contactus", async ({ request }) => {
  const res = await request.get("/contactus", { maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers()["location"]).toBe("/contact");
});

test("SEO : sitemap, robots, RSS, hreflang", async ({ page, request }) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap");
  const rss = await request.get("/flux/fr");
  expect(rss.headers()["content-type"]).toContain("application/rss+xml");
  await page.goto("/a-propos");
  await expect(page.locator('link[hreflang="ar"]')).toHaveAttribute("href", /\/ar\/a-propos$/);
});

test("en-têtes de sécurité", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("faible bande passante : pas de rafale de requêtes (préchargement désactivé)", async ({
  page,
}) => {
  let count = 0;
  page.on("request", () => count++);
  await page.goto("/");
  await page.waitForTimeout(3000);
  expect(count).toBeLessThan(40);
});
