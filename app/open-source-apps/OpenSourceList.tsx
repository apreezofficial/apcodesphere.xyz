'use client';

import { useMemo, useState } from 'react';

export type App = { name: string; date: string; link: string; gist: string; gistUrl: string; rank: number };

type Sort = 'default' | 'newest' | 'oldest';

export default function OpenSourceList({ apps }: { apps: App[] }) {
  const [sort, setSort] = useState<Sort>('default');

  const sorted = useMemo(() => {
    const list = [...apps];
    if (sort === 'newest') list.sort((a, b) => b.date.localeCompare(a.date));
    else if (sort === 'oldest') list.sort((a, b) => a.date.localeCompare(b.date));
    else list.sort((a, b) => a.rank - b.rank);
    return list;
  }, [apps, sort]);

  return (
    <>
      <div className="mb-6 flex items-center gap-3">
        <label htmlFor="sort" className="text-sm text-gray-600 dark:text-gray-400">
          Sort by
        </label>
        <select
          id="sort"
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="rounded border border-gray-300 bg-transparent px-2 py-1 text-sm dark:border-gray-600"
        >
          <option value="default">Featured</option>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      <ul className="space-y-6">
        {sorted.map((app) => (
          <li key={app.name} className="border-l-4 border-blue-600 pl-4">
            <a
              href={`https://github.com/apreezofficial/${app.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              {app.name}
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-400">{app.date}</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300">{app.gist}</p>
            {!app.link.includes('github.com') && (
              <a
                href={app.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline dark:text-blue-400"
              >
                Visit
              </a>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
