import "server-only";

import { notFound } from "next/navigation";
import { adminEntry, contentId, type AdminEntry, type PublicEntry } from "../cms/contracts";
import { requireAdministrator } from "./session";

export type ContentStatus = "Borrador" | "Publicado" | "Cambios sin publicar" | "Vencido" | "Archivado";

export function contentStatus(entry: AdminEntry, live?: Pick<PublicEntry, "revision">): ContentStatus {
  if (entry.state === "archived") return "Archivado";
  if (entry.state === "draft") return "Borrador";
  if (!live) return "Vencido";
  return live.revision === entry.revision ? "Publicado" : "Cambios sin publicar";
}

export async function listContent() {
  const { client } = await requireAdministrator();
  const [entries, published] = await Promise.all([
    client.from("cms_entries").select("*").order("kind").order("display_order").order("id"),
    client.from("cms_published").select("id, revision"),
  ]);
  if (entries.error || published.error) return;
  const live = new Map((published.data ?? []).map(row => [row.id, row]));
  return (entries.data ?? []).map(entry => ({ ...entry, status: contentStatus(entry, live.get(entry.id)) }));
}

export async function readContent(id: string) {
  const { client } = await requireAdministrator();
  if (!contentId.safeParse(id).success) notFound();

  const [entry, published] = await Promise.all([
    client.from("cms_entries").select("*").eq("id", id).maybeSingle(),
    client.from("cms_published").select("revision").eq("id", id).maybeSingle(),
  ]);
  if (entry.error || published.error) return;
  if (!entry.data) notFound();
  const parsed = adminEntry.safeParse(entry.data);
  if (!parsed.success) return;
  return { entry: parsed.data, status: contentStatus(parsed.data, published.data ?? undefined) };
}
