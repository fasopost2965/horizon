"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type IntelligenceType = 
  | "Linguistique" 
  | "Logico-Mathématique" 
  | "Visuo-Spatiale" 
  | "Kinesthésique" 
  | "Musicale" 
  | "Interpersonnelle" 
  | "Intrapersonnelle" 
  | "Naturaliste";

export interface Question {
  id: number;
  text: string;
  type: IntelligenceType;
}

export const QUESTIONS: Question[] = [
  { id: 1, text: "Je trouve facile d'exprimer mes idées par écrit.", type: "Linguistique" },
  { id: 2, text: "J'aime résoudre des énigmes logiques ou des problèmes mathématiques.", type: "Logico-Mathématique" },
  { id: 3, text: "Je me repère facilement dans un nouvel endroit.", type: "Visuo-Spatiale" },
  { id: 4, text: "J'apprends mieux en manipulant des objets.", type: "Kinesthésique" },
  { id: 5, text: "Je fredonne souvent ou je bats la mesure inconsciemment.", type: "Musicale" },
  { id: 6, text: "Je comprends facilement ce que les autres ressentent.", type: "Interpersonnelle" },
  { id: 7, text: "Je connais bien mes forces et mes faiblesses.", type: "Intrapersonnelle" },
  { id: 8, text: "Je suis sensible aux changements de l'environnement naturel.", type: "Naturaliste" },
  { id: 9, text: "J'aime apprendre de nouveaux mots et les utiliser.", type: "Linguistique" },
  { id: 10, text: "Je cherche souvent à comprendre les causes et les effets des choses.", type: "Logico-Mathématique" },
  { id: 11, text: "Je préfère les explications avec des dessins ou des schémas.", type: "Visuo-Spatiale" },
  { id: 12, text: "J'ai besoin de bouger pour rester concentré pendant longtemps.", type: "Kinesthésique" },
  { id: 13, text: "Je remarque facilement les sons et les rythmes dans mon environnement.", type: "Musicale" },
  { id: 14, text: "J'aime travailler en équipe pour atteindre un objectif commun.", type: "Interpersonnelle" },
  { id: 15, text: "J'aime passer du temps seul pour réfléchir à mes projets.", type: "Intrapersonnelle" },
  { id: 16, text: "J'aime classer les objets ou les informations par catégories.", type: "Naturaliste" },
];

interface IntelligenceState {
  responses: Record<number, number>; // questionId -> value (1-5)
  setResponse: (id: number, val: number) => void;
  resetTest: () => void;
  getScores: () => Record<string, number>;
}

export const useIntelligenceStore = create<IntelligenceState>()(
  persist(
    (set, get) => ({
      responses: {},
      setResponse: (id, val) => set((state) => ({
        responses: { ...state.responses, [id]: val }
      })),
      resetTest: () => set({ responses: {} }),
      getScores: () => {
        const { responses } = get();
        const scores: Record<string, number> = {
          "Linguistique": 0,
          "Logico-Mathématique": 0,
          "Visuo-Spatiale": 0,
          "Kinesthésique": 0,
          "Musicale": 0,
          "Interpersonnelle": 0,
          "Intrapersonnelle": 0,
          "Naturaliste": 0,
        };

        const counts: Record<string, number> = { ...scores };

        QUESTIONS.forEach((q) => {
          const val = responses[q.id];
          if (val) {
            scores[q.type] += (val / 5) * 100;
            counts[q.type] += 1;
          }
        });

        // Compute average to get 0-100%
        Object.keys(scores).forEach((type) => {
          if (counts[type] > 0) {
            scores[type] = Math.round(scores[type] / counts[type]);
          } else {
            // Default mock values if no answer for this type yet
            scores[type] = 0;
          }
        });

        return scores;
      }
    }),
    { 
      name: 'horizon-intelligence-storage',
      // Ensure we can use this in SSR with Next.js (though this is a client store)
    }
  )
);
