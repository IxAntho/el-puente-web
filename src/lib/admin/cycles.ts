import "server-only";

import { notFound } from "next/navigation";
import { adminCycle, cycleId, type AdminCycle } from "../cycles/contracts";
import { requireAdministrator } from "./session";

export function cyclePublicationStatus(cycle: AdminCycle) {
  if (cycle.state === "archived") return "Archivado";
  if (cycle.state === "draft") return "Borrador";
  return cycle.revision === cycle.published_revision ? "Publicado" : "Cambios sin publicar";
}

export async function readCycle(id: string) {
  const { client } = await requireAdministrator();
  if (!cycleId.safeParse(id).success) notFound();

  const { data, error } = await client.from("cms_import_cycles").select("*").eq("id", id).maybeSingle();
  if (error) return;
  if (!data) notFound();
  const parsed = adminCycle.safeParse(data);
  return parsed.success ? parsed.data : undefined;
}
