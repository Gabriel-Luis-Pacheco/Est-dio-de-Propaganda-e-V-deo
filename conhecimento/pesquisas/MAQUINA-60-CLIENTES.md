# BataTalk: playbook de vendas e crescimento até 60 clientes

Versão 2, de 28/10/2026. Substitui a versão 1 do mesmo dia.

Fontes por trás deste documento:
- Dados nossos medidos no dia: Stripe LIVE, Instagram, TikTok, produção e código.
- Seis pesquisas: repositório *marketingskills* e outros 4 repositórios de skills; Lenny Rachitsky; Paul Graham; RevenueCat 2026; casos Duolingo, Babbel, Speak, Praktika, Cal AI, Nubank e Dropbox; o mercado brasileiro de inglês (lançamentos, Fluency, Reclame Aqui); pagamentos (Pix e Stripe); Instagram e TikTok em 2026.
- A lista de fontes está no fim.

**Regra de leitura:** VERIFICADO é o que medimos ou lemos na fonte primária. *Estimativa* é número de blog ou de fornecedor; serve como referência para medir, não como promessa.

---

## 0. Resumo em um minuto

1. **O problema é distribuição, não produto.** Ninguém de fora chegou ao checkout (VERIFICADO: 4 sessões na Stripe, todas do fundador). Com cerca de 25 seguidores somados, zero vendas é o resultado esperado.
2. **Os primeiros 15–20 clientes saem da sua mão**, um a um: WhatsApp, DM, call de 15 minutos. Anúncio, algoritmo e redesign ficam para depois.
3. **Público: quem tem prazo.** Profissional A2–B1 com entrevista, reunião ou viagem nos próximos 60 dias. "Quero aprender inglês" não compra; "tenho entrevista quinta" compra.
4. **O motivo para agir agora é a Turma Fundadora:** as 60 primeiras pessoas têm linha direta com o fundador e votam no que entra no app, pagando o Plus normal (R$ 29,90, com 7 dias de garantia). Decisão de 28/10: **por enquanto sem cupom**. O desconto de fundador está pronto no código e desligado; para ligá-lo depois basta criar o cupom (seção 4.1).
5. **Use o que já está pronto e parado.** O programa de afiliados está no ar (`/afiliados`, 30% por 3 meses, link `/r/CÓDIGO`) e nunca recrutou ninguém. Os planos de beta e de 90 dias foram escritos e não foram executados.

---

## 1. Diagnóstico

### 1.1 O que medimos (28/10)

| Item | Número | Status |
|---|---|---|
| Checkouts na Stripe LIVE desde sempre | 4, todos dos e-mails do fundador; 1 pago, que é o teste dele | VERIFICADO |
| Cupons e códigos promocionais | nenhum | VERIFICADO |
| Formas de pagamento | só cartão | VERIFICADO |
| Produção | modo comercial, planos pagos ligados | VERIFICADO (`/api/health`) |
| Instagram @batatalk.ai | 13 seguidores, segue 3, 9 posts; reels com 27 a 923 views (embed público, que subconta) | VERIFICADO |
| TikTok @batatalk.ai | 11 seguidores, 65 curtidas, 5 vídeos, **sem foto de perfil** | VERIFICADO |
| Pesquisa com usuários (`USER_RESEARCH.csv`, `SUPPORT_LOG.csv`) | vazias | VERIFICADO |
| Experimentos (`GROWTH_EXPERIMENTS.csv`) | 3, todos "planned" desde 01/10 | VERIFICADO |
| Commits na landing desde 01/09 | 43 de 157 (~8 versões) | VERIFICADO |
| Programa de afiliados | no ar, com 0 afiliados recrutados (a contagem mora no /admin) | Página e termos VERIFICADOS; contagem a confirmar |

### 1.2 O que estamos errando (do maior para o menor)

