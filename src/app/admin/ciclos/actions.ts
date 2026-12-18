"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdminActionOrigin, requireAdministrator } from "../../../lib/admin/session";
import type { AdminActionState } from "../../../lib/admin/state";
import { publicationOperation } from "../../../lib/cms/contracts";
import { cycleInput, cycleRevision } from "../../../lib/cycles/contracts";
import { securityEvent } from "../../../lib/security/events";

const path = "/admin/ciclos";
const denied = { error: "Abrí el panel desde el sitio autorizado de El Puente." };
const conflict = { error: "El ciclo cambió en otra sesión. Recargá la página antes de continuar." };
const invalid = { error: "Revisá el nombre, el estado y la nota sin etiquetas HTML. Las fechas deben ir en orden de apertura, cierre, envío y llegada." };
const fields = ["name", "opens_on", "order_deadline", "ships_on", "arrives_on", "note", "status"] as const;

function writeError(code?: string): AdminActionState {
  if (code === "PT409") return conflict;
  if (["22007", "22008", "22023", "23514"].includes(code ?? "")) return invalid;
  if (code === "42501") return { error: "Verificá tu sesión de administrador e intentá de nuevo." };
  if (code === "P0001") return { error: "Verificá tu autenticador de nuevo antes de publicar o archivar." };
  securityEvent("admin_write_failed");
  return { error: "No pudimos guardar el ciclo. Intentá de nuevo." };
}

function readRevision(form: FormData) {
  const raw = form.get("revision");
  return cycleRevision.safeParse({ id: form.get("id"), revision: typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : undefined });
}

export async function saveCycle(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return denied;
  const { client } = await requireAdministrator();
  if (["id", "revision", ...fields].some(field => form.getAll(field).length > 1)) return invalid;

  const revision = readRevision(form);
  if ((form.has("id") || form.has("revision")) && !revision.success) return conflict;
  const content = cycleInput.safeParse(Object.fromEntries(fields.map(field => [field, form.get(field)])));
  if (!content.success) return invalid;

  const { data, error } = await client.rpc("cms_save_import_cycle", {
    cycle_id: revision.data?.id ?? null,
    expected_revision: revision.data?.revision ?? null,
    content: content.data,
  });
  if (error || !data) return writeError(error?.code);

  revalidatePath(path);
  redirect(`${path}/${data}?resultado=guardado`);
}

export async function setCyclePublication(_: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!await isAdminActionOrigin()) return denied;
  const { client } = await requireAdministrator();
  if (["id", "revision", "operation"].some(field => form.getAll(field).length !== 1)) return conflict;
  const revision = readRevision(form);
  const operation = publicationOperation.safeParse(form.get("operation"));
  if (!revision.success || !operation.success) return conflict;

  const { error } = await client.rpc("cms_set_import_cycle_publication", {
    cycle_id: revision.data.id,
    expected_revision: revision.data.revision,
    operation: operation.data,
  });
  if (error) return writeError(error.code);

  revalidatePath("/");
  revalidatePath(path);
  redirect(`${path}/${revision.data.id}?resultado=${operation.data === "publish" ? "publicado" : "archivado"}`);
}
