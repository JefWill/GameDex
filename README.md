# GameDex

Projeto final da Unidade 3 de Programação Web. O GameDex terá um catálogo público de jogos e um backlog privado com os status **Quero Jogar**, **Jogando** e **Zerado**.

## Rodar localmente

Use Node.js 24.14.1 ou uma versão mais recente da linha 24 e npm 11. A fundação foi preparada com Node.js 24.14.1 e npm 11.11.0. As versões das dependências diretas estão fixadas no `package.json` e o `package-lock.json` registra a instalação.

Na pasta que contém o `package.json`, execute:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). A fundação roda sem variáveis de ambiente.

## Verificações

```sh
npm run lint
npm run typecheck
npm run build
```

Execute `npm start` depois do build para testar as rotas em modo de produção.

## Estado atual

| Rota | O que existe na entrega 1 |
| --- | --- |
| `/` | Apresentação e links para o catálogo e o backlog. |
| `/catalogo` | Estrutura do catálogo, menu local e aviso sobre a futura busca por título e ano. |
| `/catalogo/busca-rapida` | Página aninhada com aviso sobre a futura busca interativa. |
| `/backlog` | Página provisória com os três status previstos. |

A entrega 2, segundo o plano, prepara o banco online, as migrations, a autenticação e o isolamento entre contas. As buscas, os detalhes de jogos e o CRUD seguem nas entregas posteriores.

- [Requisitos e evidências](docs/requisitos.md)
- [Registro das interações com IA](docs/interacoes-ia.md)
- [Resultados da validação local da entrega 1](docs/requisitos.md#validação-local-da-entrega-1)
