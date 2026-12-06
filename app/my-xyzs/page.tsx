import Link from 'next/link';

const subdomains = [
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

export default function MyXyzs() {
  const projects = [
    {
      domain: 'apcodesphere.xyz',
      title: 'apcodesphere',
      description: 'I always loved a PDF portfolio, and here it is.',
      url: 'https://apcodesphere.xyz',
    },
    {
      domain: 'uselesssass.xyz',
      title: 'Useless Sass',
      description: 'Check this out first. Not saying anything.',
      url: 'https://uselesssass.xyz',
    },
    {
      domain: 'iwasadev.xyz',
      title: 'I Was a Dev',
      description: 'If you plan on leaving tech, don\'t do anything else but say it here.',
      url: 'https://iwasadev.xyz',
    },
    {
      domain: 'apval.xyz',
      title: 'apVal',
      description: 'For lovers, not single folks like you. Used on Valentine\'s Day.',
      url: 'https://apval.xyz',
    },
    {
      domain: 'devdrawer.xyz',
      title: 'devdrawer',
      description: 'A hackathon project: 54 free developer tools in one place, like a JSON formatter, regex tester, UUID and hash generators, JWT decoder, Base64, and QR codes. Open source and 100% in your browser. It won 1st place at the Hacktoberfest Hack Day.',
      url: 'https://devdrawer.xyz',
    },
    {
      domain: 'akarastartup.xyz',
      title: 'Akara Startup',
      description: 'Did this out of fun to praise our president, ironically.',
      url: 'https://akarastartup.xyz',
    },
    {
      domain: 'apcollection.xyz',
      title: 'apCollection',
      description: 'When I leave tech, I might end up selling stuff. This is already in place for that.',
      url: 'https://apcollection.xyz',
    },
  ];

  return (
    <main className="max-w-2xl mx-auto px-5 py-16">
      <nav className="mb-10">
        <Link href="/" className="text-blue-600 hover:underline dark:text-blue-400">
          ← Back to Home
        </Link>
      </nav>
      <h1 className="text-2xl font-bold mb-4">My .xyz's</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-10">
        A collection of projects I built for fun. These aren't serious professional work—they're playful experiments, absurd ideas, and projects that just felt right to build. Each one ends with .xyz and represents a different vibe, from looking professional to being intentionally useless.
      </p>
      
      <div className="space-y-8">
        {projects.map((project) => (
          <div key={project.domain} className="border-l-4 border-blue-600 pl-6 py-2">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              {project.domain}
            </a>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {project.description}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="text-xl font-semibold mb-2">Sub xyz's</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          These are subdomains of apcodesphere.xyz. They were too good to be left alone on a Vercel link, so they got a subdomain.
        </p>
        <div className="space-y-8">
          {subdomains.map((item) => (
            <div key={item.domain} className="border-l-4 border-blue-600 pl-6 py-2">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                {item.domain}
              </a>
              <p className="text-gray-600 dark:text-gray-400 mt-2">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
