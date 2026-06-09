import { useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { path: '/', label: 'Home' },
    { path: '/explore', label: 'Explore Religions' },
    { path: '/compare', label: 'Compare' },
    { path: '/create', label: 'Create Your Religion' },
  ];

  return (
    <header className="border-b border-parchment-300 bg-parchment-100 bg-opacity-90 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span className="text-2xl">⚖</span>
          <div className="text-left">
            <div className="font-display text-lg font-bold text-ink leading-tight tracking-wide">
              Youvyn
            </div>
            <div className="text-xs text-ink-faded tracking-[0.15em] uppercase leading-tight">
              Create Your Faith
            </div>
          </div>
        </button>

        <nav className="flex items-center gap-1">
          {links.map(({ path, label }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`nav-link ${location.pathname === path ? 'active' : ''}`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
