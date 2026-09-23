const person = {
  name: 'Lydia Cao',
  chinese: '(曹佳睿)',
  title: 'Ph.D. Candidate in Managerial Economics & Strategy',
  department: '',
  institution: 'Kellogg School of Management, Northwestern University',
  market: '2026-2027 Job Market Candidate',
  email: 'jiarui.cao@kellogg.northwestern.edu',
  fields: ['Industrial Organization', 'Health Economics', 'Labor Economics'],
  bio: [
    'Welcome! I am a Ph.D. candidate in economics. I am on the 2026-2027 job market.',
  ],
};

const papers = [
  {
    title: 'When Payers Intervene: Insurer Restrictions, Physician Expertise, and Cost Control',
    status: 'Job Market Paper',
    coauthors: '',
    pdfUrl: '',
    presentations: ['ASHEcon 2026'],
    coverage: [],
    links: ['Abstract', 'PDF', 'Slides'],
    // abstract:
    //   'A short abstract will go here. The final version should state the question, setting, research design, main result, and contribution in plain language.',
  },
  {
    title: 'Hospital Mergers, Physician Allocation, and Matching Efficiency',
    status: 'Working Paper',
    coauthors: 'Jin Yang',
    pdfUrl: '',
    presentations: ['ASHEcon 2026'],
    coverage: [],
    links: ['Abstract', 'PDF'],
    // abstract:
    //   'This space can summarize a second paper or dissertation chapter, with links to the draft, appendix, data note, or slides when available.',
  },
  {
    title: 'Dual Career Ladders: Individual Contributors in Modern Corporate Hierarchies',
    status: 'Working Paper',
    coauthors: 'Benjamin Friedrich, Nicola Bianchi, Kieu-Trang Nguyen',
    pdfUrl: 'https://drive.google.com/file/d/1A6d-xGjg5oNmQDzun0gL4pg8DtcUDm9T/view',
    presentations: ['NBER SI 2026'],
    coverage: [{title: 'Kellogg Insights Report', url: 'https://insight.kellogg.northwestern.edu/article/the-costly-gap-between-two-career-ladders'}, 
      {title: 'Visier Insights Report', url: 'https://www.dropbox.com/scl/fi/wn5iwb456ovvr5mke68ir/rep-IndividualContributorPenalty.pdf?rlkey=7xd6l1gx9sbuho25p92bra8vv&e=1&dl=0'}
    ],
    links: ['Abstract', 'PDF'],
    // abstract:
    //   'This space can summarize a second paper or dissertation chapter, with links to the draft, appendix, data note, or slides when available.',
  },
  
];

const workInProgress = [
  {
    title: 'Dynamic Effects of Innovation Policy: Evidence from the U.S. Pharmaceutical Industry',
    coauthors: 'Amelia Yao',
    pdfUrl: '',
    presentations: [],
    coverage: [],
    links: ['Abstract', 'PDF'],
    // abstract:
    //   'A concise description of the research question, empirical setting, and current stage of the project.',
  },
];

const teaching = [
  'Business Analytics',
  'Health Economics',
  // 'Intermediate Microeconomics',
  // 'Applied Econometrics',
];

function TextLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a href={href} className="text-[#1b5f94] underline-offset-3 hover:underline">
      {children}
    </a>
  );
}

function Coauthors({ names }: { names?: string }) {
  const trimmed = names?.trim();

  if (!trimmed) {
    return null;
  }

  const line = /^with\b/i.test(trimmed) ? trimmed : `with ${trimmed}`;

  return <p className="mt-1 text-sm text-[#666666]">{line}</p>;
}

function PaperLink({
  label,
  pdfUrl,
}: {
  label: string;
  pdfUrl?: string;
}) {
  if (label === 'PDF' && !pdfUrl) {
    return <span className="text-[#666666]">Draft available upon request</span>;
  }

  return <TextLink href={label === 'PDF' ? pdfUrl || '#contact' : '#contact'}>{label}</TextLink>;
}

function Presentations({ venues }: { venues?: string[] }) {
  if (!venues?.length) {
    return null;
  }

  return (
    <p className="mt-2 text-sm text-[#666666]">
      Presented at: {venues.join(', ')}
    </p>
  );
}

