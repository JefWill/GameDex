# GameDex · Interações com IA

Este registro está vinculado ao README. Cada interação inclui data, ferramenta, prompt, resultado utilizado e referência à entrega correspondente. Caminhos locais que identificam a máquina, credenciais e dados pessoais devem ser redigidos.

## IA-001 · Planejamento inicial · 06/12/2026

**Ferramenta:** Codex.  
**Resultado utilizado:** plano de implementação, matriz das receitas 13–21, calendário, critérios de aceite e modelo de submissão.  
**Rastreabilidade:** incluir o link da issue de planejamento e do commit ao incorporar o plano ao GitHub.

### Prompt do usuário

O caminho local das receitas foi redigido para publicação.

```text
no projeto final de programação web preciso desenvolver um projeto, tenho as receitas em [caminho local redigido]

o meu projeto vai ser o&#x20;

**GameDex (Catálogo & Backlog de Jogos)**

- **O que é:** Buscador de jogos (via RAWG API ou API própria de jogos) onde o usuário organiza seu backlog (*Jogando*, *Zerado*, *Quero Jogar*).



preciso planejar antes de começar o projeto, preciso que o projeto siga todas as boas praticas de cleancode, engenharia de software, rastreabilidade, legibilidade, manutenabilidade, versionamento



orientações do professor:

Projeto:\
\*Grupos de até 3\
\*Usar todos os assuntos  das receitas 13-21\
\*Usar banco de dados supabase ou outro online \
\*Fazer sua própria API ou usar server actions\
\*Implementar ao menos 1 operação CRUD\
\*Implementar autenticação\
\*implementar ao menos uma página/funcionalidade



- Unidade 3 - Projeto
- Descrição:

  Responda com:

  \- link para seu projeto no github.

  \- nomes dos integrantes do grupo

  \- breve descrição da evolução em relação à semana anterior

  &#x20;

  Certifique-se de que, na documentação do projeto, você incluiu as interações com a IA (seus prompts). Você pode pedir para a própria IA fazer esse registro ou configurar um agente que faça isso automaticamente.
- Período:

  Inicia em 02/12/2026 às 00h00 e finaliza em 13/12/2026 às 23h59
```

## IA-002 · Implementação inicial · 06/12/2026

**Ferramenta:** Codex.  
**Resultado utilizado:** fundação do GameDex, rotas iniciais, comandos de verificação e documentação.  
**Rastreabilidade:** entrega 1, [matriz de requisitos e validação](requisitos.md). O commit local pode ser localizado com `git log -- docs/interacoes-ia.md`.

### Prompt do usuário

Os dois caminhos locais foram redigidos.

```text
Vamos iniciar o GameDex, meu projeto final da Unidade 3 de Programação Web.
O produto é um catálogo de jogos com backlog privado. Cada usuário poderá
adicionar, listar, alterar o status e remover jogos. Os status são
Quero Jogar, Jogando e Zerado.

Leia as receitas 13 a 21 em:
[caminho local redigido]/receitas-pweb-md

Leia também o plano do projeto em:
[caminho local redigido]/plano-gamedex.md

Trabalhe no diretório do projeto aberto neste chat. Antes de editar,
verifique o estado do Git e as instruções existentes. Preserve o trabalho
já feito. Se o diretório aberto não for o local do código, use uma
subpasta gamedex no workspace e informe o caminho escolhido.

Execute a entrega 1: fundação do projeto.

1. Configure Next.js com App Router, TypeScript, React e npm. Use Node 24
   e confirme uma versão corrigida da linha Next.js 15 compatível com as
   receitas. Fixe as dependências e versione o lockfile.
2. Crie a home, o layout raiz com navegação usando Link e a estrutura
   inicial do catálogo. Use um componente compartilhado com props em
   duas páginas e um layout aninhado que renderize children. As telas
   provisórias devem deixar claro quando uma função ainda está pendente.
3. Disponibilize comandos de lint, checagem de tipos e build. No README,
   documente os pré-requisitos, como rodar o projeto e seu estado atual.
4. Crie docs/requisitos.md com as receitas R13–R21 e os requisitos da
   unidade. Para cada linha, registre critério de aceite, estado e local
   da evidência. Marque como concluído apenas o que você verificou.
5. Crie ou atualize docs/interacoes-ia.md. Preserve o registro de
   planejamento e registre este prompt como a interação de implementação
   inicial. Ao salvar o prompt, redija caminhos locais que identifiquem
   a minha máquina. Vincule o arquivo ao README.
6. Rode lint, checagem de tipos e build. Se possível, abra as rotas
   iniciais e verifique a navegação. Registre os resultados observados.

Use nomes claros, componentes coesos e a menor estrutura que atenda
à etapa. Mantenha o escopo na fundação. Banco, autenticação, buscas e
CRUD pertencem às próximas entregas. Deixe publicação, push e criação
de recursos externos para uma solicitação específica.

Ao terminar, informe os arquivos criados, os comandos executados e
seus resultados, quais receitas já têm evidência e o que ficou
pendente para a entrega 2.
```