1. **Esperar o cliente chegar sozinho.** Não houve abordagem individual. Os apps estudados por Lenny Rachitsky conseguiram os primeiros usuários indo atrás deles, e nenhum usou mais de três estratégias. Paul Graham resume como "recrute à mão".
2. **Tempo no lugar errado.** Foram oito versões da landing e vídeos animados de horas. O polimento não converte quando não existe tráfego.
3. **Conta de marca sem rosto.** Contas de marca que ensinam ou vendem não crescem (nossa medição de 10-27 com 224 posts). O Duolingo só funciona com mascote porque já tinha milhões de usuários e um time de redatores. O Praktika cresceu com professores falando com a IA; o Comigo, com a fundadora em vídeo.
4. **Público genérico.** "Pratique inglês" não tem urgência. Os posts falam com todo mundo.
5. **Nenhum motivo para pagar hoje.** O plano grátis tem 1 conversa por dia e 15 lugares, não pede cartão nem tem prazo. Pelo RevenueCat 2026, freemium converte uns 2,1% em 35 dias, contra 10,7% de paywall com trial (*estimativa*, dados de app mobile). O Babbel largou o freemium.
6. **Nada para ver antes de comprar:** nenhum depoimento real e nenhum vídeo de pessoa real usando o app.
7. **Só cartão.** Cartão ainda lidera na compra digital recorrente (52% preferem, Opinion Box 2025), mas cerca de 60 milhões de brasileiros não têm cartão de crédito (*estimativa*).
8. **Cadastro pesado para a hora da vontade:** nome, e-mail, senha de 10+ caracteres e código de 6 dígitos, sem login com Google.
9. **Higiene de perfil:** TikTok sem foto, vídeos que ficaram em "Somente eu", bio sem promessa clara e postagem em rajadas.
10. **Planos escritos e não executados:** beta de 14 dias, 90 dias e Reels de lançamento. O gargalo é a execução, não o plano.
11. **Sem medição de funil por etapa no dia a dia.** Os dados existem no /admin, mas ninguém olha toda semana.
12. **O canal de afiliados está pronto e parado.**

### 1.3 O que estamos acertando (manter)

- **A ativação é ótima.** Um clique em "Começar grátis" já leva a uma conversa (o Sora no café), antes de qualquer cadastro. Em seguida a pessoa escolhe onde quer usar: viagem, trabalho ou dia a dia. Poucos concorrentes fazem isso. (VERIFICADO no funil local em 28/10.)
- **A dor está certa no hero:** "Pratique inglês numa entrevista de emprego".
- **Preço honesto e visível**, com 7 dias de garantia e cancelamento pela Stripe. O Reclame Aqui do setor está cheio de reclamações de cancelamento e cobrança surpresa (Brasas, cursos online). Isso é diferencial; vale dizer em voz alta.
- **O preço está na faixa do mercado:** Duolingo Super R$ 14,99, ELSA ~R$ 37, Speak ~R$ 39,90, Plus R$ 29,90 (*preços de terceiros, 2026*).
- **Infraestrutura pronta:** afiliados, cupons pelo /admin, analytics por etapa (`landing_view`, `paywall_open_*`, `checkout_click`) e origem por UTM.
- **Universo próprio** (Tato, as cidades): é um diferencial de marca para depois que houver distribuição.

### 1.4 O que os outros acertaram e erraram

| Quem | Acertou | Errou ou não serve para nós |
|---|---|---|
| **Duolingo** | Mascote com personalidade constante; parceria com contas de meme no Brasil (agência Jotacom); sequência e ligas (+17% de tempo de estudo); disciplina com notificações | Programa de indicação deu só +3% de novos usuários. Mascote sem rosto só funciona com base gigante. |
| **Praktika** | Criadores professores conversando com o avatar e errando de propósito; muito anúncio pago (~890 na Meta) | US$ 35,5 mi de investimento: não dá para copiar o volume |
| **Speak** | Motor de criadores e UGC ligado a anúncio; preço anual barato (US$ 99) | Mais de US$ 1 mi/mês em mídia (vaga de emprego, não verificado) |
| **Cal AI** | 50–70 criadores postando por dia, pagos por resultado; um vídeo de 7 milhões de views veio de criador pequeno no 3º mês; teto de pagamento = receita por mil views | Criadores de UFC "posts e grilos": público errado não converte, mesmo pagando caro |
| **Babbel** | Abandonou o freemium: só a 1ª aula é grátis | — |
| **Fluency, Mairo Vergara (modelo de lançamento)** | Rosto do professor como marca; conteúdo grátis primeiro; janela de compra; grupo de WhatsApp; parcelado e Pix | Preço escondido atrás de live; cobrança e cancelamento geram reclamação |
| **Nubank, Dropbox** | Boca a boca e indicação **depois** de o produto puxar | Indicação não cria demanda do zero |
| **Startups que fizeram R$ 0** (Indie Hackers) | — | 200 usuários ativos e R$ 0: usuário não é cliente. Construíram meses sem distribuição. |

---

## 2. Quem deve usar o BataTalk (ICP)

### 2.1 Segmentos, do mais quente ao mais frio

