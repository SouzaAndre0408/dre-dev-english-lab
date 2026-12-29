# English Lab · Especificação v2

> Plataforma de estudo de inglês profissional, com foco em speaking.
> Interface em português do Brasil; conteúdo de estudo em inglês.
> App **separado** do DRE.dev Training Fluig, feito **somente com ferramentas gratuitas**.

---

## 0. O que mudou da v1.2 para a v2

| Tema | v1.2 | v2 |
|---|---|---|
| Stack | Next.js, Supabase, Vercel AI SDK, OpenAI Realtime | React, Vite e GitHub Pages, sem backend |
| Custo | OpenAI paga por uso | Nenhum serviço pago e nenhum cartão |
| Conversa por voz | Tempo real | Por turnos: falar, transcrever, responder, ouvir |
| Login e banco | Supabase Auth e PostgreSQL | Sem login; progresso no navegador, com backup |
| Celular | Versão mobile própria, com barra inferior e wireframes separados | **Um único layout responsivo** |
| Gravação de voz | Fase 2 | Já no MVP |
| Módulos | "21 módulos", sem lista | Os 21 módulos listados |
| Dias de estudo | Indefinidos | Os 72 dias do ciclo definidos |
| Conteúdo | Exemplos soltos | Diagnóstico, rubrica, erros comuns e Semana 1 |

---

## 1. Instruções para quem for implementar

1. Este é um projeto novo, em repositório próprio. Não altere o repositório do Training Fluig.
2. Use apenas a stack da seção 9. Não adicione serviço pago, que peça cartão ou que exija servidor próprio.
3. O app precisa funcionar **sem IA**. A IA é um extra opcional.
4. Não crie botões decorativos nem funcionalidades falsas. O que não estiver pronto fica oculto ou marcado como **Em desenvolvimento**.
5. Não invente métricas de pronúncia, fluência ou nível.
6. Não prometa fluência. O ciclo de 12 semanas é um período intensivo de prática.
7. Antes de usar um plano gratuito de terceiro, confira os limites e termos vigentes.
8. Ao terminar cada fase, informe o que foi feito, como executar, o que foi testado e o que falta.

---

## 2. Visão do produto

**Promessa:** aprenda expressões úteis, escute como são usadas, fale em voz alta, aplique em situações de trabalho e acompanhe sua evolução.

**Perfil inicial do estudante**

- Nível declarado intermediário (B1–B2 é só hipótese de partida).
- Maior dificuldade: speaking. Trava ou demora para formular respostas.
- Objetivo: usar inglês em reuniões, explicar tarefas e problemas, apresentar projetos e fazer entrevistas.
- Rotina: 60 minutos por dia, 6 dias por semana.

**Princípios pedagógicos**

1. Falar inglês em todas as sessões.
2. Ensinar *chunks* (expressões reutilizáveis), não listas de palavras.
3. Tentar antes de ver a resposta.
4. Revisão espaçada.
5. Gramática dentro de situações reais.
6. Repetir depois do feedback.
7. Medir o que dá para observar; pontos e sequência de dias não são fluência.
8. Faltar um dia não gera punição.

**Ciclo de feedback:** tentar → receber feedback → entender o motivo → repetir → salvar para revisão.

---

## 3. Funcionalidades

| Área | O que faz |
|---|---|
| **Dashboard** | Sessão de hoje, próxima aula, revisões pendentes, atividade da semana e um botão principal: **Começar** ou **Continuar** |
| **Trilha** | 3 fases, 12 semanas, 21 módulos e 72 dias, com o estado de cada um |
| **Sessão diária** | Cinco blocos, com cronômetro opcional, pausa e retomada |
| **Speaking Lab** | Cenário, gravação, reprodução, transcrição, feedback e nova tentativa |
| **Listening Lab** | Primeira escuta sem texto, perguntas, transcrição e shadowing |
| **Chunk Master** | Expressões com recuperação ativa e frase própria |
| **Writing Lab** | Mensagens, atualizações, e-mails e descrição de bug |
| **Meus erros** | Frase original, correção, explicação, categoria e próxima revisão |
| **Revisão** | Fila do dia com chunks e erros |
| **Projetos** | Três entregas avaliativas |
| **Progresso** | Atividade realizada, separada de avaliação de habilidade |
| **Configurações** | Tema, inglês americano ou britânico, voz, microfone, chave de IA, backup e limpeza |

### 3.1 Sessão diária

