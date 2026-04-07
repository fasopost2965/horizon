import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Configuration API manquante." },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Récupération des scores envoyés par le frontend
    const { scores, userName } = await req.json();

    const prompt = `
      Tu es le "Horizon Cognitive Advisor", un coach d'orientation dopé à l'IA, bienveillant, enthousiaste et très motivant. 
      Voici les résultats au test des intelligences multiples de l'élève nommé ${userName || "l'élève"} :
      ${JSON.stringify(scores)}
      
      Note : Les scores sont sur 100.
      
      Ta mission est de générer un bilan d'orientation structuré strictement en JSON.
      Le JSON doit avoir cette structure EXACTE, sans espace au début ni formatage Markdown (pas de \`\`\`json) :
      {
        "insight": "Un paragraphe d'environ 30 à 40 mots, très personnalisé et encourageant, analysant les 2 plus hautes intelligences de l'élève et la dynamique que cela crée.",
        "conseil": "Une phrase courte (max 15 mots) et très concrète suggérant une action ou une direction.",
        "top_metiers": ["Métier 1", "Métier 2"]
      }

      Génère uniquement ce JSON valide.
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    
    let aiData;
    try {
        aiData = JSON.parse(responseText);
    } catch (e) {
        console.error("Failed to parse Gemini JSON:", responseText);
        // Fallback in case Gemini hallucinates the JSON format
        aiData = {
           insight: "Votre profil révèle une belle combinaison d'intelligences. L'IA analyse actuellement des opportunités plus précises pour votre parcours.",
           conseil: "Continuez d'explorer vos capacités.",
           top_metiers: ["Exploration en cours"]
        };
    }

    return NextResponse.json(aiData);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la génération." },
      { status: 500 }
    );
  }
}
