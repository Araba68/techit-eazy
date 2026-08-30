import type { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'Our Vision',
  description:
    'Discover TechIT Eazy’s vision from 2026 to 2030 and its long-term commitment to practical digital education in underserved communities.',
};

const roadmap = [
  {
    year: '2026',
    title: 'Strengthen programmes and partnerships',
    text: 'Focus on refining hands-on learning experiences and building strong local delivery partnerships.',
  },
  {
    year: '2026–2027',
    title: 'Expand school-embedded learning and innovation opportunities',
    text: 'Create more connections between community learning and school-based digital education, including showcases and innovation activities.',
  },
  {
    year: '2027+',
    title: 'Expand into underserved and climate-vulnerable communities',
    text: 'Extend practical technology education to places where geography and climate conditions limit opportunities.',
  },
];

export default function VisionPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="The vision"
        title="A future where practical technology education is accessible to children regardless of geography."
        description="TechIT Eazy is building toward a world where digital learning is no longer limited by where a child lives, what school they attend or which community they come from."
      />

      <section className="mt-16 rounded-[32px] bg-sky-50 p-8 md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Digital resilience</p>
        <p className="mt-5 max-w-4xl text-xl leading-9 text-slate-700">
          Technology can help make opportunity less dependent on geography. In communities facing infrastructure, climate and economic constraints, practical digital skills can expand access to learning, creativity and future possibility.
        </p>
      </section>

      <section className="mt-20">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Development pathway</p>
        </div>
        <div className="space-y-6">
          {roadmap.map((step) => (
            <div key={step.year} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-700">{step.year}</p>
              <h2 className="mt-3 text-2xl font-black text-slate-900">{step.title}</h2>
              <p className="mt-4 max-w-4xl text-base leading-8 text-slate-700">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
