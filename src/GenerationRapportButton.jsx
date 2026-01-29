import React, { useState } from "react";

const GenerateReportButton = () => {
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const financialData = {
        // Mets ici les données financières que tu veux envoyer
        revenue: 50000,
        expenses: 20000,
        profit: 30000
      };

      const response = await fetch("http://localhost:3000/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(financialData)
      });

      // Ici on récupère le fichier blob
      const blob = await response.blob();

      // Crée un lien temporaire pour le téléchargement
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "rapport_financier.txt"; // Nom du fichier téléchargé
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Erreur lors de la génération du rapport :", error);
      alert("Impossible de générer le rapport !");
    }
    setLoading(false);
  };

  return (
    <button
      onClick={handleGenerateReport}
      disabled={loading}
      style={{
        padding: "10px 20px",
        backgroundColor: "#4F46E5",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}
    >
      {loading ? "Génération en cours..." : "Télécharger le rapport"}
    </button>
  );
};

export default GenerateReportButton;