| # | Segmento | Gatilho com data | Por que paga | Onde está | Cena do app | Mensagem |
|---|---|---|---|---|---|---|
| 1 | **Profissional de tecnologia atrás de vaga gringa ou remota em dólar** | Entrevista marcada | O salário em dólar paga o app no 1º dia; travar na entrevista custa a vaga | LinkedIn, r/brdev (~310 mil, *terceiros*), TabNews, Discords (He4rt, Programadores BR), newsletter Tammy Indica | Entrevista (Workshire) | "Tem entrevista em inglês? Ensaia em voz alta antes." |
| 2 | **Viagem marcada** (Orlando, EUA, Europa, lua de mel) | Data do voo | Medo de passar vergonha na imigração e no hotel | Instagram de viagem, grupos de viagem, amigos | Imigração, check-in, hotel, café | "Sua viagem é em X semanas. Treina a imigração antes." |
| 3 | **Intercâmbio, au pair, mudança** (Canadá, Irlanda, EUA) | Data do embarque | Vai precisar se virar sozinho | Grupos de intercâmbio, r/ImmigrationCanada (~243 mil, *terceiros*) | Imigração, consulta médica, aluguel | "Antes de embarcar: ensaia as conversas do 1º mês." |
| 4 | **Trabalha com gringo** (reunião, cliente, call) | Reunião recorrente | Trava em reunião e perde espaço | LinkedIn, colegas | Entrevista e escritório | "Trava na call com gringo? Ensaia antes." |
| 5 | **Estudante que entende e não fala** (A2–B1, sem prazo) | Fraco | Vergonha de falar | TikTok e Instagram de dicas | Café, cidade | "Entende inglês mas trava na hora de falar?" |

**Comece pelo 1 e pelo 2.** São os que têm urgência e dinheiro, e as cenas do app já servem para eles.

### 2.2 Quem NÃO é público agora

- **Menores de 18:** os Termos exigem 18+.
- **Iniciante total (A0):** sofre na conversa e cancela.
- **Quem quer certificado, nota ou correção fonética detalhada:** o app não faz avaliação fonética formal (FAQ).
- **Quem quer aula com professor humano:** é outro produto, como Cambly ou Preply.

### 2.3 O trabalho que o cliente contrata (JTBD)

> "Quando eu tenho uma conversa importante em inglês chegando, quero ensaiar em voz alta num lugar sem julgamento, para chegar lá sem travar."

Objeções mais prováveis e respostas na seção 5.4.

---

## 3. Posicionamento e mensagem

**Frase central:** *O ensaio antes da conversa de verdade.*
Versão longa: *Você entende inglês, mas trava na hora de falar? No BataTalk você ensaia em voz alta a entrevista, a imigração e o check-in antes de viver de verdade. Travou? O Tato sopra o começo da frase.*

| Contra | Nosso argumento (honesto) |
|---|---|
| ChatGPT de voz | A cena vem pronta, sem escrever prompt. A ajuda vem aos poucos, sem entregar a resposta. O Tato explica em português o que soou estranho. O progresso fica numa trilha. |
| Duolingo | O Duolingo ensina palavras; aqui você **fala** numa situação. Pode usar os dois. |
| Professor, Cambly, Preply | Mais barato que uma aula por mês, sem horário e sem vergonha na frente de alguém. Bom para treinar entre aulas. |
| Praktika, Speak | Em português, com cenas do que brasileiro vive (imigração, entrevista), preço fixo em reais e cancelamento sem drama. |

**Nunca diga:** "fluente em X dias", "garantido", depoimento inventado, "últimas vagas" sem contador real, "professor nativo", "avaliação de pronúncia".

---

## 4. A oferta

### 4.0 A oferta de agora (sem cupom, decisão de 28/10)

- **Plus a R$ 29,90/mês ou R$ 287/ano**, com 7 dias de garantia e cancelamento em dois cliques pela Stripe.
- **Turma Fundadora** (as 60 primeiras pessoas pagantes):
  - linha direta comigo no WhatsApp;
  - voto no que entra no app (próxima cena, próxima cidade);
  - nome na parede de fundadores, se a pessoa quiser.
- **Anual para quem tem prazo longo:** R$ 287 dá R$ 23,92 por mês, 20% a menos.
- **O que vende é a cena, não o desconto:** "ensaia a tua entrevista de quinta hoje à noite".

### 4.1 Desconto de fundador (pronto no código, desligado)

Se quiser ligar depois:
- **Plus mensal por R$ 19,90 enquanto continuar assinando** (preço cheio R$ 29,90).
- Linha direta com o fundador no WhatsApp; os pedidos entram na fila do produto.
- 7 dias de garantia e cancelamento a qualquer hora pela Stripe, como já está nos Termos.
- **Escassez real:** o contador do site lê `max_redemptions − times_redeemed` da própria Stripe.

