import { realpathSync } from "node:fs";

// Use o mesmo caminho no build e no servidor, inclusive em junções do Windows.
process.chdir(realpathSync(process.cwd()));
await import("next/dist/bin/next");
