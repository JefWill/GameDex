# GameDex · Requisitos e evidências

**Entrega 1 · Fundação · 06/12/2026.** A coluna «Local da evidência» aponta para arquivos e verificações observadas ou identifica onde a evidência ainda deverá ser reunida. Issues e PRs ficam para quando houver um repositório remoto.

## Receitas 13–21

| ID | Requisito | Critério de aceite | Estado | Local da evidência |
| --- | --- | --- | --- | --- |
| R13 | Primeiro app com App Router | Abrir `/` e `/catalogo` e conferir as páginas com JSX e export padrão, definidas por pastas. | Concluído | [Home](../src/app/page.tsx), [catálogo](../src/app/catalogo/page.tsx) e [teste no Chrome](#navegação-local). |
| R14 | Páginas aninhadas, componente compartilhado e props | Abrir `/catalogo` e `/catalogo/busca-rapida` e verificar que o mesmo componente, exportado pelo nome, apresenta mensagens distintas recebidas por props desestruturadas. | Concluído na fundação | [Componente](../src/features/catalog/aviso-de-busca.tsx), [catálogo](../src/app/catalogo/page.tsx), [busca rápida](../src/app/catalogo/busca-rapida/page.tsx) e [teste no Chrome](#navegação-local). A reutilização com resultados reais será demonstrada ao integrar as buscas. |
| R15 | Layouts e navegação | Navegar por `Link` entre home e catálogo e entre os dois modos de busca. Verificar que o menu global aparece em todas as rotas, o menu local só aparece no catálogo e ambos os layouts renderizam `children`. | Concluído | [Layout raiz](../src/app/layout.tsx), [layout do catálogo](../src/app/catalogo/layout.tsx) e [teste no Chrome](#navegação-local). |
| R16 | Busca no servidor | Aguardar `searchParams`, pesquisar por título e ano no servidor e distinguir resultado, lista vazia e falha. | Pendente | Futura consulta no servidor e demonstração em `/catalogo`. |
| R17 | Formulário GET e URL | Enviar título e ano com Enter, atualizar a URL via `router.push`, preservar o formulário no layout e repetir a pesquisa via URL, voltar e avançar. | Pendente | Futuro formulário e roteiro em `/catalogo`. |
| R18 | Busca no navegador com `useState` | Controlar campos e resultados com `useState`, enviar via `onSubmit`, bloquear o botão durante a consulta e reativá-lo em `finally`, inclusive em caso de erro. | Pendente | Futuro componente cliente e roteiro em `/catalogo/busca-rapida`. |
| R19 | API própria com Route Handler | Conferir o `GET /api/jogos` na aba Network, o JSON consumido por `fetch`, `200` com ou sem resultados, `400` para filtro inválido e `503` quando o catálogo estiver indisponível. | Pendente | Futuro `src/app/api/jogos/route.ts` e evidência HTTP na busca rápida. |
| R20 | Busca com Server Actions | Validar `FormData` em uma função assíncrona de um módulo `'use server'`, mostrar sucesso, vazio e ano inválido e observar o POST na aba Network. | Pendente | Futura busca para adicionar jogos em `/backlog` e evidência HTTP. |
| R21 | Rotas dinâmicas e geração estática | Usar `await params`, `next/image`, `generateStaticParams` e `notFound()`. Conferir dois IDs pré-gerados no build, um ID válido sob demanda e um ID inexistente com `404` após `npm start`. | Pendente | Futura rota `src/app/jogos/[id]/page.tsx`, saída do build e teste local de produção. |

## Unidade 3

| ID | Requisito | Critério de aceite | Estado | Local da evidência |
| --- | --- | --- | --- | --- |
| P01 | Banco de dados online | Aplicar migrations de schema e catálogo num banco hospedado e observar a persistência do backlog após recarregar. | Pendente | Futuras migrations em `supabase/migrations/` e verificação de persistência. |
| P02 | API própria ou Server Actions | Demonstrar ao menos um dos mecanismos exigidos pela unidade. O plano prevê os dois, com os critérios de R19 e R20. | Pendente | Futuras evidências de R19 e R20. |
| P03 | Ao menos um CRUD | Adicionar um jogo em Quero Jogar, listar, mudar para Jogando e Zerado, remover e recarregar para confirmar. | Pendente | Futuro roteiro de CRUD em `/backlog`. |
| P04 | Autenticação | Entrar, sair, testar o redirecionamento sem sessão e validar com duas contas que cada uma só acessa e altera os próprios itens. | Pendente | Futuras verificações em `/login` e `/backlog` e políticas de acesso do banco. |
| P05 | Ao menos uma página ou funcionalidade | Conferir as páginas iniciais. Para o aceite do produto previsto no plano, pesquisar, abrir os detalhes e organizar um jogo no backlog. | Parcial | [Home](../src/app/page.tsx) e [rotas do projeto](../src/app/). Fluxo final pendente. |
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
