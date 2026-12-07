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

## IA-003 · Banco, autenticação e isolamento · 06/12/2026

**Ferramenta:** Codex.  
**Resultado utilizado:** migrations versionadas, catálogo inicial, sessão Supabase em cookies, rota privada e verificações da entrega 2.  
**Rastreabilidade:** [validação da entrega 2](requisitos.md#validação-da-entrega-2). O commit local pode ser localizado com `git log -- docs/interacoes-ia.md`.

### Prompt do usuário

```text
Implemente a entrega 2 do GameDex: banco online, migrations, autenticação
e validação do isolamento do backlog.

Antes de editar, confira o estado do Git. O ponto de partida esperado é
a main limpa no commit 822b37a. Leia README.md, docs/requisitos.md e
docs/interacoes-ia.md. Preserve a fundação e as evidências de R13–R15.
Use uma branch de trabalho para esta entrega.

1. Banco
Crie migrations versionadas para games e backlog_entries e carregue o
catálogo inicial com IDs estáveis. Use chaves estrangeiras para vincular
o backlog à conta e ao jogo. Garanta um item por usuário e jogo no banco
e restrinja status a want_to_play, playing e completed.

Habilite RLS e declare os grants na migration. O catálogo tem leitura
pública. O backlog pertence à conta autenticada e exige uma política
de propriedade para cada operação. Em UPDATE, valide tanto a linha
existente quanto a resultante. Configure variáveis em .env.example com
valores fictícios. Mantenha senhas e chaves secretas fora do Git.

2. Autenticação
Implemente /login e logout com Supabase Auth, e-mail e senha, usando
sessão em cookies. Use contas de demonstração. Valide a identidade no
servidor ao abrir /backlog e redirecione para /login quando a sessão
for inválida ou estiver ausente. Preserve o layout raiz independente
da sessão para a geração estática de detalhes na próxima entrega.

3. Verificação
Rode lint, typecheck e build. No navegador, confira login válido,
credenciais inválidas, logout e acesso direto a /backlog após sair.

No projeto Supabase autorizado para o GameDex, use duas contas de teste
e dados descartáveis. Confirme que cada conta acessa o próprio item,
que a conta B não lê, altera nem exclui o item da conta A e que B não
consegue inserir um item em nome de A. Faça as verificações com os
clientes autenticados das contas e confirme que o item de A permaneceu
intacto. Limpe os dados de teste ao final. Se não houver um projeto
hospedado autorizado ou contas disponíveis, conclua o trabalho local
e registre precisamente quais verificações ficaram pendentes.

4. Rastreabilidade
Atualize o README com a configuração e a ordem de aplicação das
migrations. Registre evidências de P01 e P04 em docs/requisitos.md
conforme o que foi verificado. Registre este prompt em
docs/interacoes-ia.md, redigindo caminhos locais quando necessário.
Faça um commit local com as mudanças verificadas.

Mantenha o escopo desta entrega. Buscas, detalhes de jogos e interface
de CRUD permanecem para as próximas etapas. Ao terminar, informe a
branch, o commit, as verificações executadas e o que segue pendente.
```

## IA-004 · Catálogo e detalhes · 06/12/2026

**Ferramenta:** Codex.  
**Resultado utilizado:** busca de servidor com filtros na URL, detalhes com capa genérica, pré-geração de dois IDs e evidências de produção local.  
**Rastreabilidade:** [validação da entrega 3](requisitos.md#validação-da-entrega-3). O commit local pode ser localizado com `git log -- docs/interacoes-ia.md`.

### Prompt do usuário

```text
Implemente a entrega 3 do GameDex: catálogo com busca no servidor e
página dinâmica de detalhes. Cubra as receitas R16, R17 e R21.

Leia o README, docs/requisitos.md, docs/interacoes-ia.md e os enunciados
das receitas 16, 17 e 21. Verifique o Git e crie a branch
feat/entrega-3-catalogo-detalhes a partir do commit f890d61 da branch
feat/entrega-2-banco-auth. Preserve a main e as evidências anteriores.

1. Busca no catálogo
Implemente /catalogo com busca por título e filtro opcional de ano.
Mantenha o formulário em um layout aninhado próprio desse modo de
busca. Use router.push para atualizar titulo e ano na URL. A página
de servidor deve ler searchParams e consultar a tabela games.

Preserve os campos ao recarregar, compartilhar a URL e usar
voltar/avançar. Valide os filtros também no servidor e mostre estados
distintos para nenhum resultado, entrada inválida e falha de consulta.

Centralize a consulta e a normalização dos filtros em um módulo de
servidor que possa ser reutilizado pelo Route Handler e pela Server
Action da próxima entrega. Use a leitura pública do Supabase e os
dados das migrations.

2. Detalhes
Ligue cada resultado à rota /jogos/[id]. Leia params na página e
renderize título, ano, resumo e imagem com next/image. Use a imagem
genérica local para jogos sem capa. Use notFound() quando o jogo não
existir. Trate falha de consulta como erro de serviço.

Use generateStaticParams para pré-gerar dois IDs do catálogo no build.
Mantenha acessíveis os outros IDs válidos sob demanda. Use um cliente
público sem sessão para essa leitura e documente a configuração do
banco e dos dados exigida antes do build.

3. Verificação e evidências
Rode lint, typecheck e build. Em modo de produção com npm start,
verifique uma busca compartilhada em outra aba, voltar/avançar,
filtro sem resultados, um dos IDs pré-gerados, um ID válido fora
da lista e um ID inexistente. Guarde a saída do build que evidencia
a pré-geração.

Identifique nas evidências se a consulta foi validada contra Supabase
local, hospedado ou simulado. Mantenha P01 e P04 parciais enquanto os
testes no ambiente hospedado estiverem pendentes. Se faltar um ambiente
necessário, faça as verificações possíveis e liste as pendências.

Atualize o README, a matriz de requisitos e o registro de IA. Faça
um commit local e informe a branch, o commit e os resultados. CRUD,
busca rápida via API e busca via Server Action ficam para as próximas
entregas.
```

## IA-005 · CRUD do backlog e Supabase hospedado · 06/12/2026

**Ferramenta:** Codex.  
**Resultado utilizado:** projeto Supabase dedicado, configuração local, CRUD do backlog e verificações no ambiente hospedado.  
**Rastreabilidade:** [validação da entrega 4](requisitos.md#validação-da-entrega-4). O commit pode ser localizado com `git log -- docs/interacoes-ia.md`.

### Prompt do usuário

```text
Continue o GameDex no diretório do projeto. Implemente a entrega 4
(CRUD do backlog) e configure o Supabase hospedado para concluir
as verificações pendentes das entregas anteriores.

Já entrei no site do Supabase com a mesma conta que uso no ChatGPT.
Autorizo usar o projeto Supabase dedicado ao GameDex ou criar um
projeto dedicado com esse nome se ainda não existir e houver uma
opção gratuita disponível. Autorizo aplicar as migrations nele,
configurar o ambiente local e criar duas contas de demonstração
para os testes. Se houver custo, ou se houver mais de um projeto
possível, peça minha decisão antes de prosseguir nessa parte.

1. Ponto de partida
Confira o estado do Git. Leia README.md, docs/requisitos.md e
docs/interacoes-ia.md. Crie a branch feat/entrega-4-crud-backlog
a partir de c9ac901, da branch feat/entrega-3-catalogo-detalhes.
Preserve a main e as evidências anteriores.

2. Supabase hospedado
Verifique se o conector vê o GameDex. Se precisar de autorização
pelo navegador, indique a etapa exata que depende de mim. Use o
conector ou a CLI conforme o acesso disponível.

Antes de aplicar as migrations, confirme o projeto de destino e
compare o histórico remoto com os arquivos em supabase/migrations.
Aplique as migrations pendentes na ordem correta e confira os 15
jogos pela Data API. Configure SUPABASE_URL e
SUPABASE_PUBLISHABLE_KEY no .env.local. Mantenha credenciais fora
do Git e do relatório. Prepare duas contas de demonstração.

3. CRUD do backlog
Implemente o fluxo de adicionar um jogo a partir do detalhe ou
do catálogo, listar os itens em /backlog, alterar o status entre
Quero Jogar, Jogando e Zerado e remover o item.

Use Server Actions para as escritas. Valide sessão e dados no
servidor e derive o dono pela sessão. Use a restrição de unicidade
já existente: uma inclusão duplicada deve preservar o item e o
status atual e exibir uma mensagem clara. Depois de uma mutação
bem-sucedida, atualize a lista. Mostre estados de lista vazia,
processamento e erro.

Preserve a pré-geração dos detalhes públicos. A busca rápida via
GET /api/jogos e a busca por título e ano via Server Action ficam
para a entrega 5. As Actions de CRUD desta etapa não encerram R20.

4. Verificações e registro
Rode lint, typecheck e build. No navegador, teste login, logout,
acesso sem sessão, adição, duplicidade, mudança pelos três status,
remoção e persistência após recarregar.

No Supabase hospedado, use as duas contas para verificar pela Data
API que cada uma acessa os próprios registros e que uma conta
não consegue ler, alterar ou excluir registros da outra, nem
inserir em nome dela. Confira o estado final e remova os dados
descartáveis dos testes. Repita no ambiente real uma busca do
catálogo, o build com Celeste e Hades pré-gerados e a abertura de
um jogo válido fora da lista de pré-geração.

Se o acesso hospedado ficar bloqueado, avance com o CRUD e com
as verificações locais. Identifique o ambiente de cada teste
na matriz. Mantenha P01 e P04 parciais até verificá-los no ambiente
real e informe exatamente o que ainda depende de autorização.

Atualize README.md, docs/requisitos.md e docs/interacoes-ia.md.
Registre este prompt, com caminhos locais redigidos. Faça um
commit local e informe branch, commit, resultados e pendências.
```

O usuário confirmou a criação do projeto na única organização disponível, condicionada ao plano gratuito.

## IA-006 · Busca rápida e busca no backlog · 06/12/2026

**Ferramenta:** Codex.  
**Resultado utilizado:** busca rápida com estado no navegador, `GET /api/jogos`, busca autenticada por Server Action e captura de rede no Chrome.  
**Rastreabilidade:** [validação da entrega 5](requisitos.md#validação-da-entrega-5). O commit pode ser localizado com `git log -- docs/interacoes-ia.md`.

### Prompt do usuário

```text
Implemente a entrega 5 do GameDex: busca rápida com useState e API
própria, e busca para adicionar ao backlog via Server Action.

Confira o Git, leia README.md, docs/requisitos.md e
docs/interacoes-ia.md e consulte as receitas 18 a 20. Crie a branch
feat/entrega-5-buscas a partir do commit c99ef60 da entrega 4.
Preserve a main, o CRUD e as evidências anteriores.

1. Busca rápida e Route Handler — R18 e R19
Implemente GET /api/jogos?titulo=...&ano=... com um Route Handler
que retorne JSON. Reutilize a validação e a consulta de catálogo
da entrega 3. Retorne 200 inclusive para lista vazia, 400 para
filtros inválidos e 503 se o catálogo estiver indisponível.

Conecte /catalogo/busca-rapida ao endpoint com fetch em um
componente cliente. Use useState para controlar os campos, os
resultados e o carregamento. Aceite envio por Enter, mantenha os
valores digitados e libere o botão no finally, inclusive após
falhas. Diferencie carregamento, lista vazia e erro. Ligue os
resultados à página de detalhes e reutilize os componentes
existentes quando fizer sentido.

2. Busca via Server Action — R20
Adicione ao /backlog uma seção "Buscar para adicionar", com
título e ano opcional. Use uma função assíncrona em módulo
'use server' que receba FormData, valide a sessão e os filtros,
consulte o catálogo e retorne um resultado serializável. Ligue
os resultados ao fluxo de adição já existente. Preserve a regra
de duplicidade e as verificações de autorização do CRUD.

A evidência de R20 deve mostrar a própria busca via Server
Action, com e sem resultados. Registre na aba Network o POST
dessa busca e o GET da busca rápida para demonstrar os dois fluxos.

3. Validação e documentação
Rode lint, typecheck e build com a configuração hospedada já
existente. No navegador, teste busca válida, filtros inválidos,
resultado vazio e falha de consulta. Confira a recuperação do
botão após falha na busca rápida. Teste buscar pelo backlog,
adicionar um jogo e confirmar sua persistência após recarregar.
Remova os itens criados no teste e preserve as contas de demonstração.

Atualize README.md, docs/requisitos.md e docs/interacoes-ia.md.
Registre este prompt e vincule R18, R19 e R20 ao código e às
evidências verificadas. Faça um commit local. Informe branch,
commit, resultados e pendências. Mantenha a publicação no GitHub
para a etapa de integração e entrega.
```

## IA-007 · Integração e entrega individual · 06/12/2026

**Ferramenta:** Codex.  
**Resultado utilizado:** integração das cinco entregas, validação da versão final, revisão para publicação e preparação da resposta acadêmica.  
**Rastreabilidade:** [validação final](requisitos.md#validação-final) e tag `v1.0.0`.

### Prompt do usuário

```text
Finalize a entrega individual do GameDex para a Unidade 3 de
Programação Web.

Nome completo: Jefferson Willame Sena de Medeiros
Repositório GitHub: GameDex
Visibilidade autorizada: PÚBLICO

Autorizo criar o repositório com essa visibilidade, configurar o
remoto e enviar a main e a tag v1.0.0. Se o nome já estiver em uso,
confirme que o repositório existente pertence ao GameDex antes de
usá-lo. Se houver dúvida sobre a conta, a visibilidade ou o destino,
avance com a integração local e pare antes de publicar.

1. Integração
Confira o status e o histórico. Os pontos esperados são main em
822b37a e feat/entrega-5-buscas em 3ac46c5. Confirme que 3ac46c5
contém as entregas anteriores e que a main é ancestral. Se for o
caso, integre com fast-forward. Preserve o histórico e as evidências.

2. Validação final
Na main integrada, rode lint, typecheck e build com o Supabase
hospedado. Rode npm start e confira login, catálogo, detalhe,
adição ao backlog, alteração de status, recarga, remoção e logout.
Confira a busca rápida via GET e a busca do backlog via Server
Action. Remova os itens descartáveis criados no teste.

Revise a matriz de R13 a R21 e os requisitos do professor. Aponte
para as evidências existentes e registre as verificações finais.
Registre este prompt em docs/interacoes-ia.md e confirme que o
README aponta para esse arquivo e explica como executar o app.

3. Publicação
Antes do push, confira os arquivos versionados, as evidências e o
histórico que será enviado. Verifique se credenciais, cookies,
tokens e arquivos locais de configuração estão fora da publicação.
Se encontrar um segredo versionado, interrompa o push e informe
apenas o arquivo e o tipo de dado.

Faça o commit final, crie a tag v1.0.0 e publique a main e a tag
no repositório autorizado. Confirme no GitHub que ambas apontam
para a versão esperada e que o README e a documentação aparecem.
Se o repositório for privado, informe se o acesso do professor
está confirmado ou ainda depende de convite.

4. Resposta para a plataforma
Entregue o link real do GitHub, meu nome completo como único
integrante e um parágrafo em primeira pessoa descrevendo a
evolução em relação à semana anterior. Use as entregas e os testes
registrados. Se o estado da semana anterior não estiver documentado,
deixe esse trecho indicado para eu completar.
```

## IA-008 · Revisão das falhas do GameDex · 07/12/2026

**Ferramenta:** Codex.  
**Solicitação:** corrigir, em uma branch nova e com commits separados, o relatório de revisão de `f070c8f`. O relatório descreveu problemas no cache de detalhes no Windows, na recuperação de falhas do catálogo e do Auth, na confirmação de remoção, no timeout e na validação de IDs. Também pediu alinhar as receitas R14, R16 e R18, revisar problemas menores e deixou melhorias para depois das correções.  
**Restrições:** manter os requisitos das receitas, preservar as migrations aplicadas, validar cada item e aguardar confirmação do dono para alterações no Supabase hospedado.  
**Rastreabilidade:** [revisão após a entrega](requisitos.md#revisão-após-a-entrega).

## IA-009 · Pendências após a revisão · 07/12/2026

**Ferramenta:** Codex.

**Solicitação:** continuar a branch `fix/revisao-gamedex` a partir de `835a0e6`. Preservar o filtro e mostrar só o aviso da última alteração ou remoção no backlog, isolar o build da suíte, aplicar o tema às telas 404 e 500 e manter um único título principal no catálogo sem perder o reuso da busca rápida. Conferir a observação de que o menu de sessão some enquanto o cabeçalho consulta a autenticação.

**Restrições:** organizar as correções em commits locais, preservar a `main` e a tag `v1.0.0`, manter credenciais fora do Git e aguardar autorização do dono para publicação ou alterações no Supabase hospedado.

**Rastreabilidade:** [verificação das pendências](requisitos.md#verificação-das-pendências).

## IA-010 · Avisos do backlog, capas e publicação · 07/12/2026

**Ferramenta:** Codex.

**Solicitação:** partindo de `a660c24`, tornar o aviso das mutações do backlog visível em qualquer ponto da página, cobrir desktop e celular, manter os filtros e preservar o aviso em linha nos detalhes. Planejar capas por jogo e preparar o deploy do GameDex na Vercel, preservando as receitas 13 a 21 e o Next.js 15.

**Esclarecimentos:** o autor pediu pesquisar as capas na internet e descartou a geração. Informou que tem permissão de uso e enviaria os termos. Autorizou push e integração na `main` e decidiu manter o cadastro público no Supabase aberto. A aplicação de migrations no ambiente hospedado e a publicação do app têm autorizações próprias.

**Rastreabilidade:** [fontes das capas](capas.md) e [configuração da Vercel](../README.md#publicação-na-vercel).

## IA-011 · Integração das capas oficiais · 07/12/2026

**Ferramenta:** Codex.

**Solicitação:** integrar as 15 capas da Steam fornecidas pelo autor à branch `fix/revisao-gamedex`, criar uma migration local, ajustar as proporções mantendo a capa genérica, exibir o crédito e verificar catálogo, busca rápida e detalhes em desktop e celular.

**Restrições:** registrar a origem e a situação dos direitos das imagens. Push, deploy e alteração no Supabase hospedado exigem autorização.

**Rastreabilidade:** [capas do catálogo](capas.md).

## IA-013 · Finalização para apresentação · 07/12/2026

**Ferramenta:** Codex.

**Solicitação:** revisar as alterações de cadastro e acesso inicial em commit separado; aplicar as migrations de tipo e capas depois de conferir o dry-run; melhorar catálogo, backlog, navegação, login, cadastro e início; adicionar o ícone; validar os fluxos com as contas demo e preparar seis jogos para apresentar; documentar as evidências e um roteiro de 5 a 8 minutos; publicar por pull request, marcar `v1.1.0` e implantar na Vercel.

**Restrições:** preservar `v1.0.0`, o histórico, as configurações de autenticação e as receitas 13 a 21. Manter tema escuro, contraste, navegação por teclado, estados e rótulos. O autor autorizou remover somente o item descartável usado no teste.

**Rastreabilidade:** [roteiro](roteiro-apresentacao.md) e [validação para apresentação](requisitos.md#validação-para-apresentação).

## IA-014 · Deploy da versão de apresentação · 07/12/2026

**Ferramenta:** Codex.

**Retomada:** o autor confirmou que concluiu a autenticação nas CLIs. O dry-run do Supabase confirmou as duas migrations esperadas. O deploy da Vercel foi feito pela CLI a partir dos arquivos versionados na tag `v1.1.0`. A tentativa de vincular o GitHub pediu uma conexão de login adicional na Vercel.

**Rastreabilidade:** [publicação e verificações](requisitos.md#publicação-da-versão-de-apresentação).

## IA-012 · Cadastro e início pelo login · 07/12/2026

**Ferramenta:** Claude Code.

**Solicitação:** iniciar o app na tela de login e oferecer a opção de criar conta.

**Resultado:** rota `/cadastro`, redirecionamento de visitantes de `/` para `/login` e um teste automatizado novo. O catálogo continua público. O cadastro foi exercitado no navegador com um Auth simulado; o envio de e-mail do Supabase hospedado não foi testado.
