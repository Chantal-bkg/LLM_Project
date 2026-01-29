// src/components/FinancialForm.jsx
import { useState } from "react";
import { generateReport } from "../services/api";

export default function FinancialForm() {
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);

    const data = {
      entreprise: "FasoTech Services",
      secteur: "Services numériques",
      periode: "2025",
      devise: "FCFA",
      chiffre_affaires: 1850000000,
      charges: 1320000000,
      resultat_net: 410000000,
      tresorerie: 280000000,
      dettes: 190000000,
      evenements_cles: "Expansion régionale et signature de contrats publics"
    };

    const result = await generateReport(data);
    setReport(result || "Erreur lors de la génération du rapport");
    setLoading(false);
  };

  return (
    <div>
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Génération..." : "Générer le rapport"}
      </button>
      <pre style={{ whiteSpace: "pre-wrap", marginTop: "20px" }}>{report}</pre>
    </div>
  );
}
