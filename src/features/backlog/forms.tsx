"use client";

import Link from "next/link";
import { createContext, type ReactNode, useActionState, useContext } from "react";
import { useFormStatus } from "react-dom";
import { addBacklogGame, removeBacklogGame, updateBacklogStatus } from "./actions";
import { type BacklogActionResult, type BacklogStatus, statusLabels } from "./model";

function ActionMessage({ result }: { result: BacklogActionResult | null }) {
  return result && <p className="notice" role={result.status === "error" ? "alert" : "status"}>{result.message}</p>;
}

const BacklogFeedback = createContext<{ submit: (data: FormData) => void; pending: boolean } | null>(null);

async function mutateBacklog(_: BacklogActionResult | null, data: FormData): Promise<BacklogActionResult> {
  switch (data.get("operacao")) {
    case "adicionar": return addBacklogGame(null, data);
    case "alterar": return updateBacklogStatus(data);
    case "remover": return removeBacklogGame(data);
    default: return { status: "error", message: "Operação inválida." };
  }
}

export function BacklogMutationFeedback({ children }: { children: ReactNode }) {
  const [result, submit, pending] = useActionState(mutateBacklog, null);
  const feedback = pending ? null : result;

  return (
    <BacklogFeedback.Provider value={{ submit, pending }}>
      {children}
      <div className="backlog-feedback">
        <p role="alert" aria-atomic="true">{feedback?.status === "error" ? feedback.message : null}</p>
        <p role="status" aria-atomic="true">{feedback?.status !== "error" ? feedback?.message : null}</p>
      </div>
    </BacklogFeedback.Provider>
  );
}

function MutationButton({ label, pendingLabel, className }: {
  label: string;
  pendingLabel: string;
  className: string;
}) {
  const { pending } = useFormStatus();
  const feedback = useContext(BacklogFeedback);
  return <button className={className} disabled={pending || feedback?.pending}>{pending ? pendingLabel : label}</button>;
}

export function AddBacklogForm({ gameId, showBacklogLink = true }: { gameId: string; showBacklogLink?: boolean }) {
  const [result, action, pending] = useActionState(addBacklogGame, null);
  const feedback = useContext(BacklogFeedback);

  return (
    <form action={feedback?.submit ?? action} className="backlog-add" aria-busy={feedback?.pending ?? pending}>
      <input type="hidden" name="operacao" value="adicionar" />
      <input type="hidden" name="jogo" value={gameId} />
      <MutationButton className="primary-link" label="Adicionar ao backlog" pendingLabel="Adicionando…" />
      <ActionMessage result={result} />
      {showBacklogLink && result && result.status !== "error" && <Link href="/backlog">Ver meu backlog</Link>}
    </form>
  );
}

export function BacklogEntryControls({ id, status }: { id: string; status: BacklogStatus }) {
  const feedback = useContext(BacklogFeedback);
  if (!feedback) return null;
  const { submit, pending } = feedback;

  return (
    <div className="entry-actions" aria-busy={pending}>
      <div className="entry-buttons">
        <form action={submit}>
          <input type="hidden" name="operacao" value="alterar" />
          <input type="hidden" name="item" value={id} />
          <label>
            Alterar status
            <select key={status} name="status" defaultValue={status} disabled={pending}>
              {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <MutationButton className="primary-link" label="Salvar status" pendingLabel="Salvando…" />
        </form>
        <form action={submit} onSubmit={(event) => {
          if (!window.confirm("Remover este jogo do backlog?")) event.preventDefault();
        }}>
          <input type="hidden" name="operacao" value="remover" />
          <input type="hidden" name="item" value={id} />
          <MutationButton className="secondary-button" label="Remover" pendingLabel="Removendo…" />
        </form>
      </div>
    </div>
  );
}
