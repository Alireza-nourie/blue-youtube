import React from 'react';
import { Search, SunMedium, Moon, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ query, onQueryChange, theme, onToggleTheme }) {
  return (
    <div className="fixed inset-x-0 top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-neutral-900/60 bg-white/80 dark:bg-neutral-900/80 border-b border-neutral-200/70 dark:border-neutral-800/70">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 rounded-full px-3 py-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800/70"
        >
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-600/20 ring-1 ring-blue-400/30" />
          <span className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
            BlueTube
          </span>
        </motion.a>

        {/* Search */}
        <div className="flex-1 max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-2 flex items-center">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search videos, channels..."
              className="w-full rounded-full pl-8 pr-24 py-2 bg-neutral-100 dark:bg-neutral-800/80 text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 outline-none border border-transparent focus:border-blue-400/40 focus:ring-2 focus:ring-blue-500/30 transition"
            />
            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-medium bg-blue-600/90 hover:bg-blue-600 text-white shadow-md shadow-blue-600/20">
              Search
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="rounded-full p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800/70 text-neutral-600 dark:text-neutral-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <SunMedium className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
          <button className="rounded-full p-1.5 pr-2 flex items-center gap-2 hover:bg-neutral-100 dark:hover:bg-neutral-800/70 border border-neutral-200 dark:border-neutral-800">
            <div className="h-8 w-8 rounded-full bg-[url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=60&w=200&auto=format&fit=crop')] bg-cover bg-center" />
            <span className="hidden sm:block text-neutral-700 dark:text-neutral-300 text-xs">You</span>
            <User className="h-4 w-4 text-neutral-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
