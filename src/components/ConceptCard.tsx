interface ConceptCardProps {
  number: number;
  emoji: string;
  title: string;
  description: string;
  example?: string;
}

const ConceptCard = ({ number, emoji, title, description, example }: ConceptCardProps) => {
  return (
    <div
      className="group rounded-2xl bg-card p-6 shadow-md border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-default"
      style={{ animationDelay: `${number * 80}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
          {emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-primary bg-accent px-2 py-0.5 rounded-full">
              #{number}
            </span>
            <h3 className="font-bold text-card-foreground text-lg">{title}</h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
          {example && (
            <p className="mt-2 text-xs text-primary/80 bg-accent/50 rounded-lg px-3 py-2 italic">
              💡 {example}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConceptCard;
