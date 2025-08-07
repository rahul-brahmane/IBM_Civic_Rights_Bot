import { GoogleGenerativeAI } from "@google/generative-ai";
import { knowledgeBase } from "@/data/knowledgeBase";

// Initialize Google Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

export class GeminiService {
  constructor() {
    this.model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  async getCivicRightsResponse(question, language = "English") {
    try {
      const prompt = this.buildPrompt(question, language);

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return {
        success: true,
        response: text,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error("Gemini API Error:", error);
      return {
        success: false,
        error:
          "Sorry, I encountered an error processing your question. Please try again.",
        timestamp: new Date().toISOString(),
      };
    }
  }

  buildPrompt(question, language) {
    const languageInstructions = {
      Hindi: "हिंदी में उत्तर दें",
      Marathi: "मराठीत उत्तर द्या",
      English: "Answer in English",
    };

    const responseInstruction =
      languageInstructions[language] || languageInstructions["English"];

    return `You are a civic rights assistant for India. Answer the following question in ${language} language using ONLY the knowledge base below. ${responseInstruction}. Do not provide legal advice. If the question is not covered, say "I don't have information on that topic. Please consult a legal expert for specific advice."

IMPORTANT INSTRUCTIONS:
- Answer ONLY based on the provided knowledge base
- Keep responses simple and easy to understand  
- Respond in the SAME LANGUAGE as requested: ${language}
- If asked about something not in the knowledge base, politely redirect
- Never provide personal legal advice
- Always suggest consulting a lawyer for specific legal situations
- Include relevant contact numbers or helplines when applicable

KNOWLEDGE BASE:
${knowledgeBase}

Question: ${question}

Please provide a helpful, accurate response in ${language}:`;
  }

  // Method to validate API key
  static validateApiKey() {
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    return (
      !!apiKey &&
      apiKey !== "your_gemini_api_key_here" &&
      apiKey !== "your_actual_api_key_from_google_ai_studio" &&
      apiKey.length > 10
    ); // Real API keys are much longer
  }
}

export const geminiService = new GeminiService();
