import type { CycleInput } from "../lib/cycles/contracts";
import { cycleStatusLabels } from "../lib/cycles/status";
import styles from "./import-cycle-details.module.css";

const dateFormat = new Intl.DateTimeFormat("es-GT", { dateStyle: "long", timeZone: "UTC" });

const dates = [
  ["opens_on", "Apertura"],
  ["order_deadline", "Cierre de pedidos"],
  ["ships_on", "Envío estimado"],
  ["arrives_on", "Llegada estimada a Guatemala"],
] as const;

export function ImportCycleDetails({ cycle, label, heading: Heading = "h4" }: {
  cycle: CycleInput;
  label: string;
  heading?: "h2" | "h4";
}) {
  return (
    <article className={styles.cycle}>
      <p className={styles.label}>{label}</p>
      <Heading>{cycle.name}</Heading>
      <p className={styles.badge} data-cycle-status={cycle.status}>{cycleStatusLabels[cycle.status]}</p>
      <dl className={styles.dates}>
        {dates.map(([field, title]) => (
          <div key={field}>
            <dt>{title}</dt>
            <dd><time dateTime={cycle[field]}>{dateFormat.format(new Date(cycle[field]))}</time></dd>
          </div>
        ))}
      </dl>
      <p className={styles.note}>{cycle.note}</p>
    </article>
  );
}
