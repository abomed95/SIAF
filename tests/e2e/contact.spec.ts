import { expect, test } from "@playwright/test";

test.describe("formulaire de contact", () => {
  test("refuse un envoi incomplet (validation serveur)", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Envoyer" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "erreurs" })).toBeVisible();
    await expect(page.getByText("Indiquez votre nom")).toBeVisible();
    await expect(page.getByText("Votre accord est nécessaire")).toBeVisible();
  });

  test("envoi valide : accusé de réception avec numéro de suivi", async ({ page }) => {
    await page.goto("/contact?objet=preinscription&projet=nagad");
    await expect(page.getByLabel(/Objet de la demande/)).toHaveValue("preinscription");
    await expect(page.getByLabel(/Projet concerné/)).toHaveValue("nagad");
    await page.getByLabel(/Nom et prénom/).fill("Test Automatisé");
    await page.getByLabel("E-mail").fill("test@example.org");
    await page.getByLabel(/Votre message/).fill("Demande d'information de test automatisé.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Envoyer" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Demande reçue" })).toBeVisible();
    await expect(page.getByText(/SIAF-\d{8}-[A-Z0-9]{6}/)).toBeVisible();
  });
});
