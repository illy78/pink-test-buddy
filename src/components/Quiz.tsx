import { useState } from "react";
import confetti from "canvas-confetti";

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

interface QuizProps {
  questions: QuizQuestion[];
  badge: string;
  badgeEmoji: string;
  animalEmoji: string;
  isFinalLevel?: boolean;
  onPass?: () => void;
  onGoToNextLevel?: () => void;
}

const firePinkConfetti = () => {
  const duration = 3000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.7 },
      colors: ["#e84393", "#fd79a8", "#fab1a0", "#ffffff", "#ff6b9d"],
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.7 },
      colors: ["#e84393", "#fd79a8", "#fab1a0", "#ffffff", "#ff6b9d"],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
};

const Quiz = ({ questions, badge, badgeEmoji, animalEmoji, isFinalLevel, onPass, onGoToNextLevel }: QuizProps) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[currentQ];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ((c) => c + 1);
        setSelected(null);
      } else {
        const finalScore = score + (idx === q.correct ? 1 : 0);
        const passed = finalScore >= Math.ceil(questions.length * 0.6);
        if (passed) {
          if (isFinalLevel) firePinkConfetti();
          onPass?.();
        }
        setFinished(true);
      }
    }, 1200);
  };

  if (finished) {
    const passed = score >= Math.ceil(questions.length * 0.6);
    return (
      <div className="text-center py-10 animate-bounce-in">
        <div className="text-6xl mb-4">{passed ? animalEmoji : "💪"}</div>
        <h3 className="text-2xl font-bold text-card-foreground mb-2">
          {passed ? (isFinalLevel ? "🎉 Félicitations, Maître !" : "Badge débloqué !") : "Presque !"}
        </h3>
        <p className="text-muted-foreground mb-4">
          {score}/{questions.length} bonnes réponses
        </p>
        {passed && (
          <>
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-lg font-bold animate-pulse-pink">
              {badgeEmoji} {badge}
            </div>
            <div className="mt-6">
              <button
                onClick={() => onGoToNextLevel?.()}
                className="text-sm text-primary italic hover:opacity-80 transition"
              >
                {isFinalLevel
                  ? "🌟 Tu as tout maîtrisé ! Tu es un vrai pro du test !"
                  : "🚀 Bravo ! Continue ton aventure avec le niveau suivant →"}
              </button>
            </div>
          </>
        )}
        {!passed && (
          <button
            onClick={() => { setCurrentQ(0); setSelected(null); setScore(0); setFinished(false); }}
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
          Question {currentQ + 1}/{questions.length}
        </span>
        <div className="flex-1 h-2 bg-accent rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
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
            <button key={idx} onClick={() => handleSelect(idx)} className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 font-medium ${style}`}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Quiz;
