/** compara respostas ignorando maiúsculas, pontuação e apóstrofo curvo */
export const clean = (s: string) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?;:]/g, '').replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').trim();

export const matches = (answer: string, accept: string[]) => accept.some((a) => clean(a) === clean(answer));
