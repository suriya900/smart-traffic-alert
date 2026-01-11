
import { GoogleGenAI, Type } from "@google/genai";
import { UserReport, RouteSegment } from "../types";

// Initialize AI with the environment-provided API key strictly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTrafficPatterns = async (reports: UserReport[], segments: RouteSegment[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `
        Analyze the following traffic data:
        Segments: ${JSON.stringify(segments)}
        Current Reports: ${JSON.stringify(reports)}
        
        Provide a smart traffic prediction and suggest if any route has a >25% delay threshold breach. 
        Focus on whether alternative routes are viable.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING },
            thresholdBreaches: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            alternateRouteSuggestion: { type: Type.STRING }
          },
          required: ["analysis", "thresholdBreaches", "alternateRouteSuggestion"]
        }
      }
    });
    
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Analysis failed", error);
    return null;
  }
};

export const predictNextRoute = async (history: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        User commute history: ${history.join(', ')}. 
        Based on this, predict the likely next route. 
        Return a JSON object with:
        - prediction: string (the full descriptive prediction)
        - learnedRoute: { from: string, to: string, typicalTime: string } (if a pattern is strong)
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prediction: { type: Type.STRING },
            learnedRoute: {
              type: Type.OBJECT,
              properties: {
                from: { type: Type.STRING },
                to: { type: Type.STRING },
                typicalTime: { type: Type.STRING }
              },
              required: ["from", "to", "typicalTime"]
            }
          },
          required: ["prediction"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Prediction failed", error);
    return { prediction: "Commute pattern analysis unavailable." };
  }
};
