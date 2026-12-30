import { Headphones, Layers, Mic, PenLine, Repeat, type LucideIcon } from 'lucide-react';
import type { BlockId } from '../lib/state';
import type { Tone } from './ui';

/** ícone e cor de cada bloco da sessão */
export const BLOCK_LOOK: Record<BlockId, [LucideIcon, Tone]> = {
  chunks: [Layers, 'violet'], listening: [Headphones, 'cyan'], speaking: [Mic, 'pink'], grammar: [PenLine, 'amber'], review: [Repeat, 'green'],
};
