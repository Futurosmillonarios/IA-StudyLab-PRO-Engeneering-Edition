import React, { useState } from 'react';
import { EngineeringBranch, MathLevel, DepthLevel, StudyMaterialType, GeneratedContent } from './types';
import { extractTextFromPDF } from './services/pdfService';
import { generateStudyMaterial } from './services/geminiService';
import { FileUpload } from './components/FileUpload';
import { Controls } from './components/Controls';
import { ResultsView } from './components/ResultsView';
import { Atom, Zap, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  // --- State ---
  const [extractedText, setExtractedText] = useState<string>("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  
  const [branch, setBranch] = useState<EngineeringBranch>(EngineeringBranch.GENERAL);
  const [mathLevel, setMathLevel] = useState<MathLevel>(MathLevel.MEDIUM);
  const [depth, setDepth] = useState<DepthLevel>(DepthLevel.MEDIUM);
  const [selectedMaterials, setSelectedMaterials] = useState<Set<StudyMaterialType>>(new Set([StudyMaterialType.SUMMARY, StudyMaterialType.FORMULAS]));
  
  const [isProcessingPdf, setIsProcessingPdf] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);

  // --- Handlers ---
  const handleExtractPDF = async (file: File) => {
    setIsProcessingPdf(true);
    setFileName(file.name);
    try {
      const result = await extractTextFromPDF(file);
      setExtractedText(result.text);
      setPageCount(result.pageCount);
    } catch (error) {
      console.error("PDF Failed", error);
      alert("Failed to extract text from PDF. Please ensure it is a valid text-based PDF.");
      setFileName(null);
      setPageCount(0);
    } finally {
      setIsProcessingPdf(false);
    }
  };

  const handleToggleMaterial = (material: StudyMaterialType) => {
    const newSet = new Set(selectedMaterials);
    if (newSet.has(material)) {
      newSet.delete(material);
    } else {
      newSet.add(material);
    }
    setSelectedMaterials(newSet);
  };

  const handleGenerate = async () => {
    if (!extractedText) return;
    if (selectedMaterials.size === 0) {
      alert("Please select at least one material type.");
      return;
    }

    setIsGenerating(true);
    setGeneratedContent(null);

    try {
      const content = await generateStudyMaterial(
        extractedText,
        branch,
        mathLevel,
        depth,
        selectedMaterials
      );
      setGeneratedContent(content);
    } catch (error) {
      console.error("Generation failed", error);
      alert("AI Generation failed. Please try again later.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to start over? This will clear current results.")) {
      setExtractedText("");
      setFileName(null);
      setPageCount(0);
      setGeneratedContent(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-200 dark:selection:bg-blue-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-90">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-blue-500/20 shadow-lg">
              <Atom className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">
              IA StudyLab <span className="text-blue-600">PRO</span>
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            {generatedContent && (
               <button 
                 onClick={handleReset}
                 className="flex items-center gap-2 text-slate-600 hover:text-red-500 transition-colors mr-2"
                 title="Start Over"
               >
                 <RefreshCw className="w-4 h-4" />
                 <span className="hidden md:inline">Reset</span>
               </button>
            )}
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-600"></div>
            <span className="hidden md:flex items-center gap-1 text-slate-400"><Zap className="w-3 h-3" /> v2.1.0</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        
        {/* Intro */}
        {!generatedContent && (
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-slate-800 dark:text-white leading-tight">
              Turn Chaos into <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">Structured Knowledge</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              The ultimate AI study companion for engineering students. <br className="hidden md:block" />
              Upload your PDF lecture notes and instantly get summaries, quizzes, and formulas.
            </p>
          </div>
        )}

        {/* Step 1: Upload */}
        <section className={generatedContent ? "hidden" : "block animate-fade-in-up"}>
          <FileUpload 
            extractPDF={handleExtractPDF}
            onFileLoaded={(txt, name, pages) => {
              setExtractedText(txt);
              setFileName(name);
              setPageCount(pages);
            }}
            onTextPasted={setExtractedText}
            isLoading={isProcessingPdf}
            hasFile={!!fileName}
            fileName={fileName}
            pageCount={pageCount}
          />
        </section>

        {/* Step 2 & 3: Configure & Generate */}
        <section className={generatedContent ? "hidden" : "block animate-fade-in-up delay-100"}>
           <Controls 
             branch={branch}
             setBranch={setBranch}
             mathLevel={mathLevel}
             setMathLevel={setMathLevel}
             depth={depth}
             setDepth={setDepth}
             selectedMaterials={selectedMaterials}
             toggleMaterial={handleToggleMaterial}
             onGenerate={handleGenerate}
             canGenerate={extractedText.length > 50}
             isGenerating={isGenerating}
           />
        </section>

        {/* Step 4: Results */}
        {generatedContent && (
          <section className="mb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Generated Materials</h2>
              <span className="text-sm text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                Source: {fileName || "Manual Text"}
              </span>
            </div>
            <ResultsView content={generatedContent} />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 text-center text-slate-500 text-sm mt-auto">
        <p>© 2024 IA StudyLab PRO. Engineered for Engineers.</p>
        <p className="mt-2 opacity-60 text-xs">Powered by Google Gemini 2.5 Flash</p>
      </footer>
    </div>
  );
};

export default App;
