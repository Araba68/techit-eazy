import Image from 'next/image';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';

const learningStages = [
  {
    title: 'LEARN',
    description: 'Understand the fundamentals.',
    accent: 'bg-sky-100 text-sky-900',
    icon: '📘',
  },
  {
    title: 'BUILD',
    description: 'Turn knowledge into something tangible.',
    accent: 'bg-violet-100 text-violet-900',
    icon: '🛠️',
  },
  {
    title: 'EXPERIMENT',
    description: 'Try ideas, make mistakes and iterate.',
    accent: 'bg-amber-100 text-amber-900',
    icon: '🔬',
  },
  {
    title: 'SOLVE',
    description: 'Apply technology to real problems.',
    accent: 'bg-emerald-100 text-emerald-900',
    icon: '🧠',
  },
  {
    title: 'SHOWCASE',
    description: 'Present, explain and celebrate what was created.',
    accent: 'bg-pink-100 text-pink-900',
    icon: '🎤',
  },
];

const learningAreaCards = [
  {
    title: 'Digital literacy',
    description: 'Helping young people use devices, tools and digital systems with confidence and purpose.',
    image: '/digital-literacy.jpg',
  },
  {
    title: 'Coding & logic',
    description: 'Teaching programming fundamentals, problem solving and computational thinking through practical activity.',
    image: '/coding.png',
  },
  {
    title: 'Robotics & physical computing',
    description: 'Turning ideas into interactive systems that learners can design, build and test.',
    image: '/robotics.jpeg',
  },
  {
    title: 'Digital creativity',
    description: 'Encouraging storytelling, design, media and creative technology as tools for expression.',
    image: '/digital-creativity.webp',
  },
  {
    title: 'Innovation & problem solving',
    description: 'Building the mindset to identify problems, prototype ideas and improve solutions.',
    image: '/problem-solving.jpg',
  },
  {
    title: 'Future-ready skills',
    description: 'Developing collaboration, communication, critical thinking and entrepreneurial confidence.',
    image: '/future-skills.jpg',
  },
];

const challengeJourney = [
  'ACCESS',
  'EXPOSURE',
  'SKILLS',
  'CONFIDENCE',
  'OPPORTUNITY',
];

export default async function Home() {
  return (
    <div className="bg-white text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <Image src="/hero.jpg" alt="Children learning through technology and collaboration" fill className="object-cover opacity-60" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-sky-900/60" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-20 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:pb-28 lg:pt-28">
          <div className="max-w-3xl self-center">
            <p className="mb-5 inline-flex rounded-full border border-sky-300/40 bg-sky-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-sky-100">
              Hands-on learning
            </p>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
              Technology should be something children learn by doing.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
              TechIT Eazy is a hands-on EdTech organization helping children and young people in underserved communities build practical digital and future-ready skills.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/programmes" className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-400">
                Explore Our Programmes
              </Link>
              <Link href="/partner-with-us" className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                Partner With Us
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-3 text-sm text-sky-100">
              <li className="rounded-full border border-white/20 bg-white/5 px-3 py-2">Hands-on Learning</li>
              <li className="rounded-full border border-white/20 bg-white/5 px-3 py-2">Future-Ready Skills</li>
              <li className="rounded-full border border-white/20 bg-white/5 px-3 py-2">Underserved Communities</li>
            </ul>
          </div>

          <div className="grid gap-4 self-end lg:pb-10">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200">Core purpose</p>
              <p className="mt-3 text-2xl font-bold text-white">Talent is everywhere. Opportunity should be unlimited.</p>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Our approach</p>
              <p className="mt-3 text-xl font-black text-slate-900">Learn → Build → Experiment → Solve → Showcase</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sky-700">The challenge</p>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              Potential is everywhere. Access to the tools to unlock it isn&apos;t.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-slate-700 md:text-lg">
              <p>
                Many children in underserved communities lack access to computers, connectivity, and hands-on technology education. Even where technology is available, learning is often theoretical, leaving children without the practical skills and confidence to create with it.
              </p>
              <p>
                TechIT Eazy exists to bridges this gap by bringing devices, practical learning, skilled facilitators, and hands-on technology education closer to the children who need them most.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-slate-50 shadow-sm">
            <div className="relative h-64 w-full">
              <Image src="/hero.jpg" alt="Children learning through technology and collaboration" fill className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">The access gap</p>
  
              <Link href="/about" className="mt-5 inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700">
                Learn More About the Challenge
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 p-4 shadow-sm md:p-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {challengeJourney.map((step, index) => (
              <div key={step} className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.22em] text-slate-700 md:flex-1 md:justify-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky-700 shadow-sm">{index + 1}</span>
                <span>{step}</span>
                {index < challengeJourney.length - 1 ? <span className="hidden text-sky-500 md:inline">→</span> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sky-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our educational philosophy"
            title="Where a child is born should never determine the opportunities they have in a digital world."
            description="We believe children learn best when they can build, experiment, solve problems, collaborate and create."
            align="center"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {learningStages.map((stage) => (
              <div key={stage.title} className={`${stage.accent} rounded-3xl border border-slate-200 p-6 shadow-sm`}>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-2xl shadow-sm">
                  {stage.icon}
                </div>
                <p className="text-xs font-black uppercase tracking-[0.22em]">{stage.title}</p>
                <p className="mt-4 text-base font-semibold leading-7">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Learning areas"
          title="The digital and future-ready skills we build"
          description="Our programmes focus on practical technology education that helps children move from curiosity to capability."
          align="center"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {learningAreaCards.map((area) => (
            <article key={area.title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
              <div className="relative h-52 w-full">
                <Image src={area.image} alt={area.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">{area.title}</p>
                <p className="mt-3 text-base leading-7 text-slate-600">{area.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Upcoming event</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">Digital Explorers</h2>
          </div>
          <Link href="/programmes" className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-300 hover:text-sky-700">
            View event details
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[28px] bg-slate-900 p-8 text-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Nov – Dec 2026</p>
              <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
                Open for partners
              </span>
            </div>
            <p className="mt-6 text-sky-300">Digital Explorers is our upcoming hands-on technology event for children and young people in underserved communities, designed to build exposure, skills, confidence and opportunity through practical learning.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Computer fundamentals',
                'Digital literacy',
                'Coding',
                'Robotics',
                'Digital creativity',
                'Problem solving',
                'Creative technology',
                'Showcase and reflection',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Event snapshot</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-sky-50 p-4">
                  <p className="text-2xl font-black text-slate-900">50+</p>
                  <p className="text-sm text-slate-600">Learners</p>
                </div>
                <div className="rounded-2xl bg-violet-50 p-4">
                  <p className="text-2xl font-black text-slate-900">8</p>
                  <p className="text-sm text-slate-600">Weeks</p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4">
                  <p className="text-xl font-black text-slate-900">Hands-on</p>
                  <p className="text-sm text-slate-600">Learning</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <p className="text-xl font-black text-slate-900">Final showcase</p>
                  <p className="text-sm text-slate-600">Community event</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Partner with us</p>
              <p className="mt-3 text-sm font-semibold leading-7 text-slate-700">
                We are inviting schools, communities, funders and technical partners to support the Digital Explorers experience through facilitation, resources, equipment, sponsorship and mentorship.
              </p>
              <Link href="/partner-with-us" className="mt-4 inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
