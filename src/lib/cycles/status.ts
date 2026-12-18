export const cycleStatuses = ["upcoming", "open", "closed", "in_transit", "delivered"] as const;
export type CycleStatus = (typeof cycleStatuses)[number];

export const cycleStatusLabels: Record<CycleStatus, string> = {
  upcoming: "Próximamente",
  open: "Abierta",
  closed: "Cerrada",
  in_transit: "En tránsito",
  delivered: "Entregada",
};

export function cycleStatusOn({ status, opens_on, order_deadline }: {
  status: CycleStatus;
  opens_on: string;
  order_deadline: string;
}, today: string): CycleStatus {
  if ((status === "open" || status === "upcoming") && order_deadline < today) return "closed";
  return status === "open" && opens_on > today ? "upcoming" : status;
}
