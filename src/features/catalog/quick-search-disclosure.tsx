"use client";

import { type ReactNode, useState } from "react";

export function QuickSearchDisclosure({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>Testar a busca rápida nesta página</summary>
      {open && children}
    </details>
  );
}
