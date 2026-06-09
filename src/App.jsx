import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ReligionDetail from './pages/ReligionDetail';
import Compare from './pages/Compare';
import Create from './pages/Create';


export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/explore/:id" element={<ReligionDetail />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/create" element={<Create />} />
          </Routes>
        </main>
        <footer className="border-t border-parchment-300 bg-parchment-100 py-6 text-center text-xs text-ink-faded">
          <p>✦ Youvyn — Explore, Compare, Create ✦</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
