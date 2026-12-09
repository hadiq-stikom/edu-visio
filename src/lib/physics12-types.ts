export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  name: string;
  expression: string;
  variables: FormulaVariable[];
  readingTip: string;
}

export interface IllustrationRef {
  id: string;
  title: string;
  caption: string;
}

export interface ConceptSection {
  heading: string;
  body: string;
  highlight?: string;
  illustration?: IllustrationRef;
}

export interface VisualLegendItem {
  element: string;
  meaning: string;
}

export interface GuidedExperiment {
  title: string;
  steps: string;
  observe: string;
  whyItHappens: string;
}

export interface MisconceptionItem {
  myth: string;
  truth: string;
  explanation: string;
}

export interface WorkedExample {
  level: 'Dasar' | 'Analisis';
  title: string;
  question: string;
  known: string[];
  asked: string;
  steps: string[];
  answer: string;
  illustration?: IllustrationRef;
}

export interface QuickCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Physics12TopicContent {
  simulationType: string;
  chapter: string;
  title: string;
  tagline: string;
  estimatedTime: string;
  bigIdea: string;
  learningObjectives: string[];
  analogy: {
    title: string;
    story: string;
    connection: string;
    illustration?: IllustrationRef;
  };
  concepts: ConceptSection[];
  formulas: FormulaItem[];
  simulationGuide: {
    intro: string;
    visualLegend: VisualLegendItem[];
    experiments: GuidedExperiment[];
  };
  misconceptions: MisconceptionItem[];
  workedExamples: WorkedExample[];
  quickCheck: QuickCheckQuestion[];
  summary: string[];
}
