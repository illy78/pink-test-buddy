import { useState } from "react";
import { Lock } from "lucide-react";
import ConceptCard from "@/components/ConceptCard";
import Quiz from "@/components/Quiz";
import { levels } from "@/data/concepts";
import { quizzesByLevel } from "@/data/quizzes";

const tabs = [
  { id: "learn", label: "📚 Apprendre" },
  { id: "quiz", label: "🧠 Quiz" },
  { id: "generator", label: "🤖 Générateur IA" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const BADGE_CONFIG: Record<number, { emoji: string; label: string }> = {
  1: { emoji: "🐱", label: "Débutant" },
  2: { emoji: "🐈", label: "Intermédiaire" },
  3: { emoji: "🐯", label: "Expert" },
};

const LEVEL_ICONS = ["🌱", "🚀", "👑"];

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabId>("learn");
  const [activeLevel, setActiveLevel] = useState(1);
  const [unlockedLevels, setUnlockedLevels] = useState<Set<number>>(new Set([1]));

  const level = levels.find((l) => l.id === activeLevel)!;
  const isUnlocked = unlockedLevels.has(activeLevel);

  const handleQuizPass = (levelId: number) => {
    const next = levelId + 1;
    if (next <= levels.length) {
      setUnlockedLevels((prev) => new Set([...prev, next]));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-center gap-3">
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full border-[3px] border-primary bg-card flex items-center justify-center text-3xl shadow-md animate-pulse-pink">
              {BADGE_CONFIG[Math.max(...Array.from(unlockedLevels))].emoji}
            </div>
            <span className="text-[10px] font-semibold text-primary mt-1">
              {BADGE_CONFIG[Math.max(...Array.from(unlockedLevels))].label}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">🌸 My Coach Test</h1>
            <p className="text-muted-foreground text-sm">Apprends le test en rose et en t'amusant !</p>
          </div>
        </div>
      </header>

      <nav className="max-w-2xl mx-auto px-4 pt-4">
        <div className="flex gap-2 bg-accent/50 p-1.5 rounded-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {(activeTab === "learn" || activeTab === "quiz") && (
        <div className="max-w-2xl mx-auto px-4 pt-4">
          <div className="flex gap-2">
            {levels.map((l) => {
              const unlocked = unlockedLevels.has(l.id);
              return (
                <button
                  key={l.id}
                  onClick={() => unlocked && setActiveLevel(l.id)}
                  className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 border-2 relative ${
                    !unlocked
                      ? "border-border bg-muted text-muted-foreground opacity-60 cursor-not-allowed"
                      : activeLevel === l.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  {!unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted/60 rounded-xl z-10">
                      <Lock className="text-muted-foreground" size={20} />
                    </div>
                  )}
                  <span className="block text-lg">{unlocked ? BADGE_CONFIG[l.id].emoji : LEVEL_ICONS[l.id - 1]}</span>
                  <span className="block text-xs mt-0.5">Niveau {l.id}</span>
                  <span className="block text-xs">{l.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === "learn" && isUnlocked && (
          <div className="space-y-4">
            {level.concepts.map((concept, i) => (
              <div key={`${activeLevel}-${i}`} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <ConceptCard number={i + 1} {...concept} />
              </div>
            ))}
            <div className="pt-8 flex justify-center animate-fade-in-up" style={{ animationDelay: `${level.concepts.length * 60}ms` }}>
              <button
                onClick={() => setActiveTab("quiz")}
                className="relative group cursor-pointer flex items-center gap-2"
                aria-label="Passer le quiz"
              >
                {/* Animal */}
                <span className="text-6xl animate-wiggle inline-block group-hover:scale-110 transition-transform">
                  {BADGE_CONFIG[activeLevel].emoji}
                </span>
                {/* Speech bubble */}
                <div className="relative bg-card border border-border rounded-full px-4 py-1.5 shadow-sm whitespace-nowrap">
                  <span className="text-sm font-semibold text-primary">Quiz now?</span>
                  <div className="absolute top-1/2 -translate-y-1/2 -left-1.5 w-3 h-3 bg-card border-l border-b border-border rotate-45" />
                </div>
              </button>
            </div>
          </div>
        )}

        {activeTab === "quiz" && isUnlocked && (
          <div className="bg-card rounded-2xl p-6 shadow-md border border-border animate-fade-in-up">
            <h2 className="text-xl font-bold text-card-foreground mb-2">🏆 Débloque ton badge !</h2>
            <p className="text-muted-foreground text-sm mb-4">
              Réponds correctement pour devenir <strong>{level.badge}</strong>
            </p>
            <Quiz
              key={activeLevel}
              questions={quizzesByLevel[activeLevel]}
              badge={level.badge}
              badgeEmoji={level.badgeEmoji}
              animalEmoji={BADGE_CONFIG[activeLevel].emoji}
              isFinalLevel={activeLevel === 3}
              onPass={() => handleQuizPass(activeLevel)}
              onGoToNextLevel={() => {
                const next = Math.min(activeLevel + 1, levels.length);
                setActiveLevel(next);
                setActiveTab("learn");
              }}
            />
          </div>
        )}

        {activeTab === "generator" && (
          <div className="bg-card rounded-2xl p-6 shadow-md border border-border animate-fade-in-up text-center">
            <div className="text-5xl mb-4">🤖</div>
            <h2 className="text-xl font-bold text-card-foreground mb-2">Générateur de Tests IA</h2>
            <p className="text-muted-foreground text-sm mb-6">Décris une fonctionnalité et l'IA t'inventera des cas de test !</p>
            <textarea
              placeholder="Ex: Un formulaire d'inscription avec email et mot de passe..."
              className="w-full p-4 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none h-32 text-sm transition-colors"
            />
            <button className="mt-4 bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold text-base hover:opacity-90 transition animate-pulse-pink">
              ✨ Générer les tests
            </button>
            <p className="text-xs text-muted-foreground mt-4">💡 Connecte l'IA Coach pour activer cette fonctionnalité</p>
          </div>
        )}
      </main>
      <footer className="max-w-2xl mx-auto px-4 pb-8 pt-2 text-center">
        <button
          onClick={() => { if (window.confirm("Es-tu sûr de vouloir recommencer ? Ta progression sera effacée.")) { setUnlockedLevels(new Set([1])); setActiveLevel(1); setActiveTab("learn"); } }}
          className="text-xs text-muted-foreground underline hover:text-foreground transition-colors"
        >
          Réinitialiser la progression
        </button>
      </footer>
    </div>
  );
};

export default Index;
