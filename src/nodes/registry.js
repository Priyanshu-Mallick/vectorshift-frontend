import { LogIn, LogOut, Sparkles, Type, Globe, StickyNote, Wand2, Filter as FilterIcon, Calculator } from 'lucide-react';
import { InputNode } from './InputNode';
import { OutputNode } from './OutputNode';
import { LLMNode } from './LLMNode';
import { TextNode } from './TextNode';
import { ApiRequestNode } from './ApiRequestNode';
import { NoteNode } from './NoteNode';
import { TransformNode } from './TransformNode';
import { FilterNode } from './FilterNode';
import { MathNode } from './MathNode';
import { NODE_TYPE } from '../constants/nodes.constants';

export const NODE_TYPES = {
  [NODE_TYPE.INPUT]: InputNode,
  [NODE_TYPE.OUTPUT]: OutputNode,
  [NODE_TYPE.LLM]: LLMNode,
  [NODE_TYPE.TEXT]: TextNode,
  [NODE_TYPE.API_REQUEST]: ApiRequestNode,
  [NODE_TYPE.NOTE]: NoteNode,
  [NODE_TYPE.TRANSFORM]: TransformNode,
  [NODE_TYPE.FILTER]: FilterNode,
  [NODE_TYPE.MATH]: MathNode,
};

export const NODE_CHIPS = [
  { type: NODE_TYPE.INPUT, label: 'Input', icon: LogIn, category: 'I/O' },
  { type: NODE_TYPE.OUTPUT, label: 'Output', icon: LogOut, category: 'I/O' },
  { type: NODE_TYPE.LLM, label: 'LLM', icon: Sparkles, category: 'AI' },
  { type: NODE_TYPE.TEXT, label: 'Text', icon: Type, category: 'AI' },
  { type: NODE_TYPE.TRANSFORM, label: 'Transform', icon: Wand2, category: 'Logic' },
  { type: NODE_TYPE.FILTER, label: 'Filter', icon: FilterIcon, category: 'Logic' },
  { type: NODE_TYPE.MATH, label: 'Math', icon: Calculator, category: 'Logic' },
  { type: NODE_TYPE.API_REQUEST, label: 'API Request', icon: Globe, category: 'Utility' },
  { type: NODE_TYPE.NOTE, label: 'Note', icon: StickyNote, category: 'Utility' },
];

export const NODE_ICON_BY_TYPE = NODE_CHIPS.reduce(
  (acc, chip) => ({ ...acc, [chip.type]: chip.icon }),
  {}
);
