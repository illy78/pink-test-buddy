import type { QuizQuestion } from "@/components/Quiz";

export const quizzesByLevel: Record<number, QuizQuestion[]> = {
  1: [
    { question: "C'est quoi un test négatif ?", options: ["Vérifier que l'appli marche normalement", "Faire une action incorrecte pour tester la solidité", "Tester les extrêmes comme 0 ou 1 million", "Vérifier qu'une nouvelle fonction n'a rien cassé"], correct: 1 },
    { question: "Qu'est-ce qu'une anomalie ?", options: ["Un test qui réussit", "Le nom poli qu'on donne à un Bug", "Une nouvelle fonctionnalité", "Un scénario de test"], correct: 1 },
    { question: "Qu'est-ce que la Recette ?", options: ["Un gâteau au chocolat 🍰", "Le moment où on valide que tout est prêt pour sortir", "Une liste de courses", "Un type de bug"], correct: 1 },
  ],
  2: [
    { question: "Que vérifie le Test de Fumée (Smoke Test) ?", options: ["Que l'appli est rapide", "Que l'appli s'allume et fonctionne au minimum", "Que l'UI est jolie", "Que les données sont correctes"], correct: 1 },
    { question: "Quelle est la différence entre UI et UX ?", options: ["UI = ce qu'on voit, UX = comment on l'utilise", "UI = les tests, UX = les bugs", "Aucune différence", "UI = le code, UX = le design"], correct: 0 },
    { question: "Qu'est-ce que l'automatisation des tests ?", options: ["Tester avec ses doigts", "Écrire un programme qui fait les tests à notre place", "Supprimer les bugs automatiquement", "Créer des scénarios manuels"], correct: 1 },
    { question: "Qu'est-ce qu'un Jeu de Données ?", options: ["Un jeu vidéo pour testeurs", "La liste d'informations utilisées pour tester", "Un rapport de bugs", "Un outil de performance"], correct: 1 },
  ],
};