| Bloco | Tempo | Etapas da aula (seção 4) |
|---|---:|---|
| Chunks + Active Recall | 10 min | 1 a 3 |
| Listening + Shadowing | 15 min | 4 e 5 |
| Speaking + Roleplay | 20 min | 8 a 10 |
| Grammar / Writing in Context | 10 min | 6 e 7 |
| Correção + Review | 5 min | 11 |

- Pode concluir um bloco sem usar o cronômetro.
- Há uma sessão reduzida (20 min: chunks, speaking e revisão), que não conta como meta de 60 minutos.
- Concluir o mesmo bloco duas vezes não soma progresso duas vezes.

### 3.2 Revisão espaçada

Intervalos: no mesmo dia e depois em 1, 3, 7 e 14 dias.

- **Acertei:** avança um estágio.
- **Acertei com dificuldade:** repete o mesmo intervalo.
- **Errei:** vê a explicação e volta ao primeiro intervalo.

São regras simples. A interface não deve chamá-las de algoritmo inteligente.

---

## 4. Modelo de aula

1. **Lesson Goal:** o que você vai conseguir fazer.
2. **Warm-up:** uma pergunta curta.
3. **Useful Chunks:** 5 a 8 expressões.
4. **Vocabulary in Context.**
5. **Listening:** diálogo curto com perguntas.
6. **Language Focus:** gramática ou pronúncia, em poucas linhas.
7. **Guided Practice:** exercício com apoio.
8. **Speaking Challenge:** resposta oral sem roteiro completo.
9. **Feedback.**
10. **Retry.**
11. **Review Items:** o que vai para a revisão.

---

## 5. Currículo: 12 semanas, 72 dias

**Estrutura de toda semana**

- **Dias 1 a 4:** uma aula nova por dia (48 aulas no ciclo).
- **Dia 5:** roleplay da semana e revisão acumulada, sem chunks novos.
- **Dia 6:** avaliação semanal (fala curta, listening, recall, escrita breve e resumo dos erros). Nas semanas 4, 8 e 12, é o dia do projeto.

### Fase 1 — Speak with Confidence

| Sem. | Tema | Dia 1 | Dia 2 | Dia 3 | Dia 4 |
|---|---|---|---|---|---|
| 1 | Introducing Yourself | Saying who you are | Your role and area | Your experience | Meeting a colleague |
| 2 | Your Career | Past jobs | Responsibilities | Projects and technologies | What changed over time |
| 3 | Daily Routine | A normal day | Current work | Priorities | How often and when |
| 4 | Questions | Asking for repetition | Asking for clarification | Confirming understanding | Keeping a conversation going |

**Gramática:** present simple, verb to be, past simple, present perfect, present continuous, advérbios de frequência, perguntas e auxiliares.

### Fase 2 — Professional Communication

| Sem. | Tema | Dia 1 | Dia 2 | Dia 3 | Dia 4 |
|---|---|---|---|---|---|
| 5 | Daily Meetings | Yesterday | Today | Blockers | The full daily |
| 6 | Tasks and Progress | What is done | What is in progress | Deadlines and dependencies | Next steps |
| 7 | Problems and Solutions | Describing a failure | Possible causes | Proposing a solution | Following up |
| 8 | Feedback and Emails | Giving feedback | Receiving and disagreeing | Chat messages | Short e-mails |

**Gramática:** going to, will, present perfect, first conditional, modais de possibilidade e de educação, conectores.

### Fase 3 — Technical & Career English

| Sem. | Tema | Dia 1 | Dia 2 | Dia 3 | Dia 4 |
|---|---|---|---|---|---|
| 9 | Developer Vocabulary | Interface and backend | APIs and data | Testing and deploy | What a feature does |
| 10 | Code Review | Reading a log | Explaining a bug | Asking for a review | Discussing alternatives |
| 11 | Technical Interviews | Your experience | A hard problem | Behavioral questions | Technical decisions |
| 12 | Project Presentation | Context and problem | Solution and stack | Results | Questions from the audience |

**Gramática:** voz passiva, modais, causa e consequência, narrativa no passado.

Um diferencial opcional: usar nas semanas 7, 9 e 10 situações de Fluig (dataset, processo, integração), sempre com dados fictícios.

### 5.1 Os 21 módulos

`S3-D2` significa semana 3, dia 2.

