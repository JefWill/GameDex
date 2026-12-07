"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "./actions";

export function SessionMenu() {
  const pathname = usePathname();
  const [active, setActive] = useState<boolean | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/sessao", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const { status } = await response.json();
        if (!controller.signal.aborted) setActive(status === "authenticated");
      })
      .catch(() => {});
    return () => controller.abort();
  }, [pathname]);

  if (active === null || pathname === "/login" || pathname === "/cadastro") return null;
  if (!active) return <Link href="/login">Entrar</Link>;

  return (
    <div className="session-menu">
      <span>Sessão ativa</span>
      {pathname !== "/backlog" && <form action={logout}><button className="secondary-button">Sair</button></form>}
    </div>
  );
}
