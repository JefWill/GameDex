"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "./actions";

export function SessionMenu() {
  const pathname = usePathname();
  const [state, setState] = useState<{ pathname: string | null; active: boolean } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/sessao", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const { status } = await response.json();
        if (!controller.signal.aborted) setState({ pathname, active: status === "authenticated" });
      })
      .catch(() => {});
    return () => controller.abort();
  }, [pathname]);

  if ((state?.pathname !== pathname) || !state) return null;
  if (!state.active) return pathname !== "/login" ? <Link href="/login">Entrar</Link> : null;

  return (
    <div className="session-menu">
      <span>Sessão ativa</span>
      {pathname !== "/backlog" && <form action={logout}><button className="secondary-button">Sair</button></form>}
    </div>
  );
}
