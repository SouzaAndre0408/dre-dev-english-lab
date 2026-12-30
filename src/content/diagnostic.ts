import type { Line, Question } from './week1';

export const SPEAKING_PROMPTS = [
  'Tell me about yourself and what you do.',
  'Describe a problem you solved recently at work.',
  "You didn't understand a request. What do you say?",
];

export const LISTENING: { dialogue: Line[]; questions: Question[] } = {
  dialogue: [
    { who: 'Ana', text: "Hi, Mark. How's the report screen going?" },
    { who: 'Mark', text: 'Almost done. The layout is ready, but the export button still fails.' },
    { who: 'Ana', text: 'Do you know why?' },
    { who: 'Mark', text: "I think the server takes too long to answer. I'll check the logs this afternoon." },
    { who: 'Ana', text: 'OK. Can we show it to the client on Friday?' },
    { who: 'Mark', text: 'Friday is tight. Monday would be safer.' },
  ],
  questions: [
    { q: 'What is Mark working on?', options: ['A login page', 'A report screen', 'A database'], answer: 1 },
    { q: 'What is not working?', options: ['The export button', 'The layout', 'The search'], answer: 0 },
    { q: 'What will Mark do this afternoon?', options: ['Call the client', 'Check the logs', 'Rewrite the screen'], answer: 1 },
    { q: 'Which day does Mark prefer for the demo?', options: ['Friday', 'Today', 'Monday'], answer: 2 },
  ],
};

export const READING: { text: string; questions: Question[] } = {
  text: "Hi team, the deploy planned for Tuesday was moved to Thursday. We found an error in the payment form: some users could submit it twice. The fix is ready, but it still needs testing. Please don't merge new features until the test is finished. If you have an urgent change, talk to me first.",
  questions: [
    { q: 'When is the new deploy date?', options: ['Tuesday', 'Thursday', 'Friday'], answer: 1 },
    { q: 'What was the error?', options: ['Users could submit the form twice', 'Users could not log in', 'The form was very slow'], answer: 0 },
    { q: 'Is the fix already tested?', options: ['Yes', 'Only part of it', 'No'], answer: 2 },
    { q: 'What should you do with an urgent change?', options: ['Merge it now', 'Talk to the author of the message', 'Wait until next month'], answer: 1 },
  ],
};

/** frase, respostas aceitas */
export const GRAMMAR: [string, string[]][] = [
  ['I ___ (work) as a developer.', ['work']],
  ['Right now I ___ (fix) a bug.', ['am fixing', "'m fixing"]],
  ['Yesterday I ___ (send) the file.', ['sent']],
  ['I ___ (work) here since 2024.', ['have worked', 'have been working', "'ve worked", "'ve been working"]],
  ["If the test fails, we ___ (not deploy).", ["won't deploy", 'will not deploy']],
  ['Could you ___ that? (dizer de novo)', ['repeat']],
  ['The issue ___ (find) by the QA team yesterday.', ['was found']],
  ["I'm responsible ___ the integration.", ['for']],
  ['It depends ___ the server.', ['on']],
  ['We need to meet the ___. (prazo)', ['deadline']],
];

export const WRITING = {
  prompt: 'Write a short message to your team: you will be one day late with a task. Explain why and give a new date.',
  checklist: ['Diz qual é a tarefa', 'Explica o motivo', 'Informa a nova data', 'Usa tom profissional', 'É compreensível'],
};
