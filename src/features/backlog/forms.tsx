"use client";

import Link from "next/link";
import { useActionState } from "react";
import { addBacklogGame, removeBacklogGame, updateBacklogStatus } from "./actions";
import { type BacklogActionResult, type BacklogStatus, statusLabels } from "./model";

function ActionMessage({ result }: { result: BacklogActionResult | null }) {
  return result && <p className="notice" role={result.status === "error" ? "alert" : "status"}>{result.message}</p>;
}

export function AddBacklogForm({ gameId, showBacklogLink = true }: { gameId: string; showBacklogLink?: boolean }) {
  const [result, action, pending] = useActionState(addBacklogGame, null);

  return (
    <form action={action} className="backlog-add" aria-busy={pending}>
      <input type="hidden" name="jogo" value={gameId} />
      <button className="primary-link" disabled={pending}>
        {pending ? "Adicionando…" : "Adicionar ao backlog"}
      </button>
      <ActionMessage result={result} />
      {showBacklogLink && result && result.status !== "error" && <Link href="/backlog">Ver meu backlog</Link>}
    </form>
  );
}

export function BacklogEntryControls({ id, status }: { id: string; status: BacklogStatus }) {
  const [updateResult, update, updating] = useActionState(updateBacklogStatus, null);
  const [removeResult, remove, removing] = useActionState(removeBacklogGame, null);
  const pending = updating || removing;

  return (
    <div className="entry-actions" aria-busy={pending}>
      <div className="entry-buttons">
        <form action={update}>
          <input type="hidden" name="item" value={id} />
          <label>
            Alterar status
            <select key={status} name="status" defaultValue={status} disabled={pending}>
              {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <button className="primary-link" disabled={pending}>{updating ? "Salvando…" : "Salvar status"}</button>
        </form>
        <form action={remove} onSubmit={(event) => {
          if (!window.confirm("Remover este jogo do backlog?")) event.preventDefault();
        }}>
          <input type="hidden" name="item" value={id} />
          <button className="secondary-button" disabled={pending}>{removing ? "Removendo…" : "Remover"}</button>
        </form>
      </div>
      <ActionMessage result={updateResult} />
      <ActionMessage result={removeResult} />
    </div>
  );
}
