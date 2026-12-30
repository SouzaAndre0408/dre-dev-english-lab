export type Chunk = { id: string; lesson: string; en: string; pt: string; example: string };
export type Line = { who: string; text: string };
export type Question = { q: string; options: string[]; answer: number };
export type Lesson = {
  id: string;
  day: number;
  title: string;
  goal: string;
  warmup: string;
  chunks: Chunk[];
  dialogue: Line[];
  questions: Question[];
  focus: string;
  practice: { prompt: string; accept: string[]; explain: string };
  speaking: string[];
};

const chunks = (lesson: string, rows: [string, string, string][]): Chunk[] =>
  rows.map(([en, pt, example], i) => ({ id: `${lesson}-c${i + 1}`, lesson, en, pt, example }));

export const LESSONS: Lesson[] = [
  {
    id: 's1d1', day: 1, title: 'Saying who you are', goal: 'Apresentar-se em 30 segundos.',
    warmup: "What's your name, and where are you from?",
    chunks: chunks('s1d1', [
      ['My name is..., but you can call me...', 'Meu nome é..., mas pode me chamar de...', 'My name is Ricardo, but you can call me Rick.'],
      ["I'm from...", 'Sou de...', "I'm from Brazil."],
      ["I'm based in...", 'Moro / trabalho em...', "I'm based in São Paulo."],
      ['I work as a...', 'Trabalho como...', 'I work as a software developer.'],
      ['I work at...', 'Trabalho na...', 'I work at a consulting company.'],
      ['Nice to meet you.', 'Prazer em conhecer.', 'Nice to meet you, Julia.'],
      ['Let me introduce myself.', 'Deixe eu me apresentar.', 'Hi all, let me introduce myself.'],
      ['In my free time, I...', 'No tempo livre, eu...', 'In my free time, I make videos.'],
    ]),
    dialogue: [
      { who: 'Carla', text: "Hi, everyone. Let me introduce myself. My name is Carla, I'm based in Recife, and I work as a developer at a small software company. In my free time, I play volleyball. Nice to meet you all." },
    ],
    questions: [
      { q: 'Where is Carla based?', options: ['São Paulo', 'Recife', 'Lisbon'], answer: 1 },
      { q: 'What does she do?', options: ["She's a developer", "She's a designer", "She's a teacher"], answer: 0 },
      { q: 'What does she do in her free time?', options: ['She cooks', 'She makes videos', 'She plays volleyball'], answer: 2 },
    ],
    focus: "I am → I'm. Com profissão, use artigo: I work as a developer.",
    practice: { prompt: "Complete as três lacunas, separadas por vírgula: I'm ___ Brazil. I work ___ a developer ___ a consulting company.", accept: ['from, as, at'], explain: "I'm from Brazil. I work as a developer at a consulting company." },
    speaking: ['Introduce yourself in 30 seconds, without reading.'],
  },
  {
    id: 's1d2', day: 2, title: 'Your role and area', goal: 'Explicar sua função.', warmup: 'What do you do?',
    chunks: chunks('s1d2', [
      ["I'm responsible for...", 'Sou responsável por...', "I'm responsible for the integrations."],
      ['My main responsibilities are...', 'Minhas principais responsabilidades são...', 'My main responsibilities are building forms and fixing bugs.'],
      ['I work with...', 'Trabalho com...', 'I work with web applications.'],
      ["I'm part of the ... team.", 'Faço parte do time de...', "I'm part of the support team."],
      ['I mostly...', 'Na maior parte do tempo, eu...', 'I mostly write JavaScript.'],
      ['I help ... to ...', 'Ajudo ... a ...', 'I help clients to automate processes.'],
      ['I report to...', 'Respondo a...', 'I report to the project manager.'],
      ['Basically, my job is to...', 'Basicamente, meu trabalho é...', 'Basically, my job is to solve problems.'],
    ]),
    dialogue: [
      { who: 'Sam', text: 'So, what do you do here?' },
      { who: 'Lia', text: "I'm part of the integration team. I'm responsible for connecting our system to the client's system." },
      { who: 'Sam', text: 'Do you also build screens?' },
      { who: 'Lia', text: 'Sometimes, but I mostly work with APIs.' },
    ],
    questions: [
      { q: 'Which team is Lia on?', options: ['Support', 'Integration', 'Design'], answer: 1 },
      { q: 'Does she build screens?', options: ['Sometimes', 'Never', 'Every day'], answer: 0 },
      { q: 'What does she mostly work with?', options: ['Databases', 'Screens', 'APIs'], answer: 2 },
    ],
    focus: 'Depois de preposição, o verbo leva -ing: responsible for building.',
    practice: { prompt: "I'm responsible for ___ (test) the forms.", accept: ['testing'], explain: 'Depois de "for", o verbo leva -ing: testing.' },
    speaking: ['Tell me about your role. Use three chunks.'],
  },
  {
    id: 's1d3', day: 3, title: 'Your experience', goal: 'Dizer há quanto tempo faz algo.', warmup: 'How long have you been working in tech?',
    chunks: chunks('s1d3', [
      ["I've been working with... for...", 'Trabalho com... há...', "I've been working with JavaScript for three years."],
      ["I've been a ... since...", 'Sou ... desde...', "I've been a developer since 2022."],
      ['I have experience with...', 'Tenho experiência com...', 'I have experience with databases.'],
      ['I started as a...', 'Comecei como...', 'I started as a support analyst.'],
      ['Before that, I...', 'Antes disso, eu...', 'Before that, I worked in a store.'],
      ["I've worked on...", 'Já trabalhei em...', "I've worked on several web projects."],
      ["I'm familiar with...", 'Conheço...', "I'm familiar with Git."],
      ["I'm still learning...", 'Ainda estou aprendendo...', "I'm still learning TypeScript."],
    ]),
    dialogue: [
      { who: 'Alex', text: "I started as a support analyst in 2021. Before that, I studied business. I've been a developer since 2023, and I've worked on three web projects. I'm familiar with React, but I'm still learning TypeScript." },
    ],
    questions: [
      { q: "What was Alex's first job?", options: ['Developer', 'Support analyst', 'Teacher'], answer: 1 },
      { q: 'Since when has Alex been a developer?', options: ['2023', '2021', '2022'], answer: 0 },
      { q: 'What is Alex still learning?', options: ['React', 'Git', 'TypeScript'], answer: 2 },
    ],
    focus: 'for + duração, since + início. Para o que continua até hoje, use present perfect.',
    practice: { prompt: "Complete as duas lacunas, separadas por vírgula: I've been working here ___ 2024, so ___ about two years.", accept: ['since, for'], explain: '"since" marca o início (2024); "for", a duração.' },
    speaking: ['Tell me your career story in one minute.'],
  },
  {
    id: 's1d4', day: 4, title: 'Meeting a colleague', goal: 'Conversar com um colega novo.', warmup: 'What question would you ask a new teammate?',
    chunks: chunks('s1d4', [
      ['How long have you been here?', 'Há quanto tempo você está aqui?', 'So, how long have you been here?'],
      ['What are you working on?', 'No que você está trabalhando?', 'What are you working on these days?'],
      ['Which team are you on?', 'Em qual time você está?', 'Which team are you on?'],
      ['How do you like it so far?', 'O que está achando?', 'How do you like it so far?'],
      ['That sounds interesting.', 'Parece interessante.', 'Oh, that sounds interesting.'],
      ['What about you?', 'E você?', "I'm on the web team. What about you?"],
      ["I've heard about...", 'Já ouvi falar de...', "I've heard about that project."],
      ['Let me know if you need anything.', 'Avise se precisar de algo.', 'Let me know if you need anything.'],
    ]),
    dialogue: [
      { who: 'Ben', text: "Hi, I'm Ben. I don't think we've met." },
      { who: 'Nina', text: "Hi, Ben, I'm Nina. I joined last week." },
      { who: 'Ben', text: 'Welcome! Which team are you on?' },
      { who: 'Nina', text: 'The mobile team. What about you?' },
      { who: 'Ben', text: 'Data. How do you like it so far?' },
      { who: 'Nina', text: "It's great. Everyone is very helpful." },
    ],
    questions: [
      { q: 'When did Nina join?', options: ['Yesterday', 'Last week', 'Last year'], answer: 1 },
      { q: 'Which team is Ben on?', options: ['Data', 'Mobile', 'Web'], answer: 0 },
      { q: 'How does Nina like it?', options: ["She's not sure", 'She finds it hard', "She thinks it's great"], answer: 2 },
    ],
    focus: 'Perguntas usam auxiliar: Do you...? Are you...? How long have you...?',
    practice: { prompt: 'Ordene: you / are / team / which / on?', accept: ['which team are you on'], explain: 'Which team are you on?' },
    speaking: ['You just joined a team. Ask a colleague three questions, then answer "What about you?".'],
  },
];

export const ALL_CHUNKS = LESSONS.flatMap((l) => l.chunks);

export const ROLEPLAY = [
  'Can you introduce yourself?',
  'What did you do before this job?',
  'What are your main responsibilities?',
  'How long have you been working with web development?',
  'Do you have any questions for me?',
];
