"use client";

import { useActionState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { AdminAction } from "../../lib/admin/state";

export function AdminSubmit({ children, secondary = false }: { children: ReactNode; secondary?: boolean }) {
  const { pending } = useFormStatus();
  return <button type="submit" className={secondary ? "button admin-secondary" : "button"} disabled={pending}>
    {pending ? "Procesando…" : children}
  </button>;
}

export function AdminForm({ action, children, label, secondary = false }: {
  action: AdminAction;
  children?: ReactNode;
  label: string;
  secondary?: boolean;
}) {
  const [state, submit] = useActionState(action, {});
  return <form action={submit} className="admin-form">
    {children}
    {state.error && <p className="admin-error" role="alert">{state.error}</p>}
    <AdminSubmit secondary={secondary}>{label}</AdminSubmit>
  </form>;
}
