# GameDex

Projeto final da Unidade 3 de Programação Web. O GameDex terá um catálogo público de jogos e um backlog privado com os status **Quero Jogar**, **Jogando** e **Zerado**.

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

Com a [CLI do Supabase](https://supabase.com/docs/guides/cli/getting-started) instalada, autentique-a e vincule a pasta ao projeto autorizado:

```sh
supabase login
supabase link --project-ref REFERENCIA_DO_PROJETO
supabase migration list --linked
supabase db push --dry-run
supabase db push
```

O Supabase aplica as migrations nesta ordem:

1. [`20261206205100_create_games_and_backlog.sql`](supabase/migrations/20261206205100_create_games_and_backlog.sql) cria tabelas, restrições, grants e políticas de RLS.
2. [`20261206205113_seed_games.sql`](supabase/migrations/20261206205113_seed_games.sql) carrega 15 jogos com IDs estáveis.

Em **Authentication → Users**, um administrador pode preparar contas de demonstração com endereços distintos e confirmados. Mantenha senhas, chaves secretas e parâmetros locais de conexão fora do Git. A aplicação usa a chave publicável e a sessão do usuário. Os resultados das verificações do ambiente hospedado constam na [matriz de requisitos](docs/requisitos.md#validação-da-entrega-4).

## Verificações

Para executar `npm run build`, deixe a URL e a chave publicável disponíveis no ambiente do processo ou em `.env.local` e aplique as duas migrations na ordem acima. A tabela `games` deve estar acessível pela Data API e conter os IDs `celeste` e `hades`, usados na pré-geração. Mantenha a mesma configuração ao iniciar o servidor para atender buscas e detalhes sob demanda. Se um jogo tiver capa, use em `image_path` o caminho público de uma imagem local, por exemplo `/images/celeste.png`. O GameDex fornece uma capa genérica para os registros sem imagem.

```sh
npm run lint
npm run build
npm run typecheck
```

Execute `npm start` depois do build para testar as rotas em modo de produção. Use `/catalogo?titulo=celeste&ano=2018` para conferir uma URL compartilhada. O filtro de título é parcial e ignora maiúsculas e minúsculas. O ano opcional faz uma correspondência exata. A página sem filtros lista até 50 jogos.

## Estado atual

| Rota | Estado na entrega 4 |
| --- | --- |
| `/` | Apresentação e links para o catálogo e o backlog. |
| `/catalogo` | Catálogo público, busca por título no servidor e filtro de ano na URL. |
| `/catalogo/busca-rapida` | Página aninhada com aviso sobre a futura busca interativa. |
| `/jogos/[id]` | Detalhes públicos com ano, resumo, imagem e opção de adicionar ao backlog. Celeste e Hades são pré-gerados. Os demais jogos abrem sob demanda. |
| `/login` | Formulário de e-mail e senha e mensagem para credenciais inválidas. |
| `/backlog` | Lista privada com alteração entre Quero Jogar, Jogando e Zerado, remoção e encerramento de sessão. |

Para testar o fluxo, abra um jogo no catálogo e selecione **Adicionar ao backlog**. Caso precise entrar, você volta ao jogo para confirmar a inclusão. Um novo item começa em **Quero Jogar**. Em **Backlog**, altere o status ou remova o jogo. Uma inclusão duplicada preserva o status atual.

A busca rápida via API e a busca por título e ano via Server Action ficam para a entrega 5.

- [Requisitos e evidências](docs/requisitos.md)
- [Registro das interações com IA](docs/interacoes-ia.md)
- [Resultados da validação local da entrega 1](docs/requisitos.md#validação-local-da-entrega-1)
- [Resultados da validação da entrega 3](docs/requisitos.md#validação-da-entrega-3)
- [Resultados da validação da entrega 4](docs/requisitos.md#validação-da-entrega-4)
