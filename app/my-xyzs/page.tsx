import Link from 'next/link';
import { Caveat } from 'next/font/google';

const hand = Caveat({ subsets: ['latin'], weight: ['400', '600', '700'] });

const subdomains = [
  {
    domain: 'bgremoved.apcodesphere.xyz',
    url: 'https://bgremoved.apcodesphere.xyz',
    description: 'Removes image backgrounds, and lets you tweak a lot.',
  },
  {
    domain: 'zeroth.apcodesphere.xyz',
    url: 'https://zeroth.apcodesphere.xyz',
    description: 'Open source, fully offline AI. An SDK is available too.',
  },
  {
    domain: 'drer.apcodesphere.xyz',
    url: 'https://drer.apcodesphere.xyz',
    description: 'An open-source agentic OS and desktop assistant.',
  },
  {
    domain: 'autchat.apcodesphere.xyz',
    url: 'https://autchat.apcodesphere.xyz',
    description: 'Built for a hackathon.',
  },
  {
    domain: 'spoweb.apcodesphere.xyz',
    url: 'https://spoweb.apcodesphere.xyz',
    description: 'A live Spotify now-playing widget for websites.',
  },
  {
    domain: 'aidetector.apcodesphere.xyz',
    url: 'https://aidetector.apcodesphere.xyz',
    description: 'Checks a file or image to see if it was AI-generated, using watermarks and metadata.',
  },
  {
    domain: 'ui.apcodesphere.xyz',
    url: 'https://ui.apcodesphere.xyz',
    description: 'My personal UI components library.',
  },
];

const projects = [
  {
    domain: 'apcodesphere.xyz',
    description: 'I always loved a PDF portfolio, and here it is.',
    url: 'https://apcodesphere.xyz',
  },
  {
    domain: 'uselesssass.xyz',
    description: 'Check this out first. Not saying anything.',
    url: 'https://uselesssass.xyz',
  },
  {
    domain: 'iwasadev.xyz',
    description: "If you plan on leaving tech, don't do anything else but say it here.",
    url: 'https://iwasadev.xyz',
  },
  {
    domain: 'apval.xyz',
    description: "For lovers, not single folks like you. Used on Valentine's Day.",
    url: 'https://apval.xyz',
  },
  {
    domain: 'devdrawer.xyz',
    description: '54 free developer tools in one place. Won 1st place at a hackathon.',
    url: 'https://devdrawer.xyz',
  },
  {
    domain: 'akarastartup.xyz',
    description: 'Did this out of fun to praise our president, ironically.',
    url: 'https://akarastartup.xyz',
  },
  {
    domain: 'apcollection.xyz',
    description: 'When I leave tech, I might end up selling stuff. This is already in place for that.',
    url: 'https://apcollection.xyz',
  },
];