function Coverage({
  items,
}: {
  items?: Array<string | { title: string; url?: string }>;
}) {
  const coverageItems = items
    ?.map((item) => {
      if (typeof item === 'string') {
        return { title: item.trim(), url: '' };
      }

      return {
        title: item.title.trim(),
        url: item.url?.trim() || '',
      };
    })
    .filter((item) => item.title);

  if (!coverageItems?.length) {
    return null;
  }

  return (
    <p className="mt-2 text-sm text-[#666666]">
      Coverage:{' '}
      {coverageItems.map((item, index) => (
        <span key={`${item.title}-${index}`}>
          {index > 0 ? ' | ' : ''}
          {item.url ? <TextLink href={item.url}>{item.title}</TextLink> : item.title}
        </span>
      ))}
    </p>
  );
}

export default function Home() {
  const affiliationLine = [person.title, person.department].filter(Boolean).join(', ');

  return (
    <main className="min-h-screen bg-white text-[#1b1b1b]">
      <header className="border-b border-[#dddddd]">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5"
        >
          <a href="#" className="text-lg font-semibold">
            {person.name}
          </a>
          <div className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-sm">
            <TextLink href="#research">Research</TextLink>
            <TextLink href="#teaching">Teaching</TextLink>
            <TextLink href="#cv">CV</TextLink>
            <TextLink href="#contact">Contact</TextLink>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-[220px_minmax(0,1fr)] md:py-16">
        <div className="md:pt-2">
          <img
            src="/IMG_6484.png"
            alt="Lydia Cao"
            className="aspect-[4/5] w-full max-w-[220px] border border-[#d8d8d8] object-cover"
          />
        </div>

        <div>
          <h1 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-4xl font-semibold leading-tight md:text-5xl">
            <span>{person.name}</span>
            <span className="text-base font-normal text-[#666666]">{person.chinese}</span>
          </h1>
          <p className="mt-3 text-lg leading-7">
            {affiliationLine}
            <br />
            {person.institution}
          </p>
          <p className="mt-3 text-base text-[#555555]">{person.market}</p>

          <div className="mt-8 space-y-5 leading-7">
            {person.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-7 leading-7">
            Research fields: {person.fields.join(', ')}.
            <br />
            Email: <TextLink href={`mailto:${person.email}`}>{person.email}</TextLink>
          </p>

          <p id="cv" className="mt-5">
            CV: <TextLink href="#contact">link coming soon</TextLink>
          </p>
        </div>
      </section>

      <section id="research" className="mx-auto max-w-5xl border-t border-[#dddddd] px-5 py-10">
        <h2 className="text-2xl font-semibold">Working Papers</h2>
        <div className="mt-7 space-y-9">
          {papers.map((paper) => (
            <article key={paper.title}>
              <p className="text-sm font-semibold text-[#666666]">{paper.status}</p>
              <h3 id={paper.status === 'Job Market Paper' ? 'jmp' : undefined} className="mt-1 text-xl font-semibold">
                {paper.title}
              </h3>
              <Coauthors names={paper.coauthors} />
              <p className="mt-2 text-sm">
                {paper.links.map((link, index) => (
                  <span key={link}>
                    {index > 0 ? ' | ' : ''}
                    <PaperLink label={link} pdfUrl={paper.pdfUrl} />
                  </span>
                ))}
              </p>
              <Presentations venues={paper.presentations} />
              <Coverage items={paper.coverage} />
              <p className="mt-4 max-w-3xl leading-7">{paper.abstract}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl border-t border-[#dddddd] px-5 py-10">
        <h2 className="text-2xl font-semibold">Work in Progress</h2>
        <div className="mt-7 space-y-8">
          {workInProgress.map((project) => (
            <article key={project.title}>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <Coauthors names={project.coauthors} />
              <Presentations venues={project.presentations} />
              <Coverage items={project.coverage} />
              <p className="mt-4 max-w-3xl leading-7">{project.abstract}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="teaching" className="mx-auto max-w-5xl border-t border-[#dddddd] px-5 py-10">
        <h2 className="text-2xl font-semibold">Teaching</h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 leading-7">
          {teaching.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </section>

      <footer id="contact" className="mx-auto max-w-5xl border-t border-[#dddddd] px-5 py-10">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="mt-5 leading-7">
          {person.department ? (
            <>
              {person.department}
              <br />
            </>
          ) : null}
          {person.institution}
          <br />
          Email: <TextLink href={`mailto:${person.email}`}>{person.email}</TextLink>
        </p>
      </footer>
    </main>
  );
}