**No código (ramo `claude/growth-60-2026-10-28`, ainda não publicado):**
- O cartão do Plus, na landing e no paywall, mostra "Turma Fundadora · restam X de 60 vagas" e "~~R$ 29,90~~ R$ 19,90".
- O Checkout do Plus mensal aplica o desconto sozinho. Quem chega por afiliado continua com o cupom do afiliado.
- Esgotou: o site volta ao preço cheio sozinho.
- Liga com a variável `FOUNDER_PROMO_CODE=FUNDADOR` no Render. Vazia, a oferta fica desligada.

**Margem:** com uso típico sobra margem. No teto do Plus (900 turnos guiados + 300 falas livres), o custo estimado de IA chega perto de R$ 20 e empata. É aceitável para 60 pessoas. Não baixe para R$ 9,90: preço baixo gera tração falsa e é difícil de subir depois (marketingskills, *pricing*).

### 4.2 Depois da Turma Fundadora

- Volta para R$ 29,90 mensal ou R$ 287/ano (−20%).
- **Teste seguinte:** trial de 7 dias com cartão, ou trial reverso (Plus por 7 dias e depois cai para o Grátis) contra o modelo atual. É a maior alavanca da pesquisa; a reversão de trial tem relatos de +10 a 40% (*Elena Verna, não verificado*).
- **Pix:** a Stripe aceita Pix só como pagamento único; o Pix Automático não está disponível para empresa domiciliada no Brasil (VERIFICADO em docs.stripe.com). O caminho viável é vender o **anual (ou 3 meses) pago uma vez no Pix**, com acesso que expira. Isso pede código novo (acesso sem assinatura). Faça só se 3 ou mais pessoas disserem "não tenho cartão".

---

## 5. Como vender

### 5.1 O processo (venda 1:1 do fundador)

1. **Lista:** nome, segmento (seção 2), gatilho com data e canal. Use `company/operations/PIPELINE-CLIENTES.csv`.
2. **Abordagem individual**, nunca em grupo nem em lista de transmissão. Fale da situação da pessoa, não do app.
3. **Call de 15 minutos "faz comigo":** a pessoa abre o batatalk.com.br no celular dela e faz a cena do segmento. Você fica em silêncio, observa e anota onde travou.
4. **Pergunta-chave:** "Isso te ajudaria pra [entrevista/viagem]?"
5. **Fechamento na hora**, ainda na call: o Checkout já aplica o preço de fundador. Link solto vira "depois eu vejo".
6. **Follow-up** uma vez só, em 48 horas.
7. **Registro no mesmo dia:** onde travou, frase literal, comprou ou não e por quê.

**Conta esperada:** 30% respondem → 50% fazem a call → 15–25% compram. **200 abordagens dão uns 5–8 clientes** (*estimativa*; meça a sua).

### 5.2 Textos

Use do seu jeito; nada de copiar e colar robótico.

**A. Rede próxima (WhatsApp)**
> Oi, [nome]! Lembrei de você porque [você comentou da entrevista em inglês / da viagem pra X]. Eu construí um app pra treinar inglês **falando**: você conversa em voz alta com personagens numa entrevista, num aeroporto, num café, e quando trava aparece uma dica. Queria muito te ver usando 10 minutinhos numa call rápida. Teu feedback vale ouro pra mim. Topa?

**B. Conhecido distante (DM no Instagram ou LinkedIn)**
> Oi, [nome]! Vi que você [trabalha com TI / postou da viagem / está indo pro intercâmbio]. Sou o Gabriel e fiz o BataTalk, um lugar pra ensaiar conversa em inglês em voz alta antes da situação real (entrevista, imigração, hotel). Tô procurando as primeiras pessoas pra testar e me dizer o que falta. Posso te mandar o link?

**C. Follow-up (48 h, uma vez)**
> Sem pressa, [nome]! Se não for o momento, tranquilo. Só não queria deixar de te mostrar.

**D. Fechamento**
> Que bom que ajudou! O Plus custa R$ 29,90 por mês e abre as 14 cidades: dá pra ensaiar a entrevista quantas vezes quiser até quinta. Tô montando a Turma Fundadora: as 60 primeiras pessoas falam direto comigo e votam no que entra no app. Se em 7 dias não fizer sentido, devolvo o valor. Quer ativar agora? Te mostro onde clica.

**E. Post em grupo ou comunidade** (antes, leia as regras e pergunte ao admin)
> **Pra quem tem entrevista em inglês chegando:** eu travava no "tell me about yourself", então construí um simulador onde você responde em voz alta e, se der branco, recebe o começo da frase. É grátis pra testar, sem cartão. Queria a opinião honesta de quem está nessa: o que falta pra isso te ajudar de verdade? batatalk.com.br/?utm_source=grupo

