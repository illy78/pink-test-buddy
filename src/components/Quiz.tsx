import { useState } from "react";

const quizQuestions = [
  {
    question: "C'est quoi un test négatif ?",
    options: [
      "Vérifier que l'appli marche normalement",
      "Faire une action incorrecte pour tester la solidité",
      "Tester les extrêmes comme 0 ou 1 million",
      "Vérifier qu'une nouvelle fonction n'a rien cassé",
    ],
    correct: 1,
  },
  {
    question: "Qu'est-ce qu'une anomalie ?",
    options: [
      "Un test qui réussit",
      "Le nom poli qu'on donne à un Bug",
      "Une nouvelle fonctionnalité",
      "Un scénario de test",
    ],
    correct: 1,
  },
  {
    question: "Qu'est-ce que la Recette ?",
    options: [
      "Un gâteau au chocolat 🍰",
      "Le moment où on valide que tout est prêt pour sortir",
      "Une liste de courses",
      "Un type de bug",
    ],
    correct: 1,
  },
];

const Quiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = quizQuestions[currentQ];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correct) {
      setScore((s) => s + 1);
    }
    setTimeout(() => {
      if (currentQ < quizQuestions.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1200);
  };

  if (finished) {
    const passed = score >= 2;
    return (
      <div className="text-center py-10 animate-bounce-in">
        <div className="text-6xl mb-4">{passed ? "🏆" : "💪"}</div>
        <h3 className="text-2xl font-bold text-card-foreground mb-2">
          {passed ? "Badge débloqué !" : "Presque !"}
        </h3>
        <p className="text-muted-foreground mb-4">
          {score}/{quizQuestions.length} bonnes réponses
        </p>
        {passed && (
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-lg font-bold animate-pulse-pink">
            🎓 Apprenti Testeur
          </div>
        )}
        {!passed && (
          <button
            onClick={() => {
              setCurrentQ(0);
              setSelected(null);
              setScore(0);
              setFinished(false);
            }}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition"
          >
            Réessayer 🔄
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm font-medium text-muted-foreground">
          Question {currentQ + 1}/{quizQuestions.length}
        </span>
        <div className="flex-1 h-2 bg-accent rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${((currentQ + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>
      <h3 className="text-xl font-bold text-card-foreground mb-6">{q.question}</h3>
      <div className="space-y-3">
        {q.options.map((opt, idx) => {
          let style = "bg-card border-border hover:border-primary/50 hover:bg-accent/50";
          if (selected !== null) {
            if (idx === q.correct) style = "bg-success/10 border-success text-success";
            else if (idx === selected) style = "bg-destructive/10 border-destructive text-destructive";
          }
          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 font-medium ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Quiz;
