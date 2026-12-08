export interface BriefSection {
  id: 'absorption' | 'immune' | 'autoimmune' | 'muscle' | 'myopathy';
  title: string;
  content: string;
}

export interface LabRow {
  test: string;
  patient: string;
  reference: string;
  flag: 'high' | 'low' | 'abnormal' | 'normal' | 'info';
}

export interface PassageFigure {
  id: string;
  label: string;
  caption: string;
  src: string;
}

export interface PassageData {
  paragraphs: string[];
  tableTitle: string;
  labs: LabRow[];
  figures: PassageFigure[];
}

export type ChoiceLetter = 'A' | 'B' | 'C' | 'D';

export interface Question {
  id: string;
  moduleId: number;
  number: number;
  stem: string;
  choices: Record<ChoiceLetter, string>;
  correctAnswer: ChoiceLetter;
  rationales: Record<ChoiceLetter, string>;
  clinicalImplication: string;
  clinicalPearl: string;
  teachingTableIds: string[];
}

export interface Module {
  id: number;
  title: string;
  shortTitle: string;
  gutFocus: string;
  immuneFocus: string;
  muscleFocus: string;
  accentColor: string;
  patientTag: string;
  briefSections: BriefSection[];
  corePrinciples: string[];
  passage: PassageData;
  passageSynthesis: string;
  summaryPearls: string[];
  questions: Question[];
}

export interface TeachingTable {
  id: string;
  title: string;
  headers: string[];
  rows: string[][];
  footnote: string | null;
  module: number;
  relatedQuestion: number;
}

export interface CurriculumData {
  title: string;
  subtitle: string;
  modules: Module[];
  teachingTables: TeachingTable[];
}

export type ConfidenceLevel = 'guess' | 'unsure' | 'confident';

export interface QuestionAttempt {
  selected: ChoiceLetter;
  correct: boolean;
  confidence: ConfidenceLevel;
  usedNudge: boolean;
  timestamp: number;
}

export interface MicroCheck {
  moduleId: number;
  sectionId: BriefSection['id'];
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DifferentialCase {
  id: string;
  vignette: string;
  clues: string[];
  options: string[];
  correctIndex: number;
  explanation: string;
  systemTag: 'Gut' | 'Immune' | 'Muscle' | 'Integrated';
  moduleIds: number[];
}

export interface Flashcard {
  id: string;
  moduleId: number;
  system: 'Gut' | 'Immune' | 'Muscle' | 'Clinical';
  front: string;
  back: string;
  tag: string;
}

export interface CardSchedule {
  intervalDays: number;
  ease: number;
  dueAt: number;
  reps: number;
  lapses: number;
}

export type AppView = 'learn' | 'labs' | 'passage' | 'blitz' | 'review';
