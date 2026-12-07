# GameDex · Requisitos e evidências

**Entrega individual `v1.0.0` · 06/12/2026.** A coluna «Local da evidência» aponta para o código e os testes que sustentam cada requisito. Os registros das cinco etapas foram preservados.

## Receitas 13–21

| ID | Requisito | Critério de aceite | Estado | Local da evidência |
| --- | --- | --- | --- | --- |
| R13 | Primeiro app com App Router | Abrir `/` e `/catalogo` e conferir as páginas com JSX e export padrão, definidas por pastas. | Concluído | [Home](../src/app/page.tsx), [catálogo](<../src/app/catalogo/(consulta-url)/page.tsx>) e [teste no Chrome da entrega 1](#navegação-local). |
| R14 | Páginas aninhadas, componente compartilhado e props | Conferir mensagens distintas nas duas buscas e abrir a busca rápida no catálogo. | Verificado na revisão | [Aviso compartilhado](../src/features/catalog/aviso-de-busca.tsx), [layout pai](<../src/app/catalogo/(consulta-url)/layout.tsx>), [subpágina reutilizada](../src/app/catalogo/busca-rapida/page.tsx) e [teste de revisão](#revisão-após-a-entrega). |
| R15 | Layouts e navegação | Navegar por `Link` entre home e catálogo e entre os dois modos de busca. Verificar que o menu global aparece em todas as rotas, o menu local só aparece no catálogo e ambos os layouts renderizam `children`. | Concluído | [Layout raiz](../src/app/layout.tsx), [layout do catálogo](../src/app/catalogo/layout.tsx) e [teste no Chrome](#navegação-local). |
| R16 | Busca no servidor | Aguardar `searchParams`, pesquisar por título, ano e tipo, exibir título, ano e capa e distinguir vazio, filtro inválido e falha. | Verificado | [Filtro e capas no ambiente hospedado](#publicação-da-versão-de-apresentação), [filtro e capa na revisão](#receitas-r16-e-r18) e [testes de falha e vazio](#r16--busca-no-servidor). |
| R17 | Formulário GET e URL | Enviar título e ano com Enter, atualizar a URL via `router.push`, preservar o formulário no layout e repetir a pesquisa via URL, voltar e avançar. | Verificado em produção local | [Formulário](../src/features/catalog/catalog-search-form.tsx), [layout aninhado](<../src/app/catalogo/(consulta-url)/layout.tsx>) e [evidência R17](#r17--formulário-e-histórico). |
| R18 | Busca no navegador com `useState` | Controlar campos e resultados com `useState`, enviar via `onSubmit`, reativar o botão em `finally` e mostrar os resultados em tabela. | Verificado | [Componente cliente](../src/features/catalog/quick-search.tsx), [estados e recuperação](#r18--busca-rápida) e [tabela na revisão](#receitas-r16-e-r18). |
| R19 | API própria com Route Handler | Conferir o `GET /api/jogos` na aba Network, o JSON consumido por `fetch`, `200` com ou sem resultados, `400` para filtro inválido e `503` quando o catálogo estiver indisponível. | Verificado | [Route Handler](../src/app/api/jogos/route.ts), [consulta e validação](../src/features/catalog/catalog.ts) e [captura Network](evidencias/entrega-5-network.txt). |
| R20 | Busca com Server Actions | Validar `FormData` em uma função assíncrona de um módulo `'use server'`, mostrar sucesso, vazio e ano inválido e observar o POST na aba Network. | Verificado | [Server Action de busca](../src/features/backlog/search-action.ts), [formulário do backlog](../src/features/backlog/search-form.tsx) e [captura dos POSTs da busca](evidencias/entrega-5-network.txt). |
| R21 | Rotas dinâmicas e geração estática | Usar `await params`, `next/image`, `generateStaticParams` e `notFound()`. Conferir dois IDs pré-gerados no build, um ID válido sob demanda e um ID inexistente com `404` após `npm start`. | Verificado | [Build com Supabase hospedado](evidencias/entrega-4-build-hospedado.txt), [Portal 2 sob demanda com Supabase hospedado](#navegador-com-supabase-hospedado) e [imagem, HTTP 404 e erro do serviço na Data API simulada](#r21--pré-geração-e-detalhes). |

## Unidade 3

| ID | Requisito | Critério de aceite | Estado | Local da evidência |
| --- | --- | --- | --- | --- |
| P01 | Banco de dados online | Aplicar migrations de schema e catálogo num banco hospedado e observar a persistência do backlog após recarregar. | Concluído | [Histórico remoto, 15 jogos e persistência no navegador](#validação-da-entrega-4). |
| P02 | API própria ou Server Actions | Demonstrar ao menos um dos mecanismos exigidos pela unidade. O plano prevê os dois, com os critérios de R19 e R20. | Concluído | [GET da API e POST da busca por Server Action](evidencias/entrega-5-network.txt) exercitados no navegador com Supabase hospedado. |
| P03 | Ao menos um CRUD | Adicionar um jogo em Quero Jogar, listar, mudar para Jogando e Zerado, remover e recarregar para confirmar. | Concluído | [Fluxo de CRUD no navegador com Supabase hospedado](#navegador-com-supabase-hospedado). |
| P04 | Autenticação | Entrar, sair, testar o redirecionamento sem sessão e validar com duas contas que cada uma só acessa e altera os próprios itens. | Concluído | [Login e logout no navegador](#navegador-com-supabase-hospedado) e [isolamento com clientes autenticados na Data API hospedada](#isolamento-na-data-api-hospedada). |
| P05 | Ao menos uma página ou funcionalidade | Pesquisar, abrir os detalhes e organizar um jogo no backlog. | Concluído | [Fluxo integrado no navegador com Supabase hospedado](#navegador-com-supabase-hospedado). |
| P06 | Grupo, GitHub e evolução | Informar até três integrantes, link acessível do GitHub e evolução real em relação à semana anterior, vinculada a um commit ou tag. | Parcial | [Autoria individual](../README.md), [tag pública `v1.0.0`](https://github.com/JefWill/GameDex/tree/v1.0.0) e [validação final](#validação-final). A situação da semana anterior ainda depende do autor. |
| P07 | Registro das interações com IA | Abrir o link no README, conferir os prompts de planejamento e de implementação e identificar as entregas correspondentes. | Concluído | [README](../README.md) e [registro de interações](interacoes-ia.md). O prompt de planejamento foi comparado com o original, e os caminhos locais do prompt de implementação foram redigidos. |

## Validação local da entrega 1

### Instalação

Em 06/12/2026, com Node.js `24.14.1` e npm `11.11.0`, `npm ci --offline --no-audit --no-fund` instalou 307 pacotes a partir do lockfile, usando o cache preenchido na instalação inicial. Todas as versões diretas coincidiram com o manifesto. O npm avisou que o ESLint 9 está fora de suporte. O `eslint-config-next` 15.5.29 declara compatibilidade até a linha 9 do ESLint.

O registro público do npm indicou `15.5.29` na tag `backport` do Next.js e aceitou as versões fixadas de Node e React conforme os campos `engines` e `peerDependencies`. [Notas da versão 15.5.29](https://github.com/vercel/next.js/releases/tag/v15.5.29).

### Lint

`npm run lint` terminou com código `0` e zero avisos. O ESLint carregou as regras `next/core-web-vitals` e `next/typescript`.

### Checagem de tipos

`npm run typecheck` terminou com código `0` antes e depois da primeira geração dos tipos de rota do App Router.

### Build

`npm run build` terminou com código `0` e pré-renderizou `/`, `/catalogo`, `/catalogo/busca-rapida` e `/backlog`. Na primeira tentativa, o build emitiu um aviso de detecção do plugin de lint e o servidor retornou `500` ao resolver o caminho do manifesto por uma junção do Windows. Após [resolver o caminho real antes de iniciar o Next.js](../scripts/next.mjs), o build terminou sem o aviso e o servidor respondeu `200` nas quatro rotas.

### Navegação local

O Chrome `158.0.8127.108`, em modo headless pelo Playwright, abriu as quatro rotas do build de produção em `127.0.0.1` e recebeu `200` em cada uma. O teste conferiu o título de cada página, o menu global em todas, o menu local nas duas páginas do catálogo, os dois avisos distintos passados por props e os três status previstos do backlog. Os cliques percorreram home, catálogo, busca rápida, catálogo, backlog e home sem recarregar o documento. Em um viewport de `390 × 844`, as páginas não apresentaram rolagem horizontal. O servidor local foi encerrado ao terminar o teste.

## Validação da entrega 2

### Lint, tipos e build

`npm run lint`, `npm run typecheck` e `npm run build` terminaram com código `0`. O build foi feito sem credenciais do Supabase. `/`, `/catalogo` e `/catalogo/busca-rapida` continuaram estáticas, enquanto `/login` e `/backlog` foram classificadas como dinâmicas. O backlog é explicitamente dinâmico para validar a sessão em tempo de execução, inclusive quando as variáveis são fornecidas somente ao iniciar o servidor. O layout raiz e os arquivos das receitas R13–R15 permanecem iguais aos da entrega 1.

### Autenticação no navegador

O Chrome `158.0.8127.108`, via Playwright, abriu o build de produção conectado a um serviço Auth simulado em loopback. Foram observados o redirecionamento de `/backlog` sem sessão, o aviso de credenciais inválidas, os logins de A e B em contextos separados, o cookie `HttpOnly` e a manutenção do login após recarregar. Após sair com A, o cookie de A foi removido e o acesso direto voltou para `/login`. A sessão de B permaneceu ativa e, após sua invalidação no serviço de teste, também redirecionou para `/login`.

### Banco e isolamento local

As duas migrations foram executadas na ordem em um PostgreSQL 19 descartável via PGlite `0.6.1`. O teste configurou as roles `anon` e `authenticated`, uma tabela substituta para `auth.users` e uma função `auth.uid()` baseada na identidade da sessão de teste. As policies e as constraints executadas foram as das migrations do projeto.

- O visitante e a conta autenticada leram os 15 jogos. O visitante recebeu `42501` ao consultar o backlog ou tentar escrever no catálogo.
- A e B adicionaram o mesmo jogo às próprias listas. A duplicidade na mesma conta foi rejeitada com `23505`, um status inválido com `23514` e contas ou jogos inexistentes com `23503`.
- B viu apenas o próprio item. A consulta pelo ID do item de A retornou zero linhas, e as tentativas de alteração e exclusão afetaram zero linhas. Inserir em nome de A e transferir um item próprio para A foram rejeitados com `42501`.
- B alterou o status e removeu seu item. A releitura pela conta A confirmou que todos os campos do item de A permaneceram intactos. Os itens e usuários descartáveis foram removidos antes de encerrar o banco em memória.

### Verificação no Supabase hospedado

Na entrega 2, o conector não listava um projeto GameDex autorizado e o workspace não continha configuração de projeto nem contas de demonstração. Naquele momento, restavam os passos abaixo. A execução ficou registrada na [entrega 4](#validação-da-entrega-4).

1. Aplicar as migrations ao projeto autorizado e conferir os 15 jogos pela Data API com a chave publicável.
2. Entrar no Chrome com uma conta de demonstração real, testar credenciais inválidas, sair e reabrir `/backlog` diretamente.
3. Autenticar dois clientes com a chave publicável e com as credenciais de A e B. Criar um item descartável por conta, confirmar as duas leituras próprias e verificar que B lê, altera e exclui zero linhas ao filtrar pelo ID de A. Confirmar a rejeição do INSERT com `user_id` de A e da transferência de um item de B para A.
4. Reconsultar o item com A e comparar todos os campos com o estado anterior. Remover os itens descartáveis com seus respectivos proprietários e verificar que foram removidos. A persistência do backlog pela interface fica para a entrega de CRUD.

## Validação da entrega 3

### Ambiente

Os testes usaram o Chrome `158.0.8127.108` via Playwright e o servidor de produção `npm start` em loopback. O SDK consultou uma Data API/PostgREST simulada, que executou as consultas em PostgreSQL descartável via PGlite `0.6.1`, sob a role `anon`, com os 15 jogos das migrations reais. O teste também conferiu que as chamadas levavam apenas a chave publicável de teste e nenhum cookie de sessão.

### Comandos de verificação

`npm run lint`, `npm run build` e `npm run typecheck` terminaram com código `0`. O build final usou o Next.js `15.5.29` e correu sem avisos. A primeira checagem de tipos ainda referenciava a antiga localização da página do catálogo. O build regenerou os tipos de rota e a checagem voltou a passar.

### R16 · Busca no servidor

`cElEs` com `2018` retornou apenas Celeste. A busca por título sem ano também retornou Celeste e a consulta sem filtros mostrou os 15 jogos. O ano `2000` exibiu «Nenhum jogo encontrado». Ano não numérico e título repetido foram rejeitados antes da consulta. A indisponibilidade injetada na API foi exibida como erro de catálogo, separada da lista vazia.

### R17 · Formulário e histórico

Enviar por Enter atualizou `titulo` e `ano` na URL. Abrir o endereço em outra aba e recarregar preservou campos e resultado. Voltar e avançar restaurou os valores e resultados de cada URL, com o mesmo formulário montado no layout de consulta. Em `/catalogo/busca-rapida`, o menu do catálogo continuou visível e o formulário desse modo de consulta ficou fora da página.

### R21 · Pré-geração e detalhes

O [trecho da saída do build](evidencias/entrega-3-build.txt) lista `/jogos/celeste` e `/jogos/hades` como HTML pré-gerado. O manifesto de pré-renderização confirmou somente esses dois IDs sob `/jogos`. Em produção, o link do catálogo abriu Celeste com título, ano, resumo e a imagem genérica servida pelo `next/image`. Portal 2 abriu sob demanda com HTTP `200`, um ID inexistente retornou HTTP `404` e a falha de consulta injetada retornou HTTP `500` no acesso direto.

### Pendências de ambiente

Na entrega 3, o conector seguia sem um projeto GameDex autorizado e o Docker local estava indisponível. Consultas hospedadas, P01 e P04 ficaram pendentes até a [validação da entrega 4](#validação-da-entrega-4).

## Validação da entrega 4

### Supabase hospedado

O projeto dedicado GameDex foi criado no plano gratuito em São Paulo após a confirmação da organização. O conector confirmou o destino saudável e exclusivo pelo nome, verificou o histórico remoto vazio e confirmou a ausência das tabelas `games` e `backlog_entries` antes de aplicar o schema. As duas migrations foram aplicadas em ordem. Os IDs gerados no histórico pelo conector foram alinhados aos IDs dos arquivos, e a leitura final confirmou `20261206205100` e `20261206205113` no histórico remoto. A consulta pública à Data API retornou os 15 jogos, incluindo Celeste, Hades e Portal 2.

URL e chave publicável foram configuradas em `.env.local`. Duas contas confirmadas de demonstração autenticaram com e-mail e senha. As credenciais locais ficaram em um arquivo ignorado pelo Git e as verificações usaram somente a chave publicável e as sessões de A e B.

### Lint, tipos e build

`npm run lint`, `npm run typecheck` e `npm run build` terminaram com código `0`. O build consultou o Supabase hospedado e confirmou no manifesto que apenas `/jogos/celeste` e `/jogos/hades` foram pré-gerados na rota de detalhes. [Saída do build hospedado](evidencias/entrega-4-build-hospedado.txt).

### Navegador com Supabase hospedado

O Chrome `158.0.8127.108` via Playwright abriu o build com `npm start` em loopback, usando Auth e Data API do projeto hospedado. A busca `cElEs` com ano `2018` retornou apenas Celeste e o link abriu os detalhes pré-gerados. Portal 2 respondeu HTTP `200` sob demanda.

O navegador confirmou o redirecionamento de `/backlog` sem sessão, a rejeição de credenciais inválidas e o retorno ao jogo depois do login iniciado pelo botão de inclusão. O teste adicionou Celeste em Quero Jogar e confirmou a leitura após recarregar. Em seguida, alterou para Jogando, repetiu a inclusão e comparou todos os campos no banco para confirmar a preservação do item e do status. O servidor rejeitou um valor de status inválido. A interface permitiu mudar para Zerado e voltar a Quero Jogar, exibiu os estados de processamento e, após a remoção, mostrou a lista vazia mesmo depois de recarregar. O logout removeu o cookie de sessão e um novo acesso direto voltou para `/login`.

### Isolamento na Data API hospedada

A e B se autenticaram em clientes separados com a chave publicável. Cada uma inseriu o mesmo jogo no próprio backlog e leu somente seu item. A consulta cruzada retornou zero linhas em ambas as direções. Para B, a tentativa de alterar e excluir a linha de A afetou zero linhas. O INSERT em nome de A e a tentativa de transferir a linha de B para A retornaram `42501`. A releitura comparou todos os campos e confirmou que ambos os itens permaneceram intactos. Os itens descartáveis foram removidos com os próprios clientes e as duas listas ficaram vazias. As contas de demonstração foram preservadas.

Nesta etapa, as Actions de CRUD atenderam P02. A busca rápida via GET e a busca específica de R20 foram verificadas na [entrega 5](#validação-da-entrega-5).

## Validação da entrega 5

### Ambiente e comandos

`npm run lint`, `npm run typecheck` e `npm run build` terminaram com código `0`. O build usou a configuração local do Supabase hospedado, listou `/api/jogos` como rota dinâmica e manteve Celeste e Hades pré-gerados. Os testes usaram `npm start` em loopback e Chrome `158.0.8127.108` via Playwright. A [captura Network](evidencias/entrega-5-network.txt) veio do Chrome DevTools Protocol e registra apenas método, caminho, status, tipo de resposta e resultado observado. A consulta saudável usou o banco hospedado. As falhas foram provocadas no servidor local ou na conexão do navegador.

### R18 · Busca rápida

A busca `cElEs` com `2018` foi enviada por Enter e retornou Celeste com link para os detalhes. O botão ficou indisponível durante a requisição. Após uma falha de catálogo e uma falha de conexão, o botão voltou ao normal e os campos preservaram os valores. Uma nova tentativa retornou Celeste.

### R19 · Route Handler

O Network mostrou `GET /api/jogos` com `200` e um jogo, `200` com `jogos: []`, `400` para ano inválido ou título duplicado na URL e `503` quando a consulta foi interrompida no servidor local. A interface consumiu o JSON e exibiu estados distintos para resultado vazio e falha.

### R20 · Busca via Server Action

No backlog autenticado, o Network mostrou `POST /backlog` com `Next-Action` e `FormData` para Hades em `2020` e `2000`. O primeiro retornou um jogo e o segundo mostrou a lista vazia. Ambos foram HTTP `200`, com resultados da ação transportados no corpo do Next.js. Também foram verificados ano inválido e indisponibilidade da consulta, com mensagens distintas. A lista privada permaneceu igual após os dois POSTs de busca.

### Regressão do CRUD e limpeza

O mesmo resultado da busca permitiu adicionar Hades em Quero Jogar. O item foi alterado para Jogando e, após outra tentativa de adição, todos os seus campos permaneceram iguais. O status persistiu após recarregar. O teste removeu o item e comparou as listas com o estado inicial. As duas contas de demonstração e seus dados preexistentes foram preservados. O acesso direto ao backlog após sair redirecionou para `/login`.

## Validação final

### Integração

A `main` avançou por fast-forward de `822b37a` para `3ac46c5` após a confirmação da ancestralidade dos cinco commits de implementação. O commit final registra a autoria e este roteiro, preservando o código, as migrations e as evidências das cinco entregas.

### Lint, tipos e build

`npm run lint`, `npm run typecheck` e `npm run build` terminaram com código `0` na `main`, com a configuração do Supabase hospedado. O Next.js pré-gerou `/jogos/celeste` e `/jogos/hades`. O build emitiu avisos do Webpack sobre a serialização do cache.

### Catálogo e detalhes

Em Chrome `158.0.8127.108`, com `npm start` local e o catálogo hospedado, a busca por `cElEs` e `2018` retornou Celeste. O resultado abriu os detalhes com a imagem carregada. Portal 2 abriu sob demanda com HTTP `200` e um ID inexistente retornou HTTP `404`.

### Autenticação e backlog

O Chrome confirmou o redirecionamento sem sessão, o login, a adição a partir dos resultados do backlog, a alteração para Jogando e a persistência após recarregar. A duplicidade preservou todos os campos do registro. O teste removeu o item descartável, comparou as listas com o estado inicial e confirmou o logout e o redirecionamento no acesso seguinte. As duas contas de demonstração foram preservadas.

### Buscas via GET e Server Action

O Chrome registrou `GET /api/jogos` com resultado e com lista vazia, além de `400` para filtros inválidos. A falha injetada localmente retornou `503`, e a busca voltou a aceitar envios depois dela e de uma falha de conexão simulada. O `POST /backlog` da Server Action foi observado com `FormData`, resultados válidos, lista vazia e mensagens para entrada inválida e falha controlada. As [capturas da entrega 5](evidencias/entrega-5-network.txt) preservam exemplos desses dois fluxos.

### Revisão para publicação

Os arquivos de configuração em uso e as credenciais de demonstração ficam em arquivos de ambiente ignorados. O repositório inclui `.env.example` com valores fictícios, instruções no [README](../README.md), [migrations](../supabase/migrations) e o [registro de IA](interacoes-ia.md). A revisão de publicação verificou os arquivos, as mensagens de commit, a tag e os registros de rede em busca de credenciais e configurações locais.

## Revisão após a entrega

Em 07/12/2026, a branch `fix/revisao-gamedex` partiu da `main` em `f070c8f`. Lint, typecheck e build passaram em cada commit de implementação. O build de verificação consultou o catálogo hospedado em modo de leitura. Os cenários de falha, sessão e remoção foram exercitados com uma Data API e um Auth simulados em loopback, no servidor de produção e no Chrome.

| Verificação | Resultado observado |
| --- | --- |
| R14 | As duas páginas exibiram avisos diferentes com o componente compartilhado. O catálogo também abriu a subpágina de busca rápida no próprio layout. |
| Itens 1 e 6 | Com o relógio do servidor avançado em 310 segundos, a URL em maiúsculas retornou `308`, manteve a query e o detalhe canônico retornou `200` após reiniciar. Os IDs malformado e excessivo retornaram `404` sem erro no log do cache. |
| Item 2 | A falha forçada de um jogo sob demanda retornou `500` em português. A mesma URL voltou a responder `200` assim que o catálogo simulado se recuperou. |
| Item 3 | Sem sessão, houve redirecionamento para login. Com sessão, o login redirecionou para backlog ou detalhes. Auth `503` exibiu aviso na rota privada. |
| Item 4 | Cancelar manteve o item. Confirmar removeu o último item e mostrou a confirmação sobre a lista vazia. |
| Item 5 | Houve uma única tentativa com upstream `503`. A consulta sem resposta retornou `503` em 4.023 ms no teste final, com limite de quatro segundos na chamada ao catálogo. |

### Receitas R16 e R18

A consulta somente leitura pela Data API hospedada retornou Celeste em 2018 com a coluna `image_path`. O Chrome carregou a capa genérica no catálogo e mostrou a busca rápida em tabela, sem rolagem horizontal a 375 px. O filtro de tipo foi exercitado pela URL com uma Data API simulada. Em PostgreSQL descartável, a nova migration classificou os 15 jogos, rejeitou um tipo inválido e a consulta anônima por título, ano e tipo retornou Celeste.

A [nova migration](../supabase/migrations/20261207094923_add_game_type.sql) continua pendente no Supabase hospedado. Depois de aplicada com autorização, `GAMEDEX_GAME_TYPES=1` habilita o filtro. A avaliação acadêmica da adaptação de filmes para jogos segue a cargo do professor.

### Verificações complementares

- No Chrome com Supabase simulado, a URL de login ficou sem dados de formulário após um erro, o e-mail permaneceu no campo e a senha foi limpa. O título do jogo e o 404 em português foram exibidos.
- O POST da busca por Server Action retornou Tunic para 2022 e lista vazia para 2000. O filtro de status, a ação de logout no cabeçalho e o estado mínimo retornado pelo endpoint de sessão foram verificados.
- Os três [testes automatizados](../tests/production.test.mjs) passaram localmente. O [workflow](../.github/workflows/validate.yml) roda com uma Data API simulada. A execução no GitHub depende da publicação da branch.
- `npm audit` registrou zero vulnerabilidades após a atualização do PostCSS para `8.5.34` sob o Next.js `15.5.29`.

### Pontos pendentes

A configuração do cadastro público fica a cargo do dono do Supabase. A [configuração local do Dependabot](../.github/dependabot.yml) prepara o npm para atualizações de segurança. A ativação dessas atualizações é feita nas configurações do repositório no GitHub. Capas oficiais e indicadores dedicados de carregamento nas rotas privadas e de detalhes ficam para outra revisão. O catálogo por URL ganhou um indicador próprio.

## Verificação das pendências

Em 07/12/2026, a revisão continuou a partir de `835a0e6` em `fix/revisao-gamedex`. Os testes de navegador usaram o servidor de produção local com Auth e Data API simulados.

| Itens | Resultado observado | Local da evidência |
| --- | --- | --- |
| 1 a 3 · Backlog | Alterar e remover exibiram um único aviso da última mutação, com e sem filtro. A URL manteve o filtro quando o jogo saiu da lista e quando ela ficou vazia. Cancelar a remoção manteve o item. | Chrome e [avisos compartilhados pelas ações](../src/features/backlog/forms.tsx). |
| 4 · Build da suíte | O identificador do build principal, o HTML pré-gerado de Celeste, `tsconfig.json` e `next-env.d.ts` tiveram os mesmos hashes antes e depois da suíte. O `npm start` subsequente serviu o resumo de Celeste do catálogo hospedado. | [Suíte de produção](../tests/production.test.mjs). |
| 5 · Telas de erro | IDs malformados retornaram `404` com `no-store` e sem erros de gravação de cache. Falha no catálogo devolveu `500` e o jogo voltou a abrir com `200` após a recuperação. No Chrome, as duas telas exibiram o tema escuro, o menu e um link funcional para o catálogo. | [Testes HTTP](../tests/production.test.mjs), [tela 404](../src/pages/jogo-nao-encontrado.tsx) e [tela 500](../src/pages/500.tsx). |
| 6 · R14 | Com o bloco de busca rápida aberto, o catálogo manteve um único `h1`. Na rota dedicada, o título «Busca rápida» e o aviso ficaram visíveis. | Chrome, [layout do catálogo](<../src/app/catalogo/(consulta-url)/layout.tsx>) e [layout da busca rápida](../src/app/catalogo/busca-rapida/layout.tsx). |
| Menu de sessão | O menu permaneceu visível durante uma navegação com a resposta de `/api/sessao` retida. Após sair, os controles sumiram e o endpoint confirmou sessão anônima. | Chrome e [menu de sessão](../src/features/auth/session-menu.tsx). |

`npm run lint`, `npm run typecheck`, `npm test` (três testes) e `npm run build` após a suíte passaram. O build final pré-gerou Celeste e Hades.

Continuam pendentes a aplicação hospedada da migration de tipos e a ativação do filtro, a publicação da branch, a decisão sobre cadastro público e a ativação do Dependabot no GitHub. O teste desta revisão usou acesso somente de leitura ao catálogo hospedado.

## Avisos, capas e preparação de publicação

| Melhoria | Resultado observado | Evidência |
| --- | --- | --- |
| Aviso do backlog | Em Chrome a 1280 × 768 e 375 × 768, a faixa apareceu ao adicionar o último de oito resultados e deixou o botão acima dela. O resultado substituiu o anterior, os dois elementos para anúncios permaneceram montados e erros usaram `role="alert"`. Alterar e remover preservaram a URL com filtro. Nos detalhes, a confirmação apareceu junto do botão. O teste usou Auth e Data API simulados. | [Componente do aviso](../src/features/backlog/forms.tsx) e [estilos](../src/app/globals.css). |
| Capas | As 15 imagens pesquisadas responderam `200` como JPEG no CDN oficial da Steam. Esta verificação cobre a disponibilidade das fontes. | [Lista de jogos e fontes](capas.md). |
| Supabase hospedado | A leitura do histórico retornou apenas as duas migrations iniciais. A migration de tipos segue pendente. | [Migrations locais](../supabase/migrations). |
| Rotas para publicação | Em modo de produção local com o catálogo hospedado, home, catálogo, busca rápida, `GET /api/jogos` e detalhes de Celeste e Portal 2 responderam `200`. `/jogos/CELESTE` redirecionou com `308`, o ID malformado retornou `404` e o backlog sem sessão redirecionou para o login. | Verificação HTTP local. |

`npm run lint`, `npm run typecheck`, os três testes de `npm test` e `npm run build` passaram com Next.js 15.5.29. O build pré-gerou Celeste e Hades. A preparação da Vercel usa a raiz do repositório, Node.js 24.x e funções em São Paulo. O autor decidiu manter aberto o cadastro público. O endereço publicado e o fluxo com conta real ficam para a validação de publicação. [Configuração](../vercel.json) e [instruções](../README.md#publicação-na-vercel).

## Integração das capas oficiais

- **Migration.** PostgreSQL descartável aplicou as quatro migrations em ordem. A role `anon` leu os 15 caminhos para arquivos JPEG locais. Um registro adicional manteve `image_path` vazio. Cada arquivo copiado correspondeu ao JPEG original de 600 × 900 px. [Migration](../supabase/migrations/20261207173336_add_official_game_covers.sql).
- **R16, R18 e R21.** Em produção local com Data API simulada, o Chrome carregou as 15 capas e a capa genérica na lista, na busca rápida em tabela e nos detalhes a 1280 × 768 e 375 × 768. Foram verificadas a proporção das imagens, a descrição das capas nos detalhes e a presença do crédito no rodapé. [Origem das capas](capas.md).
- **Build.** Lint, typecheck, os três testes de `npm test` e `npm run build` passaram. O build final pré-gerou Celeste e Hades com acesso somente de leitura ao catálogo hospedado.
- **Publicação.** A aplicação hospedada da migration continua pendente. Os arquivos devem estar no app publicado antes de o banco passar a referenciá-los. [Ordem de publicação](../README.md#publicação-na-vercel).

## Validação para apresentação

| Verificação | Resultado observado |
| --- | --- |
| Cadastro e acesso inicial | O teste automatizado conferiu o redirecionamento de visitantes para login e a rota de cadastro. No Chrome, login e cadastro couberam no cartão em desktop e em 375 px. O envio de e-mail real ficou fora desta verificação. |
| R16, R17, R18, R19, R20 e R21 | O servidor de produção local com Supabase hospedado confirmou buscas, GET da API, POST da Server Action e detalhes a 1280 e 375 px. O build preservou Celeste e Hades pré-gerados. |
| P03 e P04 | As duas larguras passaram por login, adição, mudança de status, recarga, remoção do item descartável e logout. A conta B recebeu listas vazias ao tentar ler e alterar o item de A, que permaneceu intacto. |
| Capas e tipo em ambiente local | O Chrome conferiu a grade de duas e quatro colunas, as 15 capas e a genérica, o filtro por tipo, o rótulo nos cartões e o foco por teclado. O teste usou PostgreSQL descartável e Data API simulada. |
| Conta demo principal | O banco hospedado confirmou seis jogos, dois em cada status. |
| Banco hospedado | Na primeira validação, o histórico remoto mostrava as duas migrations iniciais. As migrations de capas e tipos foram aplicadas na rodada de publicação após o dry-run autenticado. |

Lint, checagem de tipos, os quatro testes automatizados e build passaram. O [registro de validação](evidencias/apresentacao-validacao.txt) indica o ambiente de cada verificação. O [roteiro](roteiro-apresentacao.md) cobre as receitas 13 a 21 e inclui o plano B local.

## Publicação da versão de apresentação

O dry-run no Supabase hospedado listou somente `20261207094923_add_game_type.sql` e `20261207173336_add_official_game_covers.sql`. As duas foram aplicadas, e o histórico remoto confirmou as quatro migrations. A Data API pública devolveu os 15 caminhos de capa e os 15 tipos. O filtro Plataforma retornou três jogos, incluindo Celeste.

O deploy de produção da Vercel está pronto na região `gru1`. Ele usa o commit `24ffd54`, referência da tag `v1.1.0`. A URL pública respondeu aos 15 arquivos JPEG, ao detalhe de Portal 2, ao redirecionamento de `/jogos/CELESTE` com HTTP `308` e ao erro de ID malformado com HTTP `404`. [GameDex na Vercel](https://gamedex-five.vercel.app).

No Chrome, a 1280 e 375 px, passaram login, as duas buscas, filtro por tipo, GET da API, POST da Server Action, detalhes, adição, mudança de status, recarga, remoção do item descartável e logout. As duas contas confirmaram o isolamento, e os seis jogos da conta principal foram preservados. O formulário de cadastro foi aberto. O envio de e-mail de confirmação ficou fora do teste. [Registro de validação](evidencias/apresentacao-validacao.txt).
