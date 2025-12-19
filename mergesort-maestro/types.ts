
export type ActionType = 'COMPARE' | 'OVERWRITE' | 'SPLIT' | 'MERGE_START' | 'MERGE_END' | 'RESET';

export interface Partition {
  start: number;
  end: number;
  isActive: boolean;
}

export interface AnimationStep {
  type: ActionType;
  indices: number[];
  values?: number[];
  range?: [number, number];
  description: string;
  arrayState: number[];
  lineIndex: number;
  partitions: Partition[]; // New: Defines how to group the boxes visually
}

export interface SortState {
  array: number[];
  steps: AnimationStep[];
  currentStepIndex: number;
  isPlaying: boolean;
  speed: number;
}
