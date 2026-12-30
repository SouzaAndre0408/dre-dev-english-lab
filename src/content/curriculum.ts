export type Week = { n: number; phase: 1 | 2 | 3; title: string; days: string[] };

export const PHASES = [
  { n: 1, title: 'Speak with Confidence', goal: 'Ganhar agilidade para falar sobre si e sobre o trabalho.' },
  { n: 2, title: 'Professional Communication', goal: 'Participar de reuniões e interações de trabalho.' },
  { n: 3, title: 'Technical & Career English', goal: 'Explicar assuntos técnicos, apresentar e ser entrevistado.' },
] as const;

const w = (n: number, phase: 1 | 2 | 3, title: string, days: string[]): Week => ({ n, phase, title, days });

export const WEEKS: Week[] = [
  w(1, 1, 'Introducing Yourself', ['Saying who you are', 'Your role and area', 'Your experience', 'Meeting a colleague']),
  w(2, 1, 'Your Career', ['Past jobs', 'Responsibilities', 'Projects and technologies', 'What changed over time']),
  w(3, 1, 'Daily Routine', ['A normal day', 'Current work', 'Priorities', 'How often and when']),
  w(4, 1, 'Questions', ['Asking for repetition', 'Asking for clarification', 'Confirming understanding', 'Keeping a conversation going']),
  w(5, 2, 'Daily Meetings', ['Yesterday', 'Today', 'Blockers', 'The full daily']),
  w(6, 2, 'Tasks and Progress', ['What is done', 'What is in progress', 'Deadlines and dependencies', 'Next steps']),
  w(7, 2, 'Problems and Solutions', ['Describing a failure', 'Possible causes', 'Proposing a solution', 'Following up']),
  w(8, 2, 'Feedback and Emails', ['Giving feedback', 'Receiving and disagreeing', 'Chat messages', 'Short e-mails']),
  w(9, 3, 'Developer Vocabulary', ['Interface and backend', 'APIs and data', 'Testing and deploy', 'What a feature does']),
  w(10, 3, 'Code Review', ['Reading a log', 'Explaining a bug', 'Asking for a review', 'Discussing alternatives']),
  w(11, 3, 'Technical Interviews', ['Your experience', 'A hard problem', 'Behavioral questions', 'Technical decisions']),
  w(12, 3, 'Project Presentation', ['Context and problem', 'Solution and stack', 'Results', 'Questions from the audience']),
];

export const dayTitle = (week: Week, day: number) =>
  day <= 4 ? week.days[day - 1] : day === 5 ? 'Roleplay e revisão' : week.n % 4 === 0 ? 'Projeto' : 'Avaliação semanal';

export const MODULES: [string, string, string][] = [
  ['M01', 'First introductions', 'S1-D1, S1-D2'], ['M02', 'Experience and people', 'S1-D3, S1-D4'],
  ['M03', 'Career history', 'S2-D1, S2-D2'], ['M04', 'Projects and change', 'S2-D3, S2-D4'],
  ['M05', 'Routine and current work', 'S3-D1, S3-D2'], ['M06', 'Priorities and frequency', 'S3-D3, S3-D4'],
  ['M07', 'Questions and conversation', 'S4-D1 a S4-D4'], ['M08', 'Daily meeting basics', 'S5-D1, S5-D2'],
  ['M09', 'Blockers and full daily', 'S5-D3, S5-D4'], ['M10', 'Progress', 'S6-D1, S6-D2'],
  ['M11', 'Planning', 'S6-D3, S6-D4'], ['M12', 'Problems and solutions', 'S7-D1 a S7-D4'],
  ['M13', 'Feedback', 'S8-D1, S8-D2'], ['M14', 'Written communication', 'S8-D3, S8-D4'],
  ['M15', 'System vocabulary', 'S9-D1, S9-D2'], ['M16', 'Quality and features', 'S9-D3, S9-D4'],
  ['M17', 'Troubleshooting', 'S10-D1, S10-D2'], ['M18', 'Code review', 'S10-D3, S10-D4'],
  ['M19', 'Interviews', 'S11-D1 a S11-D4'], ['M20', 'Presentation structure', 'S12-D1, S12-D2'],
  ['M21', 'Results and questions', 'S12-D3, S12-D4'],
];

export const PROJECTS = [
  { title: '01 — My Professional Introduction', when: 'S4-D6', what: 'Fala de cerca de 3 minutos, sem ler roteiro, e uma pergunta complementar.' },
  { title: '02 — A Week at Work', when: 'S8-D6', what: 'Daily, atualização, impedimento, pedido de esclarecimento, mensagem e feedback.' },
  { title: '03 — Interview and Project Demo', when: 'S12-D6', what: 'Apresentação de projeto e entrevista simulada.' },
];
