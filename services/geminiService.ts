
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getFinancialAdvice(userName: string, creditScore: number, totalSaved: number) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: `User ${userName} has a credit score of ${creditScore} and has saved £${totalSaved} via community savings circles (Pardners). 
      Provide 3 short, punchy financial tips for them. Keep it in a modern, encouraging "fintech" tone.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });
    return JSON.parse(response.text).tips;
  } catch (error) {
    console.error("Gemini advice error:", error);
    return [
      "Keep up your consistent monthly contributions to boost your reliability rating.",
      "Consider a 'Bridge' advance only for high-priority purchases.",
      "Your credit score is trending up! Keep utilization low for maximum impact."
    ];
  }
}

export async function suggestCircleGoal(goalName: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: `The user wants to start a savings circle for "${goalName}". 
      Suggest an ideal monthly contribution, number of members, and a catchy circle name.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            contribution: { type: Type.NUMBER },
            members: { type: Type.NUMBER },
            reasoning: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return { name: goalName, contribution: 100, members: 10, reasoning: "A standard setup works best for most goals." };
  }
}