| Fase | Módulo | Aulas |
|---|---|---|
| 1 | M01 First introductions | S1-D1, S1-D2 |
| 1 | M02 Experience and people | S1-D3, S1-D4 |
| 1 | M03 Career history | S2-D1, S2-D2 |
| 1 | M04 Projects and change | S2-D3, S2-D4 |
| 1 | M05 Routine and current work | S3-D1, S3-D2 |
| 1 | M06 Priorities and frequency | S3-D3, S3-D4 |
| 1 | M07 Questions and conversation | S4-D1 a S4-D4 |
| 2 | M08 Daily meeting basics | S5-D1, S5-D2 |
| 2 | M09 Blockers and full daily | S5-D3, S5-D4 |
| 2 | M10 Progress | S6-D1, S6-D2 |
| 2 | M11 Planning | S6-D3, S6-D4 |
| 2 | M12 Problems and solutions | S7-D1 a S7-D4 |
| 2 | M13 Feedback | S8-D1, S8-D2 |
| 2 | M14 Written communication | S8-D3, S8-D4 |
| 3 | M15 System vocabulary | S9-D1, S9-D2 |
| 3 | M16 Quality and features | S9-D3, S9-D4 |
| 3 | M17 Troubleshooting | S10-D1, S10-D2 |
| 3 | M18 Code review | S10-D3, S10-D4 |
| 3 | M19 Interviews | S11-D1 a S11-D4 |
| 3 | M20 Presentation structure | S12-D1, S12-D2 |
| 3 | M21 Results and questions | S12-D3, S12-D4 |

### 5.2 Projetos

| Projeto | Quando | Entrega |
|---|---|---|
| 01 — My Professional Introduction | S4-D6 | Fala de cerca de 3 minutos, sem ler roteiro, e uma pergunta complementar |
| 02 — A Week at Work | S8-D6 | Daily, atualização, impedimento, pedido de esclarecimento, mensagem e feedback |
| 03 — Interview and Project Demo | S12-D6 | Apresentação de projeto e entrevista simulada |

---

## 6. Diagnóstico inicial

Cada habilidade é registrada separadamente. Nada de nível CEFR único. Pode ser feito em mais de uma sessão. A reavaliação da semana 12 usa tarefas equivalentes, com outro texto.

### 6.1 Speaking (gravar, até 2 minutos cada)

1. `Tell me about yourself and what you do.`
2. `Describe a problem you solved recently at work.`
3. `You didn't understand a request. What do you say?`

A gravação fica guardada para comparar com a da semana 12. Avaliar pela rubrica da seção 7.

### 6.2 Listening

Áudio (duas vozes, sem mostrar o texto):

> **Ana:** Hi, Mark. How's the report screen going?
> **Mark:** Almost done. The layout is ready, but the export button still fails.
> **Ana:** Do you know why?
> **Mark:** I think the server takes too long to answer. I'll check the logs this afternoon.
> **Ana:** OK. Can we show it to the client on Friday?
> **Mark:** Friday is tight. Monday would be safer.

| Pergunta | Opções | Resposta |
|---|---|---|
| What is Mark working on? | a) A login page · b) A report screen · c) A database | b |
| What is not working? | a) The export button · b) The layout · c) The search | a |
| What will Mark do this afternoon? | a) Call the client · b) Check the logs · c) Rewrite the screen | b |
| Which day does Mark prefer for the demo? | a) Friday · b) Today · c) Monday | c |

### 6.3 Reading

> Hi team, the deploy planned for Tuesday was moved to Thursday. We found an error in the payment form: some users could submit it twice. The fix is ready, but it still needs testing. Please don't merge new features until the test is finished. If you have an urgent change, talk to me first.

| Pergunta | Resposta esperada |
|---|---|
| When is the new deploy date? | Thursday |
| What was the error? | Some users could submit the payment form twice |
| Is the fix already tested? | No |
| What should you do with an urgent change? | Talk to the author of the message first |

### 6.4 Grammar e Vocabulary

| # | Frase | Resposta |
|---|---|---|
| 1 | I ___ (work) as a developer. | work |
| 2 | Right now I ___ (fix) a bug. | am fixing |
| 3 | Yesterday I ___ (send) the file. | sent |
| 4 | I ___ (work) here since 2024. | have worked / have been working |
| 5 | If the test fails, we ___ (not deploy). | won't deploy |
| 6 | Could you ___ that? (dizer de novo) | repeat |
| 7 | The issue ___ (find) by the QA team yesterday. | was found |
| 8 | I'm responsible ___ the integration. | for |
| 9 | It depends ___ the server. | on |
| 10 | We need to meet the ___. (prazo) | deadline |

