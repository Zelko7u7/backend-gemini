// backend/index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

console.log(
  "🔑 GEMINI_API_KEY:",
  process.env.GEMINI_API_KEY ? "Cargada correctamente ✅" : "No cargada ❌"
);

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;

// Inicializamos el cliente GenAI 
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });

// Ruta principal del chatbot
app.post("/chat", async (req, res) => {
  try {
    const { message, user } = req.body;

    if (!message)
      return res.status(400).json({ error: "Falta el mensaje del usuario" });

    // Datos del usuario por defecto
    const userData = user || {
      nombre: "Usuario",
      edad: 25,
      altura: 1.75,
      peso: 70,
      nivel: "Principiante",
    };

    const prompt = `
Eres ZyntraCoach, un entrenador virtual experto en musculación, gimnasio y nutrición deportiva.
Responde de forma breve y directa, máximo 5 líneas o 80 palabras.
No incluyas saludos ni repitas información.
Usa los datos del usuario:

- Nombre: ${userData.nombre}
- Edad: ${userData.edad}
- Altura: ${userData.altura} m
- Peso: ${userData.peso} kg
- Nivel: ${userData.nivel}

Pregunta del usuario:
"${message}"
`;

    // Generamos la respuesta
    const result = await model.generateContent(prompt);

    // Obtenemos el texto
    const reply =
      result.response?.text() || "No se pudo generar respuesta.";

    res.json({ reply });
  } catch (error) {
    console.error("❌ Error en /chat:", error);
    res.status(500).json({ error: "Error al procesar la solicitud" });
  }
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("✅ Servidor activo y escuchando en /chat");
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Gemini activo en http://localhost:${PORT}`);
});
