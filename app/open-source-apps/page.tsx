import Link from 'next/link';

export const metadata = {
  title: 'Open Source Apps',
  description: 'Open source apps I built in 2026.',
};

type App = { name: string; date: string; link: string; gist: string; gistUrl: string };

// link: the app's homepage if it has one, otherwise its GitHub repo.
const apps: App[] = [
  { name: 'apsoundly', date: '2026-12-12', link: 'https://apsoundly.vercel.app', gist: 'Zero-dependency UI sound effects for the web (clicks, hovers, success, errors, notifications), made with Web Audio so there are no audio files to load.', gistUrl: 'https://gist.github.com/apreezofficial/eef9684bbfe57f81b118f71a194ad6b6' },
  { name: 'datacap', date: '2026-12-11', link: 'https://github.com/apreezofficial/datacap', gist: 'A Mac and iOS app that tracks your data usage, alerts you per GB, and shows real-time download and upload analysis.', gistUrl: 'https://gist.github.com/apreezofficial/216b272312112902b598195e276ec4e9' },
  { name: 'dirty-type', date: '2026-12-11', link: 'https://github.com/apreezofficial/dirty-type', gist: 'A macOS typing game for kids that teaches touch typing and builds speed and accuracy through interactive challenges.', gistUrl: 'https://gist.github.com/apreezofficial/edae15eb79b7fa94c2ab2f50505f9bac' },
  { name: 'iloveclean', date: '2026-12-06', link: 'https://iloveclean.pxxl.pro', gist: 'A Next.js audio and video noise reduction studio with five levels of clean.', gistUrl: 'https://gist.github.com/apreezofficial/fa3ddac97e2c5ca1ebc0f2cb6c130c0f' },
  { name: 'ap-uicomponents', date: '2026-12-01', link: 'https://ui.apcodesphere.xyz', gist: 'A personal UI components library.', gistUrl: 'https://gist.github.com/apreezofficial/3f9f69b3284f0f2d14a0e41681e64a74' },
  { name: 'ihatepdfs', date: '2026-11-29', link: 'https://github.com/apreezofficial/ihatepdfs', gist: 'A PDF tool that does the opposite of what ilovepdf does.', gistUrl: 'https://gist.github.com/apreezofficial/cf3828d64d5a24eb6c59248c41867395' },
  { name: 'autchat', date: '2026-11-28', link: 'https://autchat.apcodesphere.xyz', gist: 'Built for a hackathon.', gistUrl: 'https://gist.github.com/apreezofficial/298438c4d24f5efed70604689df23066' },
  { name: 'aidetector', date: '2026-11-22', link: 'https://aidetector.apcodesphere.xyz', gist: 'Checks a file or image for signs it was AI-generated, using watermarks and metadata.', gistUrl: 'https://gist.github.com/apreezofficial/371e9a637f5cc9aad6dd52323f6f89cb' },
  { name: 'spoweb', date: '2026-11-13', link: 'https://spoweb.apcodesphere.xyz', gist: 'A live Spotify now-playing widget for websites.', gistUrl: 'https://gist.github.com/apreezofficial/6a85e94df68b5a44f8d299d7a10fff99' },
  { name: 'zeroth-ai', date: '2026-11-06', link: 'https://zeroth.apcodesphere.xyz', gist: 'A fully offline AI, with an SDK available.', gistUrl: 'https://gist.github.com/apreezofficial/1a3986d5d84bf44cb131ef4179a13589' },
  { name: 'devdrawer', date: '2026-10-31', link: 'https://www.devdrawer.xyz', gist: 'Every tool a developer ends up Googling, in one place.', gistUrl: 'https://gist.github.com/apreezofficial/e3bd8b9dfe18feae46dcea842fc1887f' },
  { name: 'bgremoved', date: '2026-10-02', link: 'https://apcodesphere.xyz/apks/bgremoved', gist: 'A mobile app that removes image backgrounds, and works offline.', gistUrl: 'https://gist.github.com/apreezofficial/99820f63d6423178aef2741f7a1137d2' },
  { name: 'datum', date: '2026-09-30', link: 'https://datum.pxxl.dev', gist: 'Scans your GitHub repo for vulnerabilities, TODOs, and anything you skipped.', gistUrl: 'https://gist.github.com/apreezofficial/dafc195264cea5723d4756b6eaa8b982' },
  { name: 'metalens', date: '2026-09-15', link: 'https://metalens.pxxl.dev', gist: 'Reads metadata from images, videos, and documents.', gistUrl: 'https://gist.github.com/apreezofficial/9d8917e9a66af46466080eaeddf12ccf' },
  { name: 'jidosaap', date: '2026-09-08', link: 'https://jidosaap.pxxl.dev', gist: 'A self-hostable WhatsApp automation system.', gistUrl: 'https://gist.github.com/apreezofficial/a7bce7705beda9a08eb7120271aeb7d7' },
  { name: 'kureva', date: '2026-09-03', link: 'https://kureva.pxxl.pro', gist: 'An open source gifting platform.', gistUrl: 'https://gist.github.com/apreezofficial/eed910a2ea6de250044c41209813c554' },
  { name: 'ap-analytics', date: '2026-03-19', link: 'https://apanlytics.preciousadedokun.com.ng', gist: 'Privacy-first web analytics with no cookies, no consent banners, and no personal data. Add a three-line script to get real-time visitor insights, custom events, funnel analysis, and uptime monitoring.', gistUrl: 'https://gist.github.com/apreezofficial/18b4ee228180756956d93530377d4f3f' },
  { name: 'drer', date: '2026-02-03', link: 'https://drer.apcodesphere.xyz', gist: 'An open source agentic OS and desktop assistant (AuraOS).', gistUrl: 'https://gist.github.com/apreezofficial/61f7b8c5e3da71732dd190e699a9349a' },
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
              href={app.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              {app.name}
            </a>
            <p className="text-sm text-gray-500 dark:text-gray-400">{app.date}</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300">{app.gist}</p>
            <a href={app.gistUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
              Read the gist
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
