"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/app/actions";

export default function PasswordForm() {
  const [result, action, pending] = useActionState(changePasswordAction, null);

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="current" className="label">Senha atual</label>
        <input id="current" name="current" type="password" required autoComplete="current-password" className="field" />
      </div>
      <div>
        <label htmlFor="next" className="label">Nova senha</label>
        <input id="next" name="next" type="password" required minLength={10} autoComplete="new-password" className="field" />
        <p className="hint">Pelo menos 10 caracteres.</p>
      </div>
      <div>
        <label htmlFor="confirm" className="label">Repita a nova senha</label>
        <input id="confirm" name="confirm" type="password" required autoComplete="new-password" className="field" />
      </div>
      {result && (
        <p role="status" className={`text-sm font-medium ${result.ok ? "text-emerald-700" : "text-red-700"}`}>{result.message}</p>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary">{pending ? "Salvando…" : "Trocar senha"}</button>
    </form>
  );
}
