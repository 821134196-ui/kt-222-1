export type ComponentCategory =
  | 'column'
  | 'beam'
  | 'fang'
  | 'dougong'
  | 'purlin'
  | 'rafter'
  | 'base'
  | 'roof';

export interface ComponentMeta {
  id: string;
  name: string;
  category: ComponentCategory;
  dynasty: string;
  material: string;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  description: string;
  position: [number, number, number];
  rotation: [number, number, number];
  disassembleTo: [number, number, number];
  children?: string[];
  mortiseTenon?: {
    type: string;
    connectedTo: string[];
  };
}

export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isGroup?: boolean;
}

export interface DisassemblyStep {
  componentId: string;
  delay: number;
  duration: number;
  easing: string;
}

export interface DisassemblySequence {
  buildingId: string;
  order: DisassemblyStep[];
}

export interface DynastyConfig {
  id: string;
  name: string;
  period: string;
  characteristics: string;
  componentIds: string[];
  highlightDiffIds: string[];
}

export interface QuizQuestion {
  id: string;
  type: 'match' | 'order';
  question: string;
  options: { id: string; label: string }[];
  answer: string[];
  explanation: string;
}

export type CameraPreset = 'front' | 'side' | 'top' | 'axonometric';

export interface CameraPresetConfig {
  position: [number, number, number];
  target: [number, number, number];
}
