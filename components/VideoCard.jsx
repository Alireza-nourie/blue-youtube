import React from 'react';
import { motion } from 'framer-motion';

export default function VideoCard({ video }) {
  return (
    <motion.a
      href="#"
      whileHover={{ y: -2 }}
      className="block w-[300px] select-none"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-800/80 ring-1 ring-neutral-200/70 dark:ring-neutral-800/60 shadow-sm">
        <img
          src={video.thumb}
          alt={video.title}
          className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]"
          loading="lazy"
        />
        {/* AI badge */}
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-blue-600/90 text-white px-2 py-1 text-[11px] font-medium shadow-md shadow-blue-600/20">
          AI
        </div>
        {/* duration */}
        <div className="absolute right-2 bottom-2 rounded-full bg-neutral-900/80 text-white px-2 py-0.5 text-[11px] font-semibold">
          {video.duration}
        </div>
        {/* subtle overlay on hover */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent hover:ring-blue-400/40 transition" />
      </div>
      <div className="mt-2 flex gap-3">
        <div className="h-8 w-8 shrink-0 rounded-full bg-[url('https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=60&w=120&auto=format&fit=crop')] bg-cover bg-center ring-1 ring-neutral-200/60 dark:ring-neutral-800/60" />
        <div className="min-w-0">
          <h3 className="text-[15px] leading-snug font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-2">
            {video.title}
          </h3>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            {video.channel} • {video.viewsText}
          </p>
        </div>
      </div>
    </motion.a>
  );
}