### 6.5 Writing

`Write a short message to your team: you will be one day late with a task. Explain why and give a new date.`

Conferir: diz qual é a tarefa, o motivo, a nova data, usa tom profissional e é compreensível.

---

## 7. Rubrica de speaking

| Dimensão | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **Task completion** | Não responde | Responde uma parte pequena | Responde o principal | Responde tudo | Responde tudo e acrescenta detalhe útil |
| **Clarity** | Não dá para entender | Entende-se com muito esforço | Ideia compreensível, pouco organizada | Clara e organizada | Clara, organizada e direta |
| **Grammar** | Erros impedem o sentido | Erros frequentes atrapalham | Erros frequentes, sentido mantido | Poucos erros | Estruturas variadas, erros raros |
| **Vocabulary** | Palavras soltas | Muito limitado, recorre ao português | Suficiente, com repetições | Adequado ao contexto | Preciso e variado |
| **Fluency** | Não consegue formar frases | Pausas longas em quase toda frase | Pausas que às vezes atrapalham | Pausas que não atrapalham | Ritmo natural e autocorreção tranquila |
| **Interaction** | Não reage | Só responde com ajuda | Responde perguntas diretas | Responde e faz perguntas | Sustenta e conduz a conversa |

No MVP, a rubrica é **autoavaliação** ouvindo a própria gravação, e a interface precisa dizer isso. Pronúncia não recebe nota.

---

## 8. Erros comuns de brasileiros

Base inicial para explicações e exercícios.

| Evite | Prefira | Por quê |
|---|---|---|
| I have 30 years | I am 30 (years old) | Idade usa *to be* |
| I am agree | I agree | *Agree* já é verbo |
| I work here since 2024 | I have worked here since 2024 | Começou no passado e continua |
| I have 5 years that I work with it | I have been working with it for 5 years | Duração com *for* |
| People is | People are | *People* é plural |
| Explain me | Explain to me | *Explain* pede *to* |
| It depends of | It depends on | Preposição fixa |
| Discuss about the task | Discuss the task | *Discuss* não usa *about* |
| Make a question | Ask a question | Colocação natural |
| I'm with a doubt | I have a question | *Doubt* indica desconfiança |
| Actually (no sentido de "atualmente") | Currently | *Actually* significa "na verdade" |
| Pretend (no sentido de "pretender") | Intend / plan to | *Pretend* é "fingir" |
| Informations | Information | Incontável |
| Feedbacks | Feedback | Incontável |
| I didn't knew | I didn't know | Depois de *did*, verbo na forma base |
| How it works? | How does it work? | Pergunta pede auxiliar |
| I will can | I will be able to | Não se juntam dois modais |
| Since two days | For two days | *Since* marca o início; *for*, a duração |
| I'm working in this task | I'm working on this task | *Work on* uma tarefa |
| Until Friday (prazo de entrega) | By Friday | *By* é prazo; *until* é continuidade |

Variantes válidas do inglês não são erro. Quando houver duas formas naturais, explique a diferença.

---

## 9. Stack e arquitetura (tudo gratuito)

| Parte | Tecnologia | Observação |
|---|---|---|
| App | React, TypeScript e Vite | Gera um site estático |
| Estilo | Tailwind CSS | Um layout responsivo |
| Rotas | React Router com rotas em *hash* | Funciona no GitHub Pages sem configuração de servidor |
| Progresso | IndexedDB (com Dexie) | Sem login; backup em JSON |
| Gravação | MediaRecorder | Exige HTTPS ou localhost |
| Voz do MVP | `speechSynthesis` do navegador | A qualidade varia por aparelho |
| Áudios fixos (depois) | Gerados com Kokoro e versionados no repositório | Conferir a licença do modelo e das vozes |
| Transcrição | `SpeechRecognition` do navegador | Suporte varia; sempre permitir digitar |
| IA (opcional) | API gratuita do Gemini ou do Groq, com a chave do próprio usuário | Ver seção 9.2 |
| Testes | Vitest e Playwright | |
| Hospedagem | GitHub Pages, publicado por GitHub Actions | Repositório público |

Sem backend, banco de dados, autenticação ou serviço pago.

### 9.1 Voz e privacidade

