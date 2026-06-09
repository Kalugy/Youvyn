import { useNavigate } from 'react-router-dom';
import { religions } from '../data/religions';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex-1">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="section-tag mb-4">✦ A Journey Through Belief ✦</p>
        <h1 className="text-5xl font-display font-bold text-ink leading-tight mb-6">
          Explore the World's Faiths.<br />
          <span className="text-gold">Create Your Own.</span>
        </h1>
        <p className="text-lg text-ink-light max-w-2xl mx-auto leading-relaxed mb-10">
          Discover the principles, rituals, and wisdom of the world's great religions.
          Compare their teachings side by side, then forge your own spiritual path —
          drawing from the traditions that speak to your soul.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <button className="btn-primary text-base px-7 py-3" onClick={() => navigate('/explore')}>
            Explore Religions
          </button>
          <button className="btn-ghost text-base px-7 py-3 border border-parchment-400" onClick={() => navigate('/create')}>
            Create Your Religion
          </button>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 border-t border-parchment-300" />
          <span className="text-gold text-xl">✦</span>
          <div className="flex-1 border-t border-parchment-300" />
        </div>
      </div>

      {/* Religions grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="section-tag text-center mb-2">The Great Traditions</p>
        <h2 className="text-3xl font-display text-center text-ink mb-10">
          Eight Paths to the Sacred
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {religions.map((r) => (
            <button
              key={r.id}
              onClick={() => navigate(`/explore/${r.id}`)}
              className="parchment-card p-5 text-center hover:border-gold hover:shadow-lg transition-all duration-200 group cursor-pointer"
            >
              <div className="text-4xl mb-3" style={{ color: r.color }}>{r.symbol}</div>
              <div className="font-display text-base font-semibold text-ink group-hover:text-gold-dark transition-colors">
                {r.name}
              </div>
              <div className="text-xs text-ink-faded mt-1">{r.followers}</div>
            </button>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-parchment-200 border-y border-parchment-300 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <p className="section-tag text-center mb-2">How It Works</p>
          <h2 className="text-3xl font-display text-center text-ink mb-12">Your Path in Three Steps</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: '📜', title: 'Learn', desc: 'Explore the core beliefs, rituals, sacred texts, and afterlife visions of eight major world religions.' },
              { step: '02', icon: '⚖', title: 'Compare', desc: 'Place any two religions side by side and discover what unites and divides the world\'s great faiths.' },
              { step: '03', icon: '✨', title: 'Create', desc: 'Fill out the sacred form to birth your own religion — with a helper panel showing other faiths for inspiration.' },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="text-center">
                <div className="text-4xl mb-3">{icon}</div>
                <div className="section-tag mb-1">Step {step}</div>
                <h3 className="font-display text-xl font-semibold text-ink mb-3">{title}</h3>
                <p className="text-ink-light text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="btn-primary text-base px-8 py-3" onClick={() => navigate('/create')}>
              Begin Creating ✦
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
