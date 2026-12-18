import { z } from "zod";
import { contentKinds, imageOptions, seasonSlots } from "./assets";

export const contentId = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
const revision = z.number().int().positive();
export const plainText = (max: number) => z.string().transform(value => value.replace(/\r\n?/g, "\n").trim()).pipe(
  z.string().min(1).max(max).refine(value => !/[<>\u0000-\u0008\u000B-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/u.test(value)),
);

const contentFields = z.object({
  kind: z.enum(contentKinds),
  slot: z.enum(seasonSlots).nullable(),
  title: plainText(100).refine(value => !/[\n\t]/.test(value)),
  description: plainText(700),
  image_key: z.string(),
  display_order: z.number().int().min(0).max(999),
  verified_on: z.iso.date().nullable(),
  expires_on: z.iso.date().nullable(),
}).superRefine((entry, ctx) => {
  if ((entry.kind === "season") !== Boolean(entry.slot)) {
    ctx.addIssue({ code: "custom", path: ["slot"], message: "Elegí una temporada válida." });
  }
  if (!imageOptions[entry.kind].some(({ key }) => key === entry.image_key)) {
    ctx.addIssue({ code: "custom", path: ["image_key"], message: "Elegí una fotografía aprobada." });
  }
  if (entry.expires_on && (!entry.verified_on || entry.expires_on < entry.verified_on)) {
    ctx.addIssue({ code: "custom", path: ["expires_on"], message: "La vigencia debe ser igual o posterior a la verificación." });
  }
});

export const contentInput = contentFields;
export const publicEntry = contentFields.safeExtend({ id: contentId, revision, published_at: z.string() });
export const adminEntry = contentFields.safeExtend({
  id: contentId,
  revision,
  state: z.enum(["draft", "published", "archived"]),
  updated_at: z.string(),
});
export const contentRevision = z.object({ id: contentId, revision });
export const publicationOperation = z.enum(["publish", "archive"]);

export type ContentInput = z.infer<typeof contentInput>;
export type PublicEntry = z.infer<typeof publicEntry>;
export type AdminEntry = z.infer<typeof adminEntry>;
export type AuditEntry = { id: number; entry_id: string; operation: "create" | "edit" | "publish" | "archive"; occurred_at: string };

export function guatemalaDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Guatemala" }).format(new Date());
}
