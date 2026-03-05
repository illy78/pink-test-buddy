import { useState } from "react";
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

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabId>("learn");
  const [activeLevel, setActiveLevel] = useState(1);

  const level = levels.find((l) => l.id === activeLevel)!;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-extrabold text-foreground text-center">🌸 My Coach Test</h1>
          <p className="text-center text-muted-foreground text-sm mt-1">Apprends le test en rose et en t'amusant !</p>
        </div>
      </header>

      {/* Tabs */}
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

      {/* Level Selector (for learn & quiz) */}
      {(activeTab === "learn" || activeTab === "quiz") && (
        <div className="max-w-2xl mx-auto px-4 pt-4">
          <div className="flex gap-2">
            {levels.map((l) => (
              <button
                key={l.id}
                onClick={() => setActiveLevel(l.id)}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 border-2 ${
                  activeLevel === l.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground hover:border-primary/30"
                }`}
              >
                <span className="block text-lg">{l.id === 1 ? "🌱" : "🚀"}</span>
                <span className="block text-xs mt-0.5">Niveau {l.id}</span>
                <span className="block text-xs">{l.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === "learn" && (
          <div className="space-y-4">
            {level.concepts.map((concept, i) => (
              <div key={`${activeLevel}-${i}`} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <ConceptCard number={i + 1} {...concept} />
              </div>
            ))}
          </div>
        )}

        {activeTab === "quiz" && (
          <div className="bg-card rounded-2xl p-6 shadow-md border border-border animate-fade-in-up">
            <h2 className="text-xl font-bold text-card-foreground mb-2">🏆 Débloque ton badge !</h2>
            <p className="text-muted-foreground text-sm mb-4">
              Réponds correctement pour devenir <strong>{level.badge}</strong>
            </p>
            <Quiz key={activeLevel} questions={quizzesByLevel[activeLevel]} badge={level.badge} badgeEmoji={level.badgeEmoji} isFinalLevel={activeLevel === 3} />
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
    </div>
  );
};

export default Index;
