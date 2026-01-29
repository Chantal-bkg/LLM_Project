// services/api.js
import axios from "axios";

const API_URL = "http://localhost:3000/api/generate-report";

export async function generateReport(financialData) {
  try {
    const response = await axios.post(API_URL, financialData);
    return response.data.report;
  } catch (error) {
    console.error("Erreur API:", error.response?.data || error.message);
    return null;
  }
}
