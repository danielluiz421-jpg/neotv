
import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_CHANNELS, MOCK_MOVIES, MOCK_SERIES } from "../constants";

// Initialize the GoogleGenAI client using the API key strictly from process.env.API_KEY as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIRecommendations = async (userPrompt: string) => {
  try {
    const context = `
      You are an expert TV concierge. Here is our library:
      Channels: ${JSON.stringify(MOCK_CHANNELS.map(c => c.name))}
      Movies: ${JSON.stringify(MOCK_MOVIES.map(m => m.title))}
      Series: ${JSON.stringify(MOCK_SERIES.map(s => s.title))}

      Based on the user prompt, suggest the best matches from this library.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: context + "\nUser: " + userPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reasoning: { type: Type.STRING },
            suggestedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["reasoning", "suggestedIds"]
        }
      }
    });

    // Access the .text property directly and provide a fallback for safety.
    const text = response.text || "{}";
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { reasoning: "Unable to reach AI assistant right now.", suggestedIds: [] };
  }
};
