interface VerbCardProps {
  number: number;
  infinitive: string;
  pastSimple: string;
  pastParticiple: string;
  translation: string;
}

const VerbCard = ({ number, infinitive, pastSimple, pastParticiple, translation }: VerbCardProps) => {
  return (
    <div className="group rounded-2xl bg-card p-5 shadow-md border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-default">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-sm font-bold text-primary group-hover:scale-110 transition-transform">
          #{number}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-bold text-card-foreground text-lg">🇬🇧 {infinitive}</h3>
            <span className="text-xs text-muted-foreground italic">({translation})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1.5 rounded-full border border-primary/20">
              Prétérit: <strong>{pastSimple}</strong>
            </span>
            <span className="text-xs font-semibold bg-accent text-accent-foreground px-3 py-1.5 rounded-full border border-border">
              P. Passé: <strong>{pastParticiple}</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerbCard;
