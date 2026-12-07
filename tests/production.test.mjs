import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { basename, join, resolve } from "node:path";
import { after, before, test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

const games = [
  { id: "celeste", title: "Celeste", release_year: 2018, summary: "Suba uma montanha.", image_path: null, game_type: "plataforma" },
  { id: "hades", title: "Hades", release_year: 2020, summary: "Escape do submundo.", image_path: null, game_type: "acao" },
  { id: "tunic", title: "Tunic", release_year: 2022, summary: "Guie uma raposa.", image_path: null, game_type: "aventura" },
];
let detailUnavailable = false;
let unavailableSearches = 0;

function handleCatalog(request, response) {
  const { pathname, searchParams } = new URL(request.url, "http://localhost");
  if (pathname !== "/rest/v1/games") {
    response.writeHead(404).end();
    return;
  }

  const id = searchParams.get("id")?.slice(3);
  const title = searchParams.get("title")?.slice(7);
  const year = searchParams.get("release_year")?.slice(3);
  const gameType = searchParams.get("game_type")?.slice(3);
  if (title === "tempo-limite") return;
  if (title === "indisponivel" || (id === "tunic" && detailUnavailable)) {
    if (title === "indisponivel") unavailableSearches++;
    response.writeHead(503, { "Content-Type": "application/json" }).end("{}");
    return;
  }

  const matches = games.filter((game) =>
    (!id || id === game.id) &&
    (!title || new RegExp(title, "i").test(game.title)) &&
    (!year || Number(year) === game.release_year) &&
    (!gameType || gameType === game.game_type)
  );
  response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(matches));
}

async function listen(server) {
  await new Promise((resolve, reject) => server.once("error", reject).listen(0, "127.0.0.1", resolve));
  return server.address().port;
}

const fixture = createServer(handleCatalog);
let application;
let base;
let runtimeLogs = "";
let testProject;

before(async () => {
  const root = resolve(".");
  testProject = await mkdtemp(join(root, ".next-test-"));
  const projectFiles = ["src", "public", "scripts", "package.json", "tsconfig.json", "eslint.config.mjs"];
  await Promise.all(projectFiles.map((file) => cp(join(root, file), join(testProject, file), { recursive: true })));

  const fixturePort = await listen(fixture);
  const env = {
    ...process.env,
    SUPABASE_URL: `http://127.0.0.1:${fixturePort}`,
    SUPABASE_PUBLISHABLE_KEY: "catalogo-fixture-local",
    GAMEDEX_GAME_TYPES: "1",
    NEXT_TELEMETRY_DISABLED: "1",
  };
  const build = spawn(process.execPath, ["scripts/next.mjs", "build"], { cwd: testProject, env, stdio: "inherit" });
  const [buildCode] = await once(build, "exit");
  assert.equal(buildCode, 0);

  const reservation = createServer();
  const port = await listen(reservation);
  await new Promise((resolve) => reservation.close(resolve));
  base = `http://127.0.0.1:${port}`;
  application = spawn(process.execPath, ["scripts/next.mjs", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
    cwd: testProject,
    env,
  });
  application.stdout.on("data", (chunk) => { runtimeLogs += chunk; });
  application.stderr.on("data", (chunk) => { runtimeLogs += chunk; });
  for (let attempt = 0; attempt < 100; attempt++) {
    const ready = await fetch(base).then((result) => result.ok).catch(() => false);
    if (ready) return;
    if (application.exitCode !== null) break;
    await delay(250);
  }
  throw new Error(`Servidor de teste indisponível.\n${runtimeLogs}`);
});

after(async () => {
  if (application && application.exitCode === null && application.signalCode === null) {
    const finished = once(application, "exit");
    application.kill();
    await finished;
  }
  fixture.closeAllConnections();
  await new Promise((resolve) => fixture.close(resolve));
  if (testProject && basename(testProject).startsWith(".next-test-")) {
    await rm(testProject, { recursive: true, force: true, maxRetries: 3, retryDelay: 150 });
  }
});

test("visitante começa no login, com acesso ao cadastro", async () => {
  const home = await fetch(base + "/", { redirect: "manual" });
  assert.equal(home.status, 307);
  assert.equal(new URL(home.headers.get("location"), base).pathname, "/login");
  assert.match(await (await fetch(base + "/login")).text(), /href="\/cadastro">Criar conta<\/a>/);
  assert.equal((await fetch(base + "/cadastro")).status, 200);
});

test("canonicaliza detalhes e responde 404 para formatos inválidos", async () => {
  const uppercase = await fetch(base + "/jogos/CELESTE?origem=teste", { redirect: "manual" });
  assert.equal(uppercase.status, 308);
  assert.equal(new URL(uppercase.headers.get("location"), base).pathname, "/jogos/celeste");
  assert.equal(new URL(uppercase.headers.get("location"), base).search, "?origem=teste");
  assert.equal((await fetch(base + "/jogos/celeste")).status, 200);
  for (const invalid of ["nao_existe", "%00", "a".repeat(3000)]) {
    const start = runtimeLogs.length;
    const response = await fetch(base + "/jogos/" + invalid);
    assert.equal(response.status, 404);
    assert.match(response.headers.get("cache-control") ?? "", /no-store/);
    const html = await response.text();
    assert.match(html, /<h1>Jogo não encontrado<\/h1>/);
    assert.match(html, /href="\/catalogo">Voltar ao catálogo<\/a>/);
    assert.match(html, /class="site-header"/);
    assert.doesNotMatch(runtimeLogs.slice(start), /Failed to update prerender cache/i);
  }
});

test("localiza indisponibilidade dos detalhes e recupera a rota", async () => {
  detailUnavailable = true;
  try {
    const failed = await fetch(base + "/jogos/tunic");
    assert.equal(failed.status, 500);
    const html = await failed.text();
    assert.match(html, /<h1>Serviço indisponível<\/h1>/);
    assert.match(html, /href="\/catalogo">Voltar ao catálogo<\/a>/);
    assert.match(html, /class="panel"/);
    assert.match(html, /rel="stylesheet"/);
  } finally {
    detailUnavailable = false;
  }
  const recovered = await fetch(base + "/jogos/tunic");
  assert.equal(recovered.status, 200);
  assert.match(await recovered.text(), /Tunic/);
});

test("API retorna resultados, vazio, filtros inválidos e falha em tempo limitado", async () => {
  const query = await fetch(base + "/api/jogos?titulo=celeste&ano=2018&tipo=plataforma");
  assert.equal(query.status, 200);
  assert.deepEqual((await query.json()).jogos.map((game) => game.id), ["celeste"]);
  const byType = await fetch(base + "/catalogo?tipo=plataforma");
  assert.equal(byType.status, 200);
  const catalog = await byType.text();
  assert.match(catalog, /class="catalog-grid"/);
  assert.match(catalog, /2018(?:<!-- -->)? · Plataforma/);
  assert.doesNotMatch(catalog, /href="\/jogos\/hades"/);
  const empty = await fetch(base + "/api/jogos?titulo=celeste&tipo=acao");
  assert.deepEqual(await empty.json(), { jogos: [] });
  assert.equal((await fetch(base + "/api/jogos?titulo=celeste&ano=NaN")).status, 400);
  assert.equal((await fetch(base + "/api/jogos?titulo=indisponivel")).status, 503);
  assert.equal(unavailableSearches, 1);

  const started = performance.now();
  assert.equal((await fetch(base + "/api/jogos?titulo=tempo-limite",{ signal: AbortSignal.timeout(6_000) })).status, 503);
  assert.ok(performance.now() - started < 6_000);
});
