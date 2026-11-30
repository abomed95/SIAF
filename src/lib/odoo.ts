import type { ContactInput } from "./contact-schema";

/**
 * Pont vers le CRM Odoo : crée un prospect (crm.lead) via l'API JSON-RPC externe.
 * Variables : ODOO_URL, ODOO_DB, ODOO_USER, ODOO_API_KEY (clé API d'un utilisateur dédié,
 * droits limités au CRM). ⚠️ Sur Odoo Online, l'API externe peut exiger la formule « Custom ».
 * Alternative sans API : envoyer un e-mail vers l'alias du CRM (crée un prospect automatiquement).
 */
export const odooConfigured = () =>
  !!(
    process.env.ODOO_URL &&
    process.env.ODOO_DB &&
    process.env.ODOO_USER &&
    process.env.ODOO_API_KEY
  );

async function rpc(service: string, method: string, args: unknown[]) {
  const res = await fetch(`${process.env.ODOO_URL!.replace(/\/$/, "")}/jsonrpc`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      method: "call",
      params: { service, method, args },
      id: Date.now(),
    }),
    signal: AbortSignal.timeout(10000),
  });
  const data = (await res.json()) as { result?: unknown; error?: { message: string } };
  if (data.error) throw new Error(`Odoo: ${data.error.message}`);
  return data.result;
}

export async function createOdooLead(input: ContactInput, ref: string, locale: string) {
  const db = process.env.ODOO_DB!;
  const key = process.env.ODOO_API_KEY!;
  const uid = await rpc("common", "authenticate", [db, process.env.ODOO_USER, key, {}]);
  if (!uid) throw new Error("Odoo: authentification refusée");
  return rpc("object", "execute_kw", [
    db,
    uid,
    key,
    "crm.lead",
    "create",
    [
      {
        name: `[${ref}] ${input.reason}${input.project ? ` — ${input.project}` : ""}`,
        contact_name: input.name,
        email_from: input.email || false,
        phone: input.phone || false,
        description: `${input.message}\n\n— Langue : ${locale}\n— Référence : ${ref}`,
        type: "lead",
      },
    ],
  ]);
}
