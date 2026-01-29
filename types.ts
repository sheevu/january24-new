
export interface FlowchartNodeData {
  phase: string;
  title: string;
  items: string[];
}

export interface KeyPhaseData {
  phase: string;
  title: string;
  items: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
}

export type Personality = 'friendly' | 'formal' | 'concise' | 'detailed';

export const personalities: Personality[] = ['friendly', 'formal', 'concise', 'detailed'];

export type WidgetTrigger = 'roi' | 'stories' | 'lead' | 'packages';
