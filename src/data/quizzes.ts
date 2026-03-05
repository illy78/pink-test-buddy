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
  3: [
    { question: "Que teste le Test d'API ?", options: ["Les couleurs de l'appli", "Les tuyaux cachés entre deux applications", "La vitesse de l'appli", "Le design des boutons"], correct: 1 },
    { question: "Qu'est-ce qu'un Bug Critique ?", options: ["Un petit bug sans importance", "La plus grosse erreur possible, l'appli s'arrête net", "Un bug de couleur", "Un bug déjà réparé"], correct: 1 },
    { question: "Qu'est-ce que la Régression ?", options: ["Un nouveau bug jamais vu", "Un vieux bug réparé qui revient", "Un test de performance", "Un rapport de test"], correct: 1 },
    { question: "Qu'est-ce qu'un Environnement de Test ?", options: ["L'appli des vrais clients", "Une copie de l'appli pour tester sans risque", "Le bureau du testeur", "Un type de bug"], correct: 1 },
    { question: "Que signifie le Test E2E (Bout en Bout) ?", options: ["Tester seulement le début", "Tester tout le chemin du début à la fin", "Tester uniquement la base de données", "Tester la sécurité"], correct: 1 },
  ],
};
