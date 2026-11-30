import { z } from "zod";

export const REASONS = ["info", "preinscription", "investisseur", "autre"] as const;
export type Reason = (typeof REASONS)[number];

/** Codes d'erreur traduits côté interface (messages contact.err_*). */
export type FieldError = "name" | "contact" | "email" | "message" | "consent" | "reason";

const phoneRe = /^\+?[0-9 ().-]{6,20}$/;

/** Validation serveur des demandes (les limites de taille protègent aussi contre les abus). */
export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "name").max(120, "name"),
    phone: z
      .string()
      .trim()
      .max(25, "contact")
      .refine((v) => v === "" || phoneRe.test(v), "contact"),
    email: z.union([z.literal(""), z.email("email").max(160, "email")]),
    reason: z.enum(REASONS, "reason"),
    project: z
      .string()
      .trim()
      .max(80)
      .regex(/^[a-z0-9-]*$/),
    message: z.string().trim().min(10, "message").max(3000, "message"),
    consent: z.literal("on", "consent"),
  })
  .refine((d) => d.phone !== "" || d.email !== "", { message: "contact", path: ["phone"] });

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "success"; ref: string }
  | {
      status: "error";
      code: "validation" | "rate" | "captcha" | "generic";
      fields?: Partial<Record<string, FieldError>>;
    };
