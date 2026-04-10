import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(1, "Nom requis").max(120),
  email: z.string().email("Email invalide").max(255),
  subject: z.string().min(1, "Sujet requis").max(200),
  message: z.string().min(1, "Message requis").max(10000),
  /**
   * Honeypot anti-spam (ne pas nommer "website" / "url" : l’autofill navigateur
   * remplissait le champ et le message était accepté sans être enregistré).
   */
  hp_notes: z.string().max(200).optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
