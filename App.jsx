import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import VideoRow from './components/VideoRow';
import { motion } from 'framer-motion';

const ROW_TITLES = [
  'Trending Now',
  'Recommended For You',
  'Tech & AI Deep Dives',
  'Design & Creativity',
  'Gaming Highlights',
  'Learn Something New',
];

function makeVideo(id, seed) {
  const topics = ['ai', 'technology', 'neon', 'abstract', 'cyber', 'future', 'robot', 'data', 'ocean', 'city'];
  const t = topics[id % topics.length];
  const baseUrl = `https://images.unsplash.com/photo-15${(id % 89) + 10}${(seed % 9) + 10}${(id % 9)}-?auto=format&fit=crop&w=1200&q=60`;
  const altUrl = `https://images.unsplash.com/photo-16${(seed % 89) + 10}${(id % 9)}-?auto=format&fit=crop&w=1200&q=60`;
  const url = id % 2 === 0 ? baseUrl : altUrl;
  const titles = [
    'Exploring Next-Gen Neural Networks',
    'The Hidden Power of Prompt Engineering',
    'Design Systems: From Zero to One',
    'Cinematic Drone Tour: Night City Lights',
    'Minimalist Desk Setup — 2025',
    'Unreal Engine 6: Lighting Breakthroughs',
    'The Future of Human-Computer Interfaces',
    'Speedrun: Building a SaaS in a Weekend',
    'Color Theory for Product Designers',
    'Data Viz that Actually Tells a Story',
  ];
  const channels = [
    'BluePixel Labs',
    'Neutrino AI',
    'MotionCraft',
    'Studio Alpine',
    'Oceanic Dev',
    'Grid & Frame',
    'Nova Academy',
    'Cascade Collective',
  ];
  const title = titles[(id + seed) % titles.length];
  const channel = channels[(seed + id) % channels.length];
  const views = 12000 + ((id + 7 * seed) % 900000);
  const duration = `${(id % 2) + 9}:${(30 + id) % 60}`;
  return { id: `${seed}-${id}`, title, channel, views, duration, thumb: `${url}&ixid=${t}` };
}

function makeRows() {
  return ROW_TITLES.map((rowTitle, idx) => ({
    id: `row-${idx}`,
    title: rowTitle,
    videos: new Array(12).fill(0).map((_, i) => makeVideo(i, idx + 2)),
  }));
}

function formatViews(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M views`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K views`;
  return `${n} views`;
}

export default function App() {
  const [query, setQuery] = useState('');
  const [rows] = useState(() => makeRows());
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const filtered = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();
    const hits = rows.flatMap(r => r.videos).filter(v => (
      v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q)
    ));
    return [{ id: 'search', title: `Search results for "${query}"`, videos: hits }];
  }, [query, rows]);

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 text-sm">
      {/* Global minimalist scrollbar styles */}
      <style>{`
        :root { --sb-size: 8px; }
        ::-webkit-scrollbar { height: var(--sb-size); width: var(--sb-size); }
        ::-webkit-scrollbar-track { background: rgba(0,0,0,0); }
        ::-webkit-scrollbar-thumb { background: #d4d4d4; border-radius: 9999px; }
        html.dark ::-webkit-scrollbar-thumb { background: #404040; }
        ::-webkit-scrollbar-thumb:hover { background: #a3a3a3; }
        html.dark ::-webkit-scrollbar-thumb:hover { background: #525252; }
        * { scrollbar-width: thin; scrollbar-color: #a3a3a3 transparent; }
        html.dark * { scrollbar-color: #525252 transparent; }
      `}</style>

      <Navbar query={query} onQueryChange={setQuery} theme={theme} onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />

      <div className="pt-16">
        <div className="mx-auto max-w-[1600px] grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-0">
          <Sidebar />

          <motion.main
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="px-4 sm:px-6 lg:px-8 pb-16"
          >
            {(filtered || rows).map((row) => (
              <VideoRow key={row.id} title={row.title} videos={row.videos.map(v => ({ ...v, viewsText: formatViews(v.views) }))} />
            ))}
          </motion.main>
        </div>
      </div>
    </div>
  );
}
