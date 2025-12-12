import React from 'react';
import { GeneratedContent } from '../types';
import { Copy, Download, RefreshCw, ChevronRight } from 'lucide-react';

interface ResultsViewProps {
  content: GeneratedContent;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ content }) => {
  const sections = Object.entries(content).filter(([_, value]) => value !== undefined);

  if (sections.length === 0) return null;

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Explanation Section */}
      {content.explanation && (
        <ResultCard title="Clear Explanation" color="blue">
           <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
             {content.explanation}
           </div>
        </ResultCard>
      )}

      {/* Summary Section */}
      {content.summary && (
        <ResultCard title="Technical Summary" color="emerald">
           <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg border-l-4 border-emerald-500">
             {content.summary}
           </div>
        </ResultCard>
      )}

      {/* Formulas Section */}
      {content.formulas && content.formulas.length > 0 && (
        <ResultCard title="Formula Sheet" color="red">
          <div className="grid gap-4">
            {content.formulas.map((item, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded border border-slate-300 dark:border-slate-600 font-mono text-lg font-bold text-slate-800 dark:text-slate-200 min-w-[150px] text-center shadow-sm">
                  {item.formula}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white">{item.name}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ResultCard>
      )}

      {/* Flashcards Section */}
      {content.flashcards && content.flashcards.length > 0 && (
        <ResultCard title="Flashcards" color="amber">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {content.flashcards.map((card, idx) => (
              <div key={idx} className="group perspective h-40 cursor-pointer">
                <div className="relative w-full h-full bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all p-6 flex flex-col items-center justify-center text-center overflow-hidden">
                   <h5 className="font-bold text-lg text-slate-800 dark:text-slate-200 mb-2">{card.term}</h5>
                   <p className="text-sm text-slate-600 dark:text-slate-400">{card.definition}</p>
                </div>
              </div>
            ))}
          </div>
        </ResultCard>
      )}

      {/* Exercises Section (Combined) */}
      {(content.exercises_basic || content.exercises_intermediate || content.exam_problems) && (
        <ResultCard title="Practice Problems" color="indigo">
          <div className="space-y-6">
            {content.exercises_basic && (
              <ExerciseGroup title="Basic Drills" exercises={content.exercises_basic} />
            )}
            {content.exercises_intermediate && (
              <ExerciseGroup title="Intermediate Problems" exercises={content.exercises_intermediate} />
            )}
             {content.exam_problems && (
              <ExerciseGroup title="Exam Level Challenges" exercises={content.exam_problems} />
            )}
          </div>
        </ResultCard>
      )}
      
       {/* Quiz Section */}
       {content.quiz && content.quiz.length > 0 && (
        <ResultCard title="Mini Quiz" color="purple">
          <div className="space-y-4">
            {content.quiz.map((q, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <p className="font-semibold text-slate-800 dark:text-white mb-3">Q{idx + 1}: {q.question}</p>
                <div className="space-y-2 pl-2">
                  {q.options.map((opt, oIdx) => (
                    <div key={oIdx} className={`text-sm p-2 rounded ${opt === q.answer ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 font-medium border border-green-200 dark:border-green-800' : 'text-slate-600 dark:text-slate-400'}`}>
                      {String.fromCharCode(65+oIdx)}. {opt}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ResultCard>
      )}

      {/* Analogies & Glossary */}
       {content.analogies && (
         <ResultCard title="Simple Analogies" color="pink">
            <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap italic">
             {content.analogies}
           </div>
         </ResultCard>
       )}
    </div>
  );
};

// Helper Sub-Components

const ResultCard: React.FC<{ title: string; children: React.ReactNode; color: string }> = ({ title, children, color }) => {
  const colorClasses: Record<string, string> = {
    blue: "border-blue-500",
    emerald: "border-emerald-500",
    red: "border-red-500",
    amber: "border-amber-500",
    indigo: "border-indigo-500",
    purple: "border-purple-500",
    pink: "border-pink-500",
  };

  const bgClasses: Record<string, string> = {
     blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    red: "bg-red-500",
    amber: "bg-amber-500",
    indigo: "bg-indigo-500",
    purple: "bg-purple-500",
    pink: "bg-pink-500",
  }

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-xl shadow-md border-t-4 overflow-hidden ${colorClasses[color] || "border-slate-500"}`}>
      <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${bgClasses[color] || "bg-slate-500"}`}></span>
          {title}
        </h3>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500" title="Copy to Clipboard">
            <Copy className="w-4 h-4" />
          </button>
           <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500" title="Download">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}

const ExerciseGroup: React.FC<{ title: string; exercises: any[] }> = ({ title, exercises }) => (
  <div>
    <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">{title}</h4>
    <div className="grid gap-4">
      {exercises.map((ex, idx) => (
        <details key={idx} className="group bg-slate-50 dark:bg-slate-900 rounded-lg p-4 cursor-pointer open:ring-1 open:ring-blue-500 transition-all">
          <summary className="flex items-center justify-between font-medium text-slate-800 dark:text-slate-200 list-none">
            <span className="flex gap-2"><span className="text-blue-500">#{idx + 1}</span> {ex.question || ex.problem}</span>
            <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90 text-slate-400" />
          </summary>
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-sm">
            <span className="font-bold block mb-1 text-green-600 dark:text-green-400">Solution:</span>
            {ex.solution}
          </div>
        </details>
      ))}
    </div>
  </div>
);
