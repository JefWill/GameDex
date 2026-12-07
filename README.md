# GameDex

Projeto individual de Jefferson Willame Sena de Medeiros para a Unidade 3 de Programação Web. O GameDex reúne um catálogo público de jogos e um backlog privado com os status **Quero Jogar**, **Jogando** e **Zerado**.

A versão de apresentação está disponível em [GameDex na Vercel](https://gamedex-five.vercel.app). O deploy usa o código da [tag `v1.1.0`](https://github.com/JefWill/GameDex/tree/v1.1.0).

## Rodar localmente

Use Node.js 24.14.1 ou uma versão mais recente da linha 24 e npm 11. A fundação foi preparada com Node.js 24.14.1 e npm 11.11.0. As versões das dependências diretas estão fixadas no `package.json` e o `package-lock.json` registra a instalação.

Na pasta que contém o `package.json`, execute:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Configure o Supabase para consultar o catálogo, abrir os detalhes ou entrar no backlog.

## Banco e autenticação

Use um projeto Supabase autorizado para o GameDex, com Data API e autenticação por e-mail e senha habilitadas. Copie `.env.example` para `.env.local`, preencha `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` com a URL e a chave publicável do projeto e reinicie `npm run dev`. A conta de demonstração usa o mesmo formulário de login de qualquer conta autorizada.

Com a [CLI v3 do Supabase](https://supabase.com/docs/guides/cli/getting-started) instalada, autentique-a e vincule a pasta ao projeto autorizado. Confira as migrations que ainda precisam ser aplicadas.

```sh
supabase login
supabase link --project-ref REFERENCIA_DO_PROJETO
supabase migration list --remote
supabase db push --dry-run --remote
```

O Supabase aplica as migrations nesta ordem:

1. [`20261206205100_create_games_and_backlog.sql`](supabase/migrations/20261206205100_create_games_and_backlog.sql) cria tabelas, restrições, grants e políticas de RLS.
2. [`20261206205113_seed_games.sql`](supabase/migrations/20261206205113_seed_games.sql) carrega 15 jogos com IDs estáveis.
3. [`20261207094923_add_game_type.sql`](supabase/migrations/20261207094923_add_game_type.sql) adiciona os tipos de jogo. Ative o filtro com `GAMEDEX_GAME_TYPES=1` no ambiente depois de aplicar essa migration ao banco que a aplicação usa.
4. [`20261207173336_add_official_game_covers.sql`](supabase/migrations/20261207173336_add_official_game_covers.sql) associa as 15 capas ao catálogo inicial.

Em **Authentication → Users**, um administrador pode preparar contas de demonstração com endereços distintos e confirmados. Mantenha senhas, chaves secretas e parâmetros locais de conexão fora do Git. A aplicação usa a chave publicável e a sessão do usuário. Os resultados das verificações do ambiente hospedado constam na [matriz de requisitos](docs/requisitos.md#validação-da-entrega-4).

## Verificações

Para executar `npm run build`, deixe a URL e a chave publicável disponíveis no ambiente do processo ou em `.env.local`. A tabela `games` deve estar acessível pela Data API e conter os IDs `celeste` e `hades`, usados na pré-geração. Mantenha a mesma configuração ao iniciar o servidor para atender buscas e detalhes sob demanda. O campo `image_path` aponta para uma imagem local, por exemplo `/images/celeste.jpg`. Registros sem imagem usam a capa genérica.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Execute `npm start` depois do build para testar as rotas em modo de produção. Use `/catalogo?titulo=celeste&ano=2018` para conferir uma URL compartilhada. O filtro de título é parcial e ignora maiúsculas e minúsculas. O ano opcional faz uma correspondência exata. A página sem filtros lista até 50 jogos.

`npm test` gera um build em uma cópia temporária do projeto e valida o servidor de produção com uma Data API simulada em loopback. A suíte remove seu diretório ao terminar. O build em `.next` continua disponível para `npm start`.

## Estado atual

| Rota | Funcionalidade |
| --- | --- |
| `/` | Visitantes vão para o login. Com sessão, apresentação e links para o catálogo e o backlog. |
| `/catalogo` | Catálogo público em grade com capas, ano, tipo quando habilitado e filtros na URL. |
| `/catalogo/busca-rapida` | Busca no navegador com carregamento e resultados em tabela pela API própria. |
| `GET /api/jogos` | Route Handler público que devolve resultados em JSON e valida os filtros. |
| `/jogos/[id]` | Detalhes públicos com ano, resumo, imagem e opção de adicionar ao backlog. Celeste e Hades são pré-gerados. Os demais jogos abrem sob demanda. |
| `/login` | Formulário de e-mail e senha, link para criar conta e acesso ao catálogo sem entrar. |
| `/cadastro` | Criação de conta com e-mail e senha de no mínimo 8 caracteres. Se o Supabase exigir confirmação, a tela pede para conferir o e-mail. |
| `/backlog` | Lista privada com capas e contagem por status, alteração de status, remoção com confirmação e busca via Server Action. |

Para testar o fluxo, abra um jogo no catálogo e selecione **Adicionar ao backlog**. Caso precise entrar, você volta ao jogo para confirmar a inclusão. Se já estiver em **Backlog**, pesquise em **Buscar para adicionar** e inclua o jogo direto pelo resultado. Um novo item começa em **Quero Jogar**. Uma inclusão duplicada preserva o status atual.

### Requisições das buscas

Ao pesquisar em **Busca rápida**, a aba **Network** do navegador mostra um `GET` para `/api/jogos?titulo=celeste&ano=2018`. A API devolve `200` com `{ "jogos": [...] }`, inclusive com lista vazia, `400` para filtros inválidos e `503` quando a consulta está indisponível. As respostas de erro incluem `{ "erro": "..." }`.

Ao pesquisar em **Buscar para adicionar**, o formulário autenticado envia um `POST /backlog` processado pelo Next.js com o cabeçalho `Next-Action`. A busca recebe os campos `titulo` e `ano` e só consulta o catálogo. O botão de adição usa a ação de CRUD em um envio separado. [Registro de rede](docs/evidencias/entrega-5-network.txt).

- [Requisitos e evidências](docs/requisitos.md)
- [Registro das interações com IA](docs/interacoes-ia.md)
- [Resultados da validação local da entrega 1](docs/requisitos.md#validação-local-da-entrega-1)
- [Resultados da validação da entrega 3](docs/requisitos.md#validação-da-entrega-3)
- [Resultados da validação da entrega 4](docs/requisitos.md#validação-da-entrega-4)
- [Resultados da validação da entrega 5](docs/requisitos.md#validação-da-entrega-5)
- [Validação final da versão `v1.0.0`](docs/requisitos.md#validação-final)
- [Revisão após a entrega](docs/requisitos.md#revisão-após-a-entrega)
- [Fontes das capas do catálogo](docs/capas.md)
- [Roteiro de apresentação](docs/roteiro-apresentacao.md)

## Publicação na Vercel

Na conta do proprietário, importe [JefWill/GameDex](https://github.com/JefWill/GameDex), selecione `main` como branch de produção e mantenha a raiz do repositório como diretório do projeto. Use Next.js e Node.js 24.x. O arquivo [`vercel.json`](vercel.json) configura as funções em São Paulo (`gru1`).

O deploy inicial foi feito pela CLI da Vercel a partir da tag `v1.1.0`. O deploy automático pelo GitHub depende de conectar o repositório na conta da Vercel.

Configure `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` no ambiente de produção antes de iniciar o build, que consulta o catálogo para pré-gerar Celeste e Hades. Use a chave publicável. Habilite `GAMEDEX_GAME_TYPES=1` após aplicar a migration de tipos ao banco de destino.

Se já houver um site em produção, publique a versão que contém os arquivos em `public/images/` antes de aplicar a migration de capas. Na primeira publicação, aplique as migrations antes do build da Vercel. Rode `supabase db push --dry-run --remote` no projeto autorizado e confira a lista antes de executar `supabase db push --remote`. A migration de tipos também é aplicada se ainda estiver pendente. As páginas de detalhes podem levar até cinco minutos para mostrar as capas.

No endereço publicado, confira o redirecionamento para login, o início com sessão, o catálogo, a busca rápida, `GET /api/jogos`, os detalhes de Celeste e Portal 2, o redirecionamento de `/jogos/CELESTE` e o 404 de `/jogos/nao_existe`. Verifique o login e o ciclo de adição, mudança de status e remoção apenas com as contas autorizadas.
