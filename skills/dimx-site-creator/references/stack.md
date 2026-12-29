# Construção: convenções da stack

Como criar o projeto e construir o site em Next.js, com e-mail (Resend) e dados (Neon) quando necessário.

## Conteúdo

- [Fonte da verdade](#fonte-da-verdade)
- [Criar o projeto](#criar-o-projeto)
- [Organização](#organização)
- [Design no código](#design-no-código)
- [O que todo site de marketing precisa](#o-que-todo-site-de-marketing-precisa)
- [Formulários](#formulários)
- [E-mail com Resend](#e-mail-com-resend)
- [Dados com Neon](#dados-com-neon)
- [Chaves e ambiente](#chaves-e-ambiente)
- [Outras necessidades](#outras-necessidades)

## Fonte da verdade

Next.js, Tailwind e os SDKs mudam rápido. Os exemplos deste arquivo mostram o **padrão** a seguir; a sintaxe exata vem, nesta ordem:

1. do arquivo `AGENTS.md` que o `create-next-app` gera dentro do projeto, feito para orientar agentes a escrever Next.js atualizado;
2. da documentação oficial (<https://nextjs.org/docs>, <https://resend.com/docs>, <https://neon.com/docs>);
3. da ajuda dos comandos (`--help`).

Se o seu conhecimento divergir dessas fontes, elas ganham.

## Criar o projeto

```bash
npx create-next-app@latest <nome-do-site> --ts --tailwind --eslint --app --use-npm --yes
```

TypeScript, Tailwind, ESLint e App Router. Use um nome de pasta curto, em minúsculas e com hífens (`confeitaria-doce-lar`).

O comando já cria um repositório git local e um `.gitignore` que cobre os arquivos `.env` e a pasta `.vercel`. Confira isso antes do primeiro commit.

Rode `npm run dev` e abra o endereço local para confirmar que o projeto nasceu funcionando antes de mexer nele.

## Organização

```
app/                 páginas e rotas (layout.tsx, page.tsx, sitemap.ts, robots.ts...)
  actions/           ações de servidor (envio de formulário)
components/
  sections/          seções de página (Hero, Beneficios, PerguntasFrequentes...)
  ui/                peças reutilizáveis (Botao, Campo, Cartao...)
lib/
  site.ts            dados do site em um só lugar (nome, descrição, contatos, menu)
  email.ts           cliente do Resend e envio (se houver)
  db.ts              cliente do Neon (se houver)
db/schema.sql        estrutura das tabelas (se houver)
public/              imagens e arquivos estáticos
```

Duas decisões que facilitam a vida de quem vai pedir mudanças depois:

- **`lib/site.ts` como fonte única** de nome, slogan, e-mails, telefone, redes sociais e itens de menu. "Troca o telefone" vira uma edição em um lugar só.
- **Uma seção por arquivo**, com nome que a pessoa de marketing reconhece. "Muda a ordem das seções" vira reordenar linhas em `page.tsx`.

Siga a skill `vercel-composition-patterns` ao desenhar os componentes: componentes compostos e variantes explícitas em vez de um componente com uma dúzia de propriedades liga-desliga.

Componentes de servidor são o padrão. Marque como componente de cliente só o que tem interação no navegador (menu móvel, carrossel, formulário com estado), e mantenha essas ilhas pequenas: o site fica mais rápido e melhor indexado.

## Design no código

- **Tokens em um só lugar.** Cores, fontes, raios e espaçamentos do sistema visual viram variáveis de tema no CSS global. Nenhum componente carrega código de cor solto.
- **Fontes com `next/font`.** Carrega as fontes junto com o site, sem depender de serviço externo e sem o texto "pular" ao carregar. As fontes do Google são baixadas durante o build: na Vercel isso funciona; se o build local falhar por não alcançar `fonts.googleapis.com`, o problema é a rede daquele ambiente, e a saída é `next/font/local` com os arquivos da fonte no projeto.
- **Imagens com `next/image`**, sempre com texto alternativo e dimensões.
- **Movimento com propósito.** Animações que ajudam a ler a página (entrada suave de seções, resposta ao toque) e respeitam `prefers-reduced-motion`. Animação que atrasa a leitura sai.
- **Celular primeiro.** A maioria dos visitantes de um site de marketing chega pelo celular. Desenhe e confira nessa largura antes da tela grande.

A direção visual vem das skills `ui-ux-pro-max` e `frontend-design` e do plano aprovado. Este arquivo trata só de como ela vira código.

## O que todo site de marketing precisa

Nada disso costuma estar no pedido, e tudo faz falta se não estiver no site.

| Item | Onde, no Next.js |
| --- | --- |
| Título e descrição por página | `metadata` em `layout.tsx` e em cada `page.tsx`, com `metadataBase` |
| Imagem de compartilhamento (WhatsApp, redes) | `app/opengraph-image` |
| Ícone do site | `app/icon` ou `favicon.ico` |
| Mapa do site e regras para buscadores | `app/sitemap.ts` e `app/robots.ts` |
| Página de erro 404 | `app/not-found.tsx` |
| Idioma da página | atributo `lang` no `<html>` (por exemplo, `pt-BR`) |
| Estrutura semântica | um `h1` por página, títulos em ordem, `header`, `main`, `footer`, `nav` |
| Acessibilidade | contraste suficiente, foco visível, navegação por teclado, rótulos nos campos |
| Política de privacidade | página própria, com link no rodapé e ao lado de todo formulário |
| Chamada para ação | o mesmo botão principal repetido ao longo da página, levando ao objetivo |

Antes de publicar em produção, troque o endereço em `metadataBase`, no mapa do site e em `lib/site.ts` pelo endereço definitivo.

## Formulários

Padrão: uma ação de servidor (`'use server'`) que valida, grava e envia.

O que não pode faltar:

- **Validação no servidor.** A do navegador ajuda a pessoa; a do servidor protege o site. Limite o tamanho de cada campo.
- **Armadilha para robôs.** Um campo invisível que gente não preenche e robô sim; se vier preenchido, responda "sucesso" e descarte. Resolve boa parte do spam sem incomodar ninguém com CAPTCHA.
- **Consentimento.** Caixa de seleção desmarcada por padrão, com link para a política de privacidade, e o consentimento gravado junto com o contato.
- **Os dois desfechos desenhados.** Mensagem de sucesso com o próximo passo ("respondemos em até um dia útil") e mensagem de erro com alternativa (um e-mail ou telefone).
- **Erro genérico para o visitante, detalhe no registro.** O visitante vê "não foi possível enviar, tente de novo"; o motivo técnico vai para `console.error`, que aparece nos logs da Vercel.

Esqueleto do padrão, para adaptar:

```ts
// app/actions/contato.ts
'use server';

import { salvarContato } from '@/lib/db';       // só se o site usa Neon
import { avisarTime } from '@/lib/email';       // só se o site usa Resend

export type Resultado = { ok: boolean; erro?: string };

export async function enviarContato(_anterior: Resultado, form: FormData): Promise<Resultado> {
  // Armadilha para robôs: campo oculto "site" deve vir vazio.
  if (form.get('site')) return { ok: true };

  const nome = String(form.get('nome') ?? '').trim().slice(0, 120);
  const email = String(form.get('email') ?? '').trim().slice(0, 200);
  const mensagem = String(form.get('mensagem') ?? '').trim().slice(0, 4000);
  const consentiu = form.get('consentimento') === 'on';

  if (nome.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !consentiu) {
    return { ok: false, erro: 'Confira os campos e tente de novo.' };
  }

  try {
    await salvarContato({ nome, email, mensagem, consentiu }); // primeiro guarda
  } catch (motivo) {
    console.error('Falha ao guardar o contato', motivo);
    return { ok: false, erro: 'Não foi possível enviar agora. Tente de novo em instantes.' };
  }

  try {
    await avisarTime({ nome, email, mensagem });               // depois avisa
  } catch (motivo) {
    console.error('Contato guardado, mas o aviso por e-mail falhou', motivo);
  }

  return { ok: true };
}
```

O esqueleto acima é o caso com Neon e Resend juntos: grava primeiro, avisa depois e trata a falha do e-mail em separado. Se o contato já está guardado, o visitante vê sucesso e o erro do e-mail vai para o registro, porque perder o aviso é recuperável e perder o contato não. Em um site só com Resend, sem banco, o e-mail é a única cópia do contato: ali a falha do envio é falha do formulário, e o visitante precisa ver a mensagem de erro com a alternativa.

## E-mail com Resend

```bash
npm install resend
```

```ts
// lib/email.ts
import { Resend } from 'resend';
import { site } from '@/lib/site';

function cliente() {
  const chave = process.env.RESEND_API_KEY;
  if (!chave) throw new Error('RESEND_API_KEY não configurada');
  return new Resend(chave);
}

export async function avisarTime(c: { nome: string; email: string; mensagem: string }) {
  const { error } = await cliente().emails.send({
    from: `${site.nome} <${site.emailDeEnvio}>`,   // endereço em domínio verificado no Resend
    to: [site.emailDoTime],
    replyTo: c.email,                               // o time responde direto para a pessoa
    subject: `Novo contato pelo site: ${c.nome}`,
    text: `Nome: ${c.nome}\nE-mail: ${c.email}\n\n${c.mensagem}`,
  });
  if (error) throw new Error(error.message);
}
```

- O SDK devolve `{ data, error }` em vez de lançar exceção: confira `error` sempre.
- O cliente é criado dentro da função, e não no topo do arquivo, para que uma chave ausente apareça como um erro claro no registro em vez de derrubar o módulo inteiro. O mesmo vale para o banco.
- `from` precisa ser um endereço de um domínio verificado. Veja "Domínio de envio" em `conectores.md`.
- Para e-mails com visual da marca (confirmação para o visitante), use React Email (`@react-email/components`) e mantenha o mesmo sistema visual do site.
- Confirmação para o visitante é opcional e vale a pena quando há um próximo passo a comunicar. Não é lugar de propaganda.

## Dados com Neon

```bash
npm install @neondatabase/serverless
```

```sql
-- db/schema.sql
CREATE TABLE IF NOT EXISTS contatos (
  id            BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome          TEXT NOT NULL,
  email         TEXT NOT NULL,
  mensagem      TEXT,
  consentimento BOOLEAN NOT NULL DEFAULT false,
  origem        TEXT,
  criado_em     TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

```ts
// lib/db.ts
import { neon } from '@neondatabase/serverless';

function banco() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL não configurada');
  return neon(url);
}

export async function salvarContato(c: { nome: string; email: string; mensagem: string; consentiu: boolean }) {
  const sql = banco();
  await sql`
    INSERT INTO contatos (nome, email, mensagem, consentimento)
    VALUES (${c.nome}, ${c.email}, ${c.mensagem}, ${c.consentiu})
  `;
}
```

- **Sempre a forma de template com crases**, como no exemplo acima. Ela envia os valores separados do comando, o que impede injeção de SQL. Nunca monte o comando juntando textos.
- **Crie a tabela uma vez**, executando `db/schema.sql` no banco (pelo editor SQL do painel do Neon, pelo conector do Neon ou por um script pequeno). Deixe o arquivo no repositório: ele é o registro de como o banco é.
- **Só no servidor.** `lib/db.ts` é importado apenas por ações e rotas de servidor.
- **Uma tabela resolve** a maioria dos sites de marketing. Se o modelo crescer (várias tabelas, relações, mudanças frequentes), adote um ORM com migrações; para uma lista de contatos, ele é peso desnecessário.
- **Lista de espera:** coloque `UNIQUE` no e-mail e trate a repetição como sucesso ("você já está na lista"), sem revelar se o e-mail existia.

## Chaves e ambiente

- As chaves vivem no projeto da Vercel. No computador, chegam por `npx vercel env pull .env.local`.
- `.env.local` nunca vai para o repositório. Mantenha um `.env.example` só com os **nomes** das variáveis (`RESEND_API_KEY=`, `DATABASE_URL=`), para quem chegar depois saber o que configurar. O `.gitignore` gerado ignora `.env*`, então acrescente a linha `!.env.example` para esse arquivo entrar no repositório.
- Variáveis com prefixo `NEXT_PUBLIC_` vão para o navegador e ficam visíveis a qualquer visitante. Chave de serviço nunca leva esse prefixo.

## Outras necessidades

Quando a ideia pedir algo fora da tabela principal, siga o mesmo critério: o que é nativo do Next.js e da Vercel vem primeiro; serviço novo com conta ou custo só com explicação e autorização.

| Necessidade | Caminho | Observação |
| --- | --- | --- |
| Saber quantas visitas o site tem | Vercel Web Analytics (`@vercel/analytics`) | é ativado no painel do projeto; confira o que o plano inclui |
| Medir a velocidade real | Vercel Speed Insights (`@vercel/speed-insights`) | idem |
| Guardar arquivos enviados | Vercel Blob | defina limite de tamanho e tipos aceitos |
| Blog ou conteúdo que muda sempre | arquivos MDX no repositório | um CMS só se o time precisar publicar sem pedir a ninguém; pergunte e apresente o custo |
| Agendar reunião | incorporar a ferramenta que o time já usa | não reinvente um calendário |
| Botão de WhatsApp | link `https://wa.me/<número>` | simples e sem serviço extra |
| Pixel de anúncios e tags | só se a pessoa pedir | exige aviso e consentimento de cookies conforme a lei aplicável |
| Vários idiomas | rotas por idioma | decida no plano, não depois |
| Pagamento, login, área do cliente | segunda fase | deixa de ser site de marketing e vira produto; trate como outro projeto |
