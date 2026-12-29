# Contas e conexões

Como conferir, explicar e conectar cada serviço que o site usa. Leia a seção do serviço antes de mexer nele.

## Conteúdo

- [Regras gerais](#regras-gerais)
- [GitHub](#github)
- [Vercel](#vercel)
- [Resend](#resend)
- [Neon](#neon)
- [Domínio próprio](#domínio-próprio)
- [Conectores do Claude (MCP)](#conectores-do-claude-mcp)

## Regras gerais

**Explique antes de pedir.** Para cada serviço, diga em uma ou duas frases para que ele serve neste site e o que a pessoa vai precisar fazer (em geral, clicar em "autorizar" no navegador).

**Confira a conta antes de criar qualquer coisa.** Mostre em qual usuário, organização ou time você está e pergunte se é ali mesmo. Pessoas de marketing costumam ter uma conta pessoal e outra da empresa, e um projeto criado no lugar errado é chato de mover.

**Segredos não passam pelo chat.** Chaves de API, tokens e senhas colados na conversa ficam no histórico. Há sempre um caminho melhor:

1. instalar o serviço pela Vercel, que grava a chave direto no projeto;
2. o login pelo navegador (`gh auth login`, `vercel login`), em que a pessoa se autentica no site oficial;
3. a pessoa digitar o valor ela mesma no terminal ou no painel do serviço.

Se a pessoa colar uma chave na conversa mesmo assim, avise que o ideal é revogar aquela chave e gerar outra, e não a repita.

**Termos de uso são da pessoa.** Criar conta e aceitar termos é decisão dela. Quando um fluxo abrir uma tela de aceite, explique o que é e deixe que ela aceite.

**Dinheiro só com sim.** Nunca escolha plano pago, compre domínio ou use comandos de compra (`vercel buy`, `--billing-plan` com plano pago) sem a pessoa ter dito sim para aquele valor específico. Em caso de dúvida sobre o preço atual, consulte a página de preços do serviço antes de falar um número.

**Comandos mudam.** Os comandos abaixo foram conferidos na criação desta skill. Se um deles reclamar de opção desconhecida, rode-o com `--help` e siga o que a ajuda disser.

## GitHub

**Para que serve:** é o cofre do código. Guarda cada versão do site, permite voltar atrás e é de onde a Vercel publica.

**Quando entra:** sempre.

**Como conferir:**

```bash
gh auth status
```

Ou rode o diagnóstico com `--contas`. Se a sua sessão tiver ferramentas do GitHub, elas também servem.

**Como conectar:** `gh auth login` abre o navegador para a pessoa autorizar. Se o programa `gh` (GitHub CLI) não estiver instalado, indique <https://cli.github.com> e explique que é o jeito oficial de o computador falar com o GitHub. Se ela ainda não tiver conta, é ela quem cria, em <https://github.com/signup>.

**Antes de criar o repositório:** veja o usuário e as organizações disponíveis e confirme o destino.

```bash
gh api user --jq .login
gh org list
```

**Como criar**, a partir da pasta do projeto com pelo menos um commit:

```bash
gh repo create <dono>/<nome-do-site> --private --source . --push
```

- **Privado por padrão.** O código de um site de marketing não precisa ser público, e um repositório público expõe o histórico inteiro. Só crie público se a pessoa pedir.
- Antes do primeiro commit, confira que os arquivos `.env` e a pasta `.vercel` estão no `.gitignore`.

## Vercel

**Para que serve:** é onde o site mora. Coloca o site no ar, dá o endereço público e gera um link de prévia a cada mudança.

**Quando entra:** sempre.

**Custo, e isto precisa ser dito cedo:** o plano gratuito da Vercel (Hobby) é restrito a uso pessoal e não comercial. O site de uma empresa, de um produto à venda ou de uma campanha comercial é uso comercial e, pelos termos da Vercel, exige o plano pago (Pro), cobrado por mês. Consulte <https://vercel.com/pricing> e <https://vercel.com/docs/limits/fair-use-guidelines> para o valor e as regras atuais, conte isso à pessoa já no plano do site e deixe a escolha do plano com ela. Dá para construir e mostrar a prévia antes dessa decisão; ela precisa estar tomada antes de o site comercial ir para produção.

**Como conferir:**

```bash
npx vercel whoami
```

**Como conectar:** `npx vercel login` abre o navegador para a pessoa entrar ou criar a conta.

**Antes de criar o projeto:** confira o time.

```bash
npx vercel teams list
```

Use `--scope <time>` nos comandos seguintes, ou `npx vercel switch`, para trabalhar no time confirmado.

**Como criar e publicar**, a partir da pasta do projeto:

```bash
npx vercel link            # cria o projeto na Vercel e liga esta pasta a ele
npx vercel deploy          # publica uma PRÉVIA e devolve o link
npx vercel deploy --prod   # publica em PRODUÇÃO (só depois do ok da pessoa)
npx vercel git connect     # liga o projeto ao repositório do GitHub
```

A ordem importa. Depois de `git connect`, todo envio para a branch principal publica em produção sozinho. Por isso a primeira publicação é manual: prévia, aprovação, produção e só então a ligação com o GitHub. Dali em diante, faça as mudanças em uma branch separada, para que cada uma gere a sua prévia antes de entrar na principal, e explique isso à pessoa: "cada alteração gera um link de prévia; quando você aprovar, eu passo para o site oficial".

`git connect` pode pedir que a pessoa autorize a Vercel a enxergar o repositório no GitHub. É uma tela de autorização no navegador; explique o que é.

**Chaves no computador:** para rodar o site localmente com as mesmas chaves do projeto:

```bash
npx vercel env pull .env.local
```

## Resend

**Para que serve:** é o carteiro do site. Quando alguém preenche o formulário, é ele que entrega o aviso para o time e a confirmação para quem preencheu.

**Quando entra:** quando o site envia qualquer e-mail. Site sem formulário e sem e-mail não precisa dele.

**Como conectar (caminho recomendado):** pela Vercel, a partir da pasta do projeto já ligada (`vercel link`):

```bash
npx vercel integration add resend
```

Isso cria ou conecta a conta do Resend, gera uma chave e grava `RESEND_API_KEY` no projeto, sem ninguém copiar nada. O fluxo pode abrir o navegador para a pessoa aceitar os termos.

**Caminho alternativo:** a pessoa cria a conta em <https://resend.com>, gera uma chave de API no painel e a adiciona ela mesma, pelo painel da Vercel (Settings, Environment Variables) ou digitando o valor quando este comando pedir:

```bash
npx vercel env add RESEND_API_KEY
```

**Domínio de envio, o ponto que mais trava:** para enviar como `contato@suamarca.com.br`, o domínio precisa ser verificado no Resend. Isso se faz adicionando registros de DNS (SPF e DKIM) onde o domínio é administrado.

- Se o domínio é administrado na Vercel, a integração oferece configurar isso automaticamente.
- Se está em outro lugar (Registro.br, GoDaddy, Cloudflare e outros), o Resend mostra os registros e alguém com acesso ao painel do domínio os adiciona. Muitas vezes é o TI ou quem registrou o domínio. Prepare a lista de registros pronta para a pessoa encaminhar.
- Enquanto o domínio não está verificado, o Resend só permite envios de teste, a partir de um endereço de teste dele e para o e-mail da própria conta. Dá para testar o formulário assim, mas não dá para lançar. Confira a regra atual na documentação do Resend e avise a pessoa de que a verificação do domínio é requisito para o lançamento.

**Cuidados:**

- Use `replyTo` com o e-mail de quem preencheu o formulário, para o time responder direto.
- E-mail de confirmação é transacional. Não inscreva ninguém em newsletter sem consentimento explícito.
- O plano gratuito tem limite diário e mensal de envios. Consulte o limite atual se o site for de campanha com muito volume.

## Neon

**Para que serve:** é o arquivo do site. Um banco de dados Postgres que guarda contatos, inscrições e outros dados para o time consultar e exportar depois.

**Quando entra:** quando o site precisa guardar dados. A pergunta que decide: "se o e-mail de aviso se perder, vocês precisam ter outro lugar onde esse contato esteja?". Se sim, Neon. Se o site só apresenta informação, ou se um aviso por e-mail basta, não.

**Como conectar (caminho recomendado):** pela Vercel, a partir da pasta do projeto já ligada:

```bash
npx vercel integration add neon --help   # veja as opções atuais primeiro
npx vercel integration add neon
```

Isso cria o banco, grava `DATABASE_URL` (e variações) no projeto e concentra a cobrança na conta da Vercel. Se o fluxo pedir um plano, escolha o gratuito; qualquer opção paga exige o sim da pessoa. Se pedir região, escolha a mais próxima do público do site.

Depois, traga as chaves para o computador com `npx vercel env pull .env.local`.

**Como a pessoa vê os dados:** combine isso antes de entregar. O mais simples e robusto é fazer as duas coisas:

1. cada novo contato é gravado no Neon **e** enviado por e-mail ao time (Resend), então nada depende de alguém abrir um painel;
2. a pessoa pode abrir a tabela no painel do Neon para consultar e exportar.

Uma página administrativa dentro do site é uma segunda fase: exige login e aumenta o escopo.

**Cuidados:**

- São dados pessoais. Guarde o mínimo (em geral nome, e-mail, mensagem, data e o consentimento) e diga na política de privacidade o que é guardado e para quê.
- Nunca coloque a `DATABASE_URL` em código que roda no navegador. No Next.js, o acesso ao banco fica em código de servidor.

## Domínio próprio

**Para que serve:** é o endereço com a marca (`suamarca.com.br`). Sem ele, o site funciona normalmente em um endereço gratuito terminado em `.vercel.app`.

**Quando entra:** quando a pessoa já tem um domínio ou quer um. Deixe para o fim: o site pode ser construído, revisado e aprovado inteiro no endereço gratuito.

**Se ela já tem o domínio:**

```bash
npx vercel domains add <dominio> <projeto>
```

A Vercel mostra os registros de DNS a configurar. Quem administra o domínio os adiciona no painel de onde ele foi registrado. A mudança pode levar de minutos a algumas horas para valer; explique isso para a pessoa não achar que deu errado.

Se o domínio hoje aponta para um site que está no ar, apontá-lo para a Vercel tira o site antigo do ar. Confirme com todas as letras antes: "isso substitui o site atual. Posso seguir?".

**Se ela não tem:** comprar um domínio custa dinheiro e renova todo ano. A decisão e a compra são dela. Ajude a escolher o nome e indique onde comprar (para `.com.br`, o Registro.br; para outros, a própria Vercel vende), mas não compre por ela sem um sim explícito para aquele domínio e aquele valor.

**O mesmo domínio serve ao e-mail:** os registros do Resend entram no mesmo painel de DNS. Se for preciso pedir ajuda ao TI, peça tudo de uma vez.

## Conectores do Claude (MCP)

Os comandos acima resolvem tudo. Os conectores são um complemento: deixam você consultar e diagnosticar os serviços direto pela conversa (ver logs de um deploy, conferir se o domínio de e-mail foi verificado), e são o caminho quando a pessoa usa o app do Claude e prefere não abrir o terminal.

| Serviço | Endereço do conector |
| --- | --- |
| Vercel | `https://mcp.vercel.com` |
| Resend | `https://mcp.resend.com/mcp` |
| Neon | `https://mcp.neon.tech/mcp` |

No Claude Code, a pessoa (ou você, com o ok dela) adiciona assim, e depois faz o login com `/mcp`:

```bash
claude mcp add --transport http vercel https://mcp.vercel.com
claude mcp add --transport http resend https://mcp.resend.com/mcp
claude mcp add --transport http neon https://mcp.neon.tech/mcp
```

No app do Claude, os conectores são adicionados pela própria pessoa, nas configurações de conectores. Você não consegue fazer isso por ela: diga qual conector adicionar e para quê.

Se as ferramentas de um serviço já aparecem na sua sessão, ele está conectado. Use-as e não peça de novo.
