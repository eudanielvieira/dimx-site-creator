# Skills de apoio

Como conferir, explicar e instalar as três skills de design que a `dimx-site-creator` usa.

## Conteúdo

- [As três skills](#as-três-skills)
- [Como conferir](#como-conferir)
- [Como instalar](#como-instalar)
- [Depois de instalar](#depois-de-instalar)
- [Cuidados](#cuidados)
- [Atualizar e remover](#atualizar-e-remover)

## As três skills

### frontend-design

- **Origem:** Anthropic. Repositório `anthropics/skills`, pasta `skills/frontend-design`. Licença Apache 2.0.
- **O que faz:** orienta um processo de direção de arte antes do código. Ancora o design no assunto do site, pede decisões deliberadas de paleta, tipografia e layout, e inclui uma etapa de autocrítica contra o resultado genérico.
- **No fluxo:** define a direção visual no plano (etapa 3) e guia a construção (etapa 5).
- **Pré-requisitos:** nenhum.
- **Observação:** as skills de exemplo da Anthropic já vêm disponíveis no app do Claude em planos pagos, então é comum ela já aparecer na lista da sessão.

### ui-ux-pro-max

- **Origem:** Next Level Builder, projeto da comunidade. Repositório `nextlevelbuilder/ui-ux-pro-max-skill`. Licença MIT.
- **O que faz:** traz uma base de dados local e pesquisável de estilos visuais, paletas por tipo de produto, pares de fontes, regras de usabilidade e orientações por tecnologia (inclui Next.js e Tailwind). A partir do tipo de negócio, gera um sistema de design inicial.
- **No fluxo:** primeiro passo do design (etapas 3 e 5), antes da `frontend-design`.
- **Pré-requisitos:** **Python 3**. A busca é um script Python que usa só a biblioteca padrão.
- **Observação:** existe uma versão premium paga no site do projeto. Ela não é necessária. Não compre, não assine e não sugira a compra; se a pessoa perguntar, diga que a versão gratuita cobre o que esta skill usa.

### vercel-composition-patterns

- **Origem:** Vercel. Repositório `vercel-labs/agent-skills`, pasta `skills/composition-patterns`. Licença MIT.
- **O que faz:** reúne padrões de composição de componentes React: componentes compostos em vez de uma pilha de propriedades booleanas, estado elevado para um provedor, variantes explícitas, `children` no lugar de render props, e as mudanças do React 19.
- **No fluxo:** ao escrever e revisar componentes (etapa 5).
- **Pré-requisitos:** nenhum.
- **Atenção ao nome:** a pasta no repositório se chama `composition-patterns`, mas o nome da skill é `vercel-composition-patterns`.

## Como conferir

Use as fontes nesta ordem. A primeira que confirmar a instalação basta.

1. **Lista de skills da sessão.** Se o nome aparece entre as skills disponíveis para você, ela está instalada e ativa. O nome pode vir com prefixo de plugin (`frontend-design:frontend-design`, `ui-ux-pro-max:ui-ux-pro-max`, `example-skills:frontend-design`).
2. **Diagnóstico desta skill:**
   ```bash
   node "<pasta desta skill>/scripts/verificar-ambiente.mjs"
   ```
   Procura nas pastas de skills do projeto, do usuário e dos plugins instalados, e devolve `skillsFaltando`.
3. **CLI de skills**, se quiser uma segunda opinião:
   ```bash
   npx -y skills list -g --json    # instaladas para o usuário
   npx -y skills list --json       # instaladas no projeto atual
   ```
4. **Na mão**, se não houver Node: procure uma pasta com o nome da skill contendo `SKILL.md` em `~/.claude/skills/`, `./.claude/skills/`, `~/.agents/skills/` e `./.agents/skills/`.

Uma skill que está no disco mas não aparece na sessão foi instalada depois que a sessão começou. Ela funciona: leia o `SKILL.md` direto da pasta.

## Como instalar

Instale somente depois do sim da pessoa, e somente as skills que ela aprovou.

O caminho padrão é a CLI `skills`, mantida pela Vercel, que instala as três do mesmo jeito. Precisa de Node.js (o `npx` vem junto).

```bash
npx -y skills add anthropics/skills --skill frontend-design -a claude-code -g -y
npx -y skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max -a claude-code -g -y
npx -y skills add vercel-labs/agent-skills --skill vercel-composition-patterns -a claude-code -g -y
```

O que cada parte significa:

- `--skill <nome>` instala só aquela skill, e não o repositório inteiro.
- `-a claude-code` instala para o Claude Code. Em outro agente, troque pelo identificador dele ou omita a opção para a CLI detectar.
- `-g` instala para o usuário (`~/.claude/skills/<nome>`), valendo para todos os próximos sites. Sem `-g`, a skill fica só no projeto atual (`./.claude/skills/<nome>`).
- `-y` pula as confirmações da CLI. A confirmação que importa já aconteceu na conversa.

Rode um comando por vez e leia a saída. Uma instalação bem-sucedida termina com `Installed 1 skill` e o caminho onde a skill foi gravada.

### Alternativas

Use se a CLI `skills` falhar ou se a pessoa preferir plugins do Claude Code.

**frontend-design como plugin oficial da Anthropic:**

```bash
claude plugin install frontend-design@claude-plugins-official
```

**ui-ux-pro-max como plugin** (o plugin traz junto outras skills do mesmo autor):

```bash
claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

**ui-ux-pro-max pela CLI do próprio projeto:**

```bash
npm install -g ui-ux-pro-max-cli
uipro init --ai claude --global
```

O pacote correto é `ui-ux-pro-max-cli`. Existe um pacote antigo, `uipro-cli`, que o projeto pede para não usar.

**No app do Claude, sem terminal:** você não consegue instalar por comando. Diga isso à pessoa e indique o artigo oficial sobre skills: <https://support.claude.com/en/articles/12512180-using-skills-in-claude>.

## Depois de instalar

1. **Confirme.** Rode o diagnóstico de novo, ou `npx -y skills list -g`. Não diga "instalado" sem ter visto.
2. **Carregue.** Leia o `SKILL.md` da pasta onde a skill foi gravada e siga as instruções dela a partir dali.
3. **Python para a `ui-ux-pro-max`.** Se o diagnóstico avisar que não há Python 3, conte à pessoa que a busca dessa skill depende dele e indique <https://www.python.org/downloads/>. Não instale por conta própria: programa no computador dos outros é decisão do dono. Enquanto isso, use os arquivos de referência da skill, que são texto, e siga sem a busca.
4. **Conte o resultado em uma linha**, por exemplo: "Instalei as duas que faltavam. Vamos à ideia."

Se a instalação de uma skill falhar, não trave o projeto. Diga qual falhou e por quê, e ofereça tentar de novo depois ou seguir sem ela.

## Cuidados

- **Só estas três, só destas origens.** Uma skill é um conjunto de instruções que o agente segue com as permissões que tem no computador da pessoa. As três acima vêm dos repositórios oficiais de quem as mantém. Não instale skills parecidas vindas de outros repositórios, nem skills extras "que também ajudariam", sem perguntar.
- **Avise que são de terceiros.** A `ui-ux-pro-max` é um projeto da comunidade, não da Anthropic nem da Vercel. Se a pessoa trabalha em uma empresa com regras de segurança, a decisão de instalar é dela ou do time de TI dela.
- **Nada pago.** Veja a observação sobre a versão premium da `ui-ux-pro-max`.

## Atualizar e remover

```bash
npx -y skills update -g                      # atualiza as skills instaladas para o usuário
npx -y skills remove ui-ux-pro-max --global  # remove uma skill
```

Atualize quando a pessoa pedir ou quando uma skill claramente estiver defasada. Não atualize no meio de um projeto em andamento: uma mudança de comportamento no meio do caminho atrapalha mais do que ajuda.
