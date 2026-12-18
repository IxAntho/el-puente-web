"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { PublishedCycle } from "../lib/cycles/contracts";
import { ImportCycleDetails } from "./import-cycle-details";
import styles from "./import-cycle-details.module.css";

// Guatemala observes UTC−06:00 year-round. A date-only deadline includes its whole local day.
function closesAt(cycle: PublishedCycle) {
  return Date.parse(cycle.order_deadline + "T00:00:00-06:00") + 86_400_000;
}

export function ShippingCycles({ cycles, quotePath }: { cycles: PublishedCycle[]; quotePath: string }) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    const deadlines = cycles.filter(cycle => cycle.status === "open" || cycle.status === "upcoming").map(closesAt);
    if (!deadlines.length) return;
    let timer: number;

    function refresh() {
      window.clearTimeout(timer);
      const time = Date.now();
      setNow(time);
      const next = Math.min(...deadlines.filter(deadline => deadline > time));
      if (Number.isFinite(next)) timer = window.setTimeout(refresh, Math.min(next - time, 2_147_483_647));
    }

    timer = window.setTimeout(refresh, 0);
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [cycles]);

  const visible = cycles.filter(cycle => cycle.placement === "current" || closesAt(cycle) > now);
  const open = visible.some(cycle => cycle.status === "open" && closesAt(cycle) > now);

  return (
    <>
      {visible.length > 0 ? (
        <>
          <div className={styles.schedule}>
            {visible.map(cycle => {
              const status = cycle.status === "open" && closesAt(cycle) <= now ? "closed" : cycle.status;
              const label = cycle.placement === "next" ? "Próximo ciclo"
                : status === "closed" || status === "delivered" ? "Ciclo más reciente" : "Ciclo actual";
              return <ImportCycleDetails key={cycle.placement} label={label} cycle={{ ...cycle, status }} />;
            })}
          </div>
          <p>
            {open && "El cierre incluye todo el día indicado, en horario de Guatemala. "}
            Las fechas de envío y llegada son estimadas y pueden variar. Confirmá en qué ciclo puede viajar tu pedido al cotizar.
          </p>
        </>
      ) : <p>Por ahora no hay fechas para mostrar. Podés preguntar por el calendario al cotizar.</p>}
      <Link href={quotePath} className="text-link">
        <span className="bridge-label">{open ? "Cotizá para este ciclo" : "Consultá al cotizar"}</span>
        <ArrowRight size={16} className="link-arrow" aria-hidden="true" />
      </Link>
    </>
  );
}