- O reconhecimento de voz do navegador pode enviar o áudio a um servidor do fabricante. Use o processamento no aparelho quando o navegador oferecer; caso contrário, avise antes e peça consentimento.
- Pedir o microfone somente quando o usuário iniciar uma atividade.
- Gravações ficam no navegador, com opção de excluir. O backup não inclui áudio por padrão.
- Comparar transcrição com a frase-alvo mostra quais palavras foram reconhecidas. Isso **não** é nota de pronúncia.

### 9.2 IA opcional

- A chave é informada pelo usuário em Configurações. Nunca vai para o código, o repositório ou o backup.
- Guardar a chave só durante a sessão, por padrão; salvar no navegador apenas se o usuário marcar.
- Sites de GitHub Pages da mesma conta compartilham a mesma origem. Uma chave salva pode ser lida por outra página publicada nessa conta. Informe isso na tela.
- Não carregar scripts de terceiros.
- No plano gratuito, o que é enviado pode ser usado pelo fornecedor para melhorar os produtos. Avisar para não digitar dados pessoais, de empresa ou de cliente.
- Conferir os limites vigentes. Se a IA falhar ou o limite acabar, o exercício continua sem ela.
- Isolar o fornecedor atrás de uma interface, para trocar sem mexer nas telas.
- Pedir resposta em JSON e validar antes de salvar.

**Sem IA**, o feedback é: resposta-modelo exibida depois da tentativa, checklist do que a resposta deveria conter, lista de erros comuns e autoavaliação pela rubrica.

---

## 10. Interface

### 10.1 Um único layout responsivo

Não há versão mobile separada, barra inferior, wireframes próprios de celular nem app instalável. O mesmo layout se adapta à largura:

- **Telas largas:** menu lateral fixo e conteúdo em até duas colunas.
- **Telas estreitas:** o menu lateral abre por um botão no topo e o conteúdo fica em uma coluna.
- Sem rolagem horizontal; tabelas largas rolam dentro do próprio bloco.
- Conferir em 1440, 1024, 768 e 390 px.

```text
┌──────────────┬───────────────────────────────────────────┐
│ English Lab  │ Título da página                  Tema    │
│              ├───────────────────────────────────────────┤
│ Dashboard    │ SESSÃO DE HOJE                 0 / 60 min │
│ Trilha       │ [barra de progresso]                      │
│ Sessão       │ [ Começar sessão ]                        │
│ Speaking     │                                           │
│ Listening    │ Próxima aula          Desafio de speaking │
│ Writing      │ Chunks para revisar   Atividade da semana │
│ Chunks       │                                           │
│ Revisão      │ Atividade recente                         │
│ Projetos     │                                           │
│ Progresso    │                                           │
│ Configurações│                                           │
└──────────────┴───────────────────────────────────────────┘
```

### 10.2 Visual

Identidade própria, da família DRE.dev, sem copiar o Training Fluig.

| Token | Claro | Escuro |
|---|---|---|
| background | `#F8FAFC` | `#0B1220` |
| surface | `#FFFFFF` | `#111C2E` |
| text-primary | `#0F172A` | `#F8FAFC` |
| text-secondary | `#475569` | `#B6C2D2` |
| border | `#E2E8F0` | `#29384D` |
| primary | `#0F766E` | `#2DD4BF` |
| success | `#15803D` | `#4ADE80` |
| warning | `#B45309` | `#FBBF24` |
| danger | `#B91C1C` | `#F87171` |

- Uma ação principal por tela.
- Cor nunca é o único sinal de estado.
- HTML semântico, navegação por teclado, foco visível, labels, contraste AA e respeito a `prefers-reduced-motion`.

### 10.3 Estados obrigatórios

Vazio, carregando, sucesso, erro, sem conexão, microfone negado, voz ou transcrição indisponível, IA indisponível, em andamento e concluído. Conta nova mostra convite ao diagnóstico, nunca gráficos com números fictícios.

---

## 11. Entregas

### Fase 0 — Base
Projeto Vite, layout responsivo, temas, rotas, armazenamento com backup e publicação automática.

### Fase 1 — MVP sem IA
Dashboard, trilha, sessão diária, Semana 1 completa (seção 13), Chunk Master, revisão, meus erros, gravação e reprodução, listening com voz do navegador, diagnóstico e configurações.

### Fase 2 — Voz e conteúdo
Transcrição, shadowing, roleplays guiados, áudios fixos, semanas 2 a 4 e Projeto 1.

