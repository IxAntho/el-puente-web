"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { contentInput, contentRevision, guatemalaDate, publicationOperation } from "../../../lib/cms/contracts";
import { isAdminActionOrigin, requireAdministrator } from "../../../lib/admin/session";
import type { AdminActionState } from "../../../lib/admin/state";
import { securityEvent } from "../../../lib/security/events";

const denied = { error: "Abrí el panel desde el sitio autorizado de El Puente." };
const conflict = { error: "El contenido cambió en otra sesión. Recargá la página antes de continuar." };

function writeError(code?: string): AdminActionState {
  if (code === "40001") return conflict;
  if (code === "23505") return { error: "Ya hay otra publicación para esa temporada. Archivala antes de publicar esta." };
  if (code === "22023") return { error: "Revisá la fecha de verificación y la vigencia antes de publicar." };
  if (code === "42501") return { error: "Verificá tu sesión de administrador e intentá de nuevo." };
  if (code === "P0001") return { error: "Verificá tu autenticador de nuevo antes de publicar o archivar." };
  securityEvent("admin_write_failed");
  return { error: "No pudimos guardar el cambio. Intentá de nuevo." };
}

function readRevision(form: FormData) {
  const raw = form.get("revision");
  return contentRevision.safeParse({
    id: form.get("id"),
    revision: typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : undefined,
  });
}

function hasRepeatedFields(form: FormData, fields: string[]) {
  return fields.some(field => form.getAll(field).length > 1);
}

export async function saveContent(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return denied;
  const { client } = await requireAdministrator();
  if (hasRepeatedFields(form, ["id", "revision", "kind", "slot", "title", "description", "image_key", "display_order", "verified_on", "expires_on"])) return conflict;
  const editing = form.has("id");
  const current = readRevision(form);
  if (editing && !current.success) return conflict;

  const order = z.string().regex(/^\d{1,3}$/).safeParse(form.get("display_order"));
  const values = contentInput.safeParse({
    kind: form.get("kind"),
    slot: form.get("slot") || null,
    title: form.get("title"),
    description: form.get("description"),
    image_key: form.get("image_key"),
    display_order: order.success ? Number(order.data) : undefined,
    verified_on: form.get("verified_on") || null,
    expires_on: form.get("expires_on") || null,
  });
  if (!values.success) {
    return { error: "Revisá el título, la descripción, la foto aprobada, el orden y las fechas. Usá texto sin etiquetas HTML." };
  }
  if (values.data.verified_on && values.data.verified_on > guatemalaDate()) {
    return { error: "La fecha de verificación debe ser de hoy o de un día anterior." };
  }

  const result = await client.rpc("cms_save_content", {
    entry_id: current.success ? current.data.id : null,
    expected_revision: current.success ? current.data.revision : null,
    content: values.data,
  });
  if (result.error || !result.data) return writeError(result.error?.code);
  revalidatePath("/admin/contenido");
  redirect(`/admin/contenido/${result.data}?resultado=guardado`);
}

export async function setPublication(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return denied;
  const { client } = await requireAdministrator();
  if (hasRepeatedFields(form, ["id", "revision", "operation"])) return conflict;
  const current = readRevision(form);
  const operation = publicationOperation.safeParse(form.get("operation"));
  if (!current.success || !operation.success) return conflict;

  const result = await client.rpc("cms_set_publication", {
    entry_id: current.data.id,
    expected_revision: current.data.revision,
    operation: operation.data,
  });
  if (result.error) return writeError(result.error.code);

  revalidatePath("/");
  revalidatePath("/request-product");
  revalidatePath("/admin/contenido");
  redirect(`/admin/contenido/${current.data.id}?resultado=${operation.data === "publish" ? "publicado" : "archivado"}`);
}
