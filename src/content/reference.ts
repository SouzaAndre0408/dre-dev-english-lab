/** evite, prefira, por quê */
export const COMMON_ERRORS: [string, string, string][] = [
  ['I have 30 years', 'I am 30 (years old)', 'Idade usa "to be".'],
  ['I am agree', 'I agree', '"Agree" já é verbo.'],
  ['I work here since 2024', 'I have worked here since 2024', 'Começou no passado e continua.'],
  ['I have 5 years that I work with it', 'I have been working with it for 5 years', 'Duração com "for".'],
  ['People is', 'People are', '"People" é plural.'],
  ['Explain me', 'Explain to me', '"Explain" pede "to".'],
  ['It depends of', 'It depends on', 'Preposição fixa.'],
  ['Discuss about the task', 'Discuss the task', '"Discuss" não usa "about".'],
  ['Make a question', 'Ask a question', 'Colocação natural.'],
  ["I'm with a doubt", 'I have a question', '"Doubt" indica desconfiança.'],
  ['Actually (= atualmente)', 'Currently', '"Actually" significa "na verdade".'],
  ['Pretend (= pretender)', 'Intend / plan to', '"Pretend" é "fingir".'],
  ['Informations', 'Information', 'Incontável.'],
  ['Feedbacks', 'Feedback', 'Incontável.'],
  ["I didn't knew", "I didn't know", 'Depois de "did", verbo na forma base.'],
  ['How it works?', 'How does it work?', 'Pergunta pede auxiliar.'],
  ['I will can', 'I will be able to', 'Não se juntam dois modais.'],
  ['Since two days', 'For two days', '"Since" marca o início; "for", a duração.'],
  ["I'm working in this task", "I'm working on this task", '"Work on" uma tarefa.'],
  ['Until Friday (prazo de entrega)', 'By Friday', '"By" é prazo; "until" é continuidade.'],
];

export const RUBRIC: { id: string; name: string; levels: string[] }[] = [
  { id: 'task', name: 'Task completion', levels: ['Não responde', 'Responde uma parte pequena', 'Responde o principal', 'Responde tudo', 'Responde tudo e acrescenta detalhe útil'] },
  { id: 'clarity', name: 'Clarity', levels: ['Não dá para entender', 'Entende-se com muito esforço', 'Ideia compreensível, pouco organizada', 'Clara e organizada', 'Clara, organizada e direta'] },
  { id: 'grammar', name: 'Grammar', levels: ['Erros impedem o sentido', 'Erros frequentes atrapalham', 'Erros frequentes, sentido mantido', 'Poucos erros', 'Estruturas variadas, erros raros'] },
  { id: 'vocabulary', name: 'Vocabulary', levels: ['Palavras soltas', 'Muito limitado, recorre ao português', 'Suficiente, com repetições', 'Adequado ao contexto', 'Preciso e variado'] },
  { id: 'fluency', name: 'Fluency', levels: ['Não consegue formar frases', 'Pausas longas em quase toda frase', 'Pausas que às vezes atrapalham', 'Pausas que não atrapalham', 'Ritmo natural e autocorreção tranquila'] },
  { id: 'interaction', name: 'Interaction', levels: ['Não reage', 'Só responde com ajuda', 'Responde perguntas diretas', 'Responde e faz perguntas', 'Sustenta e conduz a conversa'] },
];
