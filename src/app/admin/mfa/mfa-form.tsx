"use client";

import { useActionState } from "react";
import { AdminForm, AdminSubmit } from "../admin-form";
import { enrollMfa, verifyMfa } from "../auth-actions";

export function MfaForm({ verifiedFactor }: { verifiedFactor?: string }) {
  const [enrollment, enroll] = useActionState(enrollMfa, {});
  const factor = verifiedFactor ?? enrollment.factorId;

  return (
    <>
      {!factor && <form action={enroll} className="admin-form">
        <p>Vinculá una aplicación autenticadora con tu cuenta antes de entrar.</p>
        {enrollment.error && <p className="admin-error" role="alert">{enrollment.error}</p>}
        <AdminSubmit>Configurar autenticador</AdminSubmit>
      </form>}
      {enrollment.secret && (
        <div className="admin-mfa-key">
          <p>Agregá una cuenta en tu aplicación autenticadora. Elegí la opción de ingresar una clave y seleccioná códigos basados en tiempo (TOTP).</p>
          <p><strong>Clave para tu autenticador</strong></p>
          <code>{enrollment.secret}</code>
        </div>
      )}
      {factor && <AdminForm action={verifyMfa} label="Verificar código">
        <input type="hidden" name="factor" value={factor} />
        <label htmlFor="admin-code">Código de seis dígitos
          <input id="admin-code" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required />
        </label>
      </AdminForm>}
    </>
  );
}
