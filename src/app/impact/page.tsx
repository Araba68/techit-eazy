import type { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'Impact',
  description:
    'See how TechIT Eazy focuses on practical skills, confidence, opportunity and community-based digital learning outcomes.',
};

const impactAreas = [
  'Our learners',
  'Our programmes',
  'Skills developed',
  'Projects created',
  'Community showcases',
  'Schools reached',
  'Facilitators developed',
  'Communities reached',
];

const stories = [
  'Digital confidence grows when young people can use tools without fear.',
  'Practical skills become visible through projects, prototypes and demonstrations.',
  'Technology becomes a creative medium for expression and problem-solving.',
  'Collaboration helps learners work through ideas, challenges and meaningful tasks together.',
];

export default function ImpactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Impact"
        title="Why this work matters"
        description="The goal is not simply familiarity with technology. It is building capability, confidence and opportunity for young people in underserved communities."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {impactAreas.map((area, index) => (
          <div key={area} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">{index + 1}</p>
            <p className="mt-4 text-xl font-black text-slate-900">{area}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Built as a future-ready indicator area for meaningful programme outcomes and community learning impact.
            </p>
          </div>
        ))}
      </div>

      <section className="mt-20 rounded-[32px] bg-slate-900 p-8 text-white md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Key outcomes</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {stories.map((story) => (
            <div key={story} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-200">
              {story}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
