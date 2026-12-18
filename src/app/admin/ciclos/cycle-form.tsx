"use client";

import { useState, type ChangeEvent } from "react";
import type { AdminCycle } from "../../../lib/cycles/contracts";
import { cycleStatusLabels, cycleStatuses } from "../../../lib/cycles/status";
import { AdminForm } from "../admin-form";
import { saveCycle } from "./actions";

const dates = [
  ["opens_on", "Fecha de apertura"],
  ["order_deadline", "Fecha de cierre de pedidos"],
  ["ships_on", "Fecha estimada de envío"],
  ["arrives_on", "Fecha estimada de llegada a Guatemala"],
] as const;

export function CycleForm({ cycle }: { cycle?: AdminCycle }) {
  const [values, setValues] = useState({
    name: cycle?.name ?? "",
    opens_on: cycle?.opens_on ?? "",
    order_deadline: cycle?.order_deadline ?? "",
    ships_on: cycle?.ships_on ?? "",
    arrives_on: cycle?.arrives_on ?? "",
    status: cycle?.status ?? "upcoming",
    note: cycle?.note ?? "",
  });

  function update({ target }: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = target;
    setValues(previous => ({ ...previous, [name]: value }));
  }

  return (
    <AdminForm action={saveCycle} label="Guardar borrador">
      {cycle && <>
        <input type="hidden" name="id" value={cycle.id} />
        <input type="hidden" name="revision" value={cycle.revision} />
      </>}
      <label>Nombre del ciclo o número de caja
        <input name="name" required maxLength={100} value={values.name} onChange={update} />
      </label>
      <div className="admin-fields">
        {dates.map(([field, label]) => (
          <label key={field}>{label}
            <input type="date" name={field} required min="0001-01-01" max="9999-12-31" value={values[field]} onChange={update} />
          </label>
        ))}
      </div>
      <p className="admin-meta">El cierre incluye todo el día indicado en horario de Guatemala. Usá fechas de envío y llegada estimadas.</p>
      <label>Estado del ciclo
        <select name="status" value={values.status} onChange={update}>
          {cycleStatuses.map(status => <option key={status} value={status}>{cycleStatusLabels[status]}</option>)}
        </select>
      </label>
      <label>Nota pública
        <textarea name="note" required maxLength={700} rows={4} value={values.note} onChange={update} aria-describedby="cycle-note-help" />
      </label>
      <p className="admin-meta" id="cycle-note-help">La nota se muestra en la página de inicio. Evitá datos de clientes, costos internos y detalles privados de logística.</p>
    </AdminForm>
  );
}