### Fase 3 — IA opcional
Tutor por turnos, perguntas de continuação, correção estruturada e registro automático de erros sugeridos, sempre confirmados pelo estudante.

### Fase 4 — Ciclo completo
Semanas 5 a 12, projetos 2 e 3, reavaliação e comparação entre as gravações do início e do fim.

**Regra entre fases:** usar o MVP por uma semana antes de começar a Fase 2.

---

## 12. Critérios de aceite do MVP

- [ ] Abre pelo link publicado, sem erros no console.
- [ ] Funciona de 390 a 1440 px sem rolagem horizontal.
- [ ] Tema claro e escuro funcionam e persistem.
- [ ] Mostra as 3 fases, 12 semanas e 21 módulos, com o que não está pronto identificado.
- [ ] Inicia, pausa, retoma e conclui a sessão diária sem duplicar progresso.
- [ ] O progresso continua depois de recarregar a página.
- [ ] Exporta e importa o backup; arquivo inválido não quebra o app.
- [ ] Grava, reproduz e exclui áudio; com microfone negado, permite responder digitando.
- [ ] Chunks só mostram a resposta depois da tentativa ou a pedido.
- [ ] As revisões aparecem nas datas previstas.
- [ ] Funciona sem chave de IA.
- [ ] Nenhum botão sem ação e nenhum dado fictício misturado ao real.
- [ ] Navegação por teclado verificada.

---

## 13. Conteúdo da Semana 1 — Introducing Yourself

Todos os nomes e empresas são fictícios.

### 13.1 Dia 1 — Saying who you are

**Goal:** apresentar-se em 30 segundos. **Warm-up:** `What's your name, and where are you from?`

| Chunk | Sentido | Exemplo |
|---|---|---|
| My name is..., but you can call me... | Meu nome é..., mas pode me chamar de... | My name is Ricardo, but you can call me Rick. |
| I'm from... | Sou de... | I'm from Brazil. |
| I'm based in... | Moro / trabalho em... | I'm based in São Paulo. |
| I work as a... | Trabalho como... | I work as a software developer. |
| I work at... | Trabalho na... | I work at a consulting company. |
| Nice to meet you. | Prazer em conhecer. | Nice to meet you, Julia. |
| Let me introduce myself. | Deixe eu me apresentar. | Hi all, let me introduce myself. |
| In my free time, I... | No tempo livre, eu... | In my free time, I make videos. |

**Listening**

> Hi, everyone. Let me introduce myself. My name is Carla, I'm based in Recife, and I work as a developer at a small software company. In my free time, I play volleyball. Nice to meet you all.

1. Where is Carla based? → Recife.
2. What does she do? → She's a developer.
3. What does she do in her free time? → She plays volleyball.

**Language focus:** `I am` → `I'm`. Com profissão, use artigo: `I work as a developer`.

**Practice:** complete `I'm ___ Brazil. I work ___ a developer ___ a consulting company.` → from, as, at.

**Speaking:** apresente-se em 30 segundos, sem ler.

### 13.2 Dia 2 — Your role and area

**Goal:** explicar sua função. **Warm-up:** `What do you do?`

| Chunk | Sentido | Exemplo |
|---|---|---|
| I'm responsible for... | Sou responsável por... | I'm responsible for the integrations. |
| My main responsibilities are... | Minhas principais responsabilidades são... | My main responsibilities are building forms and fixing bugs. |
| I work with... | Trabalho com... | I work with web applications. |
| I'm part of the ... team. | Faço parte do time de... | I'm part of the support team. |
| I mostly... | Na maior parte do tempo, eu... | I mostly write JavaScript. |
| I help ... to ... | Ajudo ... a ... | I help clients to automate processes. |
| I report to... | Respondo a... | I report to the project manager. |
| Basically, my job is to... | Basicamente, meu trabalho é... | Basically, my job is to solve problems. |

**Listening**

> **Sam:** So, what do you do here?
> **Lia:** I'm part of the integration team. I'm responsible for connecting our system to the client's system.
> **Sam:** Do you also build screens?
> **Lia:** Sometimes, but I mostly work with APIs.

1. Which team is Lia on? → The integration team.
2. Does she build screens? → Sometimes.
3. What does she mostly work with? → APIs.

**Language focus:** depois de preposição, verbo com *-ing*: `responsible for building`.

**Practice:** `I'm responsible for ___ (test) the forms.` → testing.

