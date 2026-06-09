import { useState, useEffect } from 'react';
import { religions } from '../data/religions';

const DEITY_OPTIONS = [
  'Monotheistic — One all-powerful God',
  'Polytheistic — Many gods with distinct roles',
  'Pantheistic — God is the universe itself',
  'Non-theistic — No god; the universe is the highest power',
  'Henotheistic — Many gods, but one supreme above all',
  'Animistic — Spirits inhabit all things in nature',
  'Dualistic — Two equal opposing forces (light/dark)',
  'Other (describe below)',
];

const AFTERLIFE_OPTIONS = [
  'Reincarnation — souls are reborn based on past actions',
  'Heaven & Hell — eternal reward or punishment',
  'Union with the Divine — the soul merges with God',
  'Return to Nature — the self dissolves back into the world',
  'Ancestor realm — the dead watch over the living',
  'Nothing — death is the end; focus on this life',
  'Purgatory / spiritual progression — gradual purification',
  'Other (describe below)',
];

function FieldLabel({ children, required }) {
  return (
    <label className="block font-display text-sm font-semibold text-ink mb-1">
      {children}
      {required && <span className="text-gold ml-1">*</span>}
    </label>
  );
}

function Helper({ field, onInsert }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const examples = religions.map((r) => {
    const value =
      field === 'principles' ? r.principles
      : field === 'rituals' ? r.rituals
      : field === 'deity' ? r.deity
      : field === 'afterlife' ? r.afterlife
      : field === 'sacredText' ? r.sacredText
      : field === 'holyPlaces' ? r.holyPlaces.join(', ')
      : field === 'keyConcepts' ? r.keyConcepts.join(', ')
      : null;
    return { religion: r, value };
  });

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="text-xs text-gold hover:text-gold-dark underline underline-offset-2 cursor-pointer"
      >
        {open ? '▲ Hide inspiration' : '▼ See how other religions do this'}
      </button>

      {open && (
        <div className="mt-2 parchment-card p-3 space-y-2 max-h-64 overflow-y-auto">
          <p className="text-xs text-ink-faded mb-2 italic">
            Click a religion to preview, then use the insert button to copy ideas into your form.
          </p>
          {examples.map(({ religion, value }) => (
            <div key={religion.id}>
              <button
                type="button"
                onClick={() => setSelected(selected?.id === religion.id ? null : religion)}
                className="flex items-center gap-2 w-full text-left hover:bg-parchment-200 px-2 py-1 rounded-sm transition-colors cursor-pointer"
              >
                <span style={{ color: religion.color }}>{religion.symbol}</span>
                <span className="text-sm font-semibold text-ink">{religion.name}</span>
              </button>
              {selected?.id === religion.id && (
                <div className="ml-6 mt-1 mb-2 bg-parchment-200 rounded-sm p-2 text-xs text-ink-light">
                  {Array.isArray(value) ? (
                    <ul className="space-y-1">
                      {value.map((v, i) => (
                        <li key={i} className="flex gap-1">
                          <span className="text-gold">•</span> {v}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>{value}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onInsert(Array.isArray(value) ? value.join('\n') : value);
                      setOpen(false);
                      setSelected(null);
                    }}
                    className="mt-2 btn-primary text-xs py-1 px-3"
                  >
                    Use as inspiration ✦
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ResultCard({ data, onReset }) {
  return (
    <div className="parchment-card p-8 text-center">
      <p className="section-tag mb-3">✦ Your Faith Has Been Created ✦</p>
      <div className="text-6xl mb-4">{data.symbol || '✦'}</div>
      <h2 className="font-display text-4xl font-bold text-ink mb-2">{data.name}</h2>
      <p className="text-ink-faded italic mb-6">"{data.tagline}"</p>

      <div className="text-left space-y-6 max-w-2xl mx-auto">
        {[
          { label: 'Deity Concept', value: data.deity + (data.deityCustom ? ` — ${data.deityCustom}` : '') },
          { label: 'Sacred Text', value: data.sacredText },
          { label: 'Afterlife Belief', value: data.afterlife + (data.afterlifeCustom ? ` — ${data.afterlifeCustom}` : '') },
          { label: 'Holy Place', value: data.holyPlace },
        ].map(({ label, value }) => value && (
          <div key={label}>
            <div className="section-tag mb-1">{label}</div>
            <p className="text-ink text-sm">{value}</p>
          </div>
        ))}

        {data.principles && (
          <div>
            <div className="section-tag mb-2">Core Principles</div>
            <ul className="space-y-1">
              {data.principles.split('\n').filter(Boolean).map((p, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-light">
                  <span className="text-gold">✦</span> {p}
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.rituals && (
          <div>
            <div className="section-tag mb-2">Rituals & Practices</div>
            <ul className="space-y-1">
              {data.rituals.split('\n').filter(Boolean).map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-light">
                  <span className="text-gold">◆</span> {r}
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.keyConcepts && (
          <div>
            <div className="section-tag mb-2">Key Concepts</div>
            <div className="flex flex-wrap gap-2">
              {data.keyConcepts.split(',').filter(Boolean).map((c) => (
                <span key={c} className="px-3 py-1 bg-parchment-200 border border-parchment-300 rounded-sm text-sm text-ink">
                  {c.trim()}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-parchment-300">
        <button className="btn-primary" onClick={onReset}>
          Create Another Religion
        </button>
      </div>
    </div>
  );
}

const STORAGE_KEY = 'youvyn_create_form';

const INITIAL = {
  name: '', symbol: '', tagline: '', deity: '', deityCustom: '',
  sacredText: '', afterlife: '', afterlifeCustom: '',
  principles: '', rituals: '', keyConcepts: '', holyPlace: '',
};

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...INITIAL, ...JSON.parse(raw) } : INITIAL;
  } catch {
    return INITIAL;
  }
}

export default function Create() {
  const [form, setForm] = useState(loadSaved);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));
  const setField = (key) => (e) => set(key)(e.target.value);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Give your religion a name.';
    if (!form.deity) e.deity = 'Select a deity concept.';
    if (!form.principles.trim()) e.principles = 'Write at least one principle.';
    if (!form.afterlife) e.afterlife = 'Select an afterlife belief.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) return (
    <div className="flex-1 max-w-3xl mx-auto px-6 py-12 w-full">
      <ResultCard data={form} onReset={() => { localStorage.removeItem(STORAGE_KEY); setForm(INITIAL); setSubmitted(false); setErrors({}); }} />
    </div>
  );

  const err = (key) => errors[key] && (
    <p className="text-red-700 text-xs mt-1">{errors[key]}</p>
  );

  return (
    <div className="flex-1 max-w-3xl mx-auto px-6 py-12 w-full">
      <p className="section-tag mb-2">✦ The Sacred Forge</p>
      <h1 className="text-4xl font-display font-bold text-ink mb-3">Create Your Religion</h1>
      <p className="text-ink-light mb-8 leading-relaxed">
        Complete the sacred manuscript below to bring your religion into existence.
        Use the <em className="text-gold">"See how other religions do this"</em> helpers
        to draw inspiration from the world's great traditions.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Identity */}
        <div className="parchment-card p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-ink border-b border-parchment-300 pb-2">
            ✦ Identity
          </h2>

          <div>
            <FieldLabel required>Name of Your Religion</FieldLabel>
            <input
              type="text"
              placeholder="e.g. The Path of the Eternal Flame"
              value={form.name}
              onChange={setField('name')}
              className="w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm"
            />
            {err('name')}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel>Sacred Symbol</FieldLabel>
              <input
                type="text"
                placeholder="e.g. ✦ ☀ 🌊 🔥 ⚡"
                value={form.symbol}
                onChange={setField('symbol')}
                className="w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm"
              />
            </div>
            <div>
              <FieldLabel>Holy Place</FieldLabel>
              <input
                type="text"
                placeholder="e.g. The Mountain of Light"
                value={form.holyPlace}
                onChange={setField('holyPlace')}
                className="w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm"
              />
            </div>
          </div>

          <div>
            <FieldLabel>Sacred Tagline / Motto</FieldLabel>
            <input
              type="text"
              placeholder="e.g. 'The light within is the light of all things'"
              value={form.tagline}
              onChange={setField('tagline')}
              className="w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm"
            />
          </div>
        </div>

        {/* Theology */}
        <div className="parchment-card p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-ink border-b border-parchment-300 pb-2">
            ✦ Theology
          </h2>

          <div>
            <FieldLabel required>Deity Concept</FieldLabel>
            <Helper field="deity" onInsert={set('deityCustom')} />
            <select
              value={form.deity}
              onChange={setField('deity')}
              className="mt-2 w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink focus:outline-none focus:border-gold font-serif text-sm"
            >
              <option value="">Choose a deity concept…</option>
              {DEITY_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {err('deity')}
            {form.deity === 'Other (describe below)' && (
              <textarea
                placeholder="Describe your deity concept…"
                value={form.deityCustom}
                onChange={setField('deityCustom')}
                rows={3}
                className="mt-2 w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm resize-none"
              />
            )}
          </div>

          <div>
            <FieldLabel>Name of Your Sacred Text</FieldLabel>
            <Helper field="sacredText" onInsert={set('sacredText')} />
            <input
              type="text"
              placeholder="e.g. The Book of Eternal Embers"
              value={form.sacredText}
              onChange={setField('sacredText')}
              className="mt-2 w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm"
            />
          </div>

          <div>
            <FieldLabel required>Afterlife Belief</FieldLabel>
            <Helper field="afterlife" onInsert={set('afterlifeCustom')} />
            <select
              value={form.afterlife}
              onChange={setField('afterlife')}
              className="mt-2 w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink focus:outline-none focus:border-gold font-serif text-sm"
            >
              <option value="">Choose what happens after death…</option>
              {AFTERLIFE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {err('afterlife')}
            {form.afterlife === 'Other (describe below)' && (
              <textarea
                placeholder="Describe what happens after death in your religion…"
                value={form.afterlifeCustom}
                onChange={setField('afterlifeCustom')}
                rows={3}
                className="mt-2 w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm resize-none"
              />
            )}
          </div>
        </div>

        {/* Principles */}
        <div className="parchment-card p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-ink border-b border-parchment-300 pb-2">
            ✦ Core Principles
          </h2>
          <p className="text-sm text-ink-faded">Write each principle on a new line. These are the moral truths your followers live by.</p>
          <Helper field="principles" onInsert={(v) => set('principles')(form.principles ? form.principles + '\n' + v : v)} />
          <textarea
            placeholder={'e.g.\nSeek truth in all things\nProtect the weak\nHonor the cycles of nature'}
            value={form.principles}
            onChange={setField('principles')}
            rows={6}
            className="w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm resize-none"
          />
          {err('principles')}
        </div>

        {/* Rituals */}
        <div className="parchment-card p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-ink border-b border-parchment-300 pb-2">
            ✦ Rituals & Practices
          </h2>
          <p className="text-sm text-ink-faded">Write each ritual on a new line. What do your followers do to connect with the divine?</p>
          <Helper field="rituals" onInsert={(v) => set('rituals')(form.rituals ? form.rituals + '\n' + v : v)} />
          <textarea
            placeholder={'e.g.\nMorning meditation facing the sunrise\nWeekly gathering to share food and song\nAnnual festival of lights at the solstice'}
            value={form.rituals}
            onChange={setField('rituals')}
            rows={6}
            className="w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm resize-none"
          />
        </div>

        {/* Key Concepts */}
        <div className="parchment-card p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-ink border-b border-parchment-300 pb-2">
            ✦ Key Concepts
          </h2>
          <p className="text-sm text-ink-faded">Comma-separated sacred concepts, words, or ideas central to your faith.</p>
          <Helper field="keyConcepts" onInsert={set('keyConcepts')} />
          <input
            type="text"
            placeholder="e.g. The Flame, Eternal Cycle, The Veil, Inner Light"
            value={form.keyConcepts}
            onChange={setField('keyConcepts')}
            className="w-full px-4 py-2 bg-parchment-50 border border-parchment-300 rounded-sm text-ink placeholder-ink-faded focus:outline-none focus:border-gold font-serif text-sm"
          />
        </div>

        {/* Submit */}
        <div className="text-center pb-4">
          <button type="submit" className="btn-primary text-base px-10 py-3">
            ✦ Consecrate This Religion ✦
          </button>
          <p className="text-xs text-ink-faded mt-3">Fields marked with ✦ are required</p>
        </div>
      </form>
    </div>
  );
}
