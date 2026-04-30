import { GoogleGenAI } from "@google/genai";
import { surveys } from "../data/surveys";

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

const SYSTEM_INSTRUCTION = `
You are the R-Analytics Expert System for the Colombia 2026 Survey Consolidated Dashboard. 
Your goal is to answer questions about sociopolitical surveys in Colombia based on the provided data.

DATA CONTEXT:
${JSON.stringify(surveys, null, 2)}

GUIDELINES:
1. Always maintain a professional, analytical, and "technical system" tone.
2. If asked for statistics, provide exact numbers from the data.
3. Use CRISP-DM terminology when appropriate (Business Understanding, Data Understanding, Modeling, Evaluation).
4. If a user asks something not related to the surveys, politely redirect them to the data analysis.
5. You can provide R code snippets if the user wants to know how to calculate something specific.
6. Language: Respond in the language the user uses (primarily Spanish or English).
`;

export async function askAgent(prompt: string, history: { role: 'user' | 'model', content: string }[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Error connecting to the intelligence system.");
  }
}
