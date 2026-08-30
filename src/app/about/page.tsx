import type { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about TechIT Eazy, our EdTech philosophy, and how practical technology education is helping young people in underserved communities.',
};

const sections = [
  {
    title: 'WHO WE ARE',
    text: 'TechIT Eazy is a hands-on EdTech organization focused on practical technology education for children and young people in underserved communities.',
  },
  {
    title: 'WHY WE EXIST',
    text: 'Many children encounter technology mainly as something to consume rather than something they can create, build and use to solve problems. In underserved communities, access to computers, coding, robotics, creative technology and practical digital learning remains too limited.',
  },
  {
    title: 'OUR PHILOSOPHY',
    text: 'Where a child is born should never determine the opportunities they have in a digital world.',
  },
  {
    title: 'OUR APPROACH',
    text: 'Learn → Build → Experiment → Solve → Showcase',
  },
  {
    title: 'OUR AMBITION',
    text: 'Build a network of digitally empowered schools and communities where young people can develop practical digital skills and confidence.',
  },
  {
    title: 'OUR JOURNEY',
    text: 'TechIT Eazy has evolved from earlier digital inclusion work into a focused EdTech organization. We remain grounded in community realities, while sharpening our work around hands-on technology education, learning by doing and practical skill-building.',
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <section className="rounded-[32px] bg-slate-900 px-6 py-16 text-white shadow-2xl sm:px-10 lg:px-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">About us</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
          Building practical pathways into the digital future.
        </h1>
      </section>

      <div className="mt-16 space-y-12">
        {sections.map((section) => (
          <div key={section.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">{section.title}</p>
            <p className="mt-4 max-w-4xl text-xl leading-9 text-slate-700">{section.text}</p>
          </div>
        ))}
      </div>

      <section className="mt-20 rounded-[28px] bg-sky-50 p-8 md:p-12">
        <SectionHeader
          eyebrow="What we believe"
          title="Children should learn technology by doing."
          description="This is the practical principle behind TechIT Eazy: not just understanding technology, but being able to use it, build with it, test it, adapt it and explain it."
        />
      </section>
    </main>
  );
}
