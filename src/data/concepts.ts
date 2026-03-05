export interface Concept {
  emoji: string;
  title: string;
  description: string;
  example?: string;
}

export interface Level {
  id: number;
  label: string;
  badge: string;
  badgeEmoji: string;
  concepts: Concept[];
}

export const levels: Level[] = [
  {
    id: 1,
    label: "Les Bases",
    badge: "Apprenti Testeur",
    badgeEmoji: "🎓",
    concepts: [
      { emoji: "🐛", title: "Le Bug", description: "C'est quand l'application fait une erreur.", example: "On clique sur un bouton et rien ne se passe." },
      { emoji: "📋", title: "Le Test Case", description: "C'est une liste d'étapes à suivre pour vérifier que tout marche bien." },
      { emoji: "🔍", title: "Le Testeur", description: "C'est le détective qui cherche les erreurs avant les utilisateurs." },
      { emoji: "✅", title: "Le Test Positif", description: "Vérifier que ça marche quand on utilise l'appli normalement." },
      { emoji: "❌", title: "Le Test Négatif", description: "Vérifier que l'appli ne casse pas si on fait n'importe quoi.", example: "Mettre des lettres dans un champ de téléphone." },
      { emoji: "⚡", title: "Le Cas Limite", description: "Tester les extrêmes.", example: "Une commande de 0 article ou de 1 million d'articles." },
      { emoji: "🔄", title: "Le Test de Non-Régression", description: "Vérifier qu'une nouvelle fonction n'a pas cassé ce qui marchait déjà." },
      { emoji: "🏷️", title: "L'Anomalie", description: "C'est le nom poli qu'on donne à un Bug." },
      { emoji: "🎯", title: "La Recette", description: "C'est le moment où on valide que tout est prêt pour sortir." },
      { emoji: "📖", title: "Le Scénario", description: "C'est une petite histoire qui décrit un parcours utilisateur.", example: "\"Je me connecte, j'achète un pain, je paie.\"" },
    ],
  },
  {
    id: 2,
    label: "Devenir Expert",
    badge: "Expert Testeur",
    badgeEmoji: "🥇",
    concepts: [
      { emoji: "💨", title: "Le Test de Fumée (Smoke Test)", description: "C'est un test très rapide pour voir si l'application s'allume et ne \"fume\" pas dès le début." },
      { emoji: "🏎️", title: "Le Test de Performance", description: "C'est pour vérifier si l'application reste rapide même quand 1 000 personnes l'utilisent en même temps." },
      { emoji: "♿", title: "Le Test d'Accessibilité", description: "C'est vérifier que les personnes qui ont des difficultés (comme les malvoyants) peuvent aussi utiliser l'appli." },
      { emoji: "🎨", title: "L'UI (User Interface)", description: "C'est tout ce qu'on voit sur l'écran (les boutons, les images, les couleurs roses). On teste si c'est joli et bien placé." },
      { emoji: "🧭", title: "L'UX (User Experience)", description: "C'est pour savoir si l'application est facile à utiliser et si on ne se perd pas dedans." },
      { emoji: "🗺️", title: "Le Test Exploratoire", description: "C'est quand on se promène dans l'appli sans plan précis, juste pour essayer de trouver des erreurs cachées." },
      { emoji: "🚨", title: "La Priorité d'un Bug", description: "C'est décider si on doit réparer le bug tout de suite (urgent) ou si on peut attendre un peu." },
      { emoji: "🖐️", title: "Le Testeur Manuel", description: "C'est quand on teste avec ses propres doigts et ses yeux, sans robot." },
      { emoji: "🤖", title: "L'Automatisation", description: "C'est quand on écrit un petit programme (un robot) qui fait les tests à notre place, très vite." },
      { emoji: "📊", title: "Le Jeu de Données", description: "C'est la liste d'informations qu'on utilise pour tester.", example: "Une liste de faux noms et de faux emails." },
    ],
  },
];