**F. Professor ou criador (DM)**
> Oi, [nome]! Acompanho teus vídeos sobre [tema]. Sou o Gabriel, criei o BataTalk: teus alunos ensaiam conversa em voz alta entre uma aula e outra (entrevista, aeroporto, hotel). Não é "publi": é parceria. Você ganha **30% das mensalidades** de quem entrar pelo teu link e eu te dou o Pro de graça pra testar antes. Inscrição em batatalk.com.br/afiliados. Faz sentido conversar 10 min?

### 5.3 Stories e posts com rosto

1. Selfie: "Passei [X] meses construindo um app pra quem trava na hora de falar inglês. Hoje abro a Turma Fundadora."
2. Gravação de tela: a Priya pergunta na entrevista e a dica do Tato aparece.
3. "Tem entrevista ou viagem chegando? Responde EU que te mando o link. É grátis pra testar." Use caixa de pergunta ou enquete.

### 5.4 Objeções

| A pessoa diz | Você responde |
|---|---|
| "Uso o ChatGPT" | "Usa sim! A diferença: aqui a cena já está pronta (entrevista, imigração), a ajuda vem aos poucos e o Tato explica em português o que soou estranho. Testa a entrevista e me diz se sentiu diferença." |
| "Tá caro" | "R$ 29,90 é menos que uma aula avulsa de professor e dá pra treinar todo dia. No anual sai R$ 23,92 por mês. E você tem 7 dias pra pedir o dinheiro de volta." |
| "Depois eu vejo" | "Claro! Quando é a tua entrevista/viagem?" Ancore na data dela, e só cite as vagas se o número for real. |
| "Não tenho cartão" | Anote. Com 3 pedidos, o Pix anual vira prioridade (4.2). |
| "Tenho medo de cobrança automática" | "Cancela em dois cliques no portal da Stripe, e nos 7 primeiros dias devolvo tudo. Te mostro onde fica." |
| "Meu inglês é muito ruim" | Se for A0, seja honesto: "ainda não é pra você, começa pelo Duolingo e volta". Isso gera confiança. |

---

## 6. Como divulgar: canais em ordem

| Ordem | Canal | Começa | Custo | Meta |
|---|---|---|---|---|
| 1 | **Venda 1:1** (seção 5) | hoje | R$ 0 | 50 abordagens por dia útil |
| 2 | **Mini-lançamento "5 dias falando"** | inscrições 03/11, desafio 10–14/11 | R$ 0 | 100 inscritos → 10–15 clientes (*estimativa*) |
| 3 | **Professores e criadores afiliados** (já no ar) | esta semana | só comissão | 10 afiliados ativos em 3 semanas |
| 4 | **Comunidades** (TabNews, r/brdev, Discords) | esta semana | R$ 0 | 2 posts úteis por semana |
| 5 | **Conteúdo com rosto** (Reels e TikTok) | hoje | R$ 0 | 1 por dia |
| 6 | **UGC pago pequeno** | depois de 10 clientes | ~R$ 600–1.000/mês | custo por cliente < R$ 60 |
| 7 | **Anúncio Meta** (impulsionar o melhor post) | depois de 10 clientes e 3 depoimentos | R$ 20–40/dia, teto R$ 300 | custo por cliente |
| 8 | **Páginas de busca** ("como se preparar para entrevista em inglês") | mês 2 | R$ 0 | impressões |

### 6.1 Mini-lançamento: "5 dias falando inglês"

É o modelo que o mercado brasileiro de inglês usa, só que sem cronômetro falso.

- **Inscrição:** página simples ou formulário com nome, WhatsApp e objetivo (entrevista, viagem ou intercâmbio), com consentimento explícito para entrar no grupo.
- **Grupo de WhatsApp** com regras claras.
- **Cada dia:** uma cena no app (dia 1 entrevista, 2 imigração, 3 hotel, 4 café, 5 a cena que a pessoa escolher), mais uma live ou áudio de 10 minutos seu, mais o desafio "manda o áudio da tua melhor resposta".
- **Dia 5:** abre a Turma Fundadora para o grupo. Ganham destaque, com autorização, os melhores áudios e depoimentos **reais**.
- **Dia 6:** mensagem individual para quem participou e não comprou.
- **Medir:** inscritos → completaram 3 dias → compraram.

### 6.2 Professores e criadores (programa já pronto)

