import React from 'react';
import { motion } from 'framer-motion';
import VideoCard from './VideoCard';

export default function VideoRow({ title, videos }) {
  return (
    <section className="mb-8">
      <div className="flex items-end justify-between mb-3 px-1">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 tracking-tight">{title}</h2>
      </div>

      <div className="relative group">
        {/* edge fade mask */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-neutral-100 dark:from-neutral-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-neutral-100 dark:from-neutral-900 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20% 0px -10% 0px' }}
          transition={{ duration: 0.4 }}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 pr-2"
        >
          {videos.map((v) => (
            <div key={v.id} className="snap-start first:pl-1">
              <VideoCard video={v} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
