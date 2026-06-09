import { useState } from 'react';
import { religions } from '../data/religions';

const FIELDS = [
  { key: 'deity', label: 'Deity Concept' },
  { key: 'sacredText', label: 'Sacred Text' },
  { key: 'afterlife', label: 'Afterlife Belief' },
  { key: 'origin', label: 'Origin' },
  { key: 'followers', label: 'Followers' },
];

function Selector({ value, onChange, exclude }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink text-sm font-serif focus:outline-none focus:border-gold"
    >
      <option value="">Select a religion…</option>
      {religions
        .filter((r) => r.id !== exclude)
        .map((r) => (
          <option key={r.id} value={r.id}>
            {r.symbol} {r.name}
          </option>
        ))}
    </select>
  );
}

export default function Compare() {
  const [leftId, setLeftId] = useState('christianity');
  const [rightId, setRightId] = useState('islam');

  const left = religions.find((r) => r.id === leftId);
  const right = religions.find((r) => r.id === rightId);

  return (
    <div className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
      <p className="section-tag mb-2">✦ Side by Side</p>
      <h1 className="text-4xl font-display font-bold text-ink mb-3">Compare Religions</h1>
      <p className="text-ink-light mb-8">
        Select two religions and explore their similarities and differences across key dimensions.
      </p>

      {/* Selectors */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div>
          <label className="section-tag block mb-2">Left Religion</label>
          <Selector value={leftId} onChange={setLeftId} exclude={rightId} />
        </div>
        <div>
          <label className="section-tag block mb-2">Right Religion</label>
          <Selector value={rightId} onChange={setRightId} exclude={leftId} />
        </div>
      </div>

      {left && right && (
        <>
          {/* Headers */}
          <div className="grid grid-cols-[1fr_80px_1fr] gap-2 mb-6">
            <div className="parchment-card p-4 text-center">
              <div className="text-4xl mb-1" style={{ color: left.color }}>{left.symbol}</div>
              <h2 className="font-display text-xl font-bold text-ink">{left.name}</h2>
            </div>
            <div className="flex items-center justify-center text-2xl text-gold font-display">vs</div>
            <div className="parchment-card p-4 text-center">
              <div className="text-4xl mb-1" style={{ color: right.color }}>{right.symbol}</div>
              <h2 className="font-display text-xl font-bold text-ink">{right.name}</h2>
            </div>
          </div>

          {/* Comparison rows */}
          <div className="space-y-3 mb-8">
            {FIELDS.map(({ key, label }) => (
              <div key={key} className="grid grid-cols-[1fr_80px_1fr] gap-2 items-stretch">
                <div className="parchment-card p-4 text-sm text-ink-light leading-relaxed">
                  {left[key]}
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-xs text-ink-faded text-center leading-tight section-tag">
                    {label}
                  </div>
                </div>
                <div className="parchment-card p-4 text-sm text-ink-light leading-relaxed">
                  {right[key]}
                </div>
              </div>
            ))}
          </div>

          {/* Principles comparison */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {[left, right].map((rel) => (
              <div key={rel.id} className="parchment-card p-5">
                <h3 className="font-display text-lg font-semibold text-ink mb-3">
                  {rel.symbol} {rel.name} — Core Principles
                </h3>
                <ul className="space-y-2">
                  {rel.principles.map((p, i) => (
                    <li key={i} className="flex gap-2 text-sm text-ink-light">
                      <span className="text-gold mt-0.5">✦</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Rituals comparison */}
          <div className="grid grid-cols-2 gap-6">
            {[left, right].map((rel) => (
              <div key={rel.id} className="parchment-card p-5">
                <h3 className="font-display text-lg font-semibold text-ink mb-3">
                  {rel.symbol} {rel.name} — Rituals
                </h3>
                <ul className="space-y-2">
                  {rel.rituals.map((r, i) => (
                    <li key={i} className="flex gap-2 text-sm text-ink-light">
                      <span className="text-gold mt-0.5">◆</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
