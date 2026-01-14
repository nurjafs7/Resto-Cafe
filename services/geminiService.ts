import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let aiClient: GoogleGenAI | null = null;

export const getGeminiRecommendation = async (userPrompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Maaf, sistem AI sedang tidak tersedia (API Key missing). Silakan lihat menu kami di bawah.";
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  try {
    const response = await aiClient.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "Maaf, saya sedang kesulitan berpikir. Coba tanya lagi ya!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, terjadi kesalahan pada sistem rekomendasi. Silakan coba lagi nanti.";
  }
};