"use server";

import { headers } from "next/headers";
import { contactSchema, type ContactState, type FieldError } from "@/lib/contact-schema";
import { createOdooLead, odooConfigured } from "@/lib/odoo";
import { rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

function newRef() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `SIAF-${d}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
}

/** Action serveur du formulaire de contact. Fonctionne aussi sans JavaScript. */
export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // 1. Pot de miel (honeypot) : un champ invisible que seuls les robots remplissent.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "success", ref: newRef() }; // réponse neutre : le robot ne sait pas qu'il est filtré
  }

  const h = await headers();
  const ip =
    h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "inconnue";

  // 2. Limitation de débit
  if (!rateLimit(`contact:${ip}`)) return { status: "error", code: "rate" };

  // 3. Anti-robot Turnstile (si configuré)
  const token = formData.get("cf-turnstile-response");
  if (!(await verifyTurnstile(typeof token === "string" ? token : null, ip))) {
    return { status: "error", code: "captcha" };
  }

  // 4. Validation serveur
  const raw = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    reason: String(formData.get("reason") ?? ""),
    project: String(formData.get("project") ?? ""),
    message: String(formData.get("message") ?? ""),
    consent: formData.get("consent") ?? "",
  };
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fields: Record<string, FieldError> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "message");
      if (!fields[key]) fields[key] = (issue.message as FieldError) || "message";
    }
    return { status: "error", code: "validation", fields };
  }

  // 5. Transmission
  const ref = newRef();
  const locale = String(formData.get("locale") ?? "fr");
  try {
    if (odooConfigured()) {
      await createOdooLead(parsed.data, ref, locale);
    } else {
      // Mode démonstration : aucune donnée personnelle n'est journalisée.
      console.info(
        `[contact] demande ${ref} reçue (objet : ${parsed.data.reason}) — CRM non configuré`,
      );
    }
  } catch (e) {
    console.error(`[contact] échec de transmission ${ref}`, e instanceof Error ? e.message : e);
    return { status: "error", code: "generic" };
  }
  return { status: "success", ref };
}
