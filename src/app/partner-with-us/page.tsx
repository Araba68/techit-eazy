import type { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'Partner With Us',
  description:
    'Partner with TechIT Eazy through funding, equipment, school partnerships, technical expertise and community support.',
};

const partnershipAreas = [
  'Programme Funding',
  'Equipment',
  'Connectivity',
  'Learning Resources',
  'Facilitator Development',
  'Mentorship',
  'School Partnerships',
  'Community Hosting',
  'Events & Showcases',
  'Technical Expertise',
];

export default function PartnerWithUsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Partner with us"
        title="Help us make practical technology education more accessible."
        description="Whether you bring funding, equipment, expertise, learning resources, connectivity, a learning space or a willingness to volunteer, there is a place for you in this work."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {partnershipAreas.map((area) => (
          <div key={area} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-black text-slate-900">{area}</p>
          </div>
        ))}
      </div>

      <section className="mt-20 rounded-[32px] bg-slate-900 p-8 text-white md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Get in touch</p>
        <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">We are building this with communities, partners and supporters.</h2>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a href="mailto:infotechiteazy@gmail.com" className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-400">
            Get in touch
          </a>
          <a href="/get-involved" className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            Explore ways to get involved
          </a>
        </div>
      </section>
    </main>
  );
}
