/* Portfolio content. Edit this file to update text, links and projects. */
window.PORTFOLIO = {
  profile: {
    name: 'Muhammad Zain Khan',
    role: 'Software Engineer',
    location: 'Islamabad, Pakistan',
    email: 'muhammadzainkhan009@gmail.com', // contact form messages are delivered here
    web3formsKey: '5876753b-b1e4-4f65-9fb6-6c3f382d7cfe', // free access key from web3forms.com (sent to the email above); when set, the form sends through Web3Forms
    github: 'https://github.com/zainkhan-bit',
    linkedin: 'https://www.linkedin.com/in/muhammad-zain-khan-251b58337/',
    behance: 'https://behance.net/zainkhan-bit',
    bluesky: 'https://bsky.app/profile/zainkhan-bit'
  },

  /* The wardrobe: each look dresses the portrait and recolours the whole page.
     field = hero background, glow = optional light behind the portrait, ink = text on it, accent = highlight on dark sections,
     foot = the big name in the footer. */
  looks: [
    { id: 'midnight', name: 'Midnight', field: '#0f0f13', glow: '#ff5a36', ink: '#f6f6f3', accent: '#ff6d4a', foot: '#fffdf8', suit: '#24242a', shirt: '#ecebe7' },
    { id: 'cobalt', name: 'Cobalt', field: '#ff5a36', ink: '#0d0d10', accent: '#ff6d4a', foot: '#0d0d10', suit: '#1e42b0', shirt: '#e9e8e4' },
    { id: 'oxblood', name: 'Oxblood', field: '#f4b6c6', ink: '#23060d', accent: '#f4b6c6', foot: '#fffdf8', suit: '#74162a', shirt: '#2a282c' },
    { id: 'sand', name: 'Sand', field: '#0f5c4d', ink: '#f6f1e4', accent: '#5fd9b8', foot: '#fffdf8', suit: '#ba986c', shirt: '#33363c' },
    { id: 'charcoal', name: 'Charcoal', field: '#c9ee52', ink: '#12140a', accent: '#c9ee52', foot: '#fffdf8', suit: '#20242c', shirt: '#a9a4b4' }
  ],

  process: [
    { title: 'Sketch', text: 'It starts loose: a real problem, a lot of scattered ideas, and the question of who will actually use this.' },
    { title: 'Wire', text: 'The ideas get structure. Data model, API contract and screens are drawn out before the heavy code goes in.' },
    { title: 'Ship', text: 'Then it becomes a thing you can open. Deployed, documented and tested by people who are not me.' }
  ],

  /* Try-it demo: a small illustration of what ContractGuard reports. */
  demo: [
    { label: 'Remove phone from the response', level: 2, line: 'phone', why: 'Every client that reads phone stops working.' },
    { label: 'Make the term parameter required', level: 2, line: 'term', why: 'Requests that never sent term are now rejected.' },
    { label: 'Add a new status value', level: 1, line: 'status', why: 'Fine for some clients, a crash for those that only know the old values.' },
    { label: 'Add an optional photoUrl field', level: 0, line: 'photoUrl', why: 'Existing clients simply ignore it.' }
  ],

  featured: [
    {
      id: 'contractguard', bg: '#f2f0ea', ink: '#0d0d10', name: 'ContractGuard', kind: 'Developer tooling',
      tagline: 'Catches breaking API changes before your clients do.',
      points: [
        'Compares two OpenAPI specs and classifies every change under a named compatibility perspective',
        '83-rule catalog with honest uncertainty: breaking, potentially-breaking, non-breaking, undetermined',
        'Root-cause grouping, so one shared-schema change is one finding, not fifty',
        'Ships as a CLI, a GitHub Action and libraries, with console, Markdown, JSON and SARIF reports'
      ],
      stack: ['TypeScript', 'Node.js', 'OpenAPI', 'GitHub Actions', 'SARIF'],
      links: [['Docs', 'https://zainkhan-bit.github.io/ContractGuard/'], ['Source', 'https://github.com/zainkhan-bit/ContractGuard']]
    },
    {
      id: 'codemap', bg: '#2036c9', ink: '#f4f5ff', name: 'CodeMap', kind: 'Developer tooling',
      tagline: 'See how your codebase is really wired, in one command.',
      points: [
        'Scans JS, TS and Python repos into an evidence-backed architecture map',
        'Finds circular dependencies and hotspots across imports, calls and inheritance',
        'Local dashboard with JSON, SVG, PNG and Mermaid export',
        'Read-only and offline: never runs your code or writes to your project'
      ],
      stack: ['TypeScript', 'Node.js', 'Static analysis', 'Graphs'],
      links: [['Source', 'https://github.com/zainkhan-bit/codemap']]
    },
    {
      id: 'schoolpay', bg: '#ffcf3d', ink: '#17130a', name: 'School Pay ERP', kind: 'Multi-tenant SaaS',
      tagline: 'A whole school, from admission to bus route, in one workspace.',
      points: [
        'Nine roles from Super Admin to Parent, each with its own workspace',
        'Admissions, fee collection with online payment, biometric attendance and payroll',
        'Certificates and ID cards with public verification, live transport GPS for parents',
        'Built on Next.js 16 server components and server actions'
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind'],
      links: [['Live', 'https://schoolpay-erp.vercel.app'], ['Source', 'https://github.com/zainkhan-bit/schoolpay-erp']]
    },
    {
      id: 'agently', bg: '#bba8ff', ink: '#150f2b', name: 'Agently', kind: 'AI platform',
      tagline: 'Build your own AI. Put it to work.',
      points: [
        'Multi-tenant SaaS where people create AI agents with their own instructions and knowledge',
        'Workspaces, agent version history and one-click rollback',
        'FastAPI backend, Next.js frontend, PostgreSQL'
      ],
      stack: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'LLMs'],
      links: [['Live', 'https://agently-beta-lac.vercel.app'], ['Source', 'https://github.com/zainkhan-bit/Agently']]
    },
    {
      id: 'urbanpulse', bg: '#0f5c4d', ink: '#f3f4e6', name: 'UrbanPulse', kind: 'Civic tech, final-year project',
      tagline: 'Citizens report it. AI clusters it. The city fixes it.',
      points: [
        'Report potholes, smog, flooding or broken lights by app or WhatsApp',
        'DBSCAN hotspot clustering, TF-IDF + Naive Bayes triage and forecasting',
        'Officials work from a live React + Leaflet map dashboard with 6-role access control'
      ],
      stack: ['FastAPI', 'PostGIS', 'scikit-learn', 'Celery', 'React', 'Leaflet'],
      links: [['Source', 'https://github.com/zainkhan-bit/UrbanPulse']]
    },
    {
      id: 'saveany', bg: '#ff5a36', ink: '#14090a', name: 'SaveAny', kind: 'Web app, PWA',
      tagline: 'Any link. Any format. Up to 8K.',
      points: [
        'Video and audio downloader for 1000+ sites, with no ads and no sign-up',
        'Zero re-encoding: streams are merged by copy, so a 121 MB 1080p video is ready in about 12 s',
        'Live speed and progress, files self-delete after 15 minutes, installable as a PWA'
      ],
      stack: ['Python', 'yt-dlp', 'FFmpeg', 'PWA'],
      links: [['Source', 'https://github.com/zainkhan-bit/Saveany']]
    }
  ],

  more: [
    { name: 'EMS ePCR', cat: 'web', tag: 'TypeScript', href: 'https://github.com/zainkhan-bit/ems-epcr', desc: 'Offline-first patient care reports for ambulance crews, with hospital pre-arrival alerts and AI voice-to-report.' },
    { name: 'PakRates', cat: 'tools', tag: 'Open data', href: 'https://zainkhan-bit.github.io/PakRates/', desc: "Pakistan's official petrol and diesel prices with every rupee explained. Free JSON API and CSV from OGRA data." },
    { name: 'ConvertKaro', cat: 'tools', tag: 'PHP', href: 'https://github.com/zainkhan-bit/convertkaro', desc: '31 free file tools in plain PHP for images, PDF, Excel, CSV and JSON.' },
    { name: 'PunchIt', cat: 'mobile', tag: 'Flutter', href: 'https://github.com/zainkhan-bit/punchit', desc: 'Restaurant order-punching POS with kitchen queue, receipts and a fully configurable owner panel.' },
    { name: 'OLLA', cat: 'mobile', tag: 'Android, Java', href: 'https://github.com/zainkhan-bit/OLLA4.0.1', desc: 'Offline language learning app for English, Urdu and German with quizzes, text-to-speech and progress tracking.' },
    { name: 'Dining Philosophers', cat: 'academic', tag: 'Operating systems', href: 'https://github.com/zainkhan-bit/OS-Project', desc: 'Animated deadlock and synchronization simulator showing how an OS escapes circular wait.' },
    { name: 'Restaurant Order System', cat: 'academic', tag: 'Databases', href: 'https://github.com/zainkhan-bit/RestaurantOrderSystem', desc: 'Database design for a restaurant ordering system, built as the DBMS final project.' },
    { name: 'School Management System', cat: 'academic', tag: 'C++', href: 'https://github.com/zainkhan-bit/SchoolManagementSystem', desc: 'Console school management system in C++ covering students, classes and records.' }
  ],

  skills: [
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Kotlin', 'Dart', 'C++', 'PHP', 'SQL'] },
    { group: 'Frontend', items: ['HTML & CSS', 'React', 'Next.js', 'Tailwind CSS', 'Flutter', 'JavaFX', 'Three.js'] },
    { group: 'Backend & data', items: ['Node.js', 'FastAPI', 'PostgreSQL', 'PostGIS', 'MongoDB', 'SQLite', 'Supabase', 'Firebase', 'Redis'] },
    { group: 'Tools & design', items: ['Git', 'GitHub Actions', 'Docker', 'Vercel', 'Cloudflare', 'Figma', 'Blender', 'Canva'] }
  ]
};
