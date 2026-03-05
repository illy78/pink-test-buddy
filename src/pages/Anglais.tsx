import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Anglais = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="p-2 rounded-full hover:bg-accent transition-colors"
          >
            <ArrowLeft size={20} className="text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-foreground">🇬🇧 Anglais</h1>
            <p className="text-muted-foreground text-sm">Apprends l'anglais, Illy ! 🌸</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-card rounded-2xl p-8 shadow-md border border-border text-center animate-fade-in-up">
          <div className="text-5xl mb-4">🇬🇧</div>
          <h2 className="text-xl font-bold text-card-foreground mb-2">Coming Soon, Illy !</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Les cours d'anglais arrivent très bientôt. Reste motivée ! 💪🌸
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold text-sm hover:opacity-90 transition"
          >
            ← Retour au Hub
          </button>
        </div>
      </main>
    </div>
  );
};

export default Anglais;
