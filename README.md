# GameDex

Projeto final da Unidade 3 de Programação Web. O GameDex terá um catálogo público de jogos e um backlog privado com os status **Quero Jogar**, **Jogando** e **Zerado**.

## Rodar localmente

Use Node.js 24.14.1 ou uma versão mais recente da linha 24 e npm 11. A fundação foi preparada com Node.js 24.14.1 e npm 11.11.0. As versões das dependências diretas estão fixadas no `package.json` e o `package-lock.json` registra a instalação.

Na pasta que contém o `package.json`, execute:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). As páginas públicas podem ser abertas sem configuração do Supabase. Para entrar no backlog, configure o ambiente conforme os passos abaixo.

## Banco e autenticação

Use um projeto Supabase autorizado para o GameDex, com Data API e autenticação por e-mail e senha habilitadas. Copie `.env.example` para `.env.local`, preencha `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` com a URL e a chave publicável do projeto e reinicie `npm run dev`. A conta de demonstração usa o mesmo formulário de login de qualquer conta autorizada.

Com a [CLI do Supabase](https://supabase.com/docs/guides/cli/getting-started) instalada, autentique-a e vincule a pasta ao projeto autorizado:

```sh
supabase login
supabase link --project-ref REFERENCIA_DO_PROJETO
supabase db push --dry-run
supabase db push
```

O Supabase aplica as migrations nesta ordem:

1. [`20261206205100_create_games_and_backlog.sql`](supabase/migrations/20261206205100_create_games_and_backlog.sql) cria tabelas, restrições, grants e políticas de RLS.
2. [`20261206205113_seed_games.sql`](supabase/migrations/20261206205113_seed_games.sql) carrega 15 jogos com IDs estáveis.

Em **Authentication → Users**, prepare duas contas de demonstração com endereços distintos e confirmados. Mantenha senhas, chaves secretas e parâmetros locais de conexão fora do Git. A aplicação usa a chave publicável e a sessão do usuário. As instruções e os resultados dos testes constam na [matriz de requisitos](docs/requisitos.md#validação-da-entrega-2).

## Verificações

```sh
npm run lint
npm run typecheck
npm run build
```

Execute `npm start` depois do build para testar as rotas em modo de produção.

## Estado atual

| Rota | Estado na entrega 2 |
| --- | --- |
| `/` | Apresentação e links para o catálogo e o backlog. |
| `/catalogo` | Estrutura do catálogo, menu local e aviso sobre a futura busca por título e ano. |
| `/catalogo/busca-rapida` | Página aninhada com aviso sobre a futura busca interativa. |
| `/login` | Formulário de e-mail e senha e mensagem para credenciais inválidas. |
| `/backlog` | Rota protegida no servidor, encerramento de sessão e os três status previstos. |

As buscas, os detalhes de jogos e a interface de CRUD seguem nas entregas posteriores.

- [Requisitos e evidências](docs/requisitos.md)
- [Registro das interações com IA](docs/interacoes-ia.md)
- [Resultados da validação local da entrega 1](docs/requisitos.md#validação-local-da-entrega-1)
