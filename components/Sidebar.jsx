import React from 'react';
import { Home, Clock, Flame, History, ThumbsUp, PlaySquare, MonitorSmartphone, ListVideo } from 'lucide-react';

const items = [
  { icon: Home, label: 'Home' },
  { icon: Flame, label: 'Trending' },
  { icon: ListVideo, label: 'Subscriptions' },
  { icon: PlaySquare, label: 'Library' },
  { icon: History, label: 'History' },
  { icon: Clock, label: 'Watch Later' },
  { icon: ThumbsUp, label: 'Liked Videos' },
  { icon: MonitorSmartphone, label: 'Your Clips' },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:block border-r border-neutral-200 dark:border-neutral-800 py-4 pl-4">
      <nav className="sticky top-16 pr-4">
        <ul className="space-y-1.5">
          {items.map(({ icon: Icon, label }) => (
            <li key={label}>
              <a
                href="#"
                className="flex items-center gap-3 rounded-full px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800/70 text-neutral-700 dark:text-neutral-300"
              >
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-800">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-medium">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
