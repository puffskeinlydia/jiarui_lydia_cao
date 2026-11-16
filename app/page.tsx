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
    pdfUrl: 'https://www.dropbox.com/scl/fi/uhifjyc8plez2w1lpw8bl/JMP_Lydia_Cao_latest.pdf?rlkey=v1asc0yykizxib1nlbzbvjsu4&st=t3oaoqj6&dl=0',
    presentations: ['ASHEcon 2026'],
    coverage: [],
    abstract:
      `Insurers use utilization management (UM), such as prior authorization and step therapy, to restrict access to high-cost prescription drugs. UM lets insurers rein in physicians who do not fully internalize drug costs, but it can override physicians' private information about which drugs suit which patients and burden them with administrative hassle. Because UM shifts demand, it also affects the prices insurers negotiate with manufacturers. I develop and estimate a structural model of physician learning and insurer–manufacturer bargaining for antidiabetic drugs in Medicare Part D. Physicians learn quickly about patient-specific drug effectiveness, so UM mainly deters prescriptions for marginal patients: it lowers realized patient–drug match value by only 0.15%, while physicians bear hassle costs on 4.6% of prescriptions. UM lowers total spending by 8.4%, and 42% of that comes from equilibrium prices: the threat of UM holds down negotiated prices for many drugs, even where it is not imposed. Physician-side frictions account for most of the gap from efficient drug allocation, but eliminating UM's administrative burden also requires addressing insurer-side factors such as limited bargaining power.`,
  },
  {
    title: 'Hospital Mergers, Physician Allocation, and Matching Efficiency',
    status: 'Working Paper',
    coauthors: 'Jin Yang',
    pdfUrl: 'https://www.dropbox.com/scl/fi/m868ukyd3zqexq5acih19/physician_allocation_draft_latest.pdf?rlkey=lu1r0a7271vqhb88csisiqo2q&dl=0',
    presentations: ['ASHEcon 2026'],
    coverage: [],
    abstract:
      `Mergers may generate efficiency gains by reallocating workers across previously independent production units, yet direct evidence on this channel is scarce. We study how U.S. hospital mergers change the allocation of physicians by linking a panel of mergers to annual physician–hospital affiliations and Medicare claims and utilization data. Using a stacked difference-in-differences design, we find that mergers increase new physician affiliations between the merging hospitals by about 40 percent. Most of the increase reflects multi-homing, in which physicians add the merger partner while retaining their original hospital, and it is concentrated in the direction from acquirers to targets. The additional affiliations are also tilted toward hospitals with higher output per physician. Individual physicians’ output rises around affiliation additions, particularly when physicians extend their practice to the merger partner of their existing hospitals. These findings suggest that integration relaxes firm-boundary frictions that limit the sharing of skilled labor across establishments and redirects physicians toward hospitals where their services are in greater demand, a channel through which mergers can generate efficiency gains. More broadly, tracing how mergers reallocate inputs offers a way to assess merger efficiencies in sectors where productivity is hard to measure.`,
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
    abstract:
      `Firms often maintain dual career ladders for managers and individual contributors (ICs). Using personnel records from 43 medium-sized and large firms, we reconstruct complete reporting chains and organizational layers to document how these tracks are structured and compensated. We show that ICs are prevalent throughout the hierarchy but earn substantially less than managers in comparable positions, with the penalty increasing toward the top. To interpret these patterns, we develop and estimate a model of dual careers in which firms allocate workers across management and IC tracks subject to coordination and problem-solving frictions. The estimates reveal distinct firm types with respect to their hierarchy shape, degree of managerial specialization, and workforce composition that generate varying IC penalties and respond differently to organizational shocks. Motivated by the large pay gains associated with promotions from IC to manager roles, we then analyze the demographic composition of the IC workforce. While pay within each track does not significantly vary across demographic groups, women and minority workers are disproportionately represented on IC tracks, especially at higher ranks. Thus, assignment to IC and managerial tracks emerges as a key mechanism through which within-firm career inequality contributes to broader gender and racial pay gaps.`,
  },
  
];

const workInProgress = [
  {
    title: 'Dynamic Effects of Innovation Policy: Evidence from the U.S. Pharmaceutical Industry',
    coauthors: 'Amelia Yao',
    pdfUrl: 'https://www.dropbox.com/scl/fi/o3js9xcj34bn0q7u75zih/BTD_draft_latest.pdf?rlkey=e31tqdtba01xbz1rchiibfwh8&st=za4y6g3g&dl=0',
    presentations: [],
    coverage: [],
    abstract:
      `Policies that reward being first can draw firms into innovation races but discourage the runners-up from developing competing products that could still be valuable. We study this trade-off using the FDA's Breakthrough Therapy Designation (BTD), introduced in 2012, which gives qualifying drug development programs intensive regulatory guidance, potentially faster development, and a valuable "breakthrough" label. Using development histories for more than 38,000 drug-indication-level projects, we first show that the introduction of BTD increased entry into eligible indications. In a stacked difference-in-differences design, we then find that incumbent projects become about 5 percentage points (roughly 10 percent) less likely to remain active after a competitor in the same indication receives BTD. A competitor's advancement to Phase 3, a comparable signal of clinical progress that carries no exclusive prize, has less of such discouraging effects, suggesting that incumbents respond to losing the first-mover prize rather than only to news about a rival's success. The discouragement is concentrated among projects that entered after 2012 and projects in Phase II, and it is weaker for projects sharing a mechanism or target with the winner. These patterns suggest that asymmetrically large rewards for first movers can have unintended consequences for their competitors, potentially generating congestion and wasteful development costs.`,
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

function PaperLink({ pdfUrl }: { pdfUrl?: string }) {
  if (!pdfUrl) {
    return <span className="text-[#666666]">draft coming soon!</span>;
  }

  return <TextLink href={pdfUrl}>PDF</TextLink>;
}

function PaperAbstract({ text }: { text: string }) {
  return (
    <details className="mt-4 max-w-3xl">
      <summary className="cursor-pointer text-sm text-[#1b5f94] underline-offset-3 hover:underline">
        Abstract
      </summary>
      <p className="mt-2 leading-7">{text}</p>
    </details>
  );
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
            CV: <TextLink href="https://www.dropbox.com/scl/fi/jjaxy87xkwy17inv2yut9/lydia_cao_cv.pdf?rlkey=avmdrfj3kkfyieiqfr3gjaoyd&dl=0">PDF</TextLink>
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
                <PaperLink pdfUrl={paper.pdfUrl} />
              </p>
              <Presentations venues={paper.presentations} />
              <Coverage items={paper.coverage} />
              <PaperAbstract text={paper.abstract} />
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
              <p className="mt-2 text-sm">
                <PaperLink pdfUrl={project.pdfUrl} />
              </p>
              <Presentations venues={project.presentations} />
              <Coverage items={project.coverage} />
              <PaperAbstract text={project.abstract} />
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
