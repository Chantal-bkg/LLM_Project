// server.js
import express from "express";
import "dotenv/config";
import cors from "cors";
import fs from "fs";
import path from "path";
import { generateFinancialReport } from "./services/llmService.js";

const app = express();
app.use(express.json());

// Autoriser le frontend Lovable
app.use(cors({
  origin: "https://financer-gems.lovable.app",
  methods: ["GET", "POST"]
}));

// Route pour générer le rapport et télécharger le fichier
app.post("/api/generate-report", async (req, res) => {
  try {
    const financialData = req.body;

    // Générer le rapport via LLM
    const reportText = await generateFinancialReport(financialData);

    // Créer un fichier temporaire
    const fileName = `rapport_${Date.now()}.txt`;
    const filePath = path.join("./", fileName);
    fs.writeFileSync(filePath, reportText);

    // Envoyer le fichier au frontend
    res.download(filePath, "rapport_financier.txt", (err) => {
      if (err) console.error(err);
      // Supprimer le fichier après l'envoi
      fs.unlinkSync(filePath);
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la génération du rapport",
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log("🚀 API LLM Rapport Financier démarrée sur http://localhost:3000");
  console.log("GEMINI KEY:", process.env.GEMINI_API_KEY);
});
