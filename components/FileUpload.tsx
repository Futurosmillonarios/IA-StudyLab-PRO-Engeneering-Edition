import React, { useCallback, useState } from 'react';
import { Upload, FileText, CheckCircle, X, Loader2 } from 'lucide-react';

interface FileUploadProps {
  onFileLoaded: (text: string, fileName: string, pageCount: number) => void;
  onTextPasted: (text: string) => void;
  isLoading: boolean;
  hasFile: boolean;
  fileName: string | null;
  pageCount: number;
  extractPDF: (file: File) => Promise<void>;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileLoaded,
  onTextPasted,
  isLoading,
  hasFile,
  fileName,
  pageCount,
  extractPDF
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [manualText, setManualText] = useState("");

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf") {
        await extractPDF(file);
      } else {
        alert("Please upload a valid PDF file.");
      }
    }
  }, [extractPDF]);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await extractPDF(e.target.files[0]);
    }
  };

  const handleManualTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setManualText(e.target.value);
    onTextPasted(e.target.value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* PDF Upload Area */}
      <div 
        className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl transition-all duration-300 ${
          hasFile 
            ? "border-green-500 bg-green-50/10" 
            : dragActive 
              ? "border-blue-500 bg-blue-50/10" 
              : "border-slate-300 dark:border-slate-700 hover:border-blue-400"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="pdfInput"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          accept="application/pdf"
          onChange={handleChange}
          disabled={isLoading}
        />
        
        {isLoading ? (
          <div className="text-center text-blue-500">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-3" />
            <p className="font-semibold">Processing PDF...</p>
          </div>
        ) : hasFile ? (
          <div className="text-center text-green-600 dark:text-green-400">
            <CheckCircle className="w-12 h-12 mx-auto mb-3" />
            <h3 className="text-lg font-bold truncate max-w-xs mx-auto">{fileName}</h3>
            <p className="text-sm opacity-80">{pageCount} pages processed</p>
            <p className="text-xs mt-2 text-slate-500">Click or drag to replace</p>
          </div>
        ) : (
          <div className="text-center text-slate-500 dark:text-slate-400">
            <Upload className="w-12 h-12 mx-auto mb-3 text-blue-500" />
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Import PDF</h3>
            <p className="text-sm mt-1">Drag & Drop or Click to Upload</p>
            <p className="text-xs mt-2 opacity-60">Engineered for lecture notes & slides</p>
          </div>
        )}
      </div>

      {/* Manual Text Area */}
      <div className="relative flex flex-col">
        <div className="flex items-center justify-between mb-2">
           <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
             <FileText className="w-4 h-4" />
             Or Paste Content
           </label>
           {hasFile && <span className="text-xs text-orange-500">PDF active - text input disabled</span>}
        </div>
        <textarea
          className="w-full h-full min-h-[200px] p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none resize-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          placeholder="Paste text from clipboard if you don't have a PDF..."
          value={manualText}
          onChange={handleManualTextChange}
          disabled={hasFile || isLoading}
        />
      </div>
    </div>
  );
};
