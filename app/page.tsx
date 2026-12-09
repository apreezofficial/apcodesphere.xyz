import Link from 'next/link';
import { NowListening } from '@/components/NowListening';

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-5 py-16">
      <h1 className="text-3xl font-bold mb-10">Precious Adedokun</h1>
      <div className="space-y-8">
        <section className="scatter scatter-1">
          <h2 className="text-xl font-semibold mb-4">Now Listening</h2>
          <NowListening />
        </section>
        <section className="scatter scatter-2">
          <h2 className="text-xl font-semibold mb-4">Explore</h2>
          <ul className="space-y-4">
            <li>
              <Link href="/about" className="text-blue-600 hover:underline dark:text-blue-400">
                About Me
              </Link>
            </li>
            <li>
              <Link href="/experience" className="text-blue-600 hover:underline dark:text-blue-400">
                Experience
              </Link>
            </li>
            <li>
              <Link href="/few-of-my-works" className="text-blue-600 hover:underline dark:text-blue-400">
                Few of My Works
              </Link>
            </li>
            <li>
              <Link href="/bucket-lists" className="text-blue-600 hover:underline dark:text-blue-400">
                Bucket Lists
              </Link>
            </li>
            <li>
              <Link href="/uses" className="text-blue-600 hover:underline dark:text-blue-400">
                Uses
              </Link>
            </li>
            <li>
              <Link href="/my-xyzs" className="text-blue-600 hover:underline dark:text-blue-400">
                My .xyz's
              </Link>
            </li>
          </ul>
        </section>
        <section className="scatter scatter-3">
          <h2 className="text-xl font-semibold mb-4">Connect</h2>
          <ul className="space-y-4">
            <li>
              <a
                href="https://github.com/apreezofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                href="https://x.com/exdeveloper__"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                X
              </a>
            </li>
            <li>
              <a
                href="https://voieform.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                voieform
              </a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
