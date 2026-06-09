import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { religions } from '../data/religions';
import ReligionCard from '../components/ReligionCard';

export default function Explore() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = religions.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.overview.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
      <p className="section-tag mb-2">✦ Sacred Knowledge</p>
      <h1 className="text-4xl font-display font-bold text-ink mb-3">Explore Religions</h1>
      <p className="text-ink-light mb-8 max-w-2xl">
        Delve into the history, principles, rituals, and mysteries of the world's major faiths.
        Click any religion to read its full teaching.
      </p>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Search religions…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((r) => (
          <ReligionCard key={r.id} religion={r} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-ink-faded">
          <div className="text-4xl mb-3">🔍</div>
          <p>No religions found for "{search}"</p>
        </div>
      )}

      <div className="mt-12 parchment-card p-6 text-center">
        <p className="section-tag mb-2">Ready to explore differences?</p>
        <h2 className="font-display text-2xl text-ink mb-4">Compare Two Religions Side by Side</h2>
        <button className="btn-primary" onClick={() => navigate('/compare')}>
          Go to Compare →
        </button>
      </div>
    </div>
  );
}
