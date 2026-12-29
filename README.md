# DIMX Site Creator

**Da ideia ao site no ar.** Uma skill para o Claude, feita pela [DIMX](https://dimx.one) para times de marketing.

Você descreve a ideia do site. O agente faz o briefing, propõe o plano, constrói o site, publica e conecta e-mail e banco de dados quando o site precisa, explicando cada passo em linguagem simples.

```text
Quero um site para a minha confeitaria artesanal em Belo Horizonte.
O objetivo é receber encomendas de bolos para festas, por formulário e pelo WhatsApp.
```

## O que acontece quando você usa

1. **Prepara o terreno.** Confere se as três skills de design estão instaladas, explica o que cada uma faz e pede autorização para instalar as que faltam.
2. **Entende a ideia.** Lê o que você contou e pergunta só o que falta: objetivo, público, oferta, materiais.
3. **Apresenta um plano.** Páginas, seções, direção visual, o que o site vai fazer e quanto pode custar. Você aprova antes de qualquer construção.
4. **Conecta as contas.** Explica para que serve cada serviço e guia a conexão, sem pedir senha nem chave pelo chat.
5. **Constrói o site inteiro.** Design próprio, textos de verdade, formulários, SEO, versão para celular.
6. **Publica.** Primeiro uma prévia para você ver. Com o seu ok, o site oficial.
7. **Confere e entrega.** Testa, conta o que testou e o que ficou pendente, e mostra como pedir mudanças.

## As três skills de design

A primeira coisa que o agente faz é conferir estas três skills. Elas são o que separa um site com identidade de um site com cara de template de IA.

| Skill | Quem mantém | O que faz |
| --- | --- | --- |
| [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Anthropic | Direção de arte: tipografia, cor e layout pensados para o assunto do site, em vez do visual genérico. |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Next Level Builder (comunidade) | Repertório pesquisável de estilos, paletas, pares de fontes e regras de usabilidade por tipo de negócio. |
| [Vercel Composition Patterns](https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns) | Vercel | Padrões de organização dos componentes React, para o código continuar fácil de mudar conforme o site cresce. |

As três são gratuitas e de código aberto. Nenhuma é instalada sem a sua autorização, e o agente segue sem elas se você preferir.

## A stack

A tecnologia é sempre a mesma, de propósito: todos os sites do time ficam iguais por dentro e qualquer pessoa desenvolvedora consegue dar manutenção depois.

| Peça | Escolha | Entra quando |
| --- | --- | --- |
| Framework | [Next.js](https://nextjs.org) | sempre |
| Hospedagem | [Vercel](https://vercel.com) | sempre |
| Código | [GitHub](https://github.com) | sempre |
| E-mail | [Resend](https://resend.com) | o site envia e-mail (formulário de contato, aviso de novo lead) |
| Banco de dados | [Neon](https://neon.com) | o site guarda dados (leads, lista de espera, inscrições) |

O agente só conecta o que o seu site usa. Um site de apresentação não precisa de e-mail nem de banco.

## O que você precisa

- Um ambiente do Claude que rode comandos no seu computador, como o Claude Code.
- [Node.js](https://nodejs.org) (versão LTS) e [git](https://git-scm.com).
- [Python 3](https://www.python.org/downloads/), usado pela skill UI/UX Pro Max.
- Contas no GitHub e na Vercel. Resend e Neon só se o site precisar.

Se faltar alguma coisa, o agente avisa e explica para que serve.

### Sobre custos

Resend e Neon têm plano gratuito para começar. A Vercel também, mas o plano gratuito dela é restrito a uso pessoal e não comercial: para o site de uma empresa, os termos da Vercel pedem o plano pago. O agente conta isso no plano do site e nunca contrata nada pago sem a sua autorização. Consulte os valores atuais em [vercel.com/pricing](https://vercel.com/pricing).

## Instalação

### Claude Code, pela CLI de skills

```bash
npx skills add eudanielvieira/dimx-site-creator -a claude-code -g
```

### Claude Code, como plugin

```text
/plugin marketplace add eudanielvieira/dimx-site-creator
/plugin install dimx-site-creator@dimx
```

### App do Claude

Baixe a pasta `skills/dimx-site-creator` deste repositório, compacte em `.zip` e siga o artigo oficial [Using skills in Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude). Sem acesso ao terminal o agente consegue fazer o briefing, o plano, os textos e o código, mas a instalação das skills de apoio e a publicação dependem de um ambiente que rode comandos.

## Como usar

Descreva a ideia em linguagem normal:

```text
Preciso de uma landing page para o lançamento do nosso curso de finanças para autônomos.
Quero captar e-mails para uma lista de espera.
```

Ou chame a skill pelo nome: `/dimx-site-creator`.

## Segurança e transparência

- **O diagnóstico só lê.** O script [`verificar-ambiente.mjs`](skills/dimx-site-creator/scripts/verificar-ambiente.mjs) não instala nada e não altera arquivos. Tem menos de 200 linhas; vale a leitura.
- **Skills de terceiros.** As três skills de apoio são instaladas dos repositórios oficiais de quem as mantém, só com a sua autorização. Uma skill é um conjunto de instruções que o agente segue com as permissões que tem no seu computador; se a sua empresa tem regras de segurança, combine com o time de TI.
- **Segredos fora do chat.** O agente usa caminhos que gravam as chaves direto no projeto, sem ninguém copiar e colar.
- **Nada pago sem um sim.** Plano, domínio ou qualquer cobrança dependem da sua autorização explícita.
- **Sem prova social inventada.** Depoimentos, números e logos de clientes só entram se você fornecer os verdadeiros.

## Estrutura do repositório

```text
skills/dimx-site-creator/
├── SKILL.md                      o fluxo, do diagnóstico à entrega
├── scripts/
│   └── verificar-ambiente.mjs    diagnóstico de skills, ferramentas e contas
└── references/
    ├── skills-de-apoio.md        conferir, explicar e instalar as três skills
    ├── briefing.md               entender a ideia e montar o plano
    ├── conectores.md             GitHub, Vercel, Resend, Neon e domínio
    ├── stack.md                  convenções de construção em Next.js
    └── entrega.md                lista de conferência e modelo de entrega
.claude-plugin/                   manifesto para instalar como plugin do Claude Code
```

## Créditos

Esta skill orquestra o trabalho de outras pessoas. O crédito do design é das skills [frontend-design](https://github.com/anthropics/skills) (Anthropic), [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (Next Level Builder) e [Vercel Composition Patterns](https://github.com/vercel-labs/agent-skills) (Vercel).

## Status

Primeira versão. Encontrou um problema ou tem uma sugestão? Abra uma [issue](https://github.com/eudanielvieira/dimx-site-creator/issues).
