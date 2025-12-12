import React from 'react';
import { EngineeringBranch, MathLevel, DepthLevel, StudyMaterialType } from '../types';
import { BrainCircuit, BookOpen, PenTool, FlaskConical, Target } from 'lucide-react';

interface ControlsProps {
  branch: EngineeringBranch;
  setBranch: (b: EngineeringBranch) => void;
  mathLevel: MathLevel;
  setMathLevel: (l: MathLevel) => void;
  depth: DepthLevel;
  setDepth: (d: DepthLevel) => void;
  selectedMaterials: Set<StudyMaterialType>;
  toggleMaterial: (m: StudyMaterialType) => void;
  onGenerate: () => void;
  canGenerate: boolean;
  isGenerating: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  branch, setBranch,
  mathLevel, setMathLevel,
  depth, setDepth,
  selectedMaterials, toggleMaterial,
  onGenerate, canGenerate, isGenerating
}) => {

  const materialOptions = [
    { id: StudyMaterialType.EXPLANATION, label: "Clear Explanation", icon: "💡" },
    { id: StudyMaterialType.SUMMARY, label: "Technical Summary", icon: "📝" },
    { id: StudyMaterialType.FLASHCARDS, label: "Flashcards", icon: "🗂️" },
    { id: StudyMaterialType.FORMULAS, label: "Formula Sheet", icon: "∑" },
    { id: StudyMaterialType.EXERCISES_BASIC, label: "Basic Exercises", icon: "💪" },
    { id: StudyMaterialType.EXERCISES_INTERMEDIATE, label: "Inter. Exercises", icon: "🏋️" },
    { id: StudyMaterialType.EXAM_PROBLEMS, label: "Exam Problems", icon: "🎓" },
    { id: StudyMaterialType.QUIZ, label: "Mini Quiz", icon: "❓" },
    { id: StudyMaterialType.GLOSSARY, label: "Glossary", icon: "📖" },
    { id: StudyMaterialType.ANALOGIES, label: "Simple Analogies", icon: "🔗" },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-8">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Branch Selection */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-purple-500" />
            Engineering Branch
          </label>
          <select 
            value={branch}
            onChange={(e) => setBranch(e.target.value as EngineeringBranch)}
            className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          >
            {Object.values(EngineeringBranch).map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        {/* Math Level */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-emerald-500" />
            Math Level
          </label>
          <select 
            value={mathLevel}
            onChange={(e) => setMathLevel(e.target.value as MathLevel)}
            className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          >
            {Object.values(MathLevel).map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        {/* Depth */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <Target className="w-4 h-4 text-red-500" />
            Analysis Depth
          </label>
          <select 
            value={depth}
            onChange={(e) => setDepth(e.target.value as DepthLevel)}
            className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          >
            {Object.values(DepthLevel).map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-8">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 block flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-500" />
          Generate Material
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {materialOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => toggleMaterial(option.id)}
              className={`p-3 rounded-lg border text-sm font-medium transition-all text-left flex items-center gap-2
                ${selectedMaterials.has(option.id)
                  ? "bg-blue-600 text-white border-blue-600 shadow-md transform scale-105"
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-blue-400"
                }`}
            >
              <span>{option.icon}</span>
              <span className="truncate">{option.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={!canGenerate || isGenerating}
        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all
          ${!canGenerate || isGenerating
            ? "bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transform hover:-translate-y-1"
          }`}
      >
        {isGenerating ? (
          <>
            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            Analyzing Engineering Data...
          </>
        ) : (
          <>
            <PenTool className="w-5 h-5" />
            Generate Study Material
          </>
        )}
      </button>
    </div>
  );
};
