import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, BookOpen, BookMarked, ArrowLeft } from "lucide-react";
import VerbCard from "@/components/VerbCard";
import Quiz from "@/components/Quiz";
import { verbLevels } from "@/data/verbs";
import { verbQuizzesByLevel } from "@/data/verbQuizzes";

const tabs = [
  { id: "learn", label: "Apprendre", icon: BookOpen },
  { id: "notebook", label: "Mon Carnet", icon: BookMarked },
] as const;

type TabId = (typeof tabs)[number]["id"] | "quiz";

const BADGE_CONFIG: Record<number, { emoji: string; label: string }> = {
  1: { emoji: "📖", label: "Apprenti" },
  2: { emoji: "🗺️", label: "Explorateur" },
  3: { emoji: "✈️", label: "Voyageur" },
  4: { emoji: "⚔️", label: "Aventurier" },
  5: { emoji: "🛡️", label: "Chevalier" },
  6: { emoji: "🧙", label: "Sage" },
  7: { emoji: "📚", label: "Érudit" },
  8: { emoji: "🏆", label: "Champion" },
  9: { emoji: "⭐", label: "Légende" },
  10: { emoji: "👑", label: "Maître" },
};

interface NotebookWord {
  id: number;
  english: string;
  french: string;
}

const Anglais = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>("learn");
  const [activeLevel, setActiveLevel] = useState(1);
  const [unlockedLevels, setUnlockedLevels] = useState<Set<number>>(new Set([1]));

  // Notebook state
  const [words, setWords] = useState<NotebookWord[]>([]);
  const [newEnglish, setNewEnglish] = useState("");
  const [newFrench, setNewFrench] = useState("");

  const level = verbLevels.find((l) => l.id === activeLevel)!;
  const isUnlocked = unlockedLevels.has(activeLevel);

  const handleQuizPass = (levelId: number) => {
    const next = levelId + 1;
    if (next <= verbLevels.length) {
      setUnlockedLevels((prev) => new Set([...prev, next]));
    }
  };

  const addWord = () => {
    if (!newEnglish.trim() || !newFrench.trim()) return;
    setWords((prev) => [...prev, { id: Date.now(), english: newEnglish.trim(), french: newFrench.trim() }]);
    setNewEnglish("");
    setNewFrench("");
  };

  const removeWord = (id: number) => {
    setWords((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => navigate("/")} className="p-2 rounded-full hover:bg-accent transition-colors">
            <ArrowLeft size={20} className="text-foreground" />
          </button>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border-[3px] border-primary bg-card flex items-center justify-center text-2xl shadow-md animate-pulse-pink">
              {BADGE_CONFIG[Math.max(...Array.from(unlockedLevels))].emoji}
            </div>
            <span className="text-[10px] font-semibold text-primary mt-0.5">
              {BADGE_CONFIG[Math.max(...Array.from(unlockedLevels))].label}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-foreground">🇬🇧 Anglais</h1>
            <p className="text-muted-foreground text-xs">Les verbes irréguliers, Illy ! 🌸</p>
          </div>
        </div>
      </header>

      {/* Level selector (learn & quiz only) */}
      {(activeTab === "learn" || activeTab === "quiz") && (
        <div className="max-w-2xl mx-auto px-4 pt-4">
          <div className="flex gap-2">
            {verbLevels.map((l) => {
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

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === "learn" && isUnlocked && (
          <div className="space-y-3">
            {level.verbs.map((verb, i) => (
              <div key={`${activeLevel}-${i}`} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <VerbCard number={i + 1} {...verb} />
              </div>
            ))}
            <div className="pt-8 flex justify-center animate-fade-in-up" style={{ animationDelay: `${level.verbs.length * 60}ms` }}>
              <button
                onClick={() => setActiveTab("quiz")}
                className="relative group cursor-pointer flex items-center gap-2"
              >
                <span className="text-5xl animate-wiggle inline-block group-hover:scale-110 transition-transform">
                  {BADGE_CONFIG[activeLevel].emoji}
                </span>
                <div className="relative bg-card border border-border rounded-full px-4 py-1.5 shadow-sm whitespace-nowrap">
                  <span className="text-sm font-semibold text-primary">Verbe Quiz, Illy ? 🌟</span>
                  <div className="absolute top-1/2 -translate-y-1/2 -left-1.5 w-3 h-3 bg-card border-l border-b border-border rotate-45" />
                </div>
              </button>
            </div>
          </div>
        )}

        {activeTab === "quiz" && isUnlocked && (
          <div className="bg-card rounded-2xl p-6 shadow-md border border-border animate-fade-in-up">
            <h2 className="text-xl font-bold text-card-foreground mb-2">🏆 Débloque ton badge, Illy !</h2>
            <p className="text-muted-foreground text-sm mb-4">
              Réponds correctement pour devenir <strong>{level.badge}</strong>
            </p>
            <Quiz
              key={activeLevel}
              questions={verbQuizzesByLevel[activeLevel]}
              badge={level.badge}
              badgeEmoji={level.badgeEmoji}
              animalEmoji={BADGE_CONFIG[activeLevel].emoji}
              isFinalLevel={activeLevel === 3}
              onPass={() => handleQuizPass(activeLevel)}
              onGoToNextLevel={() => {
                const next = Math.min(activeLevel + 1, verbLevels.length);
                setActiveLevel(next);
                setActiveTab("learn");
              }}
            />
          </div>
        )}

        {activeTab === "notebook" && (
          <div className="space-y-6 animate-fade-in-up">
            {/* Add word form */}
            <div className="bg-card rounded-2xl p-6 shadow-md border border-border">
              <h2 className="text-lg font-bold text-card-foreground mb-4">📝 Ajouter un mot</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Mot en anglais"
                  value={newEnglish}
                  onChange={(e) => setNewEnglish(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none text-sm transition-colors"
                />
                <input
                  type="text"
                  placeholder="Traduction"
                  value={newFrench}
                  onChange={(e) => setNewFrench(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addWord()}
                  className="flex-1 px-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none text-sm transition-colors"
                />
                <button
                  onClick={addWord}
                  className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition whitespace-nowrap"
                >
                  + Ajouter
                </button>
              </div>
            </div>

            {/* Word list */}
            <div className="bg-card rounded-2xl p-6 shadow-md border border-border">
              <h2 className="text-lg font-bold text-card-foreground mb-4">📚 Mon Carnet de Lecture</h2>
              {words.length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-6">
                  Ton carnet est vide, Illy ! Ajoute tes premiers mots 🌸
                </p>
              ) : (
                <div className="space-y-2">
                  {words.map((word) => (
                    <div
                      key={word.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-primary/5 border border-primary/15 transition-all duration-200 hover:bg-primary/10"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-bold text-card-foreground text-sm">{word.english}</span>
                        <span className="text-muted-foreground text-xs">→</span>
                        <span className="text-muted-foreground text-sm italic">{word.french}</span>
                      </div>
                      <button
                        onClick={() => removeWord(word.id)}
                        className="text-xs text-destructive hover:text-destructive/80 font-medium shrink-0 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {words.length > 0 && (
                <p className="text-xs text-muted-foreground mt-4 text-center">
                  {words.length} mot{words.length > 1 ? "s" : ""} dans ton carnet, Illy ! 💪
                </p>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-card/95 backdrop-blur-md border-t border-border">
        <div className="max-w-2xl mx-auto flex">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id || (tab.id === "learn" && activeTab === "quiz");
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all duration-300 ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-xs ${isActive ? "font-bold" : "font-medium"}`}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Anglais;
