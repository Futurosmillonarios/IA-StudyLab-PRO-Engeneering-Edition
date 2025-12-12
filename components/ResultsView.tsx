import React, { useState } from 'react';
import { GeneratedContent } from '../types';
import { Copy, Download, ChevronRight, BookOpen, PenTool, Layout, ClipboardList } from 'lucide-react';

interface ResultsViewProps {
  content: GeneratedContent;
}

type TabType = 'study' | 'reference' | 'practice';

export const ResultsView: React.FC<ResultsViewProps> = ({ content }) => {
  const [activeTab, setActiveTab] = useState<TabType>('study');

  // Check if content exists for tabs to conditionally show them
  const hasStudy = !!(content.explanation || content.summary || content.analogies);
  const hasReference = !!((content.formulas?.length) || (content.glossary?.length) || (content.flashcards?.length));
  const hasPractice = !!((content.exercises_basic?.length) || (content.exercises_intermediate?.length) || (content.exam_problems?.length) || (content.quiz?.length));

  return (
    <div className="animate-fade-in-up">
      {/* Tabs Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm w-fit mx-auto">
        <TabButton 
          active={activeTab === 'study'} 
          onClick={() => setActiveTab('study')} 
          icon={<BookOpen className="w-4 h-4" />}
          label="Study & Concepts"
          disabled={!hasStudy}
        />
        <TabButton 
          active={activeTab === 'reference'} 
          onClick={() => setActiveTab('reference')} 
          icon={<Layout className="w-4 h-4" />}
          label="Reference Tools"
          disabled={!hasReference}
        />
        <TabButton 
          active={activeTab === 'practice'} 
          onClick={() => setActiveTab('practice')} 
          icon={<PenTool className="w-4 h-4" />}
          label="Practice & Quiz"
          disabled={!hasPractice}
        />
      </div>

      {/* Tab Content */}
      <div className="space-y-8 min-h-[400px]">
        {activeTab === 'study' && (
          <div className="space-y-8 animate-fade-in-up">
             {content.explanation && (
              <ResultCard title="Clear Explanation" color="blue">
                 <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                   {content.explanation}
                 </div>
              </ResultCard>
            )}

            {content.summary && (
              <ResultCard title="Technical Summary" color="emerald">
                 <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-lg border-l-4 border-emerald-500">
                   {content.summary}
                 </div>
              </ResultCard>
            )}

            {content.analogies && (
               <ResultCard title="Simple Analogies" color="pink">
                  <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap italic">
                   {content.analogies}
                 </div>
               </ResultCard>
             )}
          </div>
        )}

        {activeTab === 'reference' && (
          <div className="space-y-8 animate-fade-in-up">
            {content.formulas && content.formulas.length > 0 && (
              <ResultCard title="Formula Sheet" color="red">
                <div className="grid gap-4">
                  {content.formulas.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center gap-4 hover:border-red-200 transition-colors">
                      <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded border border-slate-300 dark:border-slate-600 font-mono text-lg font-bold text-slate-800 dark:text-slate-200 min-w-[150px] text-center shadow-sm select-all">
                        {item.formula}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white">{item.name}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ResultCard>
            )}

            {content.flashcards && content.flashcards.length > 0 && (
              <ResultCard title="Flashcards" color="amber">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.flashcards.map((card, idx) => (
                    <div key={idx} className="group perspective h-40 cursor-pointer">
                      <div className="relative w-full h-full bg-gradient-to-br from-amber-50 to-white dark:from-slate-800 dark:to-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all p-6 flex flex-col items-center justify-center text-center overflow-hidden">
                         <h5 className="font-bold text-lg text-slate-800 dark:text-slate-200 mb-2">{card.term}</h5>
                         <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{card.definition}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ResultCard>
            )}

            {content.glossary && content.glossary.length > 0 && (
              <ResultCard title="Glossary" color="teal">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {content.glossary.map((item, idx) => (
                      <div key={idx} className="flex gap-2 text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
                         <span className="font-bold text-slate-800 dark:text-slate-200 min-w-[120px]">{item.term}:</span>
                         <span className="text-slate-600 dark:text-slate-400">{item.definition}</span>
                      </div>
                    ))}
                 </div>
              </ResultCard>
            )}
          </div>
        )}

        {activeTab === 'practice' && (
          <div className="space-y-8 animate-fade-in-up">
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
            
             {content.quiz && content.quiz.length > 0 && (
              <ResultCard title="Mini Quiz" color="purple">
                <div className="space-y-4">
                  {content.quiz.map((q, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                      <p className="font-semibold text-slate-800 dark:text-white mb-3">Q{idx + 1}: {q.question}</p>
                      <div className="space-y-2 pl-2">
                        {q.options.map((opt, oIdx) => (
                          <div key={oIdx} className={`text-sm p-3 rounded-md transition-colors ${opt === q.answer ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 font-medium border border-green-200 dark:border-green-800' : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-transparent'}`}>
                            {String.fromCharCode(65+oIdx)}. {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </ResultCard>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Helper Components ---

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string; disabled: boolean }> = ({ active, onClick, icon, label, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
      ${active 
        ? 'bg-blue-600 text-white shadow-md' 
        : disabled 
          ? 'opacity-40 cursor-not-allowed text-slate-400'
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
      }`}
  >
    {icon}
    {label}
  </button>
);

const ResultCard: React.FC<{ title: string; children: React.ReactNode; color: string }> = ({ title, children, color }) => {
  const colorClasses: Record<string, string> = {
    blue: "border-blue-500",
    emerald: "border-emerald-500",
    red: "border-red-500",
    amber: "border-amber-500",
    indigo: "border-indigo-500",
    purple: "border-purple-500",
    pink: "border-pink-500",
    teal: "border-teal-500",
  };

  const bgClasses: Record<string, string> = {
    blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    red: "bg-red-500",
    amber: "bg-amber-500",
    indigo: "bg-indigo-500",
    purple: "bg-purple-500",
    pink: "bg-pink-500",
    teal: "bg-teal-500",
  }

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-xl shadow-md border-t-4 overflow-hidden ${colorClasses[color] || "border-slate-500"}`}>
      <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${bgClasses[color] || "bg-slate-500"}`}></span>
          {title}
        </h3>
        <div className="flex gap-2">
           <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-500 transition-colors" title="Copy Content">
            <Copy className="w-4 h-4" />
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
  <div className="bg-indigo-50/50 dark:bg-slate-800/50 p-4 rounded-xl border border-indigo-100 dark:border-slate-700">
    <h4 className="font-bold text-indigo-900 dark:text-indigo-300 mb-4 flex items-center gap-2">
      <ClipboardList className="w-4 h-4" />
      {title}
    </h4>
    <div className="grid gap-3">
      {exercises.map((ex, idx) => (
        <details key={idx} className="group bg-white dark:bg-slate-900 rounded-lg p-4 cursor-pointer open:ring-1 open:ring-indigo-500 transition-all border border-slate-200 dark:border-slate-700 shadow-sm">
          <summary className="flex items-start justify-between font-medium text-slate-800 dark:text-slate-200 list-none gap-4">
            <span className="flex gap-3 text-sm leading-relaxed">
              <span className="text-indigo-500 font-bold whitespace-nowrap">#{idx + 1}</span> 
              {ex.question || ex.problem}
            </span>
            <ChevronRight className="w-4 h-4 mt-0.5 transition-transform group-open:rotate-90 text-slate-400 shrink-0" />
          </summary>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm">
            <span className="font-bold block mb-1 text-green-600 dark:text-green-400">Solution:</span>
            {ex.solution}
          </div>
        </details>
      ))}
    </div>
  </div>
);
