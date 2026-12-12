import Link from 'next/link';

export const metadata = {
  title: 'Open Source Apps',
  description: 'Open source apps I built in 2026.',
};

const apps = [
  { name: 'apsoundly', date: '2026-12-12', url: 'https://github.com/apreezofficial/apsoundly', description: 'Tiny zero-dependency UI sound effects for the web: clicks, hovers, success, errors, notifications and more. Synthesized with Web Audio, no audio files. Created after repeating the same sounds across 6 or 7 projects.' },
  { name: 'datacap', date: '2026-12-11', url: 'https://github.com/apreezofficial/datacap', description: "i think mtn is ripping me ngl, a mac os app and an ios app, that helps track my data usage and notifies me per gb and also give analysis of download and uploads in real time" },
  { name: 'dirty-type', date: '2026-12-11', url: 'https://github.com/apreezofficial/dirty-type', description: 'kids game - A macOS typing app to master touch typing, improve typing speed, and boost accuracy through fun, interactive challenges for kids major' },
  { name: 'iloveclean', date: '2026-12-06', url: 'https://github.com/apreezofficial/iloveclean', description: 'Less noise. More you. An open-source Next.js audio and video noise reduction studio with five degrees of clean.' },
  { name: 'ap-uicomponents', date: '2026-12-01', url: 'https://github.com/apreezofficial/ap-uicomponents', description: '@apcodesphere just my personal ui components library' },
  { name: 'ihatepdfs', date: '2026-11-29', url: 'https://github.com/apreezofficial/ihatepdfs', description: 'theres ilovepdf and theres the opposite this is that' },
  { name: 'autchat', date: '2026-11-28', url: 'https://github.com/apreezofficial/autchat', description: 'for an hackathon' },
  { name: 'aidetector', date: '2026-11-22', url: 'https://github.com/apreezofficial/aidetector', description: 'doesnt do much btw just checks a file or image if its ai genrated via watermarks, metadatas ...' },
  { name: 'spoweb', date: '2026-11-13', url: 'https://github.com/apreezofficial/spoweb', description: 'Live Spotify now-playing widget for websites' },
  { name: 'zeroth-ai', date: '2026-11-06', url: 'https://github.com/apreezofficial/zeroth-ai', description: 'opensource fully offline ai , sdk available btw' },
  { name: 'devdrawer', date: '2026-10-31', url: 'https://github.com/apreezofficial/devdrawer', description: 'Every tool a developer ends up Googling, in one place. devdrawer.xyz' },
  { name: 'bgremoved', date: '2026-10-02', url: 'https://github.com/apreezofficial/bgremoved', description: 'A mobile app that removes images backgrounds works offline btw' },
  { name: 'datum', date: '2026-09-30', url: 'https://github.com/apreezofficial/datum', description: 'scan you girhub repo for vulnerability , todos and basically anything you skipped' },
  { name: 'metalens', date: '2026-09-15', url: 'https://github.com/apreezofficial/metalens', description: 'get meta data of images, videos , documents. and all' },
  { name: 'jidosaap', date: '2026-09-08', url: 'https://github.com/apreezofficial/jidosaap', description: 'opensource et selfhostable whatsaap automation system' },
  { name: 'kureva', date: '2026-09-03', url: 'https://github.com/apreezofficial/kureva', description: 'Open source gifting platform' },
  { name: 'ap-analytics', date: '2026-03-19', url: 'https://github.com/apreezofficial/ap-analytics', description: 'Open-source, privacy-first web analytics platform. No cookies, no consent banners, no personal data collected. Just a 3-line embedded script. Real-time visitor insights, custom events, funnel analysis, and uptime monitoring.' },
  { name: 'drer', date: '2026-02-03', url: 'https://github.com/apreezofficial/drer', description: 'opensource agentic os -auraos | desktop assistant -drer go' },
];

export default function OpenSourceApps() {
  return (
    <main className="max-w-2xl mx-auto px-5 py-16">
      <nav className="mb-10">
        <Link href="/" className="text-blue-600 hover:underline dark:text-blue-400">
          ← Back to Home
        </Link>
      </nav>
      <h1 className="text-2xl font-bold mb-4">Open Source Apps</h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        Open source apps I built in 2026. Newest first.
      </p>
      <ul className="space-y-6">
        {apps.map((app) => (
          <li key={app.name} className="border-l-4 border-blue-600 pl-4">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              {app.name}
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-400">{app.date}</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300">{app.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
