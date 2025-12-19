
import { GoogleGenAI } from "@google/genai";

// Fix: Strictly follow initialization guidelines for GoogleGenAI with process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAlgorithmExplanation = async (
  currentArray: number[],
  stepDescription: string,
  fullArray: number[]
) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Explain the current state of a Merge Sort algorithm.
        Initial Full Array: [${fullArray.join(', ')}]
        Current Sub-array being processed: [${currentArray.join(', ')}]
        Current Action: ${stepDescription}

        Provide a concise, professional explanation of why this step is happening in the context of divide-and-conquer.
      `,
      config: {
        systemInstruction: "You are an expert Computer Science educator. Keep explanations under 60 words. Use simple but precise terms.",
        temperature: 0.7,
      },
    });

    // Fix: Using property access .text as per guidelines
    return response.text;
  } catch (error) {
    console.error("Gemini Explanation Error:", error);
    return "The algorithm is recursively dividing the array into smaller halves until it reaches base cases of single elements, then merging them back in sorted order.";
  }
};
