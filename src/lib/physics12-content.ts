import { PHYSICS12_BAB_1_3 } from './physics12-bab1-3';
import { PHYSICS12_BAB_4_6 } from './physics12-bab4-6';
import { PHYSICS12_BAB_7_9 } from './physics12-bab7-9';
import { Physics12TopicContent } from './physics12-types';

export type {
  Physics12TopicContent,
  FormulaItem,
  FormulaVariable,
  ConceptSection,
  VisualLegendItem,
  GuidedExperiment,
  MisconceptionItem,
  WorkedExample,
  QuickCheckQuestion,
} from './physics12-types';

export const PHYSICS12_CONTENT: Record<string, Physics12TopicContent> = {
  ...PHYSICS12_BAB_1_3,
  ...PHYSICS12_BAB_4_6,
  ...PHYSICS12_BAB_7_9,
};

export function getPhysics12Content(simulationType: string): Physics12TopicContent | null {
  return PHYSICS12_CONTENT[simulationType] ?? null;
}

export function isPhysics12Simulation(simulationType: string): boolean {
  return simulationType in PHYSICS12_CONTENT;
}
