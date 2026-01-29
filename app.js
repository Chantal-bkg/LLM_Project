import express from "express";

const app = express();
app.use(express.json());

app.post("/api/generate-financial-report", async (req, res) => {
  const data = req.body;

  // 1. Construction du prompt
  const prompt = `
Tu es un analyste financier professionnel.
Génère un rapport financier clair, structuré et professionnel.

Entreprise : ${data.entreprise}
Secteur : ${data.secteur}
Période : ${data.periode}
Devise : ${data.devise}

Chiffre d'affaires : ${data.chiffre_affaires}
Charges : ${data.charges}
Résultat net : ${data.resultat_net}
Trésorerie : ${data.tresorerie}
Dettes : ${data.dettes}

Événements clés : ${data.evenements_cles}

Structure le rapport avec :
- Résumé exécutif
- Performance financière
- Situation financière
- Analyse et perspectives
- Conclusion
`;

  // 2. Appel simulé du LLM
  const rapportFinal = `
📊 RAPPORT FINANCIER - ${data.periode}

Résumé exécutif :
L'entreprise ${data.entreprise} a connu une année marquée par une croissance soutenue,
portée par ${data.evenements_cles.toLowerCase()}.

Performance financière :
Le chiffre d'affaires atteint ${data.chiffre_affaires} ${data.devise},
avec un résultat net positif traduisant une bonne maîtrise des charges.

Situation financière :
La trésorerie reste confortable et le niveau d'endettement est maîtrisé,
assurant une stabilité financière.

Perspectives :
L'entreprise prévoit de renforcer ses investissements et d'étendre ses activités.

Conclusion :
La situation financière est saine et permet d'envisager l'avenir avec confiance.
`;

  // 3. Réponse API
  res.json({
    status: "success",
    rapport: rapportFinal
  });
});

app.listen(3000, () => {
  console.log("API LLM Rapport Financier lancée sur le port 3000");
});
