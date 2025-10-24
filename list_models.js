import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Inicializamos el cliente de Google Generative AI 
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listarModelos() {
  try {
    const models = await genAI.listModels();
    console.log("📋 Modelos disponibles:", models);
  } catch (error) {
    console.error("❌ Error listando modelos:", error);
  }
}

listarModelos();
