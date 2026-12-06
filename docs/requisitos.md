# GameDex · Requisitos e evidências

**Entregas 1 a 3 · 06/12/2026.** A coluna «Local da evidência» aponta para arquivos e verificações observadas ou identifica onde a evidência ainda deverá ser reunida. Issues e PRs ficam para quando houver um repositório remoto.

## Receitas 13–21

| ID | Requisito | Critério de aceite | Estado | Local da evidência |
| --- | --- | --- | --- | --- |
| R13 | Primeiro app com App Router | Abrir `/` e `/catalogo` e conferir as páginas com JSX e export padrão, definidas por pastas. | Concluído | [Home](../src/app/page.tsx), [catálogo](<../src/app/catalogo/(consulta-url)/page.tsx>) e [teste no Chrome da entrega 1](#navegação-local). |
| R14 | Páginas aninhadas, componente compartilhado e props | Abrir `/catalogo` e `/catalogo/busca-rapida` e verificar que o mesmo componente, exportado pelo nome, apresenta mensagens distintas recebidas por props desestruturadas. | Concluído na fundação | [Componente](../src/features/catalog/aviso-de-busca.tsx), [catálogo](<../src/app/catalogo/(consulta-url)/page.tsx>), [busca rápida](../src/app/catalogo/busca-rapida/page.tsx) e [teste no Chrome da entrega 1](#navegação-local). O catálogo reutiliza o componente nos estados de vazio e erro. |
| R15 | Layouts e navegação | Navegar por `Link` entre home e catálogo e entre os dois modos de busca. Verificar que o menu global aparece em todas as rotas, o menu local só aparece no catálogo e ambos os layouts renderizam `children`. | Concluído | [Layout raiz](../src/app/layout.tsx), [layout do catálogo](../src/app/catalogo/layout.tsx) e [teste no Chrome](#navegação-local). |
| R16 | Busca no servidor | Aguardar `searchParams`, pesquisar por título e ano e distinguir resultado, lista vazia, filtros inválidos e falha. | Verificado com Data API simulada | [Consulta e filtros](../src/features/catalog/catalog.ts), [página de resultados](<../src/app/catalogo/(consulta-url)/page.tsx>) e [evidência R16](#r16--busca-no-servidor). |
| R17 | Formulário GET e URL | Enviar título e ano com Enter, atualizar a URL via `router.push`, preservar o formulário no layout e repetir a pesquisa via URL, voltar e avançar. | Verificado em produção local | [Formulário](../src/features/catalog/catalog-search-form.tsx), [layout aninhado](<../src/app/catalogo/(consulta-url)/layout.tsx>) e [evidência R17](#r17--formulário-e-histórico). |
| R18 | Busca no navegador com `useState` | Controlar campos e resultados com `useState`, enviar via `onSubmit`, bloquear o botão durante a consulta e reativá-lo em `finally`, inclusive em caso de erro. | Pendente | Futuro componente cliente e roteiro em `/catalogo/busca-rapida`. |
| R19 | API própria com Route Handler | Conferir o `GET /api/jogos` na aba Network, o JSON consumido por `fetch`, `200` com ou sem resultados, `400` para filtro inválido e `503` quando o catálogo estiver indisponível. | Pendente | Futuro `src/app/api/jogos/route.ts` e evidência HTTP na busca rápida. |
| R20 | Busca com Server Actions | Validar `FormData` em uma função assíncrona de um módulo `'use server'`, mostrar sucesso, vazio e ano inválido e observar o POST na aba Network. | Pendente | Futura busca para adicionar jogos em `/backlog` e evidência HTTP. |
| R21 | Rotas dinâmicas e geração estática | Usar `await params`, `next/image`, `generateStaticParams` e `notFound()`. Conferir dois IDs pré-gerados no build, um ID válido sob demanda e um ID inexistente com `404` após `npm start`. | Verificado com Data API simulada | [Página de detalhes](<../src/app/jogos/[id]/page.tsx>), [saída do build](evidencias/entrega-3-build.txt) e [evidência R21](#r21--pré-geração-e-detalhes). |

## Unidade 3

| ID | Requisito | Critério de aceite | Estado | Local da evidência |
| --- | --- | --- | --- | --- |
| P01 | Banco de dados online | Aplicar migrations de schema e catálogo num banco hospedado e observar a persistência do backlog após recarregar. | Parcial | [Migrations](../supabase/migrations/) aplicadas em PostgreSQL local descartável. Aplicação hospedada e persistência pela futura interface de CRUD pendentes. |
| P02 | API própria ou Server Actions | Demonstrar ao menos um dos mecanismos exigidos pela unidade. O plano prevê os dois, com os critérios de R19 e R20. | Pendente | Futuras evidências de R19 e R20. |
| P03 | Ao menos um CRUD | Adicionar um jogo em Quero Jogar, listar, mudar para Jogando e Zerado, remover e recarregar para confirmar. | Pendente | Futuro roteiro de CRUD em `/backlog`. |
| P04 | Autenticação | Entrar, sair, testar o redirecionamento sem sessão e validar com duas contas que cada uma só acessa e altera os próprios itens. | Parcial | [Navegador com Auth simulado](#autenticação-no-navegador) e [políticas testadas em PostgreSQL local](#banco-e-isolamento-local). A verificação com duas contas hospedadas segue pendente. |
| P05 | Ao menos uma página ou funcionalidade | Conferir as páginas iniciais. Para o aceite do produto previsto no plano, pesquisar, abrir os detalhes e organizar um jogo no backlog. | Parcial | [Busca e detalhes verificados](#validação-da-entrega-3). A organização do backlog pela interface segue pendente. |
| P06 | Grupo, GitHub e evolução | Informar até três integrantes, link acessível do GitHub e evolução real em relação à semana anterior, vinculada a um commit ou tag. | Pendente | Futura resposta na plataforma da disciplina e histórico do repositório no GitHub. |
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

O conector não listou um projeto GameDex autorizado e o workspace não continha configuração de projeto nem contas de demonstração. Nenhuma migration ou operação de teste foi executada em um projeto hospedado. Seguem pendentes:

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

O conector seguia sem um projeto GameDex autorizado, e o Docker local estava indisponível. A repetição das consultas contra a Data API de um Supabase real permanece pendente. P01 e P04 seguem parciais, conforme as verificações hospedadas da entrega 2.
