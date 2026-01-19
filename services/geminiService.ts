
import { GoogleGenAI, Type } from "@google/genai";
import { SmartSuggestion } from "../types";

export const getSmartTimerSuggestion = async (userInput: string): Promise<SmartSuggestion> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user wants a timer for: "${userInput}". Suggest an optimal duration and a creative label.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          durationSeconds: {
            type: Type.INTEGER,
            description: 'Recommended duration in seconds.'
          },
          label: {
            type: Type.STRING,
            description: 'A concise, catchy label for the timer.'
          },
          reasoning: {
            type: Type.STRING,
            description: 'A brief 1-sentence explanation of why this duration was chosen.'
          }
        },
        required: ['durationSeconds', 'label', 'reasoning']
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return {
      durationSeconds: data.durationSeconds || 300,
      label: data.label || 'New Task',
      reasoning: data.reasoning || 'Standard timer set.'
    };
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    return {
      durationSeconds: 300,
      label: 'Focus Session',
      reasoning: 'Default fallback used due to an error.'
    };
  }
};
