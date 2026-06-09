import { useParams, useNavigate } from 'react-router-dom';
import { getReligionById, religions } from '../data/religions';

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="font-display text-xl font-semibold text-ink mb-1">{title}</h2>
      <div className="border-t border-gold mb-4" />
      {children}
    </div>
  );
}

export default function ReligionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const religion = getReligionById(id);

  if (!religion) {
    return (
      <div className="text-center py-24">
        <p className="text-ink-faded">Religion not found.</p>
        <button className="btn-primary mt-4" onClick={() => navigate('/explore')}>Back to Explore</button>
      </div>
    );
  }

  const others = religions.filter((r) => r.id !== id).slice(0, 4);

  return (
    <div className="flex-1 max-w-6xl mx-auto px-6 py-10 w-full">
      <button
        onClick={() => navigate('/explore')}
        className="btn-ghost mb-6 pl-0 hover:pl-2 transition-all"
      >
        ← Back to All Religions
      </button>

      {/* Header */}
      <div className="parchment-card p-8 mb-8">
        <div className="flex items-start gap-5">
          <span className="text-6xl leading-none" style={{ color: religion.color }}>
            {religion.symbol}
          </span>
          <div className="flex-1">
            <p className="section-tag mb-1">World Religion</p>
            <h1 className="font-display text-4xl font-bold text-ink mb-3">{religion.name}</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {[
                { label: 'Origin', value: religion.origin },
                { label: 'Followers', value: religion.followers },
                { label: 'Deity', value: religion.deity },
                { label: 'Sacred Text', value: religion.sacredText },
              ].map(({ label, value }) => (
                <div key={label} className="bg-parchment-200 rounded-sm p-3">
                  <div className="text-xs text-ink-faded mb-0.5">{label}</div>
                  <div className="text-xs font-semibold text-ink">{value}</div>
                </div>
              ))}
            </div>
            <p className="text-ink-light leading-relaxed">{religion.overview}</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <Section title="Core Principles">
            <ul className="space-y-2">
              {religion.principles.map((p, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-light">
                  <span className="text-gold mt-0.5">✦</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Key Concepts">
            <div className="flex flex-wrap gap-2">
              {religion.keyConcepts.map((c) => (
                <span key={c} className="px-3 py-1 bg-parchment-200 border border-parchment-300 rounded-sm text-sm text-ink">
                  {c}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Afterlife Beliefs">
            <p className="text-sm text-ink-light leading-relaxed">{religion.afterlife}</p>
          </Section>
        </div>

        <div>
          <Section title="Rituals & Practices">
            <ul className="space-y-2">
              {religion.rituals.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-light">
                  <span className="text-gold mt-0.5">◆</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Holy Places">
            <div className="flex flex-wrap gap-2">
              {religion.holyPlaces.map((p) => (
                <span key={p} className="px-3 py-1 bg-parchment-200 border border-parchment-300 rounded-sm text-sm text-ink">
                  📍 {p}
                </span>
              ))}
            </div>
          </Section>
        </div>
      </div>

      {/* Compare + Related */}
      <div className="border-t border-parchment-300 pt-8 mt-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl text-ink">Other Religions</h2>
          <button className="btn-primary" onClick={() => navigate('/compare')}>
            Compare with Another →
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {others.map((r) => (
            <button
              key={r.id}
              onClick={() => navigate(`/explore/${r.id}`)}
              className="parchment-card p-4 text-center hover:border-gold transition-all group cursor-pointer"
            >
              <div className="text-3xl mb-2" style={{ color: r.color }}>{r.symbol}</div>
              <div className="text-sm font-semibold text-ink group-hover:text-gold-dark transition-colors">
                {r.name}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