- **Página:** batatalk.com.br/afiliados. Aprovação no /admin → Afiliados, que gera o link `/r/CÓDIGO` e pode gerar um cupom do criador.
- **Proposta:** 30% por 3 meses (padrão atual). Para os 10 primeiros, considere 30% por 12 meses (o painel permite termos por afiliado).
- **Quem procurar:** criadores brasileiros de inglês e intercâmbio com 5 mil a 200 mil seguidores. Busque no TikTok e no Instagram por "inglês entrevista", "teacher", "intercâmbio", "vaga gringa" e anote seguidores e engajamento.
  - Ponto de partida verificado: @inglesdaluiza (TikTok) e Tiago Rocha (@eusoutiagorocha, Instagram).
  - Gigantes, para depois: @teacherelza (4,8 mi), Mairo Vergara.
- **Briefing:** gancho nos 2 primeiros segundos, a tela real do app aparecendo por mais de 3 segundos, a reação verdadeira do criador, legenda em português, "#publi" quando houver pagamento (regra do CONAR; confirme), um CTA só.

### 6.3 Comunidades com a dor certa

Leia as regras de cada uma antes de postar. Ajude primeiro, cite o app só quando fizer sentido.

| Lugar | Por quê |
|---|---|
| **TabNews** (posts "praticar conversação em inglês com outros devs", "ajuda na minha primeira entrevista que é em inglês") | Dev com dor de entrevista. Escreva um post útil ("como eu treinei o tell me about yourself"), não um anúncio. |
| **r/brdev** (~310 mil, *terceiros*) | Carreira e vaga gringa |
| **Discords:** He4rt Developers (~26 mil), Programadores BR | Canal de inglês e de vagas |
| **Newsletter Tammy Indica** (vagas remotas em dólar) | Proposta de parceria ou anúncio |
| **Grupos de intercâmbio e viagem** no Facebook | Procure "intercâmbio Canadá", "au pair", "brasileiros na Irlanda" e anote membros e regras |

**Frases reais de dor para usar em ganchos:**
- "Ajuda na minha primeira entrevista que por acaso é em inglês" (TabNews)
- "Não sei falar inglês mas trabalho pro exterior" (TabNews)
- "Quando eu comecei no trampo gringo eu não entendia NADA" (LinkedIn)

### 6.4 Instagram e TikTok

**Perfis (fazer hoje):**
- TikTok: colocar a foto (o Tato).
- Bio no Instagram: "Ensaie o inglês antes da vida real 🥔 Entrevista, imigração, hotel. Travou? O Tato sopra. 👇 Teste grátis".
- Bio no TikTok: "Ensaie inglês falando 🥔 entrevista · aeroporto · hotel". O link clicável no TikTok costuma exigir 1.000 seguidores ou conta comercial (*terceiros*); até lá, mande para o Instagram.
- Destaques: Como funciona · Entrevista · Viagem · Fundadores.
- Fixados: o seu vídeo de apresentação, a melhor demo e a Turma Fundadora.

**Sinais do Instagram (Mosseri, 2025):** tempo assistido, curtidas por alcance e **envios por alcance** (DM). Escreva para a pessoa mandar para o amigo que tem entrevista. Conteúdo original ganha de repost. Use **Trial Reels**, que testam com quem não segue, para os ganchos. Até ~5 hashtags.

**Formato base (15–30 s):**
- Seu rosto, a situação e o erro → a tela do app com a dica do Tato → a sua reação.
- Uma ideia por vídeo, legenda grande e um CTA: "manda pra quem tem entrevista".

**14 dias de pauta:**

| Dia | Vídeo |
|---|---|
| 1 | "Construí um app porque eu travava em inglês" (apresentação, rosto) |
| 2 | "Tell me about yourself: o erro que todo brasileiro comete" + resposta no app |
| 3 | POV: imigração nos EUA, "purpose of your visit?" (Trial Reel) |
| 4 | "I have 25 years" → "I'm 25" (erro clássico, Trial Reel) |
| 5 | Pedi café em inglês e a batata me corrigiu (demo real) |
| 6 | Carrossel: 5 frases de entrevista que salvam |
| 7 | Diário do fundador: semana 1, quantos clientes, o que aprendi |
| 8 | Check-in no hotel: "the room isn't ready" (Trial) |
| 9 | Responder um comentário real com vídeo |
| 10 | "Travou? Olha o que acontece" (mostrar a ajuda em degraus) |
| 11 | Carrossel: falsos amigos que te queimam na entrevista |
| 12 | Uma pessoa real usando o app (com autorização) |
| 13 | "Fala comigo em inglês no aeroporto" (série, parte 1) |
| 14 | Diário do fundador: semana 2 e chamada do desafio |

**Comentário → DM:** quando houver volume, ligue o ManyChat no plano grátis (25 contatos) com a palavra "ENTREVISTA" → DM com o link. Não peça "comente 5 vezes" (é tratado como isca de engajamento).

