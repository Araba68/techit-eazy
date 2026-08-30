import type { Metadata } from 'next';
import LearningCycle from '@/components/LearningCycle';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'How We Work',
  description:
    'Learn about TechIT Eazy’s hands-on learning approach, from access and exposure to skills, confidence and opportunity.',
};

const learningCycle = [
  { title: 'Learn', description: 'Understand the fundamentals of digital tools, coding and creative technology.' },
  { title: 'Build', description: 'Turn ideas into tangible projects and digital creations.' },
  { title: 'Experiment', description: 'Try ideas, test possibilities and learn from mistakes.' },
  { title: 'Solve', description: 'Use technology to respond to real problems and community needs.' },
  { title: 'Showcase', description: 'Present, explain and celebrate what has been created.' },
];

const learningAreas = [
  'Digital literacy',
  'Coding',
  'Robotics',
  'Digital creativity',
  'Digital citizenship',
  'Future skills',
];

const principles = [
  {
    title: 'Why hands-on learning',
    text: 'Children learn best when they are actively creating, testing and problem-solving. Practical learning helps skills stick and builds confidence alongside technical capability.',
  },
  {
    title: 'Community-centred learning',
    text: 'Trusted local schools and community spaces help learning feel relevant and accessible. This creates stronger participation and a sense of belonging.',
  },
  {
    title: 'Educator development',
    text: 'Facilitators play a critical role in helping practical technology education be engaging, safe and effective. Strong facilitation is essential to quality learning.',
  },
];

export default function ApproachPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="How we work"
        title="We move from access to opportunity through practical digital learning."
        description="At TechIT Eazy, we begin with access, build exposure, strengthen skills, grow confidence and create pathways toward opportunity."
      />

      <section className="mt-16 rounded-[32px] bg-slate-900 p-8 text-white md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Our progression</p>
        <p className="mt-5 max-w-4xl text-xl leading-9 text-slate-200">
          Access comes before opportunity. Children need the right tools, spaces and support to engage with technology before they can build real confidence, practical skills and future-ready pathways.
        </p>
      </section>

      <section className="mt-16">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Access → Exposure → Skills → Confidence → Opportunity</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {[
            { title: 'ACCESS', description: 'Put the right tools, devices and learning resources within reach.' },
            { title: 'EXPOSURE', description: 'Give children meaningful opportunities to interact with technology.' },
            { title: 'SKILLS', description: 'Teach practical digital literacy, coding, robotics, creativity and future-ready skills.' },
            { title: 'CONFIDENCE', description: 'Give learners opportunities to build, experiment, solve problems and showcase what they can do.' },
            { title: 'OPPORTUNITY', description: 'Equip young people with a foundation from which they can pursue further education, innovation and digital pathways.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-700">{item.title}</p>
              <p className="mt-4 text-base leading-7 text-slate-700">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <LearningCycle title="The learning cycle" stages={learningCycle} />

      <section className="mt-20">
        <SectionHeader eyebrow="Learning areas" title="The skills we focus on" />
        <div className="mt-8 flex flex-wrap gap-3">
          {learningAreas.map((area) => (
            <span key={area} className="rounded-full border border-slate-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800">
              {area}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-6 lg:grid-cols-3">
        {principles.map((principle) => (
          <article key={principle.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-sky-700">{principle.title}</p>
            <p className="mt-4 text-base leading-8 text-slate-700">{principle.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
