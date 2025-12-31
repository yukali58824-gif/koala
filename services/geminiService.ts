
import { GoogleGenAI } from "@google/genai";

// This service function interacts with Gemini to provide AI mentoring.
export const askKoalaAI = async (question: string) => {
  // Directly use process.env.API_KEY to initialize the GoogleGenAI client.
  // The key's availability is handled externally and assumed valid.
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    
    // Use ai.models.generateContent to query the model.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `你是一位來自「無尾熊學院 (Koala Academy)」的 AI 學習導師。你的個性冷靜、專業、且擅長鼓勵學生。請回答以下問題：${question}`,
      config: {
        systemInstruction: "你是一位資深 Python 與 AI 專家，請用繁體中文回答，語氣專業且富有邏輯。若問題無關程式或 AI，請委婉拒絕並引導回學習主題。",
      }
    });
    
    // Directly access the .text property of the response object.
    return response.text || "抱歉，我現在無法回答這個問題。";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "發生了一些錯誤，請稍後再試。";
  }
};