### 6.5 UGC pago (só depois dos 10 primeiros clientes)

- 3 criadores de 8 mil a 60 mil seguidores. Fixo de R$ 200 por pacote de 4 vídeos, mais R$ 4 por mil views verificadas, bônus com teto de R$ 200. Total ~R$ 1.000/mês para ~200 mil views (*estimativa* sobre tabelas de CPM de US$ 1–1,50 por mil).
- **Teto (regra da Cal AI):** nunca pague por mil views mais do que mil views rendem em receita. Meça 30 dias antes de subir.
- **Corte:** sem conversão em 2 semanas ou custo por cliente acima de R$ 60.

---

## 7. Produto: o que mudou e o que vem

### Feito neste ramo (testado, ainda não publicado)

1. **Turma Fundadora no site, no paywall e no Checkout** (4.1).
2. **Paywall da 1ª vitória:** depois da primeira conversa concluída no Grátis, aparece uma vez "Você falou. Agora é criar o hábito." com o Plus e um "Agora não" visível. Conta como `paywall_open_first_win` no /admin. Antes, o paywall só aparecia quando a pessoa batia num limite.

### Próximos (cada um com o seu ok)

| # | Mudança | Por quê | Esforço |
|---|---|---|---|
| 1 | **Login com Google** (Supabase → Auth → Google) | Tira senha e código do caminho na hora da vontade | Pequeno no código; o painel é com você |
| 2 | **E-mails D0, D1 e D3** (boas-vindas, "faltou terminar a 1ª conversa", oferta de fundador) | Recupera quem se cadastrou e sumiu | Médio |
| 3 | **Teste de trial de 7 dias ou trial reverso** | Maior alavanca de conversão da pesquisa | Médio |
| 4 | **Pix anual pago uma vez** | Para quem não tem cartão | Médio-grande |
| 5 | **Cartão "meu resultado" + link para o amigo** | Indicação depois que o produto já puxa | Médio |
| 6 | **WhatsApp com opt-in** para lembrete | 1.000 mensagens de serviço grátis por mês (Meta, *terceiros*) | Médio |

---

## 8. Números e rotina

### 8.1 Meta de trás para frente

60 ativos ≈ **75 vendas** (perda de 15–20% ao mês no começo). Por semana: 5 → 13 → 25 → 40 → 60.

**Funil a acompanhar** (/admin + placar):

abordagens → respostas → testes → cadastros → 1ª conversa concluída → paywall aberto → checkout clicado → **pago**

### 8.2 Rotina diária (3 h)

| Bloco | Tempo | Entrega |
|---|---|---|
| Abordagem 1:1 | 75 min | 50 mensagens novas + respostas |
| Calls "faz comigo" | 45 min | 2–3 calls, com pedido de compra em todas |
| Conteúdo | 40 min | 1 vídeo com rosto + 3 stories |
| Parcerias | 15 min | 3 DMs para criadores |
| Placar | 5 min | `PIPELINE-CLIENTES.csv` + linha do dia |

**Revisão todo domingo:** qual canal trouxe pagante? Dobre o melhor e corte o pior. Uma mudança de produto por semana, sempre no maior abandono.

### 8.3 Parar até 25 pagantes

- Nova versão da landing, cidade ou personagem.
- Vídeo que leva mais de 1 hora.
- Anúncio antes de ter 10 clientes e 3 depoimentos.
- Postar e esperar no lugar de abordar.

---

## 9. Riscos e regras

- **CDC art. 49:** 7 dias de arrependimento. Já está nos Termos e no checkout.
- **Publicidade de criador:** "#publi" ou "Publicidade" (CONAR; confirme o texto atual).
- **WhatsApp e LGPD:** consentimento explícito e registrado para grupo e lembretes.
- **Escassez só com contador real**, sem cronômetro falso.
- **Nada de depoimento, número de alunos ou resultado inventado.**

---

## 10. O que VOCÊ precisa fazer (em ordem)

**Hoje**
1. **Publicar o código** (o push direto para produção foi bloqueado para mim):
   - abrir https://github.com/Gabriel-Luis-Pacheco/BataTalk/compare/feat/landing-onboarding-v2...claude/growth-60-2026-10-28;
   - criar o PR e fazer o merge;
   - no Render (`batatalk-production`), clicar em **Manual Deploy**.

   Sem cupom, a oferta de fundador fica desligada. O que entra no ar é o paywall da 1ª vitória e as origens "desafio" e "comunidade" no /admin.