**Speaking:** `Tell me about your role.` Use três chunks.

### 13.3 Dia 3 — Your experience

**Goal:** dizer há quanto tempo faz algo. **Warm-up:** `How long have you been working in tech?`

| Chunk | Sentido | Exemplo |
|---|---|---|
| I've been working with... for... | Trabalho com... há... | I've been working with JavaScript for three years. |
| I've been a ... since... | Sou ... desde... | I've been a developer since 2022. |
| I have experience with... | Tenho experiência com... | I have experience with databases. |
| I started as a... | Comecei como... | I started as a support analyst. |
| Before that, I... | Antes disso, eu... | Before that, I worked in a store. |
| I've worked on... | Já trabalhei em... | I've worked on several web projects. |
| I'm familiar with... | Conheço... | I'm familiar with Git. |
| I'm still learning... | Ainda estou aprendendo... | I'm still learning TypeScript. |

**Listening**

> I started as a support analyst in 2021. Before that, I studied business. I've been a developer since 2023, and I've worked on three web projects. I'm familiar with React, but I'm still learning TypeScript.

1. What was the first job? → Support analyst.
2. Since when is the speaker a developer? → 2023.
3. What is the speaker still learning? → TypeScript.

**Language focus:** `for` + duração, `since` + início. Para o que continua até hoje, use present perfect.

**Practice:** `I've been working here ___ 2024, so ___ about two years.` → since, for.

**Speaking:** conte sua trajetória em 1 minuto.

### 13.4 Dia 4 — Meeting a colleague

**Goal:** conversar com um colega novo. **Warm-up:** `What question would you ask a new teammate?`

| Chunk | Sentido | Exemplo |
|---|---|---|
| How long have you been here? | Há quanto tempo você está aqui? | How long have you been here? |
| What are you working on? | No que você está trabalhando? | What are you working on these days? |
| Which team are you on? | Em qual time você está? | Which team are you on? |
| How do you like it so far? | O que está achando? | How do you like it so far? |
| That sounds interesting. | Parece interessante. | That sounds interesting. |
| What about you? | E você? | I'm on the web team. What about you? |
| I've heard about... | Já ouvi falar de... | I've heard about that project. |
| Let me know if you need anything. | Avise se precisar de algo. | Let me know if you need anything. |

**Listening**

> **Ben:** Hi, I'm Ben. I don't think we've met.
> **Nina:** Hi, Ben, I'm Nina. I joined last week.
> **Ben:** Welcome! Which team are you on?
> **Nina:** The mobile team. What about you?
> **Ben:** Data. How do you like it so far?
> **Nina:** It's great. Everyone is very helpful.

1. When did Nina join? → Last week.
2. Which team is Ben on? → Data.
3. How does Nina like it? → She thinks it's great.

**Language focus:** perguntas com auxiliar: `Do you...?`, `Are you...?`, `How long have you...?`

**Practice:** ordene `you / are / team / which / on?` → Which team are you on?

**Speaking:** roleplay. Você pergunta três coisas e responde `What about you?`.

### 13.5 Dia 5 — Roleplay e revisão

Cenário: primeiro dia em um time internacional. Perguntas, uma por vez:

1. `Can you introduce yourself?`
2. `What did you do before this job?`
3. `What are your main responsibilities?`
4. `How long have you been working with web development?`
5. `Do you have any questions for me?`

Grave, ouça, escolha um ponto para melhorar e grave de novo. Depois revise os 32 chunks.

### 13.6 Dia 6 — Avaliação semanal

- **Speaking:** apresentação de 1 a 2 minutos, sem ler; autoavaliação pela rubrica.
- **Listening:** áudio do dia 3 sem texto, respondendo às perguntas.
- **Recall:** 10 chunks sorteados, do português para o inglês.
- **Writing:** mensagem de apresentação no chat do time, com 4 a 6 frases.
- **Erros:** resumo do que mais apareceu na semana.

---

## 14. O que esta especificação ainda não entrega

- Aulas completas das semanas 2 a 12.
- Áudios gravados.
- Teste com usuário e revisão do inglês por alguém fluente.
- Verificação dos limites dos serviços gratuitos na data da implementação.
- O aplicativo em si: este documento é o plano para construí-lo.

---

## 15. Princípio final

O sucesso do English Lab não se mede pela quantidade de conteúdo consumido, e sim pela capacidade de **usar o inglês em situações reais**.