const css = `
.paper-body {
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 15% 10%, rgba(120, 90, 40, 0.10), transparent 45%),
    radial-gradient(ellipse at 85% 90%, rgba(90, 60, 20, 0.12), transparent 50%),
    #e9e1cf;
}
.paper-sheet {
  position: relative;
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 44px 64px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 31px, rgba(90, 120, 170, 0.22) 31px 32px),
    linear-gradient(to right, transparent 36px, rgba(200, 70, 70, 0.35) 36px 37px, transparent 37px),
    #f7f1e1;
  background-blend-mode: multiply;
  box-shadow: 0 1px 0 rgba(0,0,0,0.05), 0 10px 22px -8px rgba(60, 40, 10, 0.35), 0 0 0 1px rgba(90, 70, 40, 0.18);
  transform: rotate(-0.4deg);
  clip-path: polygon(0% 1%, 3% 0%, 12% 0.6%, 27% 0%, 44% 0.8%, 61% 0%, 78% 0.5%, 93% 0%, 100% 1.2%, 99.4% 14%, 100% 31%, 99.6% 52%, 100% 74%, 99.3% 91%, 100% 99%, 91% 100%, 74% 99.4%, 58% 100%, 39% 99.5%, 22% 100%, 8% 99.3%, 0% 100%, 0.6% 82%, 0% 63%, 0.5% 41%, 0% 22%);
  font-family: ${hand.style.fontFamily}, cursive;
  color: #2a2418;
}
.paper-sheet::before {
  /* coffee stain and smudges */
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 88% 12%, rgba(139, 94, 40, 0.16) 0 40px, transparent 42px),
    radial-gradient(circle at 92% 14%, transparent 0 34px, rgba(139, 94, 40, 0.12) 36px 40px, transparent 42px),
    radial-gradient(circle at 6% 88%, rgba(60, 40, 20, 0.08) 0 26px, transparent 30px),
    radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(80, 60, 30, 0.12) 100%);
}
.paper-sheet > * { position: relative; }
.paper-title {
  font-size: 56px;
  line-height: 1;
  font-weight: 700;
  transform: rotate(-2deg);
  margin: 0 0 6px;
  color: #1d1a12;
}
.paper-title span.scribble {
  background-image: linear-gradient(transparent 62%, rgba(230, 60, 50, 0.45) 62% 92%, transparent 92%);
  padding: 0 4px;
}
.paper-intro { font-size: 24px; line-height: 32px; margin: 0 0 24px; color: #3b3424; }
.paper-item {
  font-size: 26px;
  line-height: 32px;
  margin: 0 0 26px;
  transform: rotate(var(--tilt, 0deg));
}
.paper-item a.paper-link {
  font-size: 32px;
  font-weight: 700;
  color: #1f4fa3;
  text-decoration: none;
  background-image: linear-gradient(transparent 85%, rgba(31, 79, 163, 0.5) 85%);
  background-size: 100% 100%;
  background-repeat: no-repeat;
}
.paper-item a.paper-link:hover { text-decoration: line-through; }
.paper-item p { margin: 0; color: #3b3424; }
.paper-tape {
  position: absolute;
  top: -10px;
  left: 50%;
  width: 110px;
  height: 26px;
  transform: translateX(-50%) rotate(-3deg);
  background: rgba(230, 220, 170, 0.6);
  box-shadow: 0 1px 2px rgba(0,0,0,0.08);
  clip-path: polygon(0 0, 100% 0, 97% 50%, 100% 100%, 0 100%, 3% 50%);
}
.paper-divider {
  border: 0;
  height: 0;
  margin: 40px 0 30px;
  border-top: 3px dashed rgba(60, 40, 20, 0.45);
  transform: rotate(0.6deg);
}
.paper-back { font-size: 24px; color: #1f4fa3; text-decoration: none; display: inline-block; margin-bottom: 26px; }
.paper-back:hover { text-decoration: underline wavy; }
.paper-section-title { font-size: 40px; font-weight: 700; margin: 0 0 8px; transform: rotate(1.5deg); color: #1d1a12; }
@media (max-width: 600px) {
  .paper-sheet { padding: 40px 22px 48px; }
  .paper-title { font-size: 42px; }
  .paper-intro { font-size: 22px; line-height: 30px; }
  .paper-item { font-size: 23px; }
  .paper-item a.paper-link { font-size: 27px; }
  .paper-section-title { font-size: 34px; }
}
`;

function Entry({ domain, url, description, tilt }: { domain: string; url: string; description: string; tilt: number }) {
  return (
    <div className="paper-item" style={{ ['--tilt' as string]: `${tilt}deg` }}>
      <a className="paper-link" href={url} target="_blank" rel="noopener noreferrer">
        {domain}
      </a>
      <p>{description}</p>
    </div>
  );
}

export default function MyXyzs() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main>
        <span className="paper-tape" aria-hidden="true" />
        <Link href="/" className="paper-back">← back home</Link>
        <h1 className="paper-title">
          My <span className="scribble">.xyz&apos;s</span>
        </h1>
        <p className="paper-intro">
          Stuff I built for fun. Not serious work. Experiments, dumb ideas, and things that just felt right to build. Each one ends in .xyz.
        </p>

        {projects.map((p, i) => (
          <Entry key={p.domain} domain={p.domain} url={p.url} description={p.description} tilt={i % 2 === 0 ? -0.8 : 0.6} />
        ))}

        <hr className="paper-divider" />

        <h2 className="paper-section-title">Sub xyz&apos;s</h2>
        <p className="paper-intro">
          These are subdomains of apcodesphere.xyz. They were too good to be left alone on a Vercel link, so they got a subdomain.
        </p>
        {subdomains.map((s, i) => (
          <Entry key={s.domain} domain={s.domain} url={s.url} description={s.description} tilt={i % 2 === 0 ? 0.7 : -0.6} />
        ))}
      </main>
    </>
  );
}