2. Colocar a foto de perfil no TikTok e trocar as bios ([KIT-CONTEUDO-14-DIAS.md](KIT-CONTEUDO-14-DIAS.md)).
3. Cancelar a sua assinatura de teste (`sub_1UUywP…`), se era só teste.
4. Lista de 40 nomes + 40 mensagens (5.1, textos A e B) + 3 stories (5.3).
5. Gravar o vídeo do dia 1 do kit e postar o carrossel em `carrosseis/entrevista-5-frases-*.png`.

**Quando quiser ligar o desconto de fundador:** criar o cupom em /admin → Cupons:
- código `FUNDADOR`;
- valor fixo R$ 10;
- duração "Recorrente";
- máximo de 60 usos;
- desmarcar o Pro.

Depois, no Render: `FOUNDER_PROMO_CODE=FUNDADOR`.

**Esta semana**
5. 50 abordagens por dia útil, calls e fechamento na call.
6. 10 DMs para professores e criadores com o link de /afiliados.
7. 2 posts úteis em comunidades (TabNews, r/brdev).
8. Abrir as inscrições do desafio "5 dias falando" em 03/11. Kit completo em [DESAFIO-5-DIAS.md](DESAFIO-5-DIAS.md).
9. Ligar o login com Google no Supabase (eu faço o código).

**Domingo:** revisão com o placar.

---

## Fontes

- Lenny Rachitsky, primeiros 1.000 usuários de apps de consumo: https://www.lennysnewsletter.com/p/how-the-biggest-consumer-apps-got
- Lenny Rachitsky, Duolingo: https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth
- Paul Graham, "Do things that don't scale": https://paulgraham.com/ds.html
- RevenueCat, benchmarks 2026: https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026
- RevenueCat Sub Club, Cal AI e criadores: https://www.revenuecat.com/blog/growth/jake-castillo-cal-ai-sub-club-podcast-2026
- Corey Haines, marketingskills (launch, paywalls, referrals, pricing, onboarding, social, community, churn): https://github.com/coreyhaines31/marketingskills
- Outros repositórios de skills: alirezarezvani/claude-skills, BrianRWagner/ai-marketing-claude-code-skills, sidchaudhary/gtm-skills, manojbajaj95/claude-gtm-plugin (GitHub)
- Stripe Pix e Pix Automático: https://docs.stripe.com/payments/pix · https://docs.stripe.com/payments/pix/pix-automatico
- Duolingo no Brasil (Jotacom, contas de meme): https://grandesnomesdapropaganda.com.br/?p=116467 · https://www.meioemensagem.com.br/marketing/duolingo-redes-sociais
- Praktika (US$ 35,5 mi; ~US$ 20 mi de receita): https://techcrunch.com/2024/05/22/praktika-raises-35-5m-to-use-ai-avatars-to-make-learning-languages-feel-more-natural
- Speak: https://techcrunch.com/2024/12/10/openai-backed-speak-raises-78m-at-1b-valuation-to-help-users-learn-languages-by-talking-out-loud
- Preços no Brasil: Duolingo (https://fastcompanybrasil.com/news/duolingo-lanca-recursos-de-ia-em-plano-max-veja-quanto-custa-no-brasil/), Speak (https://speakshark.com/blog/speak-app-price-brazil-2026), ELSA (https://speakshark.com/blog/elsa-speak-price-brazil-2026)
- Pagamento no Brasil (Opinion Box 2025, Visa Conecta 2026): https://mercadoeconsumo.com.br/26/02/2026/meios-de-pagamento/pix-rivaliza-com-cartao-de-credito-em-preferencia-no-e-commerce/
- Reclame Aqui (cancelamento de cursos de inglês): https://www.reclameaqui.com.br/brasas-english-course/cobranca-indevida-apos-cancelamento-de-curso-ha-4-anos_x4KtLmL6BW9Q_NgZ/
- Instagram e Mosseri, sinais e Trial Reels: https://9to5mac.com/2024/12/10/instagrams-new-trial-reels-feature-lets-creators-test-content-with-non-followers
- UGC e CPM: https://viral.app/ugc-rates · https://docs.whop.com/manage-your-business/growth-marketing/content-rewards
- Lugares com dor de entrevista: https://www.tabnews.com.br/JVMC/ajuda-na-minha-primeira-entrevista-que-por-acaso-e-em-ingles · https://www.tabnews.com.br/whallas/nao-sei-falar-ingles-mas-trabalho-pro-exterior
- Criadores: https://www.cnnbrasil.com.br/educacao/6-professores-no-tiktok-que-ensinam-com-bom-humor/ · https://querobolsa.com.br/revista/quem-e-teacher-tiago-rocha
- Post-mortems: https://www.indiehackers.com/post/40-days-after-launch-200-daily-active-users-but-0-revenue-2346836236
