// We access the global pdfjsLib injected via CDN in index.html
// This avoids complex bundler configuration for workers in this environment.

export const extractTextFromPDF = async (file: File): Promise<{ text: string; pageCount: number }> => {
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();

    fileReader.onload = async (event) => {
      try {
        const arrayBuffer = event.target?.result;
        if (!arrayBuffer) {
          reject(new Error("Failed to read file"));
          return;
        }

        // @ts-ignore - pdfjsLib is loaded via CDN
        const pdfjsLib = window.pdfjsLib;
        if (!pdfjsLib) {
          reject(new Error("PDF.js library not loaded"));
          return;
        }

        // Set worker source explicitly if needed, though usually auto-detected with CDN
        pdfjsLib.GlobalWorkerOptions.workerSrc = '//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;
        
        let fullText = "";
        const pageCount = pdf.numPages;

        for (let i = 1; i <= pageCount; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          
          // Basic layout preservation logic
          const pageText = textContent.items
            // @ts-ignore
            .map((item) => item.str)
            .join(" ");
          
          fullText += `--- Page ${i} ---\n${pageText}\n\n`;
        }

        // Basic Cleanup
        const cleanText = fullText
          .replace(/\n\s*\n/g, '\n') // Remove excessive newlines
          .replace(/\s+/g, ' ')      // Normalize spaces
          .trim();

        resolve({ text: cleanText, pageCount });

      } catch (error) {
        console.error("PDF Parsing Error:", error);
        reject(error);
      }
    };

    fileReader.onerror = () => reject(new Error("File reading error"));
    fileReader.readAsArrayBuffer(file);
  });
};
