import { useNavigate } from 'react-router-dom';

export default function ReligionCard({ religion, compact = false }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/explore/${religion.id}`)}
      className="parchment-card p-5 text-left hover:shadow-lg hover:border-gold transition-all duration-200 group w-full cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <span
          className="text-3xl leading-none mt-1 select-none"
          style={{ color: religion.color }}
        >
          {religion.symbol}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg font-semibold text-ink group-hover:text-gold-dark transition-colors">
            {religion.name}
          </h3>
          <p className="text-xs text-ink-faded mt-0.5">{religion.origin}</p>
          <p className="text-xs text-ink-faded">{religion.followers} followers</p>
          {!compact && (
            <p className="text-sm text-ink-light mt-2 leading-relaxed line-clamp-3">
              {religion.overview}
            </p>
          )}
        </div>
      </div>
      {!compact && (
        <div className="mt-3 pt-3 border-t border-parchment-300 flex flex-wrap gap-1">
          {religion.keyConcepts.slice(0, 3).map((c) => (
            <span
              key={c}
              className="text-xs px-2 py-0.5 bg-parchment-200 border border-parchment-300 rounded-sm text-ink-faded"
            >
              {c}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
