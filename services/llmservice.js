import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildFinancialPrompt } from "../utils/promptbuilder.js";

// Initialisation Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateFinancialReport(data) {
  // 1️⃣ Construire le prompt
  const prompt = buildFinancialPrompt(data);

  // 2️⃣ Choisir le modèle Gemini
  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview"
  });

  // 3️⃣ Appel API Gemini
  const result = await model.generateContent({
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }]
      }
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 900
    }
  });

  // 4️⃣ Texte généré
  const generatedReport = result.response.text();

  return generatedReport;
}

// AIzaSyACdIPkiOlObNcRSvUMVusE4f1N-PDJJXQ