import { GoogleGenAI, Type } from "@google/genai";
import { EngineeringBranch, MathLevel, DepthLevel, StudyMaterialType, GeneratedContent } from "../types";

// Define the schema for structured output to ensure valid JSON and correct types
const studyMaterialSchema = {
  type: Type.OBJECT,
  properties: {
    explanation: { type: Type.STRING, nullable: true },
    summary: { type: Type.STRING, nullable: true },
    flashcards: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING },
        },
        required: ["term", "definition"],
      },
      nullable: true,
    },
    formulas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          formula: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ["name", "formula", "description"],
      },
      nullable: true,
    },
    exercises_basic: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          solution: { type: Type.STRING },
        },
        required: ["question", "solution"],
      },
      nullable: true,
    },
    exercises_intermediate: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          solution: { type: Type.STRING },
        },
        required: ["question", "solution"],
      },
      nullable: true,
    },
    exam_problems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          problem: { type: Type.STRING },
          solution: { type: Type.STRING },
        },
        required: ["problem", "solution"],
      },
      nullable: true,
    },
    quiz: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          answer: { type: Type.STRING },
        },
        required: ["question", "options", "answer"],
      },
      nullable: true,
    },
    glossary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING },
        },
        required: ["term", "definition"],
      },
      nullable: true,
    },
    analogies: { type: Type.STRING, nullable: true },
  },
};

const buildSystemPrompt = (branch: EngineeringBranch) => {
  return `You are IA StudyLab PRO, an expert engineering tutor specializing in ${branch}. 
  Your goal is to convert raw, potentially messy text from PDFs into structured, high-quality study materials for engineering students.
  Focus on technical accuracy, clarity, and practical application.
  You MUST return the output strictly adhering to the JSON schema provided.`;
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
    - Populate strictly ONLY the fields in the JSON schema that correspond to the "Requested Outputs".
    - For requested fields:
        - 'explanation': Clear, pedagogical explanation.
        - 'summary': Technical summary.
        - 'flashcards': Key terms and definitions.
        - 'formulas': Extract relevant formulas.
        - 'exercises_basic' / 'exercises_intermediate': Practice questions with solutions.
        - 'exam_problems': Complex problems.
        - 'quiz': Multiple choice questions.
        - 'glossary': Technical terms.
        - 'analogies': Simple analogies for complex concepts.
    - Set all other schema fields to null.
    
    Ensure math is formatted clearly (you can use LaTeX syntax like $...$).
    Ignore noise (headers, footers) in the source text.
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
    // Safe API Key retrieval to prevent crashes in environments where process is undefined
    let apiKey = "";
    try {
        apiKey = process.env.API_KEY || "";
    } catch (e) {
        console.warn("process.env access failed, checking if API_KEY string injection worked otherwise.");
    }
    
    if (!apiKey) {
        throw new Error("API Key is missing. Please ensure process.env.API_KEY is configured.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: buildSystemPrompt(branch),
        responseMimeType: "application/json",
        responseSchema: studyMaterialSchema,
      },
      contents: buildUserPrompt(text, branch, level, depth, materials),
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response content from AI");

    // With responseSchema, the text is guaranteed to be JSON structure (or empty if failed)
    // We still parse it to be safe and type cast
    return JSON.parse(jsonText) as GeneratedContent;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
