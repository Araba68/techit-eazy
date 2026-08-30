import type { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'Get Involved',
  description:
    'Explore ways to volunteer, facilitate, mentor, support and partner with TechIT Eazy.',
};

const pathways = [
  'Volunteer',
  'Facilitate',
  'Mentor',
  'Partner',
  'Support',
  'Provide Equipment',
  'Host a Programme',
];

export default function GetInvolvedPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Get involved"
        title="There is a role for you in this work."
        description="From volunteering and facilitating to mentoring and partnering, the next step can be small, practical and meaningful."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {pathways.map((pathway) => (
          <div key={pathway} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xl font-black text-slate-900">{pathway}</p>
          </div>
        ))}
      </div>

      <section className="mt-20 rounded-[32px] bg-sky-50 p-8 md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Take the next step</p>
        <p className="mt-4 max-w-4xl text-xl leading-9 text-slate-700">
          If you would like to contribute time, equipment, expertise, learning spaces or support, we would love to hear from you.
        </p>
        <div className="mt-8">
          <a href="mailto:infotechiteazy@gmail.com" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700">
            Contact TechIT Eazy
          </a>
        </div>
      </section>
    </main>
  );
}
