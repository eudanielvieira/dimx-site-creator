# Conferência e entrega

O que conferir antes de dizer "está pronto" e como entregar para alguém de marketing.

## Como conferir

Conferir é olhar o resultado, não reler o código. Se você tem um navegador à disposição, abra o link de prévia e percorra o site como um visitante, no tamanho de celular e no de computador. Se não tem, busque as páginas publicadas e inspecione o HTML, e diga à pessoa que a conferência visual ficou por conta dela.

Faça a conferência na **prévia** antes de produção, e uma rodada curta em **produção** depois de publicar.

## Lista de conferência

### O site funciona

- [ ] `npm run build` termina sem erros e `npm run lint` sem pendências.
- [ ] Todas as páginas do plano existem e abrem.
- [ ] Todos os links e botões levam a algum lugar; nenhum aponta para `#` ou para um endereço de exemplo.
- [ ] A página 404 aparece para um endereço que não existe.

### O site está bonito e legível

- [ ] No celular (largura em torno de 375 px): nada cortado, nada estourando a tela, texto legível, botões fáceis de tocar.
- [ ] No computador: a página não fica esticada nem perdida em telas grandes.
- [ ] As fontes escolhidas carregam (não caiu na fonte padrão do sistema).
- [ ] As imagens carregam, têm texto alternativo e não distorcem.
- [ ] O visual segue a direção aprovada no plano e não parece um template genérico. Releia o que a `frontend-design` pede na etapa de autocrítica.

### O conteúdo está certo

- [ ] Nenhum lorem ipsum, "Seu título aqui" ou texto de exemplo.
- [ ] Nome da empresa, preços, datas, telefone, e-mail e endereços batem com o que a pessoa informou.
- [ ] Nenhum depoimento, número, logo de cliente ou selo que a pessoa não tenha fornecido.
- [ ] Ortografia revisada no idioma do site.
- [ ] O botão principal leva ao objetivo definido no briefing.

### Formulário, e-mail e dados (se houver)

- [ ] Enviar com dados válidos mostra a mensagem de sucesso.
- [ ] Enviar com dados inválidos mostra erro claro, sem apagar o que foi digitado.
- [ ] O e-mail de aviso chega ao time, com o `replyTo` de quem preencheu.
- [ ] O e-mail de confirmação chega ao visitante (se existir).
- [ ] O contato aparece gravado no banco.
- [ ] A caixa de consentimento e o link da política de privacidade estão ao lado do formulário.
- [ ] O domínio de envio está verificado no Resend, ou a pendência está avisada.

Teste com um endereço de e-mail que a pessoa possa abrir e apague os registros de teste do banco depois.

### Busca e compartilhamento

- [ ] Cada página tem título e descrição próprios.
- [ ] A imagem de compartilhamento aparece (o link colado no WhatsApp mostra prévia).
- [ ] Ícone do site, `sitemap.xml` e `robots.txt` respondem.
- [ ] `metadataBase` e o mapa do site usam o endereço definitivo.

### Segurança e casa em ordem

- [ ] Nenhuma chave no repositório: `.env.local` fora do git, `.env.example` só com nomes.
- [ ] Repositório privado, a não ser que a pessoa tenha pedido público.
- [ ] Projeto criado na conta e no time que a pessoa confirmou.
- [ ] Um `README.md` curto no projeto dizendo o que é, como rodar e onde cada coisa mora.

## A entrega

Escreva para quem pediu o site. O que ela quer saber, nesta ordem: onde está, o que tem, o que ainda depende dela e como mudar.

```markdown
## Seu site está no ar

**Endereço:** <link de produção>
**Prévia de alterações:** cada mudança que você pedir gera um link de prévia antes de ir para o site oficial.

**O que foi feito**
- <páginas e seções, em linguagem do plano>
- <formulário>: os contatos chegam em <e-mail> e ficam guardados em <onde>

**Onde cada coisa mora**
- Código: GitHub, em <conta/repositório>
- Hospedagem: Vercel, em <time/projeto>
- E-mail: Resend, em <conta>
- Dados: Neon, em <projeto>

**O que conferi**
- <o que foi testado e funcionou>

**O que não consegui conferir**
- <o que ficou sem teste, e como você pode testar>

**Pendências**
- <domínio, fotos reais, revisão jurídica da política de privacidade, plano da Vercel...>

**Custos**
- <o que é gratuito hoje, o que é cobrado e quais limites acompanhar>

**Para mudar qualquer coisa**
É só me pedir em linguagem normal: "troca a foto do topo", "muda o texto do botão", "adiciona uma seção de perguntas frequentes".
```

Notas:

- **"O que não consegui conferir" é obrigatório quando houver algo.** Uma entrega que diz "tudo certo" e esconde que o e-mail não foi testado quebra a confiança na primeira vez que um lead se perde. Se você testou tudo, diga que testou e remova a seção.
- **Pendências com dono.** Para cada uma, diga quem resolve (ela, o TI, o jurídico, você) e o que acontece enquanto não for resolvida.
- **Sem jargão.** "Deploy de produção concluído com sucesso no commit a1b2c3" não diz nada para quem pediu o site. "Seu site está no ar em..." diz.

## Depois da entrega

Quando a pessoa voltar pedindo mudanças:

1. Faça a alteração em uma branch, deixe a Vercel gerar a prévia e envie o link.
2. Com o ok dela, leve para a branch principal, o que publica em produção.
3. Confira a mudança em produção e avise.

Mudança pequena de texto ou imagem não precisa de novo plano. Página nova, funcionalidade nova ou serviço novo passam de novo pelo plano e pela aprovação, porque mexem em escopo e, às vezes, em custo.
