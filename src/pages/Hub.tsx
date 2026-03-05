import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import illyAvatar from "@/assets/illy-avatar.jpg";

interface Bubble {
  id: string;
  label: string;
  emoji: string;
  active: boolean;
  size: number;
  angle: number;
  orbitRadius: number;
  speed: number;
  link?: string;
}

const BUBBLES: Bubble[] = [
  { id: "test", label: "TEST", emoji: "🧪", active: true, size: 80, angle: 0, orbitRadius: 160, speed: 0.3, link: "/test" },
  { id: "anglais", label: "ANGLAIS", emoji: "🇬🇧", active: true, size: 80, angle: 144, orbitRadius: 160, speed: 0.25, link: "/anglais" },
  { id: "maths", label: "MATHS", emoji: "📐", active: false, size: 60, angle: 72, orbitRadius: 180, speed: 0.2 },
  { id: "code", label: "CODE", emoji: "💻", active: false, size: 55, angle: 216, orbitRadius: 175, speed: 0.35 },
  { id: "design", label: "DESIGN", emoji: "🎨", active: false, size: 50, angle: 288, orbitRadius: 185, speed: 0.15 },
];

const Hub = () => {
  const navigate = useNavigate();
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTime((t) => t + 1), 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      {/* Title */}
      <h1 className="text-3xl font-extrabold text-foreground mb-2 z-10">🌸 Hub d'Illy</h1>
      <p className="text-muted-foreground text-sm mb-12 z-10">Choisis ton aventure, Illy ! ✨</p>

      {/* Orbit area */}
      <div className="relative w-[400px] h-[400px] flex items-center justify-center">
        {/* Central avatar */}
        <div className="absolute z-10 w-28 h-28 rounded-full border-4 border-primary bg-card shadow-xl flex items-center justify-center overflow-hidden animate-pulse-pink">
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/30 flex items-center justify-center">
            <span className="text-5xl">🌸</span>
          </div>
        </div>

        {/* Floating bubbles */}
        {BUBBLES.map((bubble) => {
          const angle = bubble.angle + time * bubble.speed;
          const rad = (angle * Math.PI) / 180;
          // Add gentle vertical wobble
          const wobble = Math.sin(time * 0.05 + bubble.angle) * 8;
          const x = Math.cos(rad) * bubble.orbitRadius;
          const y = Math.sin(rad) * bubble.orbitRadius * 0.7 + wobble;

          return (
            <button
              key={bubble.id}
              onClick={() => bubble.active && bubble.link && navigate(bubble.link)}
              disabled={!bubble.active}
              className="absolute transition-transform duration-100"
              style={{
                width: bubble.size,
                height: bubble.size,
                left: `calc(50% + ${x}px - ${bubble.size / 2}px)`,
                top: `calc(50% + ${y}px - ${bubble.size / 2}px)`,
              }}
            >
              <div
                className={`w-full h-full rounded-full flex flex-col items-center justify-center gap-0.5 transition-all duration-300 relative ${
                  bubble.active
                    ? "bg-primary/15 border-2 border-primary shadow-lg shadow-primary/20 hover:scale-110 hover:shadow-xl hover:shadow-primary/30 cursor-pointer backdrop-blur-sm"
                    : "bg-muted/40 border-2 border-border/50 opacity-50 cursor-not-allowed backdrop-blur-sm"
                }`}
              >
                {/* Bubble shine effect */}
                <div className="absolute top-1.5 left-2 w-4 h-3 rounded-full bg-white/30 rotate-[-30deg]" />

                <span className="text-lg leading-none">{bubble.emoji}</span>
                <span
                  className={`text-[9px] font-bold leading-none ${
                    bubble.active ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {bubble.label}
                </span>

                {!bubble.active && (
                  <div className="absolute inset-0 rounded-full flex items-center justify-center bg-muted/20">
                    <Lock className="text-muted-foreground" size={14} />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer hint */}
      <p className="text-xs text-muted-foreground mt-12 z-10">
        🔒 D'autres domaines arrivent bientôt, Illy !
      </p>
    </div>
  );
};

export default Hub;
