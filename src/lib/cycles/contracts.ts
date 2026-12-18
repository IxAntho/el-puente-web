import { z } from "zod";
import { plainText } from "../cms/contracts";
import { cycleStatuses } from "./status";

export const cycleId = z.uuid();
const revision = z.number().int().min(1).max(2_147_483_647);
const calendarDate = z.iso.date().refine(date => date >= "0001-01-01");

export const cycleInput = z.strictObject({
  name: plainText(100).refine(value => !/[\n\t]/.test(value)),
  opens_on: calendarDate,
  order_deadline: calendarDate,
  ships_on: calendarDate,
  arrives_on: calendarDate,
  note: plainText(700),
  status: z.enum(cycleStatuses),
}).refine(({ opens_on, order_deadline, ships_on, arrives_on }) => (
  opens_on <= order_deadline && order_deadline <= ships_on && ships_on <= arrives_on
));

export const cycleRevision = z.object({ id: cycleId, revision });
export const publishedCycle = cycleInput.safeExtend({ placement: z.enum(["current", "next"]) });
export const adminCycle = cycleInput.safeExtend({
  id: cycleId,
  revision,
  published_revision: revision.nullable(),
  state: z.enum(["draft", "published", "archived"]),
});

export type CycleInput = z.infer<typeof cycleInput>;
export type AdminCycle = z.infer<typeof adminCycle>;
export type PublishedCycle = z.infer<typeof publishedCycle>;
export type CycleAudit = {
  id: number;
  cycle_id: string;
  actor_id: string;
  operation: "create" | "edit" | "publish" | "archive";
  occurred_at: string;
};
