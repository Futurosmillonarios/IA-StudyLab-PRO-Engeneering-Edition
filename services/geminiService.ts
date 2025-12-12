import { GoogleGenAI, SchemaType } from "@google/genai";
import { EngineeringBranch, MathLevel, DepthLevel, StudyMaterialType, GeneratedContent } from "../types";

// Initialize Gemini Client lazily inside the function to avoid top-level crashes
// if process.env is undefined during module evaluation.

const buildSystemPrompt = (branch: EngineeringBranch) => {
  return `You are IA StudyLab PRO, an expert engineering tutor specializing in ${branch}. 
  Your goal is to convert raw, potentially messy text from PDFs into structured, high-quality study materials for engineering students.
  Focus on technical accuracy, clarity, and practical application.
  Always return valid JSON.`;
};

const buildUserPrompt = (
  text: string, 
  branch: EngineeringBranch, 
  level: MathLevel, 
  depth: DepthLevel, 
  materials: Set<StudyMaterialType>
) => {
  const materialList = Array.from(materials).join(", ");
  
  return `
    Analyze the following text content extracted from an engineering document.
    
    Context Configuration:
    - Engineering Branch: ${branch}
    - Math Level: ${level}
    - Depth of Analysis: ${depth}
    
    Requested Outputs: ${materialList}
    
    SOURCE TEXT START:
    ${text.slice(0, 100000)} 
    SOURCE TEXT END
    
    Instructions:
    Generate a JSON object where keys correspond to the requested outputs.
    - For 'explanation': Provide a clear, pedagogical explanation of the core concepts.
    - For 'summary': A technical summary emphasizing key points.
    - For 'flashcards': An array of objects with 'term' and 'definition'.
    - For 'formulas': An array of objects with 'name', 'formula' (LaTeX or text), and 'description'.
    - For 'exercises_basic' / 'exercises_intermediate': Arrays of {question, solution}.
    - For 'exam_problems': Array of {problem, solution} (more complex).
    - For 'quiz': Array of {question, options (array of strings), answer (string)}.
    - For 'glossary': Array of {term, definition}.
    - For 'analogies': A string containing simple analogies to explain complex topics.

    Ensure math is formatted clearly. If the text is noisy (headers, footers), ignore the noise and focus on the subject matter.
  `;
};

export const generateStudyMaterial = async (
  text: string,
  branch: EngineeringBranch,
  level: MathLevel,
  depth: DepthLevel,
  materials: Set<StudyMaterialType>
): Promise<GeneratedContent> => {

  try {
    // Initialize client here. This assumes the environment has substituted process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: buildSystemPrompt(branch),
        responseMimeType: "application/json",
      },
      contents: buildUserPrompt(text, branch, level, depth, materials),
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");

    return JSON.parse(jsonText) as GeneratedContent;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
