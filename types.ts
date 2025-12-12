export enum EngineeringBranch {
  GENERAL = "General Engineering",
  COMPUTER_SCIENCE = "Computer Science",
  MECHANICAL = "Mechanical Engineering",
  ELECTRONICS = "Electronics",
  TELECOM = "Telecommunications",
  CHEMICAL = "Chemical Engineering",
  INDUSTRIAL = "Industrial Engineering",
  AEROSPACE = "Aerospace Engineering"
}

export enum MathLevel {
  LOW = "Fundamental/Basic",
  MEDIUM = "Intermediate/Undergraduate",
  HIGH = "Advanced/Graduate"
}

export enum DepthLevel {
  LIGHT = "Overview",
  MEDIUM = "Detailed",
  DEEP = "Comprehensive Analysis"
}

export enum StudyMaterialType {
  EXPLANATION = "explanation",
  SUMMARY = "summary",
  FLASHCARDS = "flashcards",
  FORMULAS = "formulas",
  EXERCISES_BASIC = "exercises_basic",
  EXERCISES_INTERMEDIATE = "exercises_intermediate",
  EXAM_PROBLEMS = "exam_problems",
  QUIZ = "quiz",
  GLOSSARY = "glossary",
  ANALOGIES = "analogies"
}

export interface GeneratedContent {
  explanation?: string;
  summary?: string;
  flashcards?: Array<{ term: string; definition: string }>;
  formulas?: Array<{ name: string; formula: string; description: string }>;
  exercises_basic?: Array<{ question: string; solution: string }>;
  exercises_intermediate?: Array<{ question: string; solution: string }>;
  exam_problems?: Array<{ problem: string; solution: string }>;
  quiz?: Array<{ question: string; options: string[]; answer: string }>;
  glossary?: Array<{ term: string; definition: string }>;
  analogies?: string;
}

export interface AppState {
  rawText: string;
  fileName: string | null;
  pageCount: number;
  branch: EngineeringBranch;
  mathLevel: MathLevel;
  depth: DepthLevel;
  selectedMaterials: Set<StudyMaterialType>;
  isLoading: boolean;
  generatedContent: GeneratedContent | null;
  error: string | null;
}
