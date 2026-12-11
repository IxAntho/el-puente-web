import { contentLabels, imageOptions, seasonLabels, seasonSlots, type ContentKind } from "../../../lib/cms/assets";
import { guatemalaDate, type AdminEntry } from "../../../lib/cms/contracts";
import { AdminForm } from "../admin-form";
import { saveContent } from "./actions";

export function ContentForm({ kind, entry }: { kind: ContentKind; entry?: AdminEntry }) {
  return (
    <AdminForm action={saveContent} label="Guardar borrador">
      <input type="hidden" name="kind" value={kind} />
      {entry && <><input type="hidden" name="id" value={entry.id} />
        <input type="hidden" name="revision" value={entry.revision} /></>}
      <p className="eyebrow">{contentLabels[kind]}</p>
      {kind === "season" && <label htmlFor="content-slot">Temporada
        <select id="content-slot" name="slot" defaultValue={entry?.slot ?? ""} required>
          <option value="" disabled>Elegí una temporada</option>
          {seasonSlots.map(slot => <option key={slot} value={slot}>{seasonLabels[slot]}</option>)}
        </select>
      </label>}
      <label htmlFor="content-title">Título público
        <input id="content-title" name="title" maxLength={100} defaultValue={entry?.title} required />
      </label>
      <label htmlFor="content-description">Descripción pública
        <textarea id="content-description" name="description" rows={4} maxLength={700} defaultValue={entry?.description} required />
      </label>
      <label htmlFor="content-image">Fotografía aprobada
        <select id="content-image" name="image_key" defaultValue={entry?.image_key ?? ""} required>
          <option value="" disabled>Elegí una fotografía</option>
          {imageOptions[kind].map(({ key, label }) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <div className="admin-fields">
        <label htmlFor="content-order">Orden
          <input id="content-order" name="display_order" type="number" min={0} max={999} step={1} defaultValue={entry?.display_order ?? 100} required />
        </label>
        <label htmlFor="content-verified">Fecha de verificación
          <input id="content-verified" name="verified_on" type="date" max={guatemalaDate()} defaultValue={entry?.verified_on ?? ""} aria-describedby="content-dates" />
        </label>
        <label htmlFor="content-expires">Vigencia hasta (opcional)
          <input id="content-expires" name="expires_on" type="date" defaultValue={entry?.expires_on ?? ""} aria-describedby="content-dates" />
        </label>
      </div>
      <p id="content-dates" className="admin-meta">Para publicar, indicá cuándo revisaste el contenido. Si hay vigencia, la publicación se muestra hasta terminar ese día en Guatemala.</p>
    </AdminForm>
  );
}
